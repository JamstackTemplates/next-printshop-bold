import { DISCIPLINES, finishes, type Discipline } from './finishes.ts';

export type PriceUnit = 'each' | 'per 100' | 'per sq ft' | 'per set';

export const PRICE_UNITS: readonly PriceUnit[] = ['each', 'per 100', 'per sq ft', 'per set'] as const;

export interface Product {
  /** Stable, URL-safe identifier. */
  id: string;
  /** Product name printed on the Work price list and Home specimen sheets. */
  name: string;
  /** Product group on the Work page. */
  discipline: Discipline;
  /** One specific sentence describing the item. */
  summary: string;
  /** Standard sizes in inches (or feet where noted). */
  sizes: readonly string[];
  /** Stocks or substrates available for this product. */
  materials: readonly string[];
  /** Minimum order quantity (integer >= 1). */
  minQuantity: number;
  /** Typical working days from proof sign-off: [min, max] where min <= max. */
  turnaroundDays: readonly [number, number];
  /** Guide "from" price in USD cents (positive integer), or null for quote-only items. */
  fromPrice: number | null;
  /** Unit paired with fromPrice; ignored when fromPrice is null. */
  priceUnit: PriceUnit;
  /** Set false to strike through an item and exclude it from structured-data offers. */
  available: boolean;
  /** Optional short note shown when available is false (e.g. "Booking again from spring"). */
  availabilityNote?: string;
  /** Exactly four available products should be featured for Home's "Off the press this month". */
  featured: boolean;
  /** Finish IDs referencing content/finishes.ts. */
  finishes: readonly string[];
}

