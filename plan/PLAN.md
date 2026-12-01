# Website plan

This repository already contains the GitHub template files. To build this website, tell the coding
agent **`Implement plan/PLAN.md`**. The agent should read the
[build instructions](PROMPT_TEMPLATE.md) in this folder and the root [AGENTS.md](../AGENTS.md), then
implement the brief below.

Replace the bracketed prompts before handing this plan to the agent. Remove optional entries that
do not apply. Record business-specific requirements here so the shared prompt can be reused as-is.

## Business and audience

- Business and website purpose
  - **Marigold Proof Printworks**: a fictional local print and sign shop with a small production
    floor and a front proofing counter. It makes showcase signage (shopfront and window signs,
    A-frames, banners, wayfinding panels), vinyl decals and stickers, and short-run printing
    (posters, flyers, menus, cards, zines, event programs).
  - Audience: independent shops, cafés, venues, makers, event organisers, community groups and
    small offices who need a few hundred pieces or one good sign, not a web-to-print catalogue.
  - This is a **sample for the Jamstacks gallery**. Every detail is fictitious.
- Visitor priority
  - The first question the home page answers: *"Can they make my sign / decals / print run, and
    what do I send them?"*
  - Single primary action: **Start a quote enquiry**, which links to `/contact/`.
  - Secondary action: **Check artwork requirements**, which links to `/artwork/`.
- Business details (all stored once in `content/business.ts`)
  - Public email: `proofs@marigoldproof.example`
  - Phone: `(816) 555-0172`
  - Address: `2104 Grand Blvd, Kansas City, MO 64108`, a short walk south of Union Station
    (the public landmark).
  - Counter hours (America/Chicago). None cross midnight.

    | Day | Hours |
    | --- | --- |
    | Monday–Friday | 08:00–17:30 |
    | Saturday | 10:00–14:00 |
    | Sunday | Closed |

  - Notes that sit next to the hours, kept as their own literals: "Artwork drop-off and proof
    sign-off at the counter during opening hours." and "Collection by arrangement after a proof
    is approved."
  - IANA time zone: `America/Chicago`. Add `"timeZone": "America/Chicago"` to `site.config.json`.
- Public metadata
  - Meta description: "Showcase signage, decals, and short-run printing, with artwork
    requirements and a quote enquiry." (matches `site.config.json`)
  - Domain: `next-printshop-bold.jamstacks.net`
  - schema.org type: `LocalBusiness` with `address`, `telephone`, `email`,
    `openingHoursSpecification` and `makesOffer` derived from the products collection (only
    available items with a `fromPrice`).
  - Template ID: `next-printshop-bold`, type `printshop`, style `bold`
  - Gallery name: **Marigold Proof Printworks**
  - Gallery description: "Bold press-sheet print shop with overprinted type, a signage and
    decal range, artwork requirements and a quote enquiry."

## Pages and content

Navigation (header, in order): **Work**, **Artwork**, **Shop**, **Contact**, plus a compact
"Start a quote" button that also goes to `/contact/`. Five routes in total, plus the 404.

- Home (`/`)
  - Hero headline (one plain string, the single child of `Hero.Heading`):
    `Signs, decals and short runs, printed loud and proofed properly.`
  - Hero introduction (one plain string): `Bring us a logo, a sketch or a finished file. We check
    it, send a proof you can mark up, and print only when it is right.`
  - Primary action `Start a quote enquiry`, secondary `Check artwork requirements`.
  - Sections in order:
    1. Hero, the proof table (see compositions).
    2. "Three presses, one counter": the three disciplines (Signage, Decals, Short-run print),
       each linking to its anchor on `/work/`.
    3. "From file to finished": the four-step proof process (Send, Check, Proof, Print).
    4. "Off the press this month": four featured products pulled from the collection by
       `featured: true`.
    5. "Before you send a file": the three most common artwork mistakes with a link to
       `/artwork/`.
    6. Find us: address, today's counter status, hours and the location sentence (the only
       place on Home that names the area): `Find us on Grand Boulevard, a short walk south of
       Union Station.`
    7. Closing band: `Got a deadline? Tell us the date in your enquiry.` with the primary action.
- Work (`/work/`, nav label **Work**)
  - Purpose: the full product range, grouped by discipline, with sizes, materials, minimums,
    typical turnaround and "from" prices.
  - Sections: page head, "Signage" (`#signage`), "Decals & stickers" (`#decals`), "Short-run
    print" (`#print`), "Finishing options" (the finishes collection), and a closing note that every
    price is a guide confirmed by quote.
