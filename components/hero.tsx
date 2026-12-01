import type { ReactNode } from 'react';
import { business } from '../content/business';
import { site } from '../lib/site';
import { BackdropMark, ColorBar, HeroPlate, IconArrow } from './art';
import { OpenBadge } from './open-badge';
import { OverprintHeading } from './overprint-heading';
import { SiteLink } from './site-link';

/**
 * Opening press sheet: copy on the left, the proof-table photograph bleeding off the right edge and
 * fading into the paper. On small screens the plate sits full-bleed above the copy.
 */
function HeroSection({ children }: { children: ReactNode }) {
  return (
    <section className="hero press-group relative isolate overflow-hidden bg-paper">
      {/* Background decoration: halftone field and an oversized registration target behind the copy */}
      <div aria-hidden="true" className="hero-halftone pointer-events-none absolute inset-0 -z-10 print-hide" />
      <BackdropMark className="-top-24 -left-28 -z-10 hidden h-[26rem] w-[26rem] text-ink/[0.06] lg:block" />

      <HeroPlate
        siteName={site.name}
        className="relative aspect-[16/11] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[44%] lg:w-auto lg:aspect-auto"
      />

      <div className="wrap relative pt-2 pb-8 sm:pb-10 lg:flex lg:min-h-[min(46rem,calc(100svh-6.5rem))] lg:items-center lg:py-16">
        <div className="lg:w-[52%] lg:pr-6">
          {children}
          {business.hours.length > 0 ? (
            <div className="mt-6">
              <OpenBadge hours={business.hours} />
            </div>
          ) : null}
        </div>
      </div>

      <div className="wrap relative pb-5">
        <ColorBar />
      </div>
    </section>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="slug-line mb-4 inline-flex items-center gap-2 border-2 border-ink bg-marigold px-2.5 py-1 font-bold text-marigold-ink shadow-[3px_3px_0_var(--ink)] -rotate-1">
      {children}
    </p>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <OverprintHeading
      as="h1"
      className="text-[clamp(1.7rem,3vw,2.85rem)] tracking-[-0.05em] text-ink"
    >
      {children}
    </OverprintHeading>
  );
}

function Introduction({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 max-w-xl border-l-4 border-primary pl-4 text-[clamp(1.02rem,1.4vw,1.2rem)] leading-relaxed text-muted">
      {children}
    </p>
  );
}

function Actions({ children }: { children: ReactNode }) {
  return <div className="mt-7 flex flex-wrap items-center gap-3.5">{children}</div>;
}

function PrimaryAction({ children }: { children: ReactNode }) {
  return (
    <SiteLink href="/contact/" className="button button-press press-trigger">
      <span>{children}</span>
      <IconArrow className="h-4 w-4" />
    </SiteLink>
  );
}

function SecondaryAction({ children }: { children: ReactNode }) {
  return (
    <SiteLink href="/artwork/" className="button button-quiet">
      {children}
    </SiteLink>
  );
}

export const Hero = Object.assign(HeroSection, {
  Kicker,
  Heading,
  Introduction,
  Actions,
  PrimaryAction,
  SecondaryAction,
});
