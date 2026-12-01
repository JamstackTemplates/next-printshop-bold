import { ColorBar, CropMarks, IconArrow, MisprintArt } from '../components/art';
import { OverprintHeading } from '../components/overprint-heading';
import { SiteLink } from '../components/site-link';
import { site } from '../lib/site';

export default function NotFound() {
  return (
    <section className="wrap py-12 sm:py-20">
      <CropMarks>
        <div className="border-2 border-rule bg-sheet p-6 sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-soft pb-3">
            <span className="slug-line text-magenta-ink">Error 404 · Sheet spoilt</span>
            <span className="slug-line text-muted">{site.name}</span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <OverprintHeading
                as="h1"
                misprint
                className="text-[clamp(1.75rem,4.5vw,3.1rem)] text-ink"
              >
                This sheet didn’t make it to press.
              </OverprintHeading>
              <p className="mt-5 max-w-lg text-lg text-muted">
                The page may have moved, or the link has a typo.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <SiteLink href="/" className="button">
                  <span>Back to Home</span>
                  <IconArrow className="h-4 w-4" />
                </SiteLink>
                <SiteLink href="/work/" className="button button-quiet">
                  See Work
                </SiteLink>
                <SiteLink href="/contact/" className="button button-quiet">
                  Start a quote enquiry
                </SiteLink>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <MisprintArt />
            </div>
          </div>

          <div className="mt-10">
            <ColorBar />
          </div>
        </div>
      </CropMarks>
    </section>
  );
}
