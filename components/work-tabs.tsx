'use client';

import { useEffect, useState } from 'react';

const TABS = [
  { id: 'signage', label: 'Signage', swatch: 'bg-[#006B96] text-white' },
  { id: 'decals', label: 'Decals & stickers', swatch: 'bg-primary text-on-primary' },
  { id: 'print', label: 'Short-run print', swatch: 'bg-marigold text-marigold-ink' },
  { id: 'finishes', label: 'Finishing options', swatch: 'bg-sheet text-ink' },
] as const;

/**
 * Sticky discipline tab strip styled as colour-bar swatches.
 * Plain anchor links work without JavaScript; IntersectionObserver highlights the current section.
 */
export function WorkTabs() {
  const [active, setActive] = useState<string>('signage');

  useEffect(() => {
    const sections = TABS.map(tab => document.getElementById(tab.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Product sections"
      className="sticky top-[6.6rem] z-20 border-y-2 border-rule bg-paper/95 backdrop-blur-xs print-hide"
    >
      <div className="wrap flex flex-wrap items-center gap-2 py-2.5">
        {TABS.map(tab => {
          const isActive = active === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              aria-current={isActive ? 'location' : undefined}
              className={`border-2 border-ink px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider no-underline transition-transform hover:-translate-y-0.5 ${tab.swatch} ${
                isActive ? 'shadow-[3px_3px_0_var(--ink)]' : 'opacity-85 hover:opacity-100'
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
