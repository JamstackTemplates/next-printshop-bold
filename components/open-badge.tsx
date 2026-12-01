'use client';

import { useEffect, useState } from 'react';
import { openingStatus, type OpeningHours, type OpeningStatus } from '../lib/hours';
import { site } from '../lib/site';

/**
 * Neutral static/no-JS output ("See counter hours"); browser computes live status
 * in the configured IANA time zone and refreshes every minute.
 */
export function OpenBadge({
  hours,
  className = '',
}: {
  hours: readonly OpeningHours[];
  className?: string;
}) {
  const [status, setStatus] = useState<OpeningStatus>({ state: 'unknown' });

  useEffect(() => {
    if (hours.length === 0) return;
    const update = () => setStatus(openingStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (hours.length === 0) return null;

  const isOpen = status.state === 'open';

  return (
    <span
      className={`inline-flex items-center gap-2 border-2 border-rule bg-sheet px-3 py-1 font-mono-tech text-xs font-semibold text-ink ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full border border-ink ${
          isOpen ? 'bg-marigold' : 'bg-muted/40'
        }`}
      />
      {status.state === 'open' ? (
        <span>
          Counter open now · closes <span>{status.closes}</span>
        </span>
      ) : status.state === 'closed' ? (
        <span>
          Counter closed · opens <span>{status.nextDay}</span> <span>{status.opens}</span>
        </span>
      ) : status.state === 'closed-all' ? (
        <span>Counter closed · see counter hours</span>
      ) : (
        <span>See counter hours</span>
      )}
    </span>
  );
}
