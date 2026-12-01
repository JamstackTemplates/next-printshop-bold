import { business } from '../content/business.ts';
import { products } from '../content/products.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** LocalBusiness JSON-LD derived from site config, business details and available priced products. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const workUrl = absoluteUrl('/work/');
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.day,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const makesOffer = products
    .filter(product => product.available && product.fromPrice !== null)
    .map(product => ({
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: (product.fromPrice! / 100).toFixed(2),
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Product',
        name: product.name,
        description: product.summary,
        ...(workUrl ? { url: `${workUrl}#${product.discipline}` } : {}),
      },
    }));

  const address = business.address.formatted.trim();

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: site.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(address ? { address } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(makesOffer.length > 0 ? { makesOffer } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
