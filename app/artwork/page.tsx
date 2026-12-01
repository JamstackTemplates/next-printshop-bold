import type { Metadata } from 'next';
import {
  BleedDiagram,
  ColorBar,
  CropMarks,
  IconArrow,
  IconCheck,
  PressMotif,
} from '../../components/art';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { artworkRequirements, REQUIREMENT_GROUPS } from '../../content/artwork';
import { fileFormats } from '../../content/formats';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Artwork',
  description: 'Preflight artwork requirements, bleed and safe area guide, accepted file formats and artwork setup help.',
  alternates: { canonical: absoluteUrl('/artwork/') },
};

const FORMAT_STYLES = {
  preferred: {
    tab: 'bg-marigold text-marigold-ink border-ink',
    badge: 'Preferred',
  },
  accepted: {
    tab: 'bg-sheet text-ink border-rule',
    badge: 'Accepted',
  },
  'needs-work': {
    tab: 'bg-paper text-muted border-rule-soft',
    badge: 'Needs work',
  },
} as const;

export default function ArtworkPage() {
  return (
    <>
      <PageHead slug="Sheet 03 · Artwork · Preflight" title="Artwork">
        <p>
          Set your file up once and it sails through preflight. Every job is still checked by hand and proofed before press.
        </p>
      </PageHead>

      {/* 1. The press checklist: preflight report */}
      <section aria-labelledby="checklist-heading" className="wrap py-8 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="slug-line text-magenta-ink">01 · Preflight report</p>
            <h2
              id="checklist-heading"
              className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
            >
              The press checklist
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span className="border border-primary bg-primary px-2 py-0.5 font-bold text-on-primary">MUST</span>
            <span className="text-muted">Needed before press</span>
            <span className="border border-cyan bg-cyan/15 px-2 py-0.5 font-bold text-cyan">TIP</span>
            <span className="text-muted">Recommended</span>
          </div>
        </div>

        <CropMarks>
          <div className="border-2 border-rule bg-sheet p-5 sm:p-8">
            <div className="space-y-8">
              {REQUIREMENT_GROUPS.map((group, groupIndex) => {
                const items = artworkRequirements.filter(item => item.group === group.id);
                return (
                  <div key={group.id}>
                    {groupIndex > 0 ? <ColorBar className="mb-8" /> : null}
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-3">
                        <h3 className="slug-line inline-block border-2 border-rule bg-paper px-3 py-1 font-bold text-ink">
                          {group.label}
                        </h3>
                      </div>

                      <ul className="space-y-4 lg:col-span-9">
                        {items.map(req => (
                          <li
                            key={req.id}
                            className="flex items-start gap-3.5 border-b border-dashed border-rule-soft pb-4 last:border-b-0 last:pb-0"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-rule bg-paper text-magenta-ink"
                            >
                              <IconCheck className="h-3.5 w-3.5" />
                            </span>
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`font-mono-tech text-[0.7rem] font-bold uppercase px-1.5 py-0.5 ${
                                    req.severity === 'must'
                                      ? 'bg-primary text-on-primary'
                                      : 'border border-cyan text-cyan'
                                  }`}
                                >
                                  {req.severity === 'must' ? 'MUST' : 'TIP'}
                                </span>
                                <span className="font-bold text-ink">{req.title}</span>
                                <span className="font-mono-tech text-[0.7rem] uppercase text-muted">
                                  · {req.appliesTo.join(', ')}
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-muted">{req.detail}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CropMarks>
      </section>

      {/* 2. Bleed and safe area, explained */}
      <section aria-labelledby="bleed-heading" className="border-y-2 border-rule bg-paper py-12 sm:py-16">
        <div className="wrap">
          <p className="slug-line text-cyan">02 · Cutting mat</p>
          <h2
            id="bleed-heading"
            className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
          >
            Bleed and safe area, explained
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Every sheet shifts a fraction of a millimetre under the guillotine. Giving your art a 0.125 in bleed and keeping text inside the safe area guarantees clean edges.
          </p>

          <div className="mt-8">
            <BleedDiagram />
          </div>
        </div>
      </section>

      {/* 3. Formats we accept: row of folder tabs */}
      <section aria-labelledby="formats-heading" className="halftone-sheet border-b-2 border-rule py-12 sm:py-16">
        <div className="wrap">
          <p className="slug-line text-magenta-ink">03 · File drawer</p>
          <h2
            id="formats-heading"
            className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
          >
            Formats we accept
          </h2>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fileFormats.map(format => {
              const style = FORMAT_STYLES[format.accepted];
              return (
                <li key={format.id} className="flex flex-col">
                  {/* Folder tab top */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-block border-2 border-b-0 px-3 py-1 font-display text-sm tracking-[-0.03em] ${style.tab}`}
                    >
                      {format.extension}
                    </span>
                    <span className="slug-line text-[0.68rem] text-muted">{style.badge}</span>
                  </div>
                  {/* Folder body */}
                  <div className="flex-1 border-2 border-rule bg-paper p-4">
                    <h3 className="font-bold text-ink">{format.label}</h3>
                    <p className="mt-1.5 text-sm text-muted">{format.bestFor}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. No file yet? Asymmetric split with PressMotif */}
      <section aria-labelledby="help-heading" className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <div className="border-2 border-rule bg-marigold p-6 text-marigold-ink shadow-[5px_5px_0_var(--ink)]">
              <PressMotif className="mx-auto h-32 w-36" />
              <p className="slug-line mt-4 text-center font-bold">Artwork help · Quoted per job</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="slug-line text-magenta-ink">04 · Prepress desk</p>
            <h2
              id="help-heading"
              className="mt-2 font-display text-[clamp(1.45rem,3.4vw,2.3rem)] leading-tight tracking-[-0.04em] text-ink"
            >
              No file yet?
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              You do not need a finished print-ready PDF to start a quote enquiry. Bring a sketch, a rough slide deck or an old logo and we can prepare it for press.
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              <li className="border-2 border-rule bg-sheet p-4">
                <p className="font-mono-tech text-xs font-bold uppercase text-magenta-ink">Setup</p>
                <p className="mt-1.5 text-sm text-muted">
                  Typesetting signs, menus, cards and simple layouts from your text and logo.
                </p>
              </li>
              <li className="border-2 border-rule bg-sheet p-4">
                <p className="font-mono-tech text-xs font-bold uppercase text-cyan">Tidy-up</p>
                <p className="mt-1.5 text-sm text-muted">
                  Adding bleed, converting colours, outlining type and building CutContour decal paths.
                </p>
              </li>
              <li className="border-2 border-rule bg-sheet p-4">
                <p className="font-mono-tech text-xs font-bold uppercase text-ink">Redraw</p>
                <p className="mt-1.5 text-sm text-muted">
                  Tracing low-resolution logos or hand-drawn marks into crisp print-ready vectors.
                </p>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted">
              All artwork help is quoted clearly up front and sent as a proof for your sign-off before printing.
            </p>
            <div className="mt-6">
              <SiteLink href="/contact/" className="button">
                <span>Send your files with a quote enquiry</span>
                <IconArrow className="h-4 w-4" />
              </SiteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
