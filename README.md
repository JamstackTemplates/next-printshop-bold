# Marigold Proof Printworks (`next-printshop-bold`)

A static Next.js print and sign shop website designed around a press-sheet and proofing-table aesthetic, with off-register overprint headlines, a signage/decals/print range, preflight artwork requirements, live counter hours and an optional Jamstacks hosted quote enquiry form.

All sample details in this template are fictitious. Replace them with your own business details before publishing.

## Local preview and checks

Requires Node 24+ and npm.

```sh
npm ci
npm run dev
```

Run tests, typecheck and the static export build:

```sh
npm run check
npm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Proof-table hero, three presses, four-step proof process, four featured specimens, top three artwork fixes, Find us and closing enquiry band, plus `LocalBusiness` JSON-LD |
| `/work/` | Full signage, decals and short-run print price guide with sticky colour-bar discipline tabs and finishing swatch book |
| `/artwork/` | Preflight press checklist, annotated bleed and safe-area diagram, accepted file-format tabs and artwork help |
| `/shop/` | Counter hours with live open-now status, Find us + directions + map, turnaround guide, counter material swatches and FAQ |
| `/contact/` | Hosted Jamstacks quote enquiry form (when configured) or visible email fallback, message checklist, direct contact and counter hours |
| `/404.html` | Misprint static error page with links to Home, Work and Contact |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Public business `name`, `description`, `domain`, `timeZone` (IANA, e.g. `America/Chicago`) and `jamstacks` integration |
| `content/business.ts` | Public `email`, `phone`, `address`, `mapQuery`, weekly `hours`, `hoursNotes`, `turnaround`, `faq` and `enquiries` checklist |
| `content/products.ts` | Full product range (`fromPrice` in USD cents or `null`, `priceUnit`, `available`, `availabilityNote`, `featured`, `turnaroundDays`, `finishes`) |
| `content/finishes.ts` | Finishing options referenced by products |
| `content/artwork.ts` | Grouped preflight artwork requirements (`must` / `recommended`) |
| `content/formats.ts` | Accepted file formats (`preferred` / `accepted` / `needs-work`) |
| `app/page.tsx`, `app/<route>/page.tsx` | Page composition and verbatim page-specific copy (hero headline, intro, section headings, process steps, common mistakes, location sentences) |
| `app/tailwind.input.css` | Press-sheet colour tokens (light, automatic dark and explicit dark), textures, halftone bands, overprint animation and print styles |
| `components/art.tsx` | Bespoke inline SVG artwork (proof table, discipline motifs, process icons, bleed diagram, material swatches, misprint art) |
| `lib/structured-data.ts` | `LocalBusiness` JSON-LD derived from `site.config.json`, `content/business.ts` and available priced products |
| `app/sitemap.ts` | Public routes included in `sitemap.xml` |

### Common owner edits

- **Update a price or swap featured items:** edit `content/products.ts` (for example change `die-cut-stickers.fromPrice` in USD cents, or set `riso-posters.featured = false` and `business-cards.featured = true`). Keep exactly four available products marked `featured: true` for Home's "Off the press this month" section; `npm test` checks this and names any extra or missing items.
- **Pause a product:** set `available: false` and add an optional `availabilityNote` in `content/products.ts`. The item is struck through on `/work/` and excluded from `makesOffer` structured data.
- **Rename the shop:** update `name` in `site.config.json`. The header wordmark, footer job ticket, hero proof-table tag, page titles, metadata and 404 all read it from there.
- **Hide optional facts:** leave `phone`, `address.formatted` / `mapQuery`, or `hours` blank/empty in `content/business.ts` to hide those blocks cleanly.

## Self-hosted fonts and licences

All fonts are bundled locally via npm (no external font requests):

- **Rubik Mono One** (`@fontsource/rubik-mono-one`) — SIL Open Font License 1.1 (display headlines, wordmark, numerals)
- **Chivo** (`@fontsource-variable/chivo`) — SIL Open Font License 1.1 (body copy, navigation, UI)
- **Fira Code** (`@fontsource-variable/fira-code`, ligatures disabled) — SIL Open Font License 1.1 (slug lines, spec tables, prices, job-ticket labels)

## Contact contract and public configuration

- With `jamstacks.siteId` (or `JAMSTACKS_SITE`) configured, `/contact/` renders `<jamstacks-support-form>` and loads one `{cdn}/sites/{siteId}/embed.js` bootstrap. Without a site ID, it shows the visible email fallback with no embed request.
- The public email is always visible on `/contact/` alongside `CopyEmail`.
- Navigation to and from `/contact/` uses full-document links via `SiteLink`.
- Project-path build verification:

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

## Gallery publishing assets

`jamstacks/` is removable gallery-only metadata and screenshots. Customer builds, tests and GitHub Pages deployments do not read it.

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template . --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```
