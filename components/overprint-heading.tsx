import type { ReactNode } from 'react';

/**
 * Signature off-register overprint headline.
 * Renders the single plain string once in ink for assistive tech and text search,
 * with two aria-hidden cyan and magenta offset layers that pull into register on load and hover/focus.
 */
export function OverprintHeading({
  children,
  as: Tag = 'h1',
  className = '',
  id,
  misprint = false,
}: {
  children: ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
  id?: string;
  misprint?: boolean;
}) {
  return (
    <Tag id={id} className={`overprint ${misprint ? 'overprint--misprint' : ''} ${className}`}>
      <span className="overprint__c" aria-hidden="true">{children}</span>
      <span className="overprint__m" aria-hidden="true">{children}</span>
      <span className="overprint__ink">{children}</span>
    </Tag>
  );
}
