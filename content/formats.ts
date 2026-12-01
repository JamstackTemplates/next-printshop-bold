export type FormatAcceptance = 'preferred' | 'accepted' | 'needs-work';

export const FORMAT_ACCEPTANCES: readonly FormatAcceptance[] = ['preferred', 'accepted', 'needs-work'] as const;

export interface FileFormat {
  /** Stable, URL-safe identifier. */
  id: string;
  /** Extension shown on the folder tab. */
  extension: string;
  /** Human-readable format name. */
  label: string;
  /** What this format works best for, or why it needs artwork help. */
  bestFor: string;
  /** Acceptance tier controlling tab colour and status badge. */
  accepted: FormatAcceptance;
}

export const fileFormats: readonly FileFormat[] = [
  {
    id: 'pdf',
    extension: '.PDF',
    label: 'PDF',
    bestFor: 'Best all-round format for signs, decals and short-run print (PDF/X-4).',
    accepted: 'preferred',
  },
  {
    id: 'ai',
    extension: '.AI',
    label: 'Illustrator',
    bestFor: 'Logos, CutContour decal layers and plotter-cut window vinyl.',
    accepted: 'accepted',
  },
  {
    id: 'eps',
    extension: '.EPS',
    label: 'EPS',
    bestFor: 'Vector emblems, single-colour marks and sign layouts.',
    accepted: 'accepted',
  },
  {
    id: 'svg',
    extension: '.SVG',
    label: 'SVG',
    bestFor: 'Simple vector artwork and cut shapes with fonts outlined.',
    accepted: 'accepted',
  },
  {
    id: 'tif',
    extension: '.TIF',
    label: 'TIFF',
    bestFor: 'Uncompressed high-resolution posters and large-format panels.',
    accepted: 'accepted',
  },
  {
    id: 'png',
    extension: '.PNG',
    label: 'PNG at size',
    bestFor: 'Transparent sticker art exported at 300 ppi at final print size.',
    accepted: 'accepted',
  },
  {
    id: 'jpg',
    extension: '.JPG',
    label: 'JPEG at size',
    bestFor: 'Compression artefacts show on text; send only at full 300 ppi size.',
    accepted: 'needs-work',
  },
  {
    id: 'docx',
    extension: '.DOCX',
    label: 'Word or slides',
    bestFor: 'We rebuild these as part of artwork help',
    accepted: 'needs-work',
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateFormats(items: readonly FileFormat[] = fileFormats): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`formats: "${item.id}" must be a lowercase URL-safe id`);
    }
    if (seen.has(item.id)) {
      throw new Error(`formats: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
    if (!item.extension.trim()) throw new Error(`formats: "${item.id}" is missing an extension`);
    if (!item.label.trim()) throw new Error(`formats: "${item.id}" is missing a label`);
    if (!item.bestFor.trim()) throw new Error(`formats: "${item.id}" is missing bestFor`);
    if (!FORMAT_ACCEPTANCES.includes(item.accepted)) {
      throw new Error(`formats: "${item.id}" has invalid accepted value "${item.accepted}"`);
    }
  }
}
