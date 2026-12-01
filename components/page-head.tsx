import type { ReactNode } from 'react';
import { BackdropMark, ColorBar, CropMarks } from './art';
import { OverprintHeading } from './overprint-heading';

/** Inner page press-sheet header: crop-marked sheet, overprint heading, intro, mono slug-line strip and colour bar. */
export function PageHead({
  slug,
  title,
  children,
  id,
}: {
  slug: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <header className="relative isolate overflow-x-clip">
      <div aria-hidden="true" className="mat-fade pointer-events-none absolute inset-0 -z-10" />
      <BackdropMark className="-top-16 -right-20 -z-10 h-[22rem] w-[22rem] text-magenta-ink/10" />
      <div className="wrap pt-8 pb-6 sm:pt-12 sm:pb-8">
        <CropMarks>
          <div className="border-2 border-rule bg-sheet p-6 shadow-[6px_6px_0_var(--marigold)] sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <OverprintHeading
                  as="h1"
                  id={id}
                  className="text-[clamp(1.85rem,4.6vw,3.35rem)] text-ink"
                >
                  {title}
                </OverprintHeading>
                {children ? (
                  <div className="mt-4 max-w-2xl text-[clamp(1.02rem,1.4vw,1.16rem)] text-muted">
                    {children}
                  </div>
                ) : null}
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="slug-line inline-block border border-rule bg-paper px-3 py-1.5 text-ink">
                  {slug}
                </p>
              </div>
            </div>
          </div>
        </CropMarks>
        <div className="mt-5">
          <ColorBar />
        </div>
      </div>
    </header>
  );
}
