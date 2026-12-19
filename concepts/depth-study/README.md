# New Era interaction study

An isolated direction study, separate from the existing site and its production
stack. The procedural model is a concept door pull on a walnut panel; it is not
an exact model of a supplied product or a validated mounting diagram.

## Run locally

Install the pinned dependency with `npm ci` in this directory. Serve this folder
using a local HTTP server; for example:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.

## Interactions

- Pointer movement changes light position and adds restrained perspective motion.
- Dragging rotates the view; view buttons provide keyboard-accessible rotation.
- Finish choices change the actual material color, roughness, and metalness.
- Separate the layers reveals the concept components in depth.
- Pinch, mouse-wheel, and explicit zoom buttons adjust distance.
- Reduced-motion preference suppresses pointer-follow effects and animated material
  transitions while preserving direct interactions.
- Rendering pauses when the viewer is offscreen or the document is hidden, and
  settles when the scene is unchanged. A static illustration provides a WebGL fallback.

The source photography reviewed so far is below 4K resolution. Actual high-detail
product viewers require matching 3D models and suitable textures. This procedural
study demonstrates interactions and lighting without claiming product accuracy.
