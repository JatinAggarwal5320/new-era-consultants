# Collections and motion milestone

Implemented locally on 19 December 2026, continuing the confirmed palatial visual direction.

## Browsing

The website now exposes 158 distinct design references in 16 families, expanded
from the original ten. The static build produces 177 pages:

- Homepage with seven collection entrances and eight selected designs.
- Collection directory at `/collections/`.
- Sixteen family routes and a broader Living & Dining route.
- Individual design pages at `/designs/[design]/` for all 158 entries.

The directory provides name/reference search, category selection, sorting, and
24 designs per reveal. Search tolerates spacing and punctuation in model codes.
Filters and search update the URL; category routes can be reloaded or shared.
The browser's back button restores the selected collection. Native links and
server-rendered categories also support browsing without JavaScript.

Each design page has a larger image view, reference where supplied, relevant
collection links, related designs and an email inquiry carrying the exact design
identity. No prices, stock, dimensions or material options have been invented.

## Source preparation

The original furniture references came from the supplied OAK catalogue and the
fitted interiors from the supplied JAROI catalogue. Product labels were matched
against image placement on the source page, rather than assuming extraction order.
Image sheets were visually reviewed. Several extracts with prominent brochure
layout or obscuring text were excluded. Existing matching model references were
deduplicated when merging the new entries.

Preparation script: `scripts/prepare_catalogue.py`, using pypdf and Pillow.
Raw source page/image identities are in `src/data/expanded-designs.json`; image
URLs, dimensions and provenance are in `src/data/media.json`. Responsive WebP
variants are served; neither source PDF is part of the public build.

## Motion and the homepage entrance

- The opening image and its typography move on separate shallow planes with the mouse.
- Product and collection cards respond with perspective and a local light sheen.
- Section headings, photography, copy and cards reveal as they enter the viewport.
- Hero and room imagery move gently with native scrolling.
- A fine gold progress rule reflects page position.
- Gold inquiry actions have a restrained passing highlight on hover.
- Reduced motion removes the entrance animation, pointer movement, parallax and reveals.
- Reveal enhancement is conditional on working JavaScript and IntersectionObserver;
  ordinary content remains visible without them.

The first hero was a supplied WhatsApp room photo. Following the owner's feedback,
it has been replaced by original concept artwork, explicitly labelled as such.
The floating View Room cursor and the connection from this concept image to an
unrelated real room have been removed. Real photos and the video remain in the
real-space explorer. Exact artwork prompts and file paths are recorded in
`docs/hero-art-direction.md`.

Faint architectural panel linework and marble provide texture in the open dark
areas around the displays. The original NE logo is retained.

## Verification

The static build, local link and asset checks, production-browser interaction
checks, responsive layouts, reduced-motion behavior and browsing without
JavaScript are recorded in `docs/previews/verification.json`. Browser screenshots
in the same folder show the current homepage, collection and design views.

No production deployment, DNS change, remote merge or repository push was performed.
