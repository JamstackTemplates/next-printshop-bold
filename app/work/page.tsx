import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import {
  CropMarks,
  DecalMotif,
  IconArrow,
  PressMotif,
  SignMotif,
} from '../../components/art';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { WorkTabs } from '../../components/work-tabs';
import { finishes, type Discipline } from '../../content/finishes';
import { formatFromPrice, formatTurnaround, products, type Product } from '../../content/products';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Full range of signage, vinyl decals and short-run print with sizes, stocks, minimums, typical turnaround and guide prices.',
  alternates: { canonical: absoluteUrl('/work/') },
};

const FINISH_MAP = new Map(finishes.map(item => [item.id, item.name]));

function DisciplineSection({
  id,
  slug,
  title,
  intro,
  badgeClass,
  motif,
  motifRight = false,
  items,
}: {
  id: Discipline;
  slug: string;
  title: string;
  intro: string;
  badgeClass: string;
  motif: ReactNode;
  motifRight?: boolean;
  items: readonly Product[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-36 border-b-2 border-rule py-12 sm:py-16">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Discipline motif & heading column */}
        <div className={`lg:col-span-4 ${motifRight ? 'lg:order-2' : ''}`}>
          <div className="border-2 border-rule bg-sheet p-6">
            <span className={`slug-line inline-block px-2.5 py-1 font-bold ${badgeClass}`}>{slug}</span>
            <div className="my-5">{motif}</div>
            <h2
              id={`${id}-heading`}
              className="font-display text-[clamp(1.4rem,2.8vw,2rem)] leading-tight tracking-[-0.04em] text-ink"
            >
              {title}
            </h2>
            <p className="mt-3 text-sm text-muted">{intro}</p>
          </div>
        </div>

        {/* Job-ticket price list column */}
        <div className={`lg:col-span-8 ${motifRight ? 'lg:order-1' : ''}`}>
          <CropMarks>
            <div className="border-2 border-rule bg-sheet">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-rule bg-paper px-5 py-3">
                <span className="slug-line font-bold text-ink">Job-ticket price guide</span>
                <span className="slug-line text-muted">Confirmed by quote</span>
              </div>

              <div>
                {items.map((product, index) => {
                  const unavailable = !product.available;
                  return (
                    <article
                      key={product.id}
                      className={`p-5 sm:p-6 ${index > 0 ? 'ticket-perf' : ''} ${
                        unavailable ? 'bg-paper/70 opacity-85' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className={`font-display text-base leading-snug tracking-[-0.03em] text-ink sm:text-lg ${
                              unavailable ? 'line-through decoration-primary decoration-2' : ''
                            }`}
                          >
                            {product.name}
                          </h3>
                          {unavailable && product.availabilityNote ? (
                            <span className="slug-line border border-primary bg-primary/10 px-2 py-0.5 font-bold text-magenta-ink">
                              {product.availabilityNote}
                            </span>
                          ) : null}
                        </div>

                        <span
                          className={`inline-block border-2 px-2.5 py-0.5 font-mono-tech text-xs font-bold ${
                            unavailable
                              ? 'border-rule-soft bg-paper text-muted line-through'
                              : product.fromPrice === null
                                ? 'border-rule bg-paper text-ink'
                                : 'border-ink bg-marigold text-marigold-ink'
                          }`}
                        >
                          {formatFromPrice(product)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-muted">{product.summary}</p>

                      {/* Fira Code spec columns */}
                      <dl className="mt-4 grid gap-3 font-mono-tech text-xs sm:grid-cols-4">
                        <div>
                          <dt className="text-muted">Sizes</dt>
                          <dd className="mt-0.5 font-semibold text-ink">{product.sizes.join(', ')}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">Materials</dt>
                          <dd className="mt-0.5 font-semibold text-ink">{product.materials.join(', ')}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">Min qty</dt>
                          <dd className="mt-0.5 font-semibold text-ink">{product.minQuantity}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">Turnaround</dt>
                          <dd className="mt-0.5 font-semibold text-ink">{formatTurnaround(product.turnaroundDays)}</dd>
                        </div>
                      </dl>

                      {product.finishes.length > 0 ? (
                        <p className="mt-3 font-mono-tech text-[0.72rem] text-muted">
                          Finishes:{' '}
                          <span className="text-ink">
                            {product.finishes.map(fid => FINISH_MAP.get(fid) ?? fid).join(' · ')}
                          </span>
                        </p>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>
          </CropMarks>
        </div>
      </div>
    </section>
  );
}

export default function WorkPage() {
  const signage = products.filter(item => item.discipline === 'signage');
  const decals = products.filter(item => item.discipline === 'decals');
  const print = products.filter(item => item.discipline === 'print');

  const swatchAccents = [
    'border-t-8 border-t-[#0095CE]',
    'border-t-8 border-t-primary',
    'border-t-8 border-t-marigold',
    'border-t-8 border-t-ink',
  ];

  return (
    <>
      <PageHead slug="Sheet 02 · Work · 4 colour + marigold" title="Work">
        <p>
          Everything we run in house, grouped by press. Sizes, stocks, minimums and guide prices are starting points — every job is confirmed by quote and proof.
        </p>
      </PageHead>

      <WorkTabs />

      <DisciplineSection
        id="signage"
        slug="01 · Signage"
        title="Signage"
        intro="Built for weather, glass and busy pavements. Rigid panels, weighted A-frames, cut window vinyl and hemmed banners."
        badgeClass="bg-[#006B96] text-white"
        motif={<SignMotif className="h-28 w-32" />}
        items={signage}
      />

      <DisciplineSection
        id="decals"
        slug="02 · Decals"
        title="Decals & stickers"
        intro="Contour-cut and laminated vinyl stickers, kiss-cut sheets and surface-safe wall or floor graphics."
        badgeClass="bg-primary text-on-primary"
        motif={<DecalMotif className="h-28 w-32" />}
        motifRight
        items={decals}
      />

      <DisciplineSection
        id="print"
        slug="03 · Short-run print"
        title="Short-run print"
        intro="Practical quantities of posters, flyers, café menus, thick business cards and saddle-stitched zines."
        badgeClass="bg-marigold text-marigold-ink"
        motif={<PressMotif className="h-28 w-32" />}
        items={print}
      />

      {/* Finishing options: swatch chips fanned on a ring */}
      <section id="finishes" aria-labelledby="finishes-heading" className="scroll-mt-36 halftone-sheet border-b-2 border-rule py-14 sm:py-20">
        <div className="wrap">
          <p className="slug-line text-magenta-ink">04 · Swatch book</p>
          <h2
            id="finishes-heading"
            className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
          >
            Finishing options
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Laminates, cuts, folds and local install that can be added to matching jobs. Ask for swatch chips at the counter.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {finishes.map((finish, index) => (
              <li
                key={finish.id}
                className={`relative border-2 border-rule bg-paper p-5 shadow-[3px_3px_0_var(--rule-soft)] ${
                  swatchAccents[index % swatchAccents.length]
                }`}
              >
                {/* Swatch ring punch hole */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 h-4 w-4 rounded-full border-2 border-rule bg-sheet"
                />
                <p className="slug-line text-muted">{finish.appliesTo.join(' · ')}</p>
                <h3 className="mt-2 font-display text-base text-ink">{finish.name}</h3>
                <p className="mt-2 text-sm text-muted">{finish.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing quote guide note */}
      <section className="wrap py-12 sm:py-16">
        <CropMarks>
          <div className="flex flex-wrap items-center justify-between gap-6 border-2 border-rule bg-sheet p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="slug-line text-magenta-ink">Pricing & proof note</p>
              <p className="mt-2 text-base font-semibold text-ink">
                Every price on this sheet is a guide confirmed by quote.
              </p>
              <p className="mt-1 text-sm text-muted">
                Final pricing depends on stock, ink coverage, finishing and deadline. We confirm the exact quote and send a proof before printing anything.
              </p>
            </div>
            <SiteLink href="/contact/" className="button">
              <span>Start a quote enquiry</span>
              <IconArrow className="h-4 w-4" />
            </SiteLink>
          </div>
        </CropMarks>
      </section>
    </>
  );
}
