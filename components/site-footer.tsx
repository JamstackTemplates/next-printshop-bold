import { business } from '../content/business';
import { groupHours } from '../lib/hours';
import { site } from '../lib/site';
import { ColorBar, CropMarks, RegistrationMark } from './art';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const hasAddress = Boolean(business.address.formatted.trim());
  const groupedHours = groupHours(business.hours);
  const hasVisit = hasAddress || groupedHours.length > 0;

  return (
    <footer className="halftone-dark border-t-2 border-band-dark-rule text-band-dark-ink">
      <div className="bg-sheet text-ink">
        <div className="wrap">
          <ColorBar className="border-t-0" />
        </div>
      </div>

      <div className="wrap py-12 sm:py-16">
        <CropMarks markColor="border-band-dark-rule">
          <div className="border-2 border-band-dark-rule bg-band-dark-sheet/95 p-6 sm:p-10">
            <div className={`grid gap-8 ${hasVisit ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {/* Visit column */}
              {hasVisit ? (
                <div>
                  <p className="slug-line text-marigold">01 · Visit</p>
                  {hasAddress ? (
                    <p className="mt-3 text-sm leading-relaxed text-band-dark-ink">
                      {business.address.formatted}
                    </p>
                  ) : null}
                  {groupedHours.length > 0 ? (
                    <dl className="mt-4 space-y-1.5 text-sm text-band-dark-muted">
                      {groupedHours.map(row => (
                        <div key={row.label} className="flex justify-between gap-3">
                          <dt>{row.label}</dt>
                          <dd className="font-mono-tech text-xs text-band-dark-ink">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              ) : null}

              {/* Contact column */}
              <div>
                <p className="slug-line text-marigold">{hasVisit ? '02 · Contact' : '01 · Contact'}</p>
                <p className="mt-3 text-sm">
                  <a
                    className="font-mono-tech text-band-dark-ink underline decoration-marigold decoration-2 underline-offset-4 hover:text-marigold"
                    href={`mailto:${business.email}`}
                  >
                    {business.email}
                  </a>
                </p>
                {business.phone ? (
                  <p className="mt-2 text-sm">
                    <a
                      className="font-mono-tech text-band-dark-muted underline underline-offset-4 hover:text-band-dark-ink"
                      href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                    >
                      {business.phone}
                    </a>
                  </p>
                ) : null}
                <p className="mt-4">
                  <SiteLink
                    href="/contact/"
                    className="inline-flex items-center gap-2 border-2 border-marigold bg-marigold px-3.5 py-2 text-sm font-bold text-marigold-ink no-underline hover:bg-sheet hover:text-ink"
                  >
                    Start a quote enquiry
                  </SiteLink>
                </p>
              </div>

              {/* Pages column */}
              <div>
                <p className="slug-line text-marigold">{hasVisit ? '03 · Pages' : '02 · Pages'}</p>
                <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
                  <li>
                    <SiteLink href="/" className="text-band-dark-muted hover:text-band-dark-ink">
                      Home
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/work/" className="text-band-dark-muted hover:text-band-dark-ink">
                      Work
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/artwork/" className="text-band-dark-muted hover:text-band-dark-ink">
                      Artwork
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/shop/" className="text-band-dark-muted hover:text-band-dark-ink">
                      Shop
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/contact/" className="text-band-dark-muted hover:text-band-dark-ink">
                      Contact
                    </SiteLink>
                  </li>
                </ul>
              </div>
            </div>

            {/* Job-ticket bottom slug line */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-band-dark-rule pt-5 text-xs text-band-dark-muted">
              <div className="flex items-center gap-2.5">
                <RegistrationMark className="h-4 w-4 text-marigold" />
                <span className="font-mono-tech uppercase tracking-wider text-band-dark-ink">
                  Job ticket · {site.name}
                </span>
              </div>
              <span title="Made with love by jamstacks.net">
                with <span role="img" aria-label="love">❤️</span>{' '}
                <a
                  className="text-band-dark-ink underline decoration-marigold underline-offset-4 hover:text-marigold"
                  href="https://jamstacks.net"
                >
                  jamstacks.net
                </a>
              </span>
            </div>
          </div>
        </CropMarks>
      </div>
    </footer>
  );
}