export const products: readonly Product[] = [
  // Signage
  {
    id: 'aframe-sidewalk-sign',
    name: 'A-frame sidewalk sign',
    discipline: 'signage',
    summary: 'Double-sided and weighted for a windy kerb, with panels you can reprint when the offer changes.',
    sizes: ['24×36 in'],
    materials: ['Aluminium composite panels', 'Steel frame'],
    minQuantity: 1,
    turnaroundDays: [4, 6],
    fromPrice: 18900,
    priceUnit: 'each',
    available: true,
    featured: true,
    finishes: ['matte-laminate', 'gloss-laminate', 'install'],
  },
  {
    id: 'window-vinyl-lettering',
    name: 'Window vinyl lettering',
    discipline: 'signage',
    summary: 'Crisp plotter-cut cast vinyl for hours, names and glass graphics, weeded and pre-masked for clean application.',
    sizes: ['Up to 48×96 in'],
    materials: ['Cut cast vinyl'],
    minQuantity: 1,
    turnaroundDays: [3, 5],
    fromPrice: 1200,
    priceUnit: 'per sq ft',
    available: true,
    featured: false,
    finishes: ['matte-laminate', 'gloss-laminate', 'install'],
  },
  {
    id: 'shopfront-fascia-panel',
    name: 'Shopfront fascia panel',
    discipline: 'signage',
    summary: 'Rigid architectural fascia signage laminated against UV fade and cut to fit your lintel or bracket.',
    sizes: ['Made to measure'],
    materials: ['Aluminium composite', 'Laminated print'],
    minQuantity: 1,
    turnaroundDays: [8, 12],
    fromPrice: null,
    priceUnit: 'each',
    available: true,
    featured: false,
    finishes: ['matte-laminate', 'gloss-laminate', 'install'],
  },
  {
    id: 'vinyl-banner',
    name: 'Vinyl banner',
    discipline: 'signage',
    summary: 'Heavy scrim vinyl hemmed flat on all four sides so it hangs taut across railings, stages and stalls.',
    sizes: ['2×4 ft to 4×10 ft'],
    materials: ['13 oz vinyl', 'Hemmed with grommets'],
    minQuantity: 1,
    turnaroundDays: [2, 4],
    fromPrice: 750,
    priceUnit: 'per sq ft',
    available: true,
    featured: true,
    finishes: ['grommets-hems', 'matte-laminate', 'gloss-laminate', 'install'],
  },
  {
    id: 'foamboard-wayfinding',
    name: 'Wayfinding and event boards',
    discipline: 'signage',
    summary: 'Lightweight rigid boards for easel stands, market booths, directional arrows and one-weekend exhibitions.',
    sizes: ['18×24 in', '24×36 in'],
    materials: ['5 mm foam board'],
    minQuantity: 2,
    turnaroundDays: [2, 3],
    fromPrice: 3400,
    priceUnit: 'each',
    available: true,
    featured: false,
    finishes: ['matte-laminate', 'gloss-laminate'],
  },

  // Decals & stickers
  {
    id: 'die-cut-stickers',
    name: 'Die-cut stickers',
    discipline: 'decals',
    summary: 'Weatherproof vinyl stickers cut cleanly through the backing to follow your artwork’s outline.',
    sizes: ['2×2 in', '3×3 in', '4×4 in'],
    materials: ['Gloss or matte vinyl', 'Laminated'],
    minQuantity: 100,
    turnaroundDays: [4, 6],
    fromPrice: 6800,
    priceUnit: 'per 100',
    available: true,
    featured: true,
    finishes: ['contour-cut', 'gloss-laminate', 'matte-laminate'],
  },
  {
    id: 'kiss-cut-sheets',
    name: 'Kiss-cut sticker sheets',
    discipline: 'decals',
    summary: 'Multiple peel-off designs laid onto one backing sheet with room around the border for branding or instructions.',
    sizes: ['4×6 in', '8.5×11 in'],
    materials: ['Matte vinyl'],
    minQuantity: 25,
    turnaroundDays: [4, 6],
    fromPrice: 320,
    priceUnit: 'each',
    available: true,
    featured: false,
    finishes: ['contour-cut', 'gloss-laminate', 'matte-laminate'],
  },
  {
    id: 'wall-floor-decals',
    name: 'Wall and floor decals',
    discipline: 'decals',
    summary: 'Low-tack interior wall graphics and textured slip-rated floor markers that lift cleanly when the campaign ends.',
    sizes: ['Up to 48×48 in'],
    materials: ['Removable wall vinyl', 'Anti-slip floor laminate'],
    minQuantity: 1,
    turnaroundDays: [4, 7],
    fromPrice: 1400,
    priceUnit: 'per sq ft',
    available: true,
    featured: false,
    finishes: ['contour-cut', 'matte-laminate', 'install'],
  },
  {
    id: 'vehicle-door-decals',
    name: 'Vehicle door decals',
    discipline: 'decals',
    summary: 'Matched left-and-right van door graphics in outdoor cast vinyl built to handle washes and sun.',
    sizes: ['Up to 24×18 in'],
    materials: ['Cast vinyl, cut or printed'],
    minQuantity: 2,
    turnaroundDays: [5, 7],
    fromPrice: 9500,
    priceUnit: 'per set',
    available: false,
    availabilityNote: 'Booking again from spring',
    featured: false,
    finishes: ['contour-cut', 'gloss-laminate', 'matte-laminate', 'install'],
  },

  // Short-run print
  {
    id: 'riso-posters',
    name: 'Two-colour posters',
    discipline: 'print',
    summary: 'Rich spot-colour gig and event posters with crisp overprint texture on toothy uncoated stock.',
    sizes: ['11×17 in', '12×18 in'],
    materials: ['100 lb uncoated text'],
    minQuantity: 25,
    turnaroundDays: [3, 5],
    fromPrice: 4800,
    priceUnit: 'per 100',
    available: true,
    featured: true,
    finishes: [],
  },
  {
    id: 'flyers-postcards',
    name: 'Flyers and postcards',
    discipline: 'print',
    summary: 'Counter stacks, gig handbills and mailer cards trimmed square with tight colour registration.',
    sizes: ['4×6 in', '5×7 in', '8.5×11 in'],
    materials: ['100 lb gloss', '130 lb uncoated'],
    minQuantity: 50,
    turnaroundDays: [2, 4],
    fromPrice: 3900,
    priceUnit: 'per 100',
    available: true,
    featured: false,
    finishes: ['round-corners', 'fold-score'],
  },
  {
    id: 'menus-price-lists',
    name: 'Menus and price lists',
    discipline: 'print',
    summary: 'Scored and folded café menus or counter price sheets tough enough for daily table handling.',
    sizes: ['8.5×11 in', '11×17 in', 'Tabloid fold'],
    materials: ['130 lb uncoated cover', 'Optional laminate'],
    minQuantity: 25,
    turnaroundDays: [3, 5],
    fromPrice: 8500,
    priceUnit: 'per 100',
    available: true,
    featured: false,
    finishes: ['fold-score', 'matte-laminate'],
  },
  {
    id: 'business-cards',
    name: 'Business cards',
    discipline: 'print',
    summary: 'Thick uncoated or silk-coated cards with sharp type and optional coloured core duplexing.',
    sizes: ['3.5×2 in'],
    materials: ['16 pt silk', '32 pt duplex'],
    minQuantity: 100,
    turnaroundDays: [3, 5],
    fromPrice: 4200,
    priceUnit: 'per 100',
    available: true,
    featured: false,
    finishes: ['round-corners'],
  },
  {
    id: 'zines-booklets',
    name: 'Zines and booklets',
    discipline: 'print',
    summary: 'Saddle-stitched event programs, lookbooks and small-press zines folded, stapled and face-trimmed in house.',
    sizes: ['5.5×8.5 in', '8.5×11 in'],
    materials: ['70 lb text', 'Saddle-stitched'],
    minQuantity: 25,
    turnaroundDays: [5, 8],
    fromPrice: null,
    priceUnit: 'per 100',
    available: true,
    featured: false,
    finishes: ['fold-score'],
  },
];