- Artwork (`/artwork/`, nav label **Artwork**)
  - Purpose: the artwork requirements a customer must meet before files go to press.
  - Sections: page head, "The press checklist" (requirements collection grouped as File,
    Colour, Size & bleed, Cut lines, Type), "Bleed and safe area, explained" (annotated
    diagram), "Formats we accept" (file formats collection), "No file yet?" (artwork help
    service: setup, tidy-up and redraw, all quoted), and a closing call to action to send files
    with a quote enquiry.
- Shop (`/shop/`, nav label **Shop**)
  - Purpose: visiting the counter, turnaround expectations and collection.
  - Sections: page head, "Counter hours" with the open-now status, "Find us" with the address,
    directions link and location sentence `The counter is on Grand Boulevard, a short walk south
    of Union Station, with street parking out front.`, "Turnaround" (standard, rush by
    arrangement, both described as typical and confirmed in the quote), "On the counter" (what
    you can see and handle: material swatches, a decal sample book, paper stocks), and "Good to
    know" (FAQ, five entries listed below).
- Contact (`/contact/`, nav label **Contact**)
  - Purpose: a quote enquiry, or an artwork question.
  - Page head heading `Start a quote enquiry`.
  - Hosted support form (name, email, message only) when a site ID is configured; otherwise the
    visible email fallback. The email is always visible.
  - "What to put in your message" checklist (these are prompts for the message text, not
    extra fields):
    - What you need: sign, decals or print, and the product if you know it
    - Size and quantity
    - Material or paper stock, and indoor or outdoor use
    - Whether your artwork is ready, and its file format
    - The date you need it by, and whether you will collect or need install
    - A phone number if you would rather we call
  - Note beside the form: `Files over 10 MB? Mention it in your message and we will reply with
    an upload link.`
  - Wording rule: every quote, rush job, install or collection is an *enquiry*. Copy says "we
    reply with a quote and a proof", never that an order is placed, a price is locked or a date is
    booked. Nothing is confirmed until the shop replies and the customer approves a proof.
  - Also shows the address, phone and counter hours from `content/business.ts`.
- 404 (`not-found.tsx`)
  - Heading `This sheet didn’t make it to press.`, a line `The page may have moved, or the link
    has a typo.`, and links to Home, Work and Contact. Uses the misprint art.

Core collections (typed in `content/`, each with documented fields and validation tests):

