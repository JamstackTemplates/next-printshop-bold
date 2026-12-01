/** Optional weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];

export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}

export type OpeningStatus =
  | { state: 'unknown' }
  | { state: 'open'; closes: string; closes24: string }
  | { state: 'closed'; nextDay: string; opens: string; opens24: string }
  | { state: 'closed-all' };

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

export function formatClock12(hhmm: string): string {
  const hour24 = Number(hhmm.slice(0, 2));
  const min = hhmm.slice(3, 5);
  const period = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${min} ${period}`;
}

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = days.indexOf(start);
    const last = days.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

/** Structured counter status computed in the business IANA time zone. */
export function openingStatus(hours: readonly OpeningHours[], timeZone: string, now = new Date()): OpeningStatus {
  if (!timeZone || hours.length === 0) return { state: 'unknown' };
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return { state: 'unknown' };
  }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return { state: 'unknown' };
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find(entry => entry.day === DAYS[index])!;
  if (today.opens && today.closes && current >= minutes(today.opens) && current < minutes(today.closes)) {
    return { state: 'open', closes: formatClock12(today.closes), closes24: today.closes };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < minutes(entry.opens))) {
      return {
        state: 'closed',
        nextDay: offset === 0 ? 'today' : day,
        opens: formatClock12(entry.opens),
        opens24: entry.opens,
      };
    }
  }
  return { state: 'closed-all' };
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  const status = openingStatus(hours, timeZone, now);
  if (status.state === 'unknown') return 'See counter hours';
  if (status.state === 'open') return `Counter open now · closes ${status.closes}`;
  if (status.state === 'closed') return `Counter closed · opens ${status.nextDay} ${status.opens}`;
  return 'Counter closed · see counter hours';
}

export interface GroupedHoursRow {
  label: string;
  hours: string;
}

/** Group consecutive weekdays with matching opening hours for readable display. */
export function groupHours(hours: readonly OpeningHours[]): GroupedHoursRow[] {
  if (hours.length === 0) return [];
  const rows: GroupedHoursRow[] = [];
  let start = 0;
  while (start < hours.length) {
    const first = hours[start];
    let end = start;
    while (
      end + 1 < hours.length &&
      hours[end + 1].opens === first.opens &&
      hours[end + 1].closes === first.closes
    ) {
      end++;
    }
    const label = start === end ? first.day : `${first.day}–${hours[end].day}`;
    const range = first.opens && first.closes
      ? `${formatClock12(first.opens)} – ${formatClock12(first.closes)}`
      : 'Closed';
    rows.push({ label, hours: range });
    start = end + 1;
  }
  return rows;
}
