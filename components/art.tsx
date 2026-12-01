import type { ReactNode } from 'react';
import { asset } from '../lib/paths';

/** Small crosshair registration target used in wordmark, colour bars and crop marks. */
export function RegistrationMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M12 1v6M12 17v6M1 12h6M17 12h6" />
    </svg>
  );
}

/** CMYK + marigold press colour bar with 50% tints and registration targets. */
export function ColorBar({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-2 border-y border-rule py-1.5 print-hide ${className}`}
      aria-hidden="true"
    >
      <RegistrationMark className="h-4 w-4 shrink-0 text-ink" />
      <div className="grid h-3 flex-1 grid-cols-10 border border-rule">
        <span className="bg-[#0095CE]" />
        <span className="bg-[#0095CE]/50" />
        <span className="bg-[#C8186C]" />
        <span className="bg-[#C8186C]/50" />
        <span className="bg-[#F4A51C]" />
        <span className="bg-[#F4A51C]/50" />
        <span className="bg-[#1B1712]" />
        <span className="bg-[#1B1712]/50" />
        <span className="bg-[#F4A51C]" />
        <span className="bg-[#006B96]" />
      </div>
      <RegistrationMark className="h-4 w-4 shrink-0 text-ink" />
    </div>
  );
}

/** Corner trim and crop marks framing a press sheet or specimen. */
export function CropMarks({
  children,
  className = '',
  markColor = 'border-rule',
}: {
  children: ReactNode;
  className?: string;
  markColor?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t-2 border-l-2 ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-t-2 border-r-2 ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 ${markColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 ${markColor}`}
      />
      {children}
    </div>
  );
}

const HERO_ALT =
  'Overhead view of a print-shop proofing table: a freshly pulled risograph press sheet with overprinted cyan and magenta circles on a marigold block, fanned two-colour posters, a sheet of die-cut vinyl stickers, a printer’s loupe, an unrolled marigold vinyl roll, a blank shopfront sign panel, a squeegee, a craft knife, a steel ruler and an ink swatch fan';

/**
 * Hero plate: photographic proof-table flat lay with a light (cream paper) and dark (night press room)
 * twin that follow both the system preference and the manual theme toggle. The images contain no
 * business-specific text; the live site name is overlaid in HTML on the job ticket.
 */
export function HeroPlate({ siteName, className = '' }: { siteName: string; className?: string }) {
  return (
    <figure className={`hero-plate ${className}`}>
      <img
        src={asset('/hero-proof-table-light.jpg')}
        alt={HERO_ALT}
        width={1152}
        height={928}
        fetchPriority="high"
        decoding="async"
        className="hero-img hero-img-light"
      />
      <img
        src={asset('/hero-proof-table-dark.jpg')}
        alt={HERO_ALT}
        width={1152}
        height={928}
        fetchPriority="high"
        decoding="async"
        className="hero-img hero-img-dark"
      />

      {/* Registration targets pinned to the plate like a press sheet */}
      <RegistrationMark className="hero-plate__reg absolute top-5 right-6 hidden h-7 w-7 text-ink lg:block" />
      <RegistrationMark className="hero-plate__reg absolute right-6 bottom-24 hidden h-7 w-7 text-ink lg:block" />

      {/* Blank job ticket carrying the live site name */}
      <figcaption className="hero-ticket absolute right-3 bottom-5 z-10 max-w-[min(13rem,calc(100%-1.5rem))] rotate-1 border-2 border-ink bg-sheet px-2.5 py-1.5 text-ink shadow-[4px_4px_0_var(--ink)] sm:max-w-[19rem] lg:right-auto lg:bottom-28 lg:left-[14%] lg:-rotate-2 lg:px-3.5 lg:py-2.5">
        <span className="hidden items-center justify-between gap-4 border-b border-rule-soft pb-1 sm:flex">
          <span className="slug-line text-[0.62rem] text-muted">Job ticket · Proof table</span>
          <span className="slug-line text-[0.62rem] text-magenta-ink">CMYK+M</span>
        </span>
        <span className="block font-mono-tech text-[0.68rem] font-bold sm:mt-1.5 sm:text-xs leading-snug break-words">{siteName}</span>
      </figcaption>
    </figure>
  );
}