- `content/products.ts`: products. Fields: `id` (stable, URL-safe), `name`, `discipline`
  (`signage` | `decals` | `print`), `summary` (one sentence), `sizes` (string list, inches),
  `materials` (string list), `minQuantity` (integer ≥ 1), `turnaroundDays` (`[min, max]` working
  days, min ≤ max), `fromPrice` (USD cents, integer, or `null` for quote only), `priceUnit`
  (`each` | `per 100` | `per sq ft` | `per set`), `available` (boolean), `featured` (boolean),
  `finishes` (ids referencing the finishes collection). The owner edits `fromPrice`,
  `available`, `featured` and `turnaroundDays` most often.

  | id | name | discipline | sizes | materials | min | days | from (USD) | unit | featured |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | `aframe-sidewalk-sign` | A-frame sidewalk sign | signage | 24×36 | Aluminium composite panels, steel frame | 1 | 4–6 | 189.00 | each | yes |
  | `window-vinyl-lettering` | Window vinyl lettering | signage | Up to 48×96 | Cut cast vinyl | 1 | 3–5 | 12.00 | per sq ft | no |
  | `shopfront-fascia-panel` | Shopfront fascia panel | signage | Made to measure | Aluminium composite, laminated print | 1 | 8–12 | null | quote | no |
  | `vinyl-banner` | Vinyl banner | signage | 2×4 ft to 4×10 ft | 13 oz vinyl, hemmed with grommets | 1 | 2–4 | 7.50 | per sq ft | yes |
  | `foamboard-wayfinding` | Wayfinding and event boards | signage | 18×24, 24×36 | 5 mm foam board | 2 | 2–3 | 34.00 | each | no |
  | `die-cut-stickers` | Die-cut stickers | decals | 2×2, 3×3, 4×4 | Gloss or matte vinyl, laminated | 100 | 4–6 | 68.00 | per 100 | yes |
  | `kiss-cut-sheets` | Kiss-cut sticker sheets | decals | 4×6, 8.5×11 | Matte vinyl | 25 | 4–6 | 3.20 | each | no |
  | `wall-floor-decals` | Wall and floor decals | decals | Up to 48×48 | Removable wall vinyl, anti-slip floor laminate | 1 | 4–7 | 14.00 | per sq ft | no |
  | `vehicle-door-decals` | Vehicle door decals | decals | Up to 24×18 | Cast vinyl, cut or printed | 2 | 5–7 | 95.00 | per set | no |
  | `riso-posters` | Two-colour posters | print | 11×17, 12×18 | 100 lb uncoated text | 25 | 3–5 | 48.00 | per 100 | yes |
  | `flyers-postcards` | Flyers and postcards | print | 4×6, 5×7, 8.5×11 | 100 lb gloss or 130 lb uncoated | 50 | 2–4 | 39.00 | per 100 | no |
  | `menus-price-lists` | Menus and price lists | print | 8.5×11, 11×17, tabloid fold | 130 lb uncoated cover, optional laminate | 25 | 3–5 | 85.00 | per 100 | no |
  | `business-cards` | Business cards | print | 3.5×2 | 16 pt silk or 32 pt duplex | 100 | 3–5 | 42.00 | per 100 | no |
  | `zines-booklets` | Zines and booklets | print | 5.5×8.5, 8.5×11 | 70 lb text, saddle-stitched | 25 | 5–8 | null | quote | no |

  Summaries: write one specific sentence per product (e.g. A-frame: "Double-sided and
  weighted for a windy kerb, with panels you can reprint when the offer changes.").
  Finishes per product: signage items take `grommets-hems` (banner only), `matte-laminate`,
  `gloss-laminate` and `install`; decals take `contour-cut`, `gloss-laminate`, `matte-laminate`
  and `install` (wall, floor and vehicle only); print items take `round-corners` (cards,
  postcards), `fold-score` (menus, flyers, zines) and `matte-laminate` (menus).
  Mark `zines-booklets` `available: true`; mark `vehicle-door-decals` `available: false` with
  the visible note "Booking again from spring" to exercise the unavailable state.

- `content/finishes.ts`: finishes. Fields: `id`, `name`, `appliesTo` (disciplines), `note`.
  Entries: `gloss-laminate` (Gloss laminate, decals/signage, "Deeper colour, wipes clean"),
  `matte-laminate` (Matte laminate, decals/print/signage, "No glare under shop lights"),
  `contour-cut` (Contour cut, decals, "Cut to the shape of your art with a 1/8 in border"),
  `grommets-hems` (Grommets and hems, signage, "Every 24 in on banners"),
  `round-corners` (Rounded corners, print/decals, "1/8 in or 1/4 in radius"),
  `fold-score` (Fold and score, print, "Half, tri or Z fold"),
  `install` (Install, signage/decals, "Within the metro area, quoted per job").
- `content/artwork.ts`: requirements, grouped. Fields: `id`, `group` (`file` | `colour` | `size`
  | `cut` | `type`), `title`, `detail`, `appliesTo` (disciplines), `severity` (`must` |
  `recommended`). Entries:
  - `pdf-preferred` (file, must): Send print-ready PDF (PDF/X-4 preferred).
  - `resolution-300` (file, must): Raster images at 300 ppi at final size; 150 ppi is fine for
    banners viewed from over 10 ft.
  - `cmyk-mode` (colour, recommended): Set documents in CMYK; RGB files are converted and colours
    may shift.
  - `pantone-match` (colour, recommended): Name any Pantone spot colours you need matched.
  - `rich-black` (colour, recommended): Use rich black (C60 M40 Y40 K100) for large black areas,
    pure K for small text.
  - `bleed-eighth` (size, must): Add 0.125 in bleed on every edge that prints to the trim.
  - `safe-area` (size, must): Keep text and logos 0.125 in inside the trim (0.5 in on signs).
  - `vector-cut-lines` (cut, must): Decals need a vector cut line on its own layer named
    "CutContour", set as a spot colour.
  - `min-line-weight` (cut, recommended): Cut vinyl lettering needs strokes of at least
    0.04 in.
  - `outline-fonts` (type, must): Outline fonts or embed them in the PDF.
  - `min-type-size` (type, recommended): 6 pt minimum for print, and keep sign lettering readable
    from the expected viewing distance (1 in of letter height per 10 ft).
- `content/formats.ts`: accepted file formats. Fields: `id`, `extension`, `label`, `bestFor`,
  `accepted` (`preferred` | `accepted` | `needs-work`). Entries: `pdf` (PDF, preferred),
  `ai` (Illustrator, accepted), `eps` (EPS, accepted), `svg` (SVG, accepted),
  `tif` (TIFF, accepted), `png` (PNG at size, accepted), `jpg` (JPEG at size, needs-work),
  `docx` (Word or slides, needs-work: "We rebuild these as part of artwork help").
- `content/business.ts`: name (also from `site.config.json`), email, phone, address parts,
  map query, hours schedule, hours notes, turnaround notes, FAQ entries and enquiry copy.
  FAQ (five): "Do you need a deposit?", "Can I see a proof before you print?", "Can you match my
  brand colours?", "Do you install signs?", "Can I collect after hours?". Each answer stays an
  enquiry ("we will confirm in your quote").
- Process steps and Home's "three most common mistakes" are page copy written in
  `app/page.tsx`, not data.

## Design and behavior

- Visual direction: **"Press sheet and proof table"**
  - Concept: the site is a press sheet laid on the proofing counter. Pages carry trim and crop
    marks, registration targets, a CMYK-plus-marigold colour bar and slug-line notes in mono type,
    like the margins of a real press sheet. Headlines are heavy poster type printed slightly
    off-register: cyan and magenta ghost copies sit a few pixels out of line behind the ink layer.
    The look is loud, warm and tactile, unlike the starter and unlike the sibling agency and tattoo
    templates.
  - Layout: a strong 12-column grid with deliberate asymmetry; sections are "sheets" with crop
    marks at their corners, and some bleed full width as solid colour bands. Large oversized
    numerals (process steps, product counts) set in the display face.
  - Fonts (self-hosted via npm):
    - Display: **Rubik Mono One** (`@fontsource/rubik-mono-one`): headlines, wordmark, numerals.
    - Body: **Chivo** (`@fontsource-variable/chivo`): paragraphs, nav and UI.
    - Utility: **Fira Code** (`@fontsource-variable/fira-code`, ligatures off): slug lines,
      spec tables, sizes, prices, job-ticket labels.
  - Palette (hex). Primary carries white button text in both modes (white on `#B3125E` 6.6:1,
    on `#C8186C` 5.5:1).

    | Token | Light | Dark ("press room after hours") |
    | --- | --- | --- |
    | paper (background) | `#F6EFDF` | `#15120E` |
    | sheet (raised surface) | `#FFFAF0` | `#221D17` |
    | ink (text) | `#1B1712` | `#F2EADB` |
    | muted text | `#5E564B` | `#B3A895` |
    | rule / crop marks | `#1B1712` at 70% | `#F2EADB` at 55% |
    | primary (process magenta) | `#B3125E` | `#C8186C` |
    | primary hover | `#8F0E4B` | `#DE2B80` |
    | marigold (signature accent, ink text on it) | `#F4A51C` | `#FFB627` |
    | cyan (accent, links on paper) | `#006B96` | `#4CC3EE` |
    | magenta on dark text use | n/a | `#FF5FA2` |

    Marigold is the brand's signature field colour (bands, the colour bar, stickers) and always
    carries ink text, never white. Dark mode is a dim press room: warm black paper, faint
    halftone grain, the off-register ghosts glow slightly brighter, and the colour bar stays
    saturated.
  - Textures: subtle paper fibre noise (SVG `feTurbulence` at low opacity), halftone dot fields
    in marigold and cyan on bands, and a faint grid of crop marks on page heads. All textures stay
    in dark mode, retuned rather than removed.
  - **Signature element: the off-register overprint headline with its colour bar.** Every
    page head and the Home hero use a heading component that renders the string once in ink, with
    two `aria-hidden` cyan and magenta copies offset by 3–5 px (derived from the same children via
    CSS pseudo-elements or duplicated aria-hidden text). On hover or focus of the primary action,
    and once on load, the layers slide into register (a "press pull"). Under reduced motion they
    stay still, slightly offset. A colour bar (C, M, Y, K, marigold, 50% tints and a registration
    target) runs beneath it as the section rule. It appears on Home and on Work, Artwork, Shop,
    Contact and the 404.
- Artwork (bespoke inline SVG components, no photography or stock assets)
  - Shared drawing style: flat spot-colour fills in the palette, 2 px ink line at 1× scale,
    two-colour overprint effects (multiply blending where cyan and magenta overlap), halftone dot
    patterns for shading, slight misregistration on fills, and paper grain overlay. Shapes are
    geometric and chunky, like screen-printed poster art. Colours come from CSS custom
    properties so both themes recolour the art.
  - **No business-specific text in any artwork.** Signs, stickers and sheets in the art carry
    only generic trade words ("SIGNS", "OPEN", "PRINT", "SALE", "No. 04", "PROOF") or abstract
    marks. Wherever the design wants the shop's name on an object, it is live HTML text read
    from `config.name` and overlaid on the art.
  - Pieces:
    1. **Proof table hero scene** (`ProofTableArt`): a top-down view of a proofing counter: a
       big press sheet with crop marks and a colour bar, an A-frame sign lying flat with "OPEN"
       on its panel, a fanned stack of posters with abstract geometric art, a strip of die-cut
       stickers (star, circle, arrow shapes), a loupe magnifying a halftone rosette, a squeegee
       and a roll of marigold vinyl unrolling off the edge. A blank job-ticket tag on the sheet is
       where the live `config.name` is overlaid in HTML.
    2. **Colour bar rule** (`ColorBar`): the CMYK + marigold strip with tints and registration
       targets, used as the section divider and under every page head.
    3. **Crop-mark frame** (`CropMarks`): corner trim and registration marks that wrap sheet
       sections and product specimens; scales with the content.
    4. **Discipline motifs** (one per discipline, used on Home's three-presses section and as
       Work section heads): `SignMotif` (a hanging blade sign on a bracket with "SIGNS"),
       `DecalMotif` (a sticker half-peeled from its backing, with a curled corner),
       `PressMotif` (a stack of sheets fanned out of a small offset press roller).
    5. **Process step icons** (four, 48 px, same style): envelope with file corner (Send), loupe
       over a dot (Check), sheet with a red-pen tick (Proof), roller (Print).
    6. **Bleed and safe-area diagram** (`BleedDiagram`): an annotated sheet showing the trim line,
       the 0.125 in bleed in marigold hatch, and the safe area dashed in cyan. Labels ("Bleed",
       "Trim", "Safe area") are HTML captions positioned over the art, not SVG text.
    7. **Halftone band** (`HalftoneBand`): a full-width dot gradient used behind the closing
       call to action and the footer.
    8. **Small icons**: phone, email, map pin, clock, file, scissors (cut line), check, arrow;
       drawn in the same 2 px line.
    9. **404 misprint art** (`MisprintArt`): a jammed, crumpled sheet half out of a press roller,
       the colour layers wildly out of register, a torn crop mark and a few stray ink drops.
    10. **OG image** (1200×630, `public/og-image.png` generated from an SVG source): the proof
        table composition on marigold paper with the colour bar and crop marks and the overprint
        effect on abstract shapes. No name, headline, contact or any text.
    11. **Site icon** (`app/icon.svg`): a registration target over a marigold dot. No letters.
- Page compositions
  - **Header**: a thin "slug line" above the nav in Fira Code (e.g. `Sheet 01 · Home`, derived
    from the route title, plus the colour bar's small swatches). Wordmark is `config.name` in
    Rubik Mono One with a marigold registration target before it; long names wrap to two lines
    and shrink with a `clamp()`. Nav links underline with a magenta rule. The "Start a quote"
    button is the primary fill. Dark-mode toggle sits at the end. At 390px: wordmark, quote
    button and a menu disclosure (`<details>` works without JS).
  - **Footer**: a full-bleed halftone band in ink (light) or sheet (dark) styled like the back of
    a job ticket: three columns (Visit: address and hours; Contact: email and phone; Pages), a
    colour bar on top, a crop-marked "job no." slug line, and the credit.
  - **Page head** (all inner pages): a crop-marked sheet with the overprint heading on the
    left, a short intro, and a slug-line strip ("Sheet 02 · Work · 4 colour + marigold") on the
    right in mono; the colour bar runs beneath.
  - **Home**
    1. *Hero (proof table)*: asymmetric split. Left 6/12: the overprint headline (very large,
       wraps naturally), introduction, primary and secondary actions, a small "today" status chip
       from the hours. Right 6/12 and bleeding off the right edge: the proof-table scene with the
       live name on the job ticket. Marigold paper behind the art only. At **1440px** the art
       fills the right half, the headline sits on 3–4 lines and both actions are above the fold.
       At **390px** the wordmark and quote button sit in the header, the headline runs full
       width, the primary action follows the introduction, and a cropped strip of the hero art
       (sheet, stickers and loupe) sits above the headline at about 220px tall so art, wordmark and
       primary action are all on the first screen.
    2. *Three presses*: a full-bleed ink (dark) band; the three disciplines as three
       press-sheet tear-offs of different heights pinned along a horizontal rail, each with its
       motif, a one-line summary and "See signage" style links. Not equal cards: staggered tops
       and different widths.
    3. *From file to finished*: on paper, a horizontal conveyor of four oversized numerals
       (01–04) in display type with step icons and short copy, connected by a dashed cut line with
       a scissors icon. Stacks vertically on mobile with the cut line running down the left.
    4. *Off the press this month*: the four featured products as **specimen sheets pinned to a
       wall**: each a crop-marked specimen with its discipline motif, name, a Fira Code spec block
       (size, material, min, days) and a marigold die-cut sticker showing the "from" price.
       Slight rotations (±1.5°) that straighten on hover. Link to Work.
    5. *Before you send a file*: a marigold full-bleed band with halftone; left, a big
       "3" numeral; right, three mistakes as red-pen proof marks on a mini sheet (strike, caret,
       circle) with the fix next to each. Link to Artwork.
    6. *Find us*: two columns on paper: a hours table styled as a job ticket with the live
       open-now status stamped on it; and the address block with the location sentence, the map
       helper (optional) and a directions link.
    7. *Closing band*: halftone band in primary magenta, overprint heading, an inverted button
       (ink text on a paper fill) to Contact.
  - **Work**: page head, then a sticky discipline tab strip (anchor links, no JS needed)
    styled as colour-bar swatches (Signage cyan, Decals magenta, Print marigold). Each discipline
    is a section with its motif large on one side (alternating left/right) and its products as a
    **price list printed on a job ticket**: rows with name, summary, Fira Code columns for
    sizes, materials, min, days and price, and a perforated edge between rows. Unavailable items
    are struck through with their note. Finishes follow as a row of **swatch chips on a ring**
    (a swatch book fanned out), each chip naming the finish and its note. Closing note in a
    crop-marked box.
  - **Artwork**: page head, then "The press checklist" as a **preflight report**: a
    two-column sheet where groups are headed by mono labels and each requirement is a
    check-box line with a `MUST` (magenta) or `TIP` (cyan) tag; groups are separated by the
    colour bar. Then the bleed diagram large and centred on a cutting mat grid with HTML captions.
    Then file formats as a **row of file tabs** (folder tabs with the extension in display type,
    coloured by preferred / accepted / needs work). Then "No file yet?" as an asymmetric split
    with the `PressMotif` and the artwork-help copy. Closing action to Contact.
  - **Shop**: page head, then hours as a large **job-ticket** with the open-now stamp and the
    hours notes, beside "Find us" with address, directions link, the location sentence and the
    optional map. Then "Turnaround" as two big numeral blocks (Standard, Rush) on a marigold band.
    Then "On the counter" as a horizontal strip of material swatches drawn in SVG (vinyl, foam
    board, aluminium, paper stocks) with captions. Then the FAQ as `<details>` rows styled like
    torn proof notes.
  - **Contact**: page head ("Start a quote enquiry"), then a two-column layout: left, the
    hosted form (or email fallback) inside a crop-marked sheet; right, "What to put in your
    message" as a **job ticket checklist** with mono tick boxes, the large-file note, then email,
    phone, address and hours. The email is always visible as text and a mailto link with the
    copy-email helper.
  - **404**: full-height sheet with the misprint art large, the overprint heading thrown far out
    of register, the line, and links styled as job-ticket buttons.
  - **Print styles**: drop textures, halftone bands and art; keep the content, prices, hours,
    contact details and crop marks on page heads.
  - Design for replaceable copy
    - Hero headline and introduction are each one plain string, the single child of
      `Hero.Heading` and `Hero.Introduction`. The overprint effect is derived from the same
      string; the heading component never splits it into hand-written spans. Any line styling
      (e.g. underlining the final sentence) is derived from the string.
    - Name: read from `config.name` in the header wordmark, footer, `<title>`, metadata, OG alt,
      the job ticket overlay on the hero art and the 404. Never a literal elsewhere. The wordmark
      wraps and scales for a 12- or 45-character name.
    - Email, phone, address, map query, hours and notes live once in `content/business.ts`; all
      pages, metadata and structured data read them from there.
    - Location appears only in the two "Find us" sentences (Home and Shop). Nothing else names
      Kansas City, Grand Boulevard or Union Station. No custom street map.
    - Optional facts: blank phone hides phone links; blank address hides Find us and directions;
      empty hours hides the status chip and hours ticket. Everything still lays out cleanly.
- Interactions
  - **Open-now status**: computed in the browser in `America/Chicago`, refreshed every minute,
    shown on the Home hero chip, Home Find us, Shop and Contact. Text such as "Counter open now ·
    closes 5:30 pm" / "Counter closed · opens Saturday 10:00 am" is composed from separate
    literals around runtime values. Static and no-JS copy reads neutrally ("See counter hours").
    Hours never cross midnight.
  - **Overprint press pull**: CSS-only animation on load and on hover/focus; disabled under
    `prefers-reduced-motion`.
  - **Specimen tilt**: featured specimen sheets straighten and lift on hover/focus; static under
    reduced motion.
  - **Work tab strip**: plain anchor links with `scroll-margin-top`; highlighting the current
    section is optional enhancement in a small client component. Without JS it still works.
  - **Mobile menu and FAQ**: `<details>`/`<summary>`, so both work without JS.
  - **Map**: optional, using the inherited map helpers with the address from content; the
    directions link always works.
  - **Copy email**: the inherited copy-email helper on Contact; the mailto link works without JS.
- Acceptance criteria
  - Visual
    - At 390px the first screen shows a strip of the proof-table art, the wordmark, the
      overprint headline and the "Start a quote enquiry" action.
    - At 1440px the hero is an asymmetric split with the art bleeding off the right edge and both
      actions above the fold.
    - The off-register overprint heading and colour bar appear on Home and on every inner page
      head, including Contact and the 404.
    - No two consecutive sections on Home share a layout or background treatment.
    - Products on Work read as job-ticket price lists, featured products on Home as pinned
      specimen sheets, finishes as a swatch book, and file formats as folder tabs; there is no
      generic card grid anywhere.
    - Header, footer, page heads, Contact and the 404 all use the themed type, crop marks and
      art.
    - Dark mode keeps the paper grain, halftone, crop marks and overprint with the same character
      and the marigold still reads as the signature colour.
    - The primary button has white text with at least 4.5:1 contrast in both modes; marigold
      surfaces always carry ink text.
    - Nothing on any page could pass for the neutral starter.
    - No artwork, the OG image or the icon contains the business name, slogan, address, phone,
      prices or other business-specific text; art uses only generic words ("SIGNS", "OPEN",
      "PRINT", "PROOF").
    - Changing `config.name` to a 45-character name, the hero headline to a much shorter and a
      much longer string, and the phone to blank updates every visible occurrence (including
      the job-ticket overlay) and the layout holds at 390px and 1440px.
  - Brief-specific
    - Product tests: unique URL-safe ids; each `discipline` valid; `minQuantity` ≥ 1;
      `turnaroundDays` min ≤ max and both ≥ 1; `fromPrice` is a positive integer number of cents
      or `null`; `null` prices show "Quote only"; every `finishes` id exists; exactly four
      available products are featured, and the test names the extra or missing ones.
    - Finishes, artwork requirements and formats: unique ids, valid enum values, required
      fields present; failures name the item.
    - Hours tests: open/closed at 08:00 and 17:30 boundaries on a weekday, Saturday 14:00 close,
      Sunday closed, and correct behaviour across the March and November DST changes in
      `America/Chicago`.
    - Prices render in USD from cents with the unit label; unavailable products show the strike
      and note and are excluded from `makesOffer`.
    - Contact copy never says an order is placed, a price is fixed or a date is booked; quotes,
      rush jobs, install and collection are described as enquiries confirmed by reply and proof.
    - Owner edit, end to end: change `die-cut-stickers.fromPrice` and set `riso-posters.featured`
      to `false` and `business-cards.featured` to `true`; the Work price list, Home specimens and
      structured data all update after a rebuild, and the featured-count test guides the edit.
