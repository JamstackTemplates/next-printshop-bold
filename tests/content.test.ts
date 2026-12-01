import assert from 'node:assert/strict';
import { test } from 'node:test';
import { artworkRequirements, validateArtworkRequirements } from '../content/artwork.ts';
import { business, headline } from '../content/business.ts';
import { finishes, validateFinishes } from '../content/finishes.ts';
import { fileFormats, validateFormats } from '../content/formats.ts';
import {
  featuredProducts,
  formatFromPrice,
  formatTurnaround,
  products,
  validateProducts,
} from '../content/products.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields', () => {
  assert.ok(headline.trim(), 'headline: required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.largeFileNote.trim(), 'business.enquiries.largeFileNote: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 4, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
  assert.equal(business.faq.length, 5, 'business.faq: expected 5 FAQ entries');
  for (const item of business.faq) {
    assert.ok(item.id.trim() && item.question.trim() && item.answer.trim(), `business.faq: incomplete entry ${item.id}`);
  }
});

test('finishes collection is valid and failures name the item', () => {
  assert.doesNotThrow(() => validateFinishes(finishes));
  assert.throws(
    () => validateFinishes([...finishes, { ...finishes[0] }]),
    new RegExp(finishes[0].id),
  );
  assert.throws(
    () => validateFinishes([{ ...finishes[0], note: '' }]),
    new RegExp(finishes[0].id),
  );
});

test('products collection is valid, enforces 4 featured items and formats prices', () => {
  assert.doesNotThrow(() => validateProducts(products, finishes));
  assert.equal(featuredProducts(products).length, 4);

  // Price formatting
  assert.equal(formatFromPrice({ fromPrice: 18900, priceUnit: 'each' }), 'From $189.00 each');
  assert.equal(formatFromPrice({ fromPrice: 6800, priceUnit: 'per 100' }), 'From $68.00 per 100');
  assert.equal(formatFromPrice({ fromPrice: null, priceUnit: 'each' }), 'Quote only');
  assert.equal(formatTurnaround([4, 6]), '4–6 working days');

  // Negative validations name the offending item
  assert.throws(
    () => validateProducts(products.map(item => item.id === 'vinyl-banner' ? { ...item, minQuantity: 0 } : item)),
    /vinyl-banner/,
  );
  assert.throws(
    () => validateProducts(products.map(item => item.id === 'vinyl-banner' ? { ...item, turnaroundDays: [5, 2] as const } : item)),
    /vinyl-banner/,
  );
  assert.throws(
    () => validateProducts(products.map(item => item.id === 'vinyl-banner' ? { ...item, fromPrice: -100 } : item)),
    /vinyl-banner/,
  );
  assert.throws(
    () => validateProducts(products.map(item => item.id === 'vinyl-banner' ? { ...item, finishes: ['missing-finish'] } : item)),
    /vinyl-banner/,
  );
  const oneFeatured = products.find(item => item.available && item.featured)!;
  const oneUnfeatured = products.find(item => item.available && !item.featured)!;
  assert.throws(
    () => validateProducts(products.map(item => item.id === oneFeatured.id ? { ...item, featured: false } : item)),
    /expected exactly 4 featured/,
  );
  assert.throws(
    () => validateProducts(products.map(item => item.id === oneUnfeatured.id ? { ...item, featured: true } : item)),
    new RegExp(oneUnfeatured.id),
  );
});

test('artwork requirements and file formats are valid and failures name the item', () => {
  assert.doesNotThrow(() => validateArtworkRequirements(artworkRequirements));
  assert.throws(
    () => validateArtworkRequirements(artworkRequirements.map(item => item.id === 'bleed-eighth' ? { ...item, detail: '' } : item)),
    /bleed-eighth/,
  );

  assert.doesNotThrow(() => validateFormats(fileFormats));
  assert.throws(
    () => validateFormats(fileFormats.map(item => item.id === 'pdf' ? { ...item, label: '' } : item)),
    /pdf/,
  );
});

test('structured data is LocalBusiness with only available priced products in makesOffer', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'LocalBusiness');
  assert.equal(schema.email, business.email);
  if (business.phone) {
    assert.equal(schema.telephone, business.phone);
  } else {
    assert.equal(schema.telephone, undefined);
  }
  assert.equal(schema.address, business.address.formatted.trim() || undefined);
  assert.equal(
    Boolean(schema.openingHoursSpecification),
    business.hours.some(entry => entry.opens && entry.closes),
  );

  const offerNames = (schema.makesOffer ?? []).map(offer => offer.itemOffered.name);
  assert.ok(offerNames.includes('A-frame sidewalk sign'));
  assert.ok(offerNames.includes('Die-cut stickers'));
  assert.ok(!offerNames.includes('Vehicle door decals'), 'unavailable products must be excluded from makesOffer');
  assert.ok(!offerNames.includes('Shopfront fascia panel'), 'quote-only products must be excluded from makesOffer');
  assert.ok(!offerNames.includes('Zines and booklets'), 'quote-only products must be excluded from makesOffer');
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
