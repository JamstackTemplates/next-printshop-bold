import { business } from '../content/business';
import { groupHours } from '../lib/hours';
import { CropMarks, IconClock } from './art';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

/** Reusable job-ticket counter hours card. Returns null cleanly when business.hours is empty. */
export function HoursTicket({
  heading = 'Counter hours',
  showNotes = true,
  className = '',
}: {
  heading?: string;
  showNotes?: boolean;
  className?: string;
}) {
  if (business.hours.length === 0) return null;
  const rows = groupHours(business.hours);

  return (
    <CropMarks className={className}>
      <div className="border-2 border-rule bg-sheet p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-rule pb-3">
          <div className="flex items-center gap-2">
            <IconClock className="h-5 w-5 text-magenta-ink" />
            <h3 className="font-mono-tech text-sm font-bold uppercase tracking-wider text-ink">{heading}</h3>
          </div>
          <OpenBadge hours={business.hours} />
        </div>

        <dl className="mt-4 divide-y divide-dashed divide-rule-soft">
          {rows.map(row => (
            <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
              <dt className="font-semibold text-ink">{row.label}</dt>
              <dd className="font-mono-tech text-sm text-ink">{row.hours}</dd>
            </div>
          ))}
        </dl>

        <TimeZoneNote className="font-mono-tech text-xs text-muted" />

        {showNotes && business.hoursNotes.length > 0 ? (
          <div className="mt-4 space-y-2 border-t border-rule-soft pt-3 text-sm text-muted">
            {business.hoursNotes.map(note => (
              <p key={note}>{note}</p>
            ))}
          </div>
        ) : null}
      </div>
    </CropMarks>
  );
}
