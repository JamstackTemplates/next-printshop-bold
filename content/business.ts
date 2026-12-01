import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export const headline: string = "Signs, decals and short runs, printed loud and proofed properly.";
export const publicEmail = "proofs@marigoldproof.example";
export const publicPhone: string = "(816) 555-0172";
export const mapAddress: string = "2104 Grand Blvd, Kansas City, MO, 64108, US";
export const openingSchedule: string = "Mo-Fr 08:00–17:30; Sa 10:00–14:00";
export const openingHours = parseOpeningHours(openingSchedule);

export interface BusinessAddress {
  /** Single-line formatted address used on pages and map links; leave blank to hide Find us. */
  formatted: string;
}

export interface FaqEntry {
  /** Stable URL-safe identifier. */
  id: string;
  question: string;
  answer: string;
}

export interface Business {
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public counter phone; leave blank to hide phone links cleanly. */
  phone: string;
  /** Public shop address; leave formatted blank to hide Find us blocks cleanly. */
  address: BusinessAddress;
  /** Search/directions query passed to map helpers; blank hides the map. */
  mapQuery: string;
  /** Weekly counter opening hours in the site.config.json timeZone. Empty hides hours. */
  hours: readonly OpeningHours[];
  /** Notes shown alongside counter hours. */
  hoursNotes: readonly string[];
  /** Typical turnaround guide shown on the Shop page; confirmed in every quote. */
  turnaround: {
    standardDays: string;
    standardNote: string;
    rushDays: string;
    rushNote: string;
  };
  /** Frequently asked questions shown on the Shop page. */
  faq: readonly FaqEntry[];
  /** Contact page copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Guidance for large artwork files; no upload widget on the static form. */
    largeFileNote: string;
    /** Suggestions for the message text, not additional form inputs. */
    usefulToInclude: readonly string[];
  };
}

export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: {
    formatted: mapAddress,
  },
  mapQuery: mapAddress,
  hours: openingHours,
  hoursNotes: [
    'Artwork drop-off and proof sign-off at the counter during opening hours.',
    'Collection by arrangement after a proof is approved.',
  ],
  turnaround: {
    standardDays: '3–6 days',
    standardNote: 'Typical working days from proof sign-off for standard signage, decals and short-run print. We confirm exact press dates in your quote.',
    rushDays: '24–48 hrs',
    rushNote: 'Rush runs are sometimes possible by arrangement when stock is on the shelf. Mention your deadline in your enquiry and we will confirm what is realistic in your quote.',
  },
  faq: [
    {
      id: 'deposit',
      question: 'Do you need a deposit?',
      answer: 'For custom signage and larger runs we usually ask for a deposit once you approve the proof and quote. We will confirm payment terms in your quote reply before anything goes on press.',
    },
    {
      id: 'proof-before-print',
      question: 'Can I see a proof before you print?',
      answer: 'Yes. Every job gets a proof you can check and mark up before we run it. Nothing is printed or locked in until you reply to approve the proof and quote.',
    },
    {
      id: 'brand-colours',
      question: 'Can you match my brand colours?',
      answer: 'Name your Pantone spot colours or bring a printed sample to the counter. We will check how closely our press stocks and inks match and confirm colour notes in your quote.',
    },
    {
      id: 'sign-install',
      question: 'Do you install signs?',
      answer: 'We quote metro-area sign and window vinyl install on a job-by-job basis. Let us know the surface and rough height in your enquiry and we will confirm availability in your quote.',
    },
    {
      id: 'after-hours-collection',
      question: 'Can I collect after hours?',
      answer: 'Standard collection is during counter hours, and early or late handover is occasionally possible by arrangement. Ask in your enquiry and we will confirm what can be arranged once your proof is approved.',
    },
  ],
  enquiries: {
    title: 'Start a quote enquiry',
    introduction: 'Tell us what you want printed, cut or mounted. We reply with a quote and a proof — nothing is confirmed or put on press until you approve it.',
    largeFileNote: 'Files over 10 MB? Mention it in your message and we will reply with an upload link.',
    usefulToInclude: [
      'What you need: sign, decals or print, and the product if you know it',
      'Size and quantity',
      'Material or paper stock, and indoor or outdoor use',
      'Whether your artwork is ready, and its file format',
      'The date you need it by, and whether you will collect or need install',
      'A phone number if you would rather we call',
    ],
  },
};
