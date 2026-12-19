# New Era Consultants

A showcase for furniture, fitted interiors, and architectural hardware, being
rebuilt one milestone at a time. The current implementation includes the homepage, collection browsing and individual design pages.

## Local development

Use a supported Node.js release compatible with Astro 7, then:

```sh
npm ci
npm run dev
```

The local homepage is at `http://127.0.0.1:4321/`.

```sh
npm run build
npm run preview
```

The build generates static files in `dist/`. Vercel configuration selects Astro
and this output directory. No production deployment has been performed.

## Current homepage

- Palatial black-and-gold direction with marble surfaces, symmetrical composition,
  formal typography, fine ornamental rules, and framed photography.
- Original NE logo and two-line wordmark retained from the existing site.
- Brief original-logo opening, automatically skipped for reduced motion.
- Real room photographs and selected catalogue images with responsive WebP variants.
- A concept-art entrance, pointer-responsive layers and card lighting, scroll reveals, and subtle architectural background linework.
- Seven collection entrances and eight selected designs on the homepage.
- A searchable directory of 158 designs across 16 families, with category routes, sorting and progressive browsing.
- Individual design pages with larger images, related pieces and reference-specific email enquiries.
- An adaptive 3D hardware study with rotation, zoom, finish selection and layer separation. On phones it starts automatically after scrolling settles, while vertical swipes remain available for page scrolling. Data Saver and reduced-motion preferences use manual activation.
- Room selection and an optional hotspot explorer with a video walkthrough.
- Email links to `sales.newera23@gmail.com`; no phone number is displayed.
- Mobile navigation, native modal dialogs, focus restoration, reduced-motion support,
  and a static fallback for unavailable WebGL.

Furniture navigation now opens dedicated category pages. Hardware and Inspiration
currently link to their homepage experiences. Homepage selections offer a quick
preview and a link to the full design page. Other planned destinations remain
future milestones in the agreed multi-page structure.

## Structure

- `src/pages/index.astro`: homepage.
- `src/pages/collections/`: all designs and category routes.
- `src/pages/designs/`: generated individual design pages.
- `src/components/`: shared logo, header, photo, ornament, icon, and hardware components.
- `src/data/catalogue.ts`: merged designs, families, collections and room content.
- `src/data/expanded-designs.json`: imported catalogue entries and source locations.
- `src/data/media.json`: responsive image URLs and source provenance.
- `src/scripts/`: shared motion/navigation, directory search/filtering, room interactions and deferred 3D viewer.
- `src/styles/global.css`: homepage styling and responsive layouts.
- `public/media/`: selected web-sized assets; source PDFs are not shipped.
- `content/source/`: supplied room photos and video, with an original-file manifest.
- `content/generated/`: original concept hero artwork; prompts are in `docs/hero-art-direction.md`.
- `scripts/prepare_catalogue.py`: repeatable preparation of reviewed PDF image selections.
- `concepts/depth-study/`: the earlier isolated interaction reference.
- `legacy/`: previous HTML, CSS, and JavaScript, preserved for reference.
- `docs/`: research, architecture, content inventory, and milestone notes.

The existing Python contact API is retained for later inquiry work and is not used
by the new homepage. Its delivery behavior still needs to be implemented before
connecting any future submission form.

## Content and model accuracy

Catalogue design codes are retained where their image matches were visually
verified. Product descriptions describe visible design features; prices,
dimensions, stock, and unconfirmed material options are not invented.

The 3D hardware is a labeled concept model. It demonstrates form, finish, and
interaction, rather than an exact product specification. Matching product models
are a later content milestone.

## Validation

The static production build and Chromium checks cover gallery switching, image
loading, room hotspots, video playback stopping on close, scoped 3D controls,
mobile navigation and focus restoration, reduced motion, and unavailable WebGL.
Layouts were checked at widths from 320 to 1920 pixels. Mobile scrolling also has
an optimized rendering path that retains the original reveals, parallax and frosted header, with controlled performance checks; see
`docs/mobile-performance.md`. See
`docs/collection-milestone.md` and `docs/previews/verification.json` for the current validation scope.
