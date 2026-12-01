import type { Metadata } from 'next';
import {
  IconArrow,
  IconPin,
  MaterialSwatchArt,
} from '../../components/art';
import { GoogleMap } from '../../components/google-map';
import { HoursTicket } from '../../components/hours-ticket';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { business } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Counter hours, directions, typical turnaround, material swatches on the counter and frequently asked questions.',
  alternates: { canonical: absoluteUrl('/shop/') },
};

export default function ShopPage() {
  const hasAddress = Boolean(business.address.formatted.trim());
  const hasHours = business.hours.length > 0;

  return (
    <>
      <PageHead slug="Sheet 04 · Shop · Counter & collection" title="Shop">
        <p>
          Drop off artwork, handle paper and vinyl swatches, mark up a printed proof or collect finished runs at the front counter.
        </p>
      </PageHead>

      {/* 1. Counter hours + Find us */}
      {hasHours || hasAddress ? (
        <section aria-label="Counter hours and location" className="wrap py-8 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {hasHours ? (
              <div className={hasAddress ? 'lg:col-span-6' : 'lg:col-span-8'}>
                <h2 className="slug-line mb-3 text-magenta-ink">01 · Counter hours</h2>
                <HoursTicket heading="Counter hours" />
              </div>
            ) : null}

            {hasAddress ? (
              <div className={hasHours ? 'lg:col-span-6' : 'lg:col-span-8'}>
                <h2 className="slug-line mb-3 text-cyan">02 · Find us</h2>
                <div className="border-2 border-rule bg-sheet p-6">
                  <div className="flex items-start gap-2.5">
                    <IconPin className="mt-1 h-5 w-5 shrink-0 text-magenta-ink" />
                    <div>
                      <p className="font-mono-tech text-sm font-bold text-ink">{business.address.formatted}</p>
                      <p className="mt-2 text-muted">
                        The counter is on Grand Boulevard, a short walk south of Union Station, with street parking out front.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <a
                      href={mapDirectionsUrl(business.mapQuery || business.address.formatted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>Open directions in Maps</span>
                      <IconArrow className="h-4 w-4" />
                    </a>
                  </div>

                  {business.mapQuery ? (
                    <div className="mt-5 overflow-hidden border-2 border-rule">
                      <GoogleMap address={business.mapQuery} title="Shop counter map" />
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 2. Turnaround: two oversized numeral blocks on marigold halftone band */}
      <section
        aria-labelledby="turnaround-heading"
        className="halftone-marigold border-y-2 border-ink py-14 text-marigold-ink sm:py-20"
      >
        <div className="wrap">
          <p className="slug-line font-bold">03 · Press timing</p>
          <h2
            id="turnaround-heading"
            className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em]"
          >
            Turnaround
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border-2 border-ink bg-sheet p-6 text-ink shadow-[5px_5px_0_#1B1712] sm:p-8">
              <p className="slug-line text-cyan">Standard runs</p>
              <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-ink">
                {business.turnaround.standardDays}
              </p>
              <p className="mt-4 text-sm text-muted">{business.turnaround.standardNote}</p>
            </div>

            <div className="border-2 border-ink bg-sheet p-6 text-ink shadow-[5px_5px_0_#1B1712] sm:p-8">
              <p className="slug-line text-magenta-ink">Rush by arrangement</p>
              <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-magenta-ink">
                {business.turnaround.rushDays}
              </p>
              <p className="mt-4 text-sm text-muted">{business.turnaround.rushNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. On the counter: horizontal strip of 4 material swatches */}
      <section aria-labelledby="counter-heading" className="border-b-2 border-rule bg-paper py-14 sm:py-20">
        <div className="wrap">
          <p className="slug-line text-magenta-ink">04 · Touch before you print</p>
          <h2
            id="counter-heading"
            className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
          >
            On the counter
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Stop by during opening hours to handle our stock books and compare gloss, matte and rigid sign boards in real light.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <figure className="border-2 border-rule bg-sheet p-4">
              <MaterialSwatchArt kind="vinyl" />
              <figcaption className="mt-3">
                <p className="font-display text-sm text-ink">Decal sample book</p>
                <p className="mt-1 text-xs text-muted">
                  Gloss, matte, removable wall vinyl and anti-slip floor laminate stickers you can peel and test.
                </p>
              </figcaption>
            </figure>

            <figure className="border-2 border-rule bg-sheet p-4">
              <MaterialSwatchArt kind="foam" />
              <figcaption className="mt-3">
                <p className="font-display text-sm text-ink">5 mm foam board</p>
                <p className="mt-1 text-xs text-muted">
                  Rigid, feather-light indoor sign board for easels, market booths and directional arrows.
                </p>
              </figcaption>
            </figure>

            <figure className="border-2 border-rule bg-sheet p-4">
              <MaterialSwatchArt kind="aluminium" />
              <figcaption className="mt-3">
                <p className="font-display text-sm text-ink">Aluminium composite</p>
                <p className="mt-1 text-xs text-muted">
                  Weatherproof outdoor panel stock used for shopfront fascias and weighted A-frame inserts.
                </p>
              </figcaption>
            </figure>

            <figure className="border-2 border-rule bg-sheet p-4">
              <MaterialSwatchArt kind="paper" />
              <figcaption className="mt-3">
                <p className="font-display text-sm text-ink">Paper stocks</p>
                <p className="mt-1 text-xs text-muted">
                  100 lb uncoated poster text, 130 lb menu cover, 16 pt silk and 32 pt duplex card samples.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Good to know: FAQ as torn proof notes (<details>) */}
      <section aria-labelledby="faq-heading" className="wrap py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="slug-line text-cyan">05 · Counter notes</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
            >
              Good to know
            </h2>
            <p className="mt-3 text-sm text-muted">
              Common questions about deposits, proofs, colour matching, sign install and collection.
            </p>
            <div className="mt-6">
              <SiteLink href="/contact/" className="button">
                <span>Ask about your job</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {business.faq.map((entry, index) => (
              <details
                key={entry.id}
                className="group border-2 border-rule bg-sheet open:shadow-[4px_4px_0_var(--marigold)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold text-ink select-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs text-magenta-ink">0{index + 1}</span>
                    <span>{entry.question}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono-tech text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t-2 border-dashed border-rule-soft px-5 py-4 text-sm text-muted">
                  {entry.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