/** Oversized faint registration target used as a background decoration behind sections. */
export function BackdropMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`pointer-events-none absolute print-hide ${className}`}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="100" cy="100" r="62" strokeWidth="3" />
      <circle cx="100" cy="100" r="34" strokeWidth="3" />
      <circle cx="100" cy="100" r="9" fill="currentColor" stroke="none" />
      <path d="M100 0v200M0 100h200" strokeWidth="3" />
    </svg>
  );
}

/** Discipline motif 1: hanging blade sign on a steel bracket with generic "SIGNS". */
export function SignMotif({ className = 'h-28 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      {/* Wall mount & bracket */}
      <rect x="8" y="14" width="10" height="62" fill="var(--ink)" />
      <path d="M18 22h104v8H18z" fill="var(--ink)" />
      <path d="M18 52L48 26" stroke="var(--ink)" strokeWidth="4" />
      {/* Rings */}
      <circle cx="44" cy="36" r="4" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="104" cy="36" r="4" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      {/* Offset cyan shadow */}
      <rect x="34" y="45" width="90" height="58" rx="4" fill="var(--cyan)" opacity="0.45" />
      {/* Blade sign body */}
      <rect x="28" y="40" width="90" height="58" rx="4" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
      <rect x="36" y="48" width="74" height="42" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2" />
      <text
        x="73"
        y="75"
        textAnchor="middle"
        fill="#1B1712"
        fontFamily="monospace"
        fontWeight="700"
        fontSize="18"
        letterSpacing="2"
      >
        SIGNS
      </text>
    </svg>
  );
}

