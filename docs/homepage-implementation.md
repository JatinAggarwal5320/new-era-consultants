# Homepage milestone

Implemented on 19 December 2026 in the local `codex/rebuild-foundation` branch.

The subsequent collection and motion milestone is documented in
[collection-milestone.md](collection-milestone.md). It adds real category/design
routes, expanded imagery and an updated concept-art homepage entrance.

## Result

An Astro 7.5.2 static homepage using the original NE logo, supplied real room
photography, selected catalogue furniture, and the approved interaction direction.
The page introduces Furniture & Interiors and Hardware, with Inspiration and
Explore a Space available alongside ordinary collection browsing.

Contact links use the owner-confirmed `sales.newera23@gmail.com`. No telephone
or WhatsApp number is displayed. Email actions open the user's email application;
there is no new form that claims a submission has been delivered.

## Palatial revision

The owner explicitly chose black and gold, marble, symmetry, and more ornate
detailing after reviewing the lighter study. The homepage composition was rebuilt
around that choice:

- A centered original-logo masthead with furniture and hardware navigation.
- A full-width supplied room photograph in a symmetrical double-line gold frame.
- Cinzel display lettering, antique gold accents, and square inquiry actions.
- A decorative black-marble SVG surface and reusable line-work ornament.
- Aligned collection galleries and selected furniture in framed display panels.
- A timber hardware panel with real stepped mouldings in the 3D geometry.
- A symmetrical email invitation and mobile layouts matching the same direction.

The previous logo opening is restored as a brief brand reveal on page load.
It clears automatically in approximately 1.45 seconds without JavaScript, and
reduced-motion mode skips it. Photography is supplied imagery; the marble and
ornamental SVGs are decorative artwork, not photographs of completed work.

## Scope

This milestone builds the homepage. Header links reach its sections; collection
and selected-design controls open native dialog galleries. Dedicated inner pages
remain the next stages of the multi-page plan.

The previous root HTML, CSS and JavaScript are preserved in `legacy/`. The earlier
isolated interaction study remains in `concepts/depth-study/`; its logo has also
been restored to the original NE mark for consistency.

## Imagery and content

- Room photos come from the six-image upload; the video comes from the same archive.
- Furniture imagery was selected from OAK.pdf, including verified references
  AC 1002, AC 1005, SE 1004, and BD 1009.
- Kitchen, wardrobe, vanity and door references come from JAROI.pdf.
- Fourteen selected image assets have responsive WebP variants. Their source
  provenance and dimensions are recorded in `src/data/media.json`.
- The 312 MB PDF is not copied into the website or build output.
- Product text describes visible features, without invented prices, measurements,
  stock availability, company history, or client claims.

## Interaction

Pointer movement gives image surfaces restrained perspective and local light.
The 3D section uses Three.js 0.187.0. Its model, material shading, and part
separation are real 3D; the object is clearly labeled as a concept study.

The viewer module is dynamically imported as its section approaches the viewport,
rather than during the first screen. The production build's chunk-size warning
comes from the 3D module. The browser check confirmed it was deferred initially.
Specialized bundle and device-performance work can follow when product-specific
models are available.

The room explorer uses the supplied photographs and descriptive hotspots. These
link back to collections rather than pretending the photographed pieces are an
exact match to unrelated catalogue model numbers.

## Verification

- `npm run build` passes and produces a static homepage.
- Chromium checks ran against the generated production output.
- All six collection previews open and load their images.
- Selected-design switching updates the image, title, reference and email subject.
- The room explorer opens, changes details and switches room references.
- The walkthrough opens on request and pauses immediately when its dialog closes.
- 3D finish selection visibly changes the rendered object; layer separation works.
- 3D controls remain scoped to their component and do not disable normal browsing.
- Mobile navigation locks the background, closes on Escape, and restores focus
  correctly after a menu-launched gallery closes.
- Layouts at 320, 390, 560, 800, 801, 1024, 1280, 1440 and 1920 pixels show no horizontal overflow.
- Reduced-motion mode retains direct controls.
- A WebGL-disabled run shows the static fallback and keeps normal browsing enabled.
- No page errors, normal-rendering console errors, or failed HTTP responses were
  reported in the production-output smoke check.
- Desktop, mobile, room-explorer and gallery screenshots were visually reviewed.

These checks do not constitute a broad cross-browser or real-device performance
audit. No deployment, DNS change, production merge, or remote repository write
has been performed.
