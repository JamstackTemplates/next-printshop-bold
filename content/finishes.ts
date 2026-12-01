export type Discipline = 'signage' | 'decals' | 'print';

export const DISCIPLINES: readonly Discipline[] = ['signage', 'decals', 'print'] as const;

export interface Finish {
  /** Stable, URL-safe identifier referenced by products. */
  id: string;
  /** Visible finish name shown on Work's swatch book and product notes. */
  name: string;
  /** Which disciplines can take this finish. */
  appliesTo: readonly Discipline[];
  /** Concise shop-floor note explaining what the finish does. */
  note: string;
}

export const finishes: readonly Finish[] = [
  {
    id: 'gloss-laminate',
    name: 'Gloss laminate',
    appliesTo: ['decals', 'signage'],
    note: 'Deeper colour, wipes clean',
  },
  {
    id: 'matte-laminate',
    name: 'Matte laminate',
    appliesTo: ['decals', 'print', 'signage'],
    note: 'No glare under shop lights',
  },
  {
    id: 'contour-cut',
    name: 'Contour cut',
    appliesTo: ['decals'],
    note: 'Cut to the shape of your art with a 1/8 in border',
  },
  {
    id: 'grommets-hems',
    name: 'Grommets and hems',
    appliesTo: ['signage'],
    note: 'Every 24 in on banners',
  },
  {
    id: 'round-corners',
    name: 'Rounded corners',
    appliesTo: ['print', 'decals'],
    note: '1/8 in or 1/4 in radius',
  },
  {
    id: 'fold-score',
    name: 'Fold and score',
    appliesTo: ['print'],
    note: 'Half, tri or Z fold',
  },
  {
    id: 'install',
    name: 'Install',
    appliesTo: ['signage', 'decals'],
    note: 'Within the metro area, quoted per job',
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateFinishes(items: readonly Finish[] = finishes): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`finishes: "${item.id}" must be a lowercase URL-safe id`);
    }
    if (seen.has(item.id)) {
      throw new Error(`finishes: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
    if (!item.name.trim()) throw new Error(`finishes: "${item.id}" is missing a name`);
    if (!item.note.trim()) throw new Error(`finishes: "${item.id}" is missing a note`);
    if (item.appliesTo.length === 0) {
      throw new Error(`finishes: "${item.id}" must apply to at least one discipline`);
    }
    for (const discipline of item.appliesTo) {
      if (!DISCIPLINES.includes(discipline)) {
        throw new Error(`finishes: "${item.id}" has invalid discipline "${discipline}"`);
      }
    }
  }
}