/** Discipline motif 2: half-peeled vinyl decal with curled corner. */
export function DecalMotif({ className = 'h-28 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      {/* Backing sheet */}
      <rect x="14" y="14" width="112" height="92" rx="4" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="6 4" />
      {/* Offset magenta shadow */}
      <circle cx="74" cy="64" r="38" fill="var(--primary)" opacity="0.35" />
      {/* Die-cut sticker with peeled corner */}
      <path
        d="M70 22a38 38 0 1 0 38 38H78a8 8 0 0 1-8-8V22z"
        fill="var(--primary)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      {/* Star inside sticker */}
      <polygon
        points="58,42 63,54 76,55 66,63 69,76 58,69 47,76 50,63 40,55 53,54"
        fill="var(--marigold)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      {/* Curled peel */}
      <path
        d="M70 22c18 2 36 20 38 38-12-4-24-4-34 2 4-12 2-26-4-40z"
        fill="var(--sheet)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** Discipline motif 3: fanned sheets emerging from an offset press roller. */
export function PressMotif({ className = 'h-28 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      {/* Press roller */}
      <rect x="12" y="16" width="116" height="24" rx="12" fill="var(--ink)" />
      <rect x="22" y="22" width="96" height="5" rx="2.5" fill="var(--marigold)" />
      {/* Back sheet */}
      <g transform="rotate(-7 70 64)">
        <rect x="28" y="34" width="84" height="68" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="2.5" />
      </g>
      {/* Middle sheet */}
      <g transform="rotate(5 70 64)">
        <rect x="28" y="36" width="84" height="68" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2.5" />
      </g>
      {/* Front sheet */}
      <rect x="28" y="40" width="84" height="68" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="54" cy="68" r="14" fill="var(--primary)" opacity="0.8" />
      <circle cx="68" cy="72" r="14" fill="var(--cyan)" opacity="0.7" />
      <line x1="88" y1="58" x2="102" y2="58" stroke="var(--ink)" strokeWidth="3" />
      <line x1="88" y1="68" x2="102" y2="68" stroke="var(--ink)" strokeWidth="3" />
      <line x1="40" y1="96" x2="100" y2="96" stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** 48px process step icons in the same 2px spot-colour line style. */
export function ProcessIcon({ step }: { step: 'send' | 'check' | 'proof' | 'print' }) {
  if (step === 'send') {
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <rect x="6" y="12" width="36" height="26" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M6 12l18 14 18-14" fill="none" stroke="var(--ink)" strokeWidth="2.2" />
        <polygon points="30,6 42,6 42,18" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2" />
      </svg>
    );
  }
  if (step === 'check') {
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <circle cx="21" cy="21" r="13" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
        <circle cx="18" cy="19" r="4" fill="var(--cyan)" opacity="0.8" />
        <circle cx="24" cy="22" r="4" fill="var(--primary)" opacity="0.8" />
        <path d="M31 31l11 11" stroke="var(--ink)" strokeWidth="4" strokeLinecap="square" />
      </svg>
    );
  }
  if (step === 'proof') {
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <rect x="8" y="6" width="30" height="36" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
        <line x1="14" y1="15" x2="32" y2="15" stroke="var(--ink)" strokeWidth="2" />
        <line x1="14" y1="22" x2="28" y2="22" stroke="var(--ink)" strokeWidth="2" />
        <path d="M15 31l6 6 15-15" fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="square" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <rect x="6" y="10" width="36" height="14" rx="7" fill="var(--ink)" />
      <rect x="12" y="14" width="24" height="3" fill="var(--marigold)" />
      <rect x="12" y="24" width="24" height="18" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
      <rect x="16" y="30" width="16" height="6" fill="var(--cyan)" />
    </svg>
  );
}

/**
 * Annotated bleed, trim and safe-area diagram on a cutting mat.
 * All labels are live HTML captions positioned over the SVG, never SVG text.
 */
export function BleedDiagram() {
  return (
    <div className="cutting-mat-grid relative border-2 border-rule p-5 sm:p-8">
      <div className="relative mx-auto max-w-2xl">
        <svg
          viewBox="0 0 600 360"
          className="block h-auto w-full"
          role="img"
          aria-label="Diagram showing the outer 0.125 inch bleed zone, the solid trim line and the inner dashed safe area"
        >
          <defs>
            <pattern id="bleed-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="10" height="10" fill="var(--marigold)" opacity="0.32" />
              <line x1="0" y1="0" x2="0" y2="10" stroke="var(--marigold)" strokeWidth="4" />
            </pattern>
          </defs>
          {/* Crop marks outside trim */}
          <g stroke="var(--ink)" strokeWidth="2">
            <path d="M64 18v28M18 64h28" />
            <path d="M536 18v28M554 64h28" />
            <path d="M64 314v28M18 296h28" />
            <path d="M536 314v28M554 296h28" />
          </g>
          {/* Outer bleed box */}
          <rect x="44" y="44" width="512" height="272" fill="url(#bleed-hatch)" stroke="var(--ink)" strokeWidth="2" />
          {/* Trim box */}
          <rect x="64" y="64" width="472" height="232" fill="var(--sheet)" stroke="var(--primary)" strokeWidth="2.5" />
          {/* Safe area */}
          <rect
            x="96"
            y="96"
            width="408"
            height="168"
            fill="var(--paper)"
            stroke="var(--cyan)"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />
          {/* Abstract layout blocks inside safe area */}
          <circle cx="176" cy="180" r="44" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2" />
          <rect x="248" y="142" width="212" height="20" fill="var(--ink)" />
          <rect x="248" y="176" width="164" height="12" fill="var(--muted)" />
          <rect x="248" y="198" width="132" height="12" fill="var(--muted)" />
        </svg>

        {/* Live HTML caption badges */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="border-2 border-ink bg-marigold px-3 py-2 text-marigold-ink">
            <p className="slug-line font-bold">Bleed · 0.125 in</p>
            <p className="mt-0.5 text-sm">Extend backgrounds past the trim edge so no white sliver appears after cutting.</p>
          </div>
          <div className="border-2 border-primary bg-sheet px-3 py-2 text-ink">
            <p className="slug-line font-bold text-magenta-ink">Trim line</p>
            <p className="mt-0.5 text-sm text-muted">The finished size of your sign, sticker or printed sheet.</p>
          </div>
          <div className="border-2 border-cyan bg-sheet px-3 py-2 text-ink">
            <p className="slug-line font-bold text-cyan">Safe area</p>
            <p className="mt-0.5 text-sm text-muted">Keep text and logos 0.125 in inside trim (0.5 in on signs).</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Material swatch illustrations for Shop's "On the counter" section. */
export function MaterialSwatchArt({ kind }: { kind: 'vinyl' | 'foam' | 'aluminium' | 'paper' }) {
  if (kind === 'vinyl') {
    return (
      <svg viewBox="0 0 160 96" className="h-24 w-full" aria-hidden="true">
        <rect x="8" y="10" width="144" height="76" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M116 10h36v36L116 10z" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="34" cy="34" r="8" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2" />
        <line x1="22" y1="68" x2="108" y2="68" stroke="var(--on-primary)" strokeWidth="2.5" opacity="0.6" />
      </svg>
    );
  }
  if (kind === 'foam') {
    return (
      <svg viewBox="0 0 160 96" className="h-24 w-full" aria-hidden="true">
        <polygon points="10,20 144,12 152,24 18,32" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
        <rect x="10" y="20" width="134" height="62" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" />
        <polygon points="144,20 152,24 152,86 144,82" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M24 44h74M24 58h52" stroke="var(--ink)" strokeWidth="3" />
      </svg>
    );
  }
  if (kind === 'aluminium') {
    return (
      <svg viewBox="0 0 160 96" className="h-24 w-full" aria-hidden="true">
        <rect x="10" y="12" width="140" height="72" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M10 34h140M10 56h140" stroke="var(--rule-soft)" strokeWidth="2" />
        <rect x="10" y="76" width="140" height="8" fill="var(--ink)" />
        <circle cx="24" cy="24" r="3.5" fill="var(--ink)" />
        <circle cx="136" cy="24" r="3.5" fill="var(--ink)" />
        <circle cx="24" cy="66" r="3.5" fill="var(--ink)" />
        <circle cx="136" cy="66" r="3.5" fill="var(--ink)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 96" className="h-24 w-full" aria-hidden="true">
      <rect x="12" y="10" width="122" height="58" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="2.2" />
      <rect x="20" y="20" width="122" height="58" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.2" />
      <rect x="28" y="30" width="122" height="58" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
      <line x1="42" y1="52" x2="122" y2="52" stroke="var(--ink)" strokeWidth="2.5" />
      <line x1="42" y1="64" x2="98" y2="64" stroke="var(--primary)" strokeWidth="2.5" />
    </svg>
  );
}

/** 404 jammed & crumpled misprint emerging from a press roller. */
export function MisprintArt({ className = 'h-auto w-full max-w-md' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      className={className}
      role="img"
      aria-label="Illustration of a jammed, off-register misprinted press sheet emerging from a roller"
    >
      {/* Roller */}
      <rect x="24" y="20" width="372" height="36" rx="18" fill="var(--ink)" />
      <rect x="44" y="30" width="332" height="6" rx="3" fill="var(--marigold)" />
      {/* Crumpled sheet */}
      <polygon
        points="68,52 350,52 368,140 318,224 234,204 166,242 94,208 50,136"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {/* Crease lines */}
      <path d="M166 52l22 72-22 118M276 52l-34 78 76 94" stroke="var(--rule-soft)" strokeWidth="2" fill="none" />
      {/* Wildly off-register ink shapes */}
      <circle cx="154" cy="126" r="34" fill="#0095CE" opacity="0.72" />
      <circle cx="182" cy="144" r="34" fill="#C8186C" opacity="0.7" />
      <circle cx="164" cy="136" r="34" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      <rect x="228" y="92" width="84" height="58" transform="rotate(9 270 120)" fill="#F4A51C" opacity="0.82" />
      <rect x="220" y="102" width="84" height="58" transform="rotate(-6 260 130)" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      {/* Torn crop mark & stray ink drops */}
      <path d="M74 188l18 14M82 212l12-20" stroke="var(--primary)" strokeWidth="3" />
      <circle cx="386" cy="196" r="7" fill="var(--primary)" />
      <circle cx="372" cy="218" r="4" fill="var(--cyan)" />
      <circle cx="42" cy="212" r="5" fill="var(--marigold)" />
    </svg>
  );
}

/** Small 2px line utility icons. */
export function IconPhone({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function IconMail({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export function IconPin({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function IconClock({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconScissors({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="6" cy="7" r="3" />
      <circle cx="6" cy="17" r="3" />
      <path d="M8.6 8.5L20 17M8.6 15.5L20 7" />
    </svg>
  );
}

export function IconArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconCheck({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
