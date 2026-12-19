# New Era Consultants rebuild

## Goal

Rebuild the website from the ground up, one reviewable milestone at a time,
and take it live with a polished design and working customer journeys.

## Starting point

- Existing repository baseline: `adcdc3a`.
- Local working branch: `codex/rebuild-foundation`.
- Original implementation: HTML, CSS, JavaScript, GSAP, and a Python contact API.
- The existing site provides context; the new design and content need to follow
  the actual business and its customers.

## Confirmed direction

- Delhi is the primary market.
- The website is primarily a showcase for furniture, hardware, and related home products.
- The experience should encourage exploration across meaningful pages.
- "Explore a Space" is an optional discovery feature. Direct category, collection,
  and product browsing form the core site and remain independently accessible.
- Inquiry delivery can be implemented in a later milestone.
- The existing design, code, framework, and content structure can all change.
- Competitor research comes before selecting the visual direction.
- The owner finds competitors' websites boring; their patterns are research inputs,
  and the new experience should have its own character.
- The user supplied a 51-page catalogue as product and image reference. Its brand
  name is not the identity for the new website.
- Real imagery and AI-generated imagery may both be used in the showcase.
- Hardware is a major range and needs its own prominent category. The navigation
  proposal gives it a top-level destination alongside Furniture & Interiors.
- Six standalone room photographs and a living-room video are organized in
  `content/source/2026-12-19/`; their proposed uses are in
  [docs/content-inventory.md](docs/content-inventory.md).
- The owner wants dimensional, crisp visuals and product interactions driven by
  mouse actions, with rotation and material inspection as the priority.
- The original NE logo must be retained. The alternate lower-case study mark was
  removed, and the homepage uses the original letterforms, underline and wordmark.
- Homepage contact email: `sales.newera23@gmail.com`. Do not display a phone number.
- OAK.pdf was supplied as an additional furniture catalogue; selected imagery is
  included in the homepage. The large PDF is not part of the web build.
- The owner selected a palatial visual character: black and gold, marble,
  symmetry, and ornamental details. This replaces the light editorial study.
- Retain the original NE opening sequence when the website opens. The revised
  opening is brief and is skipped when reduced motion is requested.

## Current milestone

The homepage, category directory and individual design pages are implemented and
locally reviewable. There are 158 designs across 16 families. The page and motion
scope are recorded in [docs/collection-milestone.md](docs/collection-milestone.md).

The original NE logo and short homepage opening are retained. The owner requested
more mouse and scroll movement, a stronger first impression, no View Room cursor,
and a minimal design in the open dark backgrounds. These are implemented through
layered imagery, direct product browsing, scroll reveals and architectural linework.
The new hero is labelled concept artwork; supplied photos remain in the real-room
experiences. Prompts are in [docs/hero-art-direction.md](docs/hero-art-direction.md).

The overall page structure remains in [docs/site-architecture.md](docs/site-architecture.md).
Competitor findings are in [docs/competitor-research.md](docs/competitor-research.md).
The interaction study is documented in [docs/interaction-direction.md](docs/interaction-direction.md).
Hardware inventory, product-specific 3D models, remaining company/inspiration pages
and inquiry form delivery remain future milestones. The site has not been deployed.

## Build sequence

1. Study relevant Delhi furniture competitors and hardware category benchmarks.
2. Define the core navigation and build Home → Category / Collection → Detail as the first concept.
3. Refine the visual direction, navigation, and homepage for mobile and desktop.
4. Add collections and confirmed product content, then the optional "Explore a Space"
   feature and suitable project content, one section at a time.
5. Implement inquiry delivery and any other agreed customer flows.
6. Check accessibility, performance, content, error handling, and responsive layouts.
7. Verify a deployment preview, connect production settings, and launch.

## Quality requirements

- Use confirmed business information, real contact links, and supported claims.
- Make successful and failed submissions accurate, with a reliable inquiry destination.
- Keep essential content and navigation usable when animations are unavailable.
- Every product and collection must have a direct route outside the room exploration feature.
- Check each milestone at narrow and wide screen sizes before building the next.
- Choose the technical stack after the customer journey is confirmed.
