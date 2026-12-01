import type { Metadata } from 'next';
import {
  BackdropMark,
  CropMarks,
  DecalMotif,
  IconArrow,
  IconPin,
  IconScissors,
  PressMotif,
  ProcessIcon,
  SignMotif,
} from '../components/art';
import { GoogleMap } from '../components/google-map';
import { Hero } from '../components/hero';
import { HoursTicket } from '../components/hours-ticket';
import { OverprintHeading } from '../components/overprint-heading';
import { SiteLink } from '../components/site-link';
import { business, headline } from '../content/business';
import { featuredProducts, formatFromPrice, formatTurnaround } from '../content/products';
import { mapDirectionsUrl } from '../lib/maps';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

function DisciplineMotif({ discipline }: { discipline: 'signage' | 'decals' | 'print' }) {
  if (discipline === 'signage') return <SignMotif className="h-16 w-16 shrink-0" />;
  if (discipline === 'decals') return <DecalMotif className="h-16 w-16 shrink-0" />;
  return <PressMotif className="h-16 w-16 shrink-0" />;
}

export default function HomePage() {
  const featured = featuredProducts();
  const hasAddress = Boolean(business.address.formatted.trim());
  const hasHours = business.hours.length > 0;

  return (
    <>
      {/* 1. Hero: proof table */}
      <Hero>
        <Hero.Kicker>Signage · Decals · Short-run print</Hero.Kicker>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>
          Bring us a logo, a sketch or a finished file. We check it, send a proof you can mark up, and print only when it is right.
        </Hero.Introduction>
        <Hero.Actions>
          <Hero.PrimaryAction>Start a quote enquiry</Hero.PrimaryAction>
          <Hero.SecondaryAction>Check artwork requirements</Hero.SecondaryAction>
        </Hero.Actions>
      </Hero>

      {/* 2. Three presses, one counter: full-bleed dark ink halftone band with staggered press-sheet tear-offs */}
      <section aria-labelledby="three-presses-heading" className="edge-torn halftone-dark py-16 text-band-dark-ink sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden print-hide">
          <BackdropMark className="-top-20 -right-24 h-[30rem] w-[30rem] text-marigold/10" />
          <span className="press-numeral absolute -bottom-6 -left-4 text-[clamp(8rem,22vw,18rem)] text-band-dark-rule/40">CMYK</span>
        </div>
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-band-dark-rule pb-5">
            <div>
              <p className="slug-line text-marigold">01 · Production floor</p>
              <h2
                id="three-presses-heading"
                className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.4rem)] leading-tight tracking-[-0.04em]"
              >
                Three presses, one counter
              </h2>
            </div>
            <p className="max-w-md text-sm text-band-dark-muted">
              Wide-format signage, plotter-cut vinyl and short-run sheet printing under one roof, proofed on the same table.
            </p>
          </div>

          {/* Horizontal rail with staggered tear-off sheets */}
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
            {/* Signage tear-off */}
            <article className="border-2 border-band-dark-rule bg-sheet p-6 text-ink shadow-[5px_5px_0_var(--marigold)] lg:col-span-5">
              <div className="flex items-start justify-between gap-4">
                <span className="slug-line bg-[#006B96] px-2 py-0.5 font-bold text-white">01 · Signage</span>
                <SignMotif className="h-20 w-24 shrink-0" />
              </div>
              <h3 className="mt-4 font-display text-xl tracking-[-0.03em]">Signage</h3>
              <p className="mt-2 text-muted">
                Shopfront fascia panels, weighted A-frames, window vinyl lettering, hemmed banners and event wayfinding boards.
              </p>
              <SiteLink href="/work/#signage" className="text-link mt-5 inline-flex items-center gap-1.5 text-sm">
                <span>See signage</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </article>

            {/* Decals tear-off (staggered down on desktop) */}
            <article className="border-2 border-band-dark-rule bg-sheet p-6 text-ink shadow-[5px_5px_0_var(--primary)] lg:col-span-3 lg:mt-10">
              <div className="flex items-start justify-between gap-3">
                <span className="slug-line bg-primary px-2 py-0.5 font-bold text-on-primary">02 · Decals</span>
                <DecalMotif className="h-18 w-20 shrink-0" />
              </div>
              <h3 className="mt-4 font-display text-xl tracking-[-0.03em]">Decals</h3>
              <p className="mt-2 text-muted">
                Laminated die-cut stickers, kiss-cut sheets and removable wall or floor graphics cut to your contour.
              </p>
              <SiteLink href="/work/#decals" className="text-link mt-5 inline-flex items-center gap-1.5 text-sm">
                <span>See decals</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </article>

            {/* Short-run print tear-off (staggered differently on desktop) */}
            <article className="border-2 border-band-dark-rule bg-sheet p-6 text-ink shadow-[5px_5px_0_var(--cyan)] lg:col-span-4 lg:mt-4">
              <div className="flex items-start justify-between gap-4">
                <span className="slug-line bg-marigold px-2 py-0.5 font-bold text-marigold-ink">03 · Print</span>
                <PressMotif className="h-20 w-24 shrink-0" />
              </div>
              <h3 className="mt-4 font-display text-xl tracking-[-0.03em]">Short-run print</h3>
              <p className="mt-2 text-muted">
                Two-colour posters, flyers, café menus, thick business cards and saddle-stitched zines in practical quantities.
              </p>
              <SiteLink href="/work/#print" className="text-link mt-5 inline-flex items-center gap-1.5 text-sm">
                <span>See short-run print</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </article>
          </div>
        </div>
      </section>

      {/* 3. From file to finished: conveyor of 4 oversized numerals with dashed cut line */}
      <section aria-labelledby="process-heading" className="edge-zigzag bg-paper py-16 sm:py-24">
        <div aria-hidden="true" className="mat-fade pointer-events-none absolute inset-0" />
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="slug-line text-magenta-ink">02 · Proof process</p>
              <h2
                id="process-heading"
                className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.4rem)] leading-tight tracking-[-0.04em] text-ink"
              >
                From file to finished
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              No blind checkout uploads. Every job passes a real person at the proofing counter before ink hits stock.
            </p>
          </div>

          <div className="relative mt-10">
            {/* Horizontal dashed cut line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 right-0 left-0 hidden items-center lg:flex"
            >
              <div className="w-full border-t-2 border-dashed border-rule" />
              <span className="ml-2 bg-paper px-1 text-magenta-ink">
                <IconScissors className="h-5 w-5" />
              </span>
            </div>

            <ol className="relative grid gap-8 border-l-2 border-dashed border-rule pl-6 lg:grid-cols-4 lg:gap-6 lg:border-l-0 lg:pl-0">
              <li className="relative">
                <div className="flex items-center gap-4 bg-paper pr-3 lg:inline-flex">
                  <span className="font-display text-4xl leading-none text-magenta-ink sm:text-5xl">01</span>
                  <ProcessIcon step="send" />
                </div>
                <h3 className="mt-4 font-display text-lg text-ink">Send</h3>
                <p className="mt-2 text-sm text-muted">
                  Tell us what you are making, the rough quantity and your deadline, or drop artwork straight at the counter.
                </p>
              </li>

              <li className="relative">
                <div className="flex items-center gap-4 bg-paper pr-3 lg:inline-flex">
                  <span className="font-display text-4xl leading-none text-cyan sm:text-5xl">02</span>
                  <ProcessIcon step="check" />
                </div>
                <h3 className="mt-4 font-display text-lg text-ink">Check</h3>
                <p className="mt-2 text-sm text-muted">
                  We inspect bleed, resolution, cut lines and colour breaks so nasty surprises are caught before plating.
                </p>
              </li>

              <li className="relative">
                <div className="flex items-center gap-4 bg-paper pr-3 lg:inline-flex">
                  <span className="font-display text-4xl leading-none text-ink sm:text-5xl">03</span>
                  <ProcessIcon step="proof" />
                </div>
                <h3 className="mt-4 font-display text-lg text-ink">Proof</h3>
                <p className="mt-2 text-sm text-muted">
                  We send a quote and a proof you can mark up. Nothing is locked in or printed until you reply to approve it.
                </p>
              </li>

              <li className="relative">
                <div className="flex items-center gap-4 bg-paper pr-3 lg:inline-flex">
                  <span className="font-display text-4xl leading-none text-magenta-ink sm:text-5xl">04</span>
                  <ProcessIcon step="print" />
                </div>
                <h3 className="mt-4 font-display text-lg text-ink">Print</h3>
                <p className="mt-2 text-sm text-muted">
                  We run, trim, laminate and pack your job for counter collection or arranged metro-area installation.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 4. Off the press this month: pinned specimen sheets */}
      <section aria-labelledby="featured-heading" className="edge-torn halftone-sheet py-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden print-hide">
          <BackdropMark className="top-10 -left-32 h-[22rem] w-[22rem] text-cyan/10" />
          <BackdropMark className="-right-20 bottom-8 h-[18rem] w-[18rem] text-magenta-ink/10" />
        </div>
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="slug-line text-cyan">03 · Specimen wall</p>
              <h2
                id="featured-heading"
                className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.4rem)] leading-tight tracking-[-0.04em] text-ink"
              >
                Off the press this month
              </h2>
            </div>
            <SiteLink href="/work/" className="button button-quiet text-sm">
              <span>See the full range</span>
              <IconArrow className="h-4 w-4" />
            </SiteLink>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {featured.map((product, index) => (
              <article
                key={product.id}
                className={`specimen-sheet ${index % 2 === 0 ? 'specimen-tilt-neg' : 'specimen-tilt-pos'}`}
              >
                <CropMarks>
                  <div className="relative border-2 border-rule bg-paper p-6 shadow-[4px_4px_0_var(--rule-soft)]">
                    {/* Pinned tape strip */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 border border-ink/40 bg-marigold/85"
                    />
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="slug-line text-muted">{product.discipline}</p>
                        <h3 className="mt-1 font-display text-lg leading-snug tracking-[-0.03em] text-ink">
                          {product.name}
                        </h3>
                      </div>
                      <DisciplineMotif discipline={product.discipline} />
                    </div>

                    <p className="mt-3 text-sm text-muted">{product.summary}</p>

                    {/* Fira Code spec block */}
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t-2 border-dashed border-rule-soft pt-3 font-mono-tech text-xs">
                      <div>
                        <dt className="text-muted">Sizes</dt>
                        <dd className="mt-0.5 font-semibold text-ink">{product.sizes.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Stock</dt>
                        <dd className="mt-0.5 font-semibold text-ink">{product.materials.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Minimum</dt>
                        <dd className="mt-0.5 font-semibold text-ink">{product.minQuantity}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Typical</dt>
                        <dd className="mt-0.5 font-semibold text-ink">{formatTurnaround(product.turnaroundDays)}</dd>
                      </div>
                    </dl>

                    {/* Marigold die-cut price sticker */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-block -rotate-1 border-2 border-ink bg-marigold px-3 py-1 font-mono-tech text-xs font-bold text-marigold-ink shadow-[2px_2px_0_var(--ink)]">
                        {formatFromPrice(product)}
                      </span>
                      <SiteLink
                        href={`/work/#${product.discipline}`}
                        className="text-link inline-flex items-center gap-1 text-sm"
                      >
                        <span>Full spec</span>
                        <IconArrow className="h-3.5 w-3.5" />
                      </SiteLink>
                    </div>
                  </div>
                </CropMarks>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Before you send a file: marigold full-bleed halftone band */}
      <section
        aria-labelledby="mistakes-heading"
        className="edge-scallop halftone-marigold py-16 text-marigold-ink sm:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden print-hide">
          <BackdropMark className="-top-24 -right-20 h-[26rem] w-[26rem] text-marigold-ink/10" />
        </div>
        <div className="wrap relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="slug-line font-bold">04 · Preflight</p>
            <div className="mt-2 flex items-baseline gap-4">
              <span aria-hidden="true" className="font-display text-[clamp(4.5rem,11vw,7.5rem)] leading-none">
                3
              </span>
              <h2
                id="mistakes-heading"
                className="font-display text-[clamp(1.4rem,3vw,2.15rem)] leading-tight tracking-[-0.04em]"
              >
                Before you send a file
              </h2>
            </div>
            <p className="mt-3 text-sm font-medium leading-relaxed">
              Most hold-ups at the proofing counter come down to three quick fixes. Check them before exporting or ask us to tidy the file up.
            </p>
            <div className="mt-6">
              <SiteLink href="/artwork/" className="button">
                <span>Read artwork requirements</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-2 border-ink bg-sheet p-6 text-ink shadow-[6px_6px_0_#1B1712] sm:p-8">
              <p className="slug-line border-b border-rule-soft pb-2 text-magenta-ink">
                Red-pen proof sheet · Common fixes
              </p>
              <ol className="mt-4 divide-y divide-dashed divide-rule-soft">
                <li className="grid gap-3 py-4 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono-tech text-xs font-bold uppercase text-magenta-ink sm:col-span-3">
                    [✕ Strike] No bleed
                  </span>
                  <div className="sm:col-span-9">
                    <p className="font-semibold text-ink">Colour stops right at the trim line.</p>
                    <p className="mt-1 text-sm text-muted">
                      Extend backgrounds 0.125 in past every edge so the guillotine never leaves a white hair along the border.
                    </p>
                  </div>
                </li>

                <li className="grid gap-3 py-4 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono-tech text-xs font-bold uppercase text-magenta-ink sm:col-span-3">
                    [∧ Caret] Low res
                  </span>
                  <div className="sm:col-span-9">
                    <p className="font-semibold text-ink">Web screenshots stretched up to poster size.</p>
                    <p className="mt-1 text-sm text-muted">
                      Export raster images at 300 ppi at final size, or 150 ppi for large banners viewed from over ten feet away.
                    </p>
                  </div>
                </li>

                <li className="grid gap-3 py-4 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono-tech text-xs font-bold uppercase text-magenta-ink sm:col-span-3">
                    [○ Circle] Live fonts
                  </span>
                  <div className="sm:col-span-9">
                    <p className="font-semibold text-ink">Missing typefaces swapping on our RIP.</p>
                    <p className="mt-1 text-sm text-muted">
                      Outline your fonts or embed them in a print-ready PDF, and put sticker cut paths on a spot layer named CutContour.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Find us: hours job ticket + address & optional map */}
      {hasAddress || hasHours ? (
        <section aria-labelledby="find-us-heading" className="edge-zigzag bg-paper py-16 sm:py-24">
          <div aria-hidden="true" className="mat-fade pointer-events-none absolute inset-0" />
          <div className="wrap relative">
            <p className="slug-line text-magenta-ink">05 · Counter & collection</p>
            <h2
              id="find-us-heading"
              className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.4rem)] leading-tight tracking-[-0.04em] text-ink"
            >
              Find us
            </h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
              {hasHours ? (
                <div className={hasAddress ? 'lg:col-span-6' : 'lg:col-span-8'}>
                  <HoursTicket />
                </div>
              ) : null}

              {hasAddress ? (
                <div className={hasHours ? 'lg:col-span-6' : 'lg:col-span-8'}>
                  <div className="border-2 border-rule bg-sheet p-6">
                    <div className="flex items-start gap-2.5">
                      <IconPin className="mt-1 h-5 w-5 shrink-0 text-magenta-ink" />
                      <div>
                        <p className="font-mono-tech text-sm font-bold text-ink">{business.address.formatted}</p>
                        <p className="mt-2 text-muted">
                          Find us on Grand Boulevard, a short walk south of Union Station.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <a
                        href={mapDirectionsUrl(business.mapQuery || business.address.formatted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link inline-flex items-center gap-1.5 text-sm"
                      >
                        <span>Get directions</span>
                        <IconArrow className="h-4 w-4" />
                      </a>
                      <SiteLink href="/shop/" className="text-link text-sm">
                        Counter details & turnaround
                      </SiteLink>
                    </div>

                    {business.mapQuery ? (
                      <div className="mt-5 overflow-hidden border-2 border-rule">
                        <GoogleMap address={business.mapQuery} title="Counter location map" />
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. Closing band: primary magenta halftone */}
      <section aria-labelledby="closing-heading" className="edge-torn press-group halftone-magenta py-16 text-on-primary sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden print-hide">
          <BackdropMark className="-top-16 right-[8%] h-[24rem] w-[24rem] text-on-primary/10" />
        </div>
        <div className="wrap relative grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="slug-line text-on-primary/85">06 · Quote enquiry</p>
            <OverprintHeading
              as="h2"
              id="closing-heading"
              className="mt-3 text-[clamp(1.5rem,3.6vw,2.65rem)] text-on-primary"
            >
              Got a deadline? Tell us the date in your enquiry.
            </OverprintHeading>
            <p className="mt-4 max-w-xl text-on-primary/90">
              Send your rough spec, quantity and date. We will reply with a clear quote, press timing and a proof before anything goes to press.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <SiteLink href="/contact/" className="button button-inverted press-trigger">
              <span>Start a quote enquiry</span>
              <IconArrow className="h-4 w-4" />
            </SiteLink>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
