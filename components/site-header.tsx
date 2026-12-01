'use client';

import { usePathname } from 'next/navigation';
import { DarkModeToggle } from 'jamstacks';
import { route } from '../lib/paths';
import { site } from '../lib/site';
import { RegistrationMark } from './art';
import { SiteLink } from './site-link';

const ROUTE_SLUGS: Record<string, string> = {
  '/': 'Sheet 01 · Home',
  '/work/': 'Sheet 02 · Work',
  '/artwork/': 'Sheet 03 · Artwork',
  '/shop/': 'Sheet 04 · Shop',
  '/contact/': 'Sheet 05 · Contact',
};

const NAV_ITEMS = [
  { href: '/work/', label: 'Work' },
  { href: '/artwork/', label: 'Artwork' },
  { href: '/shop/', label: 'Shop' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const current = route(pathname || '/');
  const slug = ROUTE_SLUGS[current] ?? 'Sheet 00 · Misprint';

  return (
    <header className="sticky top-0 z-30 border-b-2 border-rule bg-sheet/95 backdrop-blur-xs">
      {/* Press-sheet slug line */}
      <div className="border-b border-rule-soft bg-paper/90">
        <div className="wrap flex items-center justify-between gap-4 py-1.5">
          <span className="slug-line text-muted">{slug}</span>
          <div className="flex items-center gap-1.5 print-hide" aria-hidden="true">
            <span className="h-2.5 w-4 border border-rule bg-[#0095CE]" />
            <span className="h-2.5 w-4 border border-rule bg-[#C8186C]" />
            <span className="h-2.5 w-4 border border-rule bg-[#F4A51C]" />
            <span className="h-2.5 w-4 border border-rule bg-[#1B1712]" />
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="wrap flex min-h-18 items-center justify-between gap-3 py-2.5">
        <SiteLink
          href="/"
          className="group flex min-w-0 max-w-[13.5rem] items-center gap-2 text-ink no-underline hover:no-underline sm:max-w-[20rem] lg:max-w-[26rem]"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-ink bg-marigold text-marigold-ink transition-transform group-hover:rotate-45 sm:h-8 sm:w-8">
            <RegistrationMark className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="font-display text-[clamp(0.62rem,1.4vw,1rem)] leading-[1.15] tracking-[-0.04em] text-ink">
            {site.name}
          </span>
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map(item => (
            <SiteLink
              key={item.href}
              href={item.href}
              markCurrent="page"
              className="font-semibold text-ink no-underline decoration-primary decoration-[3px] underline-offset-4 hover:underline"
            >
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href="/contact/" className="button min-h-10 px-3.5 py-2 text-sm">
            Start a quote
          </SiteLink>
          <DarkModeToggle />
        </nav>

        {/* Compact mobile bar: quote CTA + zero-JS <details> menu */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <SiteLink href="/contact/" className="button min-h-10 px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm">
            Start a quote
          </SiteLink>
          <details className="relative">
            <summary className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 border-2 border-rule bg-paper px-2.5 py-1.5 font-mono-tech text-xs font-bold uppercase text-ink select-none [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 mt-2 w-56 border-2 border-rule bg-sheet p-4 shadow-[4px_4px_0_var(--ink)]"
            >
              <ul className="space-y-2">
                <li>
                  <SiteLink
                    href="/"
                    markCurrent="page"
                    className="block py-1 font-semibold text-ink no-underline hover:underline"
                  >
                    Home
                  </SiteLink>
                </li>
                {NAV_ITEMS.map(item => (
                  <li key={item.href}>
                    <SiteLink
                      href={item.href}
                      markCurrent="page"
                      className="block py-1 font-semibold text-ink no-underline hover:underline"
                    >
                      {item.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-rule-soft pt-3">
                <span className="slug-line text-muted">Theme</span>
                <DarkModeToggle />
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
