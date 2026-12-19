# New Era: product interaction direction

## Confirmed preference

The owner wants a tangible, dimensional website with a crisp, cinematic finish.
The priority is interactive products: rotation, material inspection, and a scene
that reacts to mouse actions. This adds to the multi-page showcase structure.
The optional Explore a Space feature remains a separate discovery experience.

## Initial working study

The isolated prototype is in `concepts/depth-study/`. It uses Three.js 0.187.0
with a procedural concept door pull, its mounting layers, and a timber panel.
It demonstrates real 3D geometry and material changes. The model and finish
options are illustrative, and are not an exact New Era product specification.

Its visual styling is an earlier direction study. The current Astro homepage
integrates its interactions in the owner's subsequently selected palatial
black-and-gold identity. The homepage is local and has not been deployed.

### Interactions implemented

- Pointer movement shifts lighting and adds restrained perspective motion.
- Dragging rotates the camera around the object.
- Zoom buttons, pinch, and mouse-wheel adjust the viewing distance.
- Three finish choices alter the rendered metal's color, roughness, and metalness.
- A click separates or rejoins the concept mounting layers.
- View buttons supply an accessible alternative to drag gestures.
- Reduced motion suppresses pointer-follow motion and animated transitions while
  retaining direct controls.
- Rendering settles when unchanged and pauses when offscreen or hidden.
- A static illustration appears if WebGL cannot initialize or the context is lost.

### Verification performed

The prototype was opened and rendered in Chromium using Playwright. Checks
confirmed visible changes after finish selection, layer separation, drag rotation,
and zoom. Keyboard activation, touch finish selection, and reduced-motion controls
were exercised. No page or rendering errors were reported during normal checks.

Desktop, 390-pixel, and 320-pixel layouts were checked for horizontal overflow.
Screenshots were visually reviewed; the mobile layout places the viewer before
the finish controls. A separate browser run with WebGL disabled verified the
fallback and disabled interactive controls. No broad browser compatibility or
production-device performance claim is made from these local checks.

## Applying the direction to the website

1. Use one strong interactive product moment in the first homepage concept.
2. Keep the main navigation, category information, and product descriptions
   available independently of the 3D viewer.
3. Add viewers to selected product details when accurate matching models exist.
4. Use subtle depth and lighting responses elsewhere where they clarify the
   content or invite inspection.
5. Make direct controls work with touch and keyboard; adapt graphics quality to
   the actual device and screen.

The owner used "4K effects" to describe the desired visual quality. The supplied
photos and video are below 4K resolution, and are useful as real product and room
references. Accurate high-detail viewers need appropriate geometry and textures.
Generated room artwork can support atmosphere and Inspiration content, as already
authorized, without being treated as an exact product model or completed project.

## Technical references checked

- [Three.js documentation](https://threejs.org/docs/) for 3D rendering concepts.
- [model-viewer](https://modelviewer.dev/) as another established option for
  displaying supplied product models.
- [model-viewer loading examples](https://modelviewer.dev/examples/loading/)
  for model formats, poster behavior, and adaptive rendering considerations.
- [MDN transform-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-style)
  for layered interface elements outside the actual model viewer.

The homepage now uses Astro, with the Three.js viewer imported only as the
hardware section approaches the viewport. Its zoom buttons preserve ordinary
page scrolling; wheel zoom remains a behavior of the isolated study only.