export function formatFromPrice(product: Pick<Product, 'fromPrice' | 'priceUnit'>): string {
  if (product.fromPrice === null) return 'Quote only';
  const dollars = (product.fromPrice / 100).toFixed(2);
  return `From $${dollars} ${product.priceUnit}`;
}

export function formatTurnaround(days: readonly [number, number]): string {
  const [min, max] = days;
  return min === max ? `${min} working days` : `${min}–${max} working days`;
}

export function featuredProducts(items: readonly Product[] = products): Product[] {
  return items.filter(item => item.available && item.featured);
}

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateProducts(
  items: readonly Product[] = products,
  finishList = finishes,
): void {
  const seen = new Set<string>();
  const finishIds = new Set(finishList.map(item => item.id));

  for (const item of items) {
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`products: "${item.id}" must be a lowercase URL-safe id`);
    }
    if (seen.has(item.id)) {
      throw new Error(`products: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
    if (!item.name.trim()) throw new Error(`products: "${item.id}" is missing a name`);
    if (!DISCIPLINES.includes(item.discipline)) {
      throw new Error(`products: "${item.id}" has invalid discipline "${item.discipline}"`);
    }
    if (!item.summary.trim()) throw new Error(`products: "${item.id}" is missing a summary`);
    if (item.sizes.length === 0) throw new Error(`products: "${item.id}" must list at least one size`);
    if (item.materials.length === 0) throw new Error(`products: "${item.id}" must list at least one material`);
    if (!Number.isInteger(item.minQuantity) || item.minQuantity < 1) {
      throw new Error(`products: "${item.id}" minQuantity must be an integer >= 1`);
    }
    const [minDays, maxDays] = item.turnaroundDays;
    if (!Number.isInteger(minDays) || !Number.isInteger(maxDays) || minDays < 1 || minDays > maxDays) {
      throw new Error(`products: "${item.id}" turnaroundDays [${minDays}, ${maxDays}] must be integers >= 1 with min <= max`);
    }
    if (item.fromPrice !== null && (!Number.isInteger(item.fromPrice) || item.fromPrice <= 0)) {
      throw new Error(`products: "${item.id}" fromPrice must be a positive integer number of USD cents or null`);
    }
    if (!PRICE_UNITS.includes(item.priceUnit)) {
      throw new Error(`products: "${item.id}" has invalid priceUnit "${item.priceUnit}"`);
    }
    if (!item.available && item.featured) {
      throw new Error(`products: "${item.id}" is unavailable and cannot be featured`);
    }
    for (const finishId of item.finishes) {
      if (!finishIds.has(finishId)) {
        throw new Error(`products: "${item.id}" references unknown finish "${finishId}"`);
      }
    }
  }

  const featured = items.filter(item => item.available && item.featured);
  if (featured.length !== 4) {
    const names = featured.map(item => item.id).join(', ') || 'none';
    const delta = featured.length > 4
      ? `remove ${featured.length - 4} featured flag(s) from [${names}]`
      : `mark ${4 - featured.length} more available product(s) featured (currently [${names}])`;
    throw new Error(`products: expected exactly 4 featured available products, found ${featured.length} — ${delta}`);
  }
}
