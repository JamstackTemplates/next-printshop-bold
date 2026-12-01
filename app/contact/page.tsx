import type { Metadata } from 'next';
import {
  CropMarks,
  IconMail,
  IconPhone,
  IconPin,
} from '../../components/art';
import { CopyEmail } from '../../components/copy-email';
import { HoursTicket } from '../../components/hours-ticket';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const hasAddress = Boolean(business.address.formatted.trim());

  return (
    <>
      <PageHead slug="Sheet 05 · Contact · Quote enquiry" title={business.enquiries.title}>
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="wrap grid gap-10 pt-4 pb-16 lg:grid-cols-12 lg:items-start">
        {/* Left: hosted Jamstacks support form or visible email fallback */}
        <section aria-label="Quote enquiry form" className="lg:col-span-7">
          <CropMarks>
            <div className="border-2 border-rule bg-sheet p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-rule pb-3">
                <span className="slug-line font-bold text-ink">Enquiry sheet</span>
                <span className="slug-line text-magenta-ink">Reply with quote & proof</span>
              </div>

              {hosted ? (
                <JamstacksSupportForm
                  siteId={site.jamstacksSite}
                  embedUrl={site.jamstacksEmbedUrl}
                  email={business.email}
                />
              ) : (
                <div className="space-y-4">
                  <h2 className="font-display text-xl tracking-[-0.03em] text-ink">
                    Email your job details directly
                  </h2>
                  <p className="text-muted">
                    The web enquiry form is not connected on this preview. Write to the counter email alongside with the details from the checklist — we reply with a quote and a proof before anything goes to press.
                  </p>
                  <p className="pt-1">
                    <a
                      className="button"
                      href={`mailto:${business.email}`}
                    >
                      <IconMail className="h-4 w-4" />
                      <span>{business.email}</span>
                    </a>
                  </p>
                </div>
              )}

              <p className="mt-6 border-t-2 border-dashed border-rule-soft pt-4 font-mono-tech text-xs text-muted">
                {business.enquiries.largeFileNote}
              </p>
            </div>
          </CropMarks>
        </section>

        {/* Right: job-ticket message checklist + direct contact details + hours */}
        <aside aria-label="Message checklist and contact details" className="space-y-6 lg:col-span-5">
          <div className="border-2 border-rule bg-sheet p-6">
            <p className="slug-line text-magenta-ink">Job ticket · Message prompts</p>
            <h2 className="mt-2 font-display text-lg tracking-[-0.03em] text-ink">
              What to put in your message
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {business.enquiries.usefulToInclude.map(tip => (
                <li key={tip} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 whitespace-nowrap font-mono-tech text-xs font-bold text-magenta-ink"
                  >
                    [ ]
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-rule bg-sheet p-6">
            <p className="slug-line text-cyan">Counter desk</p>
            <h2 className="mt-2 font-display text-lg tracking-[-0.03em] text-ink">
              Direct contact
            </h2>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <IconMail className="h-4 w-4 shrink-0 text-magenta-ink" />
                <a className="text-link font-mono-tech text-sm wrap-anywhere" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <CopyEmail email={business.email} />
              </div>

              {business.phone ? (
                <p className="flex items-center gap-2.5 pt-1">
                  <IconPhone className="h-4 w-4 shrink-0 text-magenta-ink" />
                  <a
                    className="text-link font-mono-tech text-sm"
                    href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                  >
                    {business.phone}
                  </a>
                </p>
              ) : null}

              {hasAddress ? (
                <p className="flex items-start gap-2.5 pt-1 text-sm text-muted">
                  <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-magenta-ink" />
                  <span>{business.address.formatted}</span>
                </p>
              ) : null}
            </div>
          </div>

          <HoursTicket heading="Counter hours" showNotes={false} />
        </aside>
      </div>
    </>
  );
}
