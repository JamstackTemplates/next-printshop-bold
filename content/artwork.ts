import { DISCIPLINES, type Discipline } from './finishes.ts';

export type RequirementGroup = 'file' | 'colour' | 'size' | 'cut' | 'type';
export type RequirementSeverity = 'must' | 'recommended';

export const REQUIREMENT_GROUPS: readonly { id: RequirementGroup; label: string }[] = [
  { id: 'file', label: '01 · File' },
  { id: 'colour', label: '02 · Colour' },
  { id: 'size', label: '03 · Size & bleed' },
  { id: 'cut', label: '04 · Cut lines' },
  { id: 'type', label: '05 · Type' },
] as const;

export const SEVERITIES: readonly RequirementSeverity[] = ['must', 'recommended'] as const;

export interface ArtworkRequirement {
  /** Stable, URL-safe identifier. */
  id: string;
  /** Checklist group on the Artwork page. */
  group: RequirementGroup;
  /** Short preflight heading. */
  title: string;
  /** Practical requirement detail. */
  detail: string;
  /** Which disciplines this rule applies to. */
  appliesTo: readonly Discipline[];
  /** 'must' shows a magenta MUST tag; 'recommended' shows a cyan TIP tag. */
  severity: RequirementSeverity;
}

export const artworkRequirements: readonly ArtworkRequirement[] = [
  {
    id: 'pdf-preferred',
    group: 'file',
    title: 'Print-ready PDF',
    detail: 'Send print-ready PDF (PDF/X-4 preferred).',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'must',
  },
  {
    id: 'resolution-300',
    group: 'file',
    title: 'Image resolution',
    detail: 'Raster images at 300 ppi at final size; 150 ppi is fine for banners viewed from over 10 ft.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'must',
  },
  {
    id: 'cmyk-mode',
    group: 'colour',
    title: 'CMYK colour mode',
    detail: 'Set documents in CMYK; RGB files are converted and colours may shift.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'recommended',
  },
  {
    id: 'pantone-match',
    group: 'colour',
    title: 'Spot colour callouts',
    detail: 'Name any Pantone spot colours you need matched.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'recommended',
  },
  {
    id: 'rich-black',
    group: 'colour',
    title: 'Rich black vs pure K',
    detail: 'Use rich black (C60 M40 Y40 K100) for large black areas, pure K for small text.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'recommended',
  },
  {
    id: 'bleed-eighth',
    group: 'size',
    title: 'Full-bleed margin',
    detail: 'Add 0.125 in bleed on every edge that prints to the trim.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'must',
  },
  {
    id: 'safe-area',
    group: 'size',
    title: 'Safe area inset',
    detail: 'Keep text and logos 0.125 in inside the trim (0.5 in on signs).',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'must',
  },
  {
    id: 'vector-cut-lines',
    group: 'cut',
    title: 'CutContour layer',
    detail: 'Decals need a vector cut line on its own layer named "CutContour", set as a spot colour.',
    appliesTo: ['decals'],
    severity: 'must',
  },
  {
    id: 'min-line-weight',
    group: 'cut',
    title: 'Minimum cut stroke',
    detail: 'Cut vinyl lettering needs strokes of at least 0.04 in.',
    appliesTo: ['signage', 'decals'],
    severity: 'recommended',
  },
  {
    id: 'outline-fonts',
    group: 'type',
    title: 'Outline or embed fonts',
    detail: 'Outline fonts or embed them in the PDF.',
    appliesTo: ['signage', 'decals', 'print'],
    severity: 'must',
  },
  {
    id: 'min-type-size',
    group: 'type',
    title: 'Readable type scale',
    detail: '6 pt minimum for print, and keep sign lettering readable from the expected viewing distance (1 in of letter height per 10 ft).',
    appliesTo: ['signage', 'print'],
    severity: 'recommended',
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_GROUPS = new Set<RequirementGroup>(REQUIREMENT_GROUPS.map(item => item.id));

export function validateArtworkRequirements(items: readonly ArtworkRequirement[] = artworkRequirements): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`artwork: "${item.id}" must be a lowercase URL-safe id`);
    }
    if (seen.has(item.id)) {
      throw new Error(`artwork: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
    if (!VALID_GROUPS.has(item.group)) {
      throw new Error(`artwork: "${item.id}" has invalid group "${item.group}"`);
    }
    if (!item.title.trim()) throw new Error(`artwork: "${item.id}" is missing a title`);
    if (!item.detail.trim()) throw new Error(`artwork: "${item.id}" is missing detail`);
    if (!SEVERITIES.includes(item.severity)) {
      throw new Error(`artwork: "${item.id}" has invalid severity "${item.severity}"`);
    }
    if (item.appliesTo.length === 0) {
      throw new Error(`artwork: "${item.id}" must apply to at least one discipline`);
    }
    for (const discipline of item.appliesTo) {
      if (!DISCIPLINES.includes(discipline)) {
        throw new Error(`artwork: "${item.id}" has invalid discipline "${discipline}"`);
      }
    }
  }
}
