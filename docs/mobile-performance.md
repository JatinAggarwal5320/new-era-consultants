# Mobile scrolling performance

The owner reported slow homepage scrolling in Chrome on a low-end Redmi device,
while the laptop experience worked well. This fix is based on the merged rebuild
at `72670dd` and preserves the desktop interaction direction.

## Problems reproduced

- Touch scrolling over the live WebGL canvas rotated the object instead of moving
  the page. A repeated swipe sequence stopped at the hardware section.
- The 3D viewer initialized automatically while browsing, with desktop-sized
  procedural textures, environment lighting and real-time shadow maps.
- Scroll updates wrote an inherited CSS variable on the document root and moved
  image layers on touchscreens, causing unnecessary style and rendering work.
- The sticky mobile header blurred the moving content behind it.
- Decorative marble used live SVG turbulence/displacement filters.
- Two-column collection thumbnails advertised a nearly full-width image slot,
  which selected unnecessarily large image variants on high-density phones.

## Changes

Touchscreens and narrow layouts use static image layers and short opacity reveals.
The royal colors, ornament, background pattern and source photography remain.
Desktop mouse depth, parallax and automatic 3D near the hardware section remain.

Phones show a small pre-rendered hardware poster. The 3D code is imported only
when the visitor chooses **Explore in 3D**. View controls and finishes appear below
the image on mobile. **Close 3D** pauses rendering and returns to a scrollable
poster. Reopening reuses the existing canvas instead of creating another context.
Low-memory and data-saving devices also require explicit activation.

The active phone viewer uses a capped pixel ratio of 1.25, smaller procedural
textures, fewer geometry segments, a smaller environment map and no real-time
shadow maps. Edge antialiasing is retained. Controls still support rotation, zoom,
material changes and layer separation.

The progress rule now updates its own transform. Page height is cached with a
ResizeObserver. Parallax calculations and pointer listeners are limited to desktop
pointing devices. Mobile backdrop blur, masked highlights and continuously moving
scroll indicators are removed. Marble is a cached 7.4 KB WebP raster exported
from the original SVG, and collection thumbnail sizes match the two-column layout.

## Verification

Production-output browser checks cover:

- No WebGL module or canvas during ordinary touch browsing.
- A swipe beginning over the poster moves the page.
- Explicit 3D activation, lightweight resolution and visible finish changes.
- Layer separation, closing, reopening and reuse of one canvas.
- Preserved desktop mouse response and automatic full-quality viewer behavior.
- Mobile navigation, real-room dialogs and catalogue search/filtering.
- Reduced motion, unavailable WebGL, and layouts from 320 to 1440 pixels.

Measurements are recorded in `docs/performance/mobile-scroll-comparison.json`.
The comparison uses Chromium touch emulation, a 393 x 852 CSS-pixel viewport,
device scale factor 2 and 6x CPU throttling, with the same eleven native swipe
gestures. Both baseline and fixed builds were served locally to reduce network
variation. The baseline build comes from the merged `main` commit above.

In this controlled run:

| Post-load metric | Before | After |
| --- | ---: | ---: |
| Main-thread tasks longer than 50 ms | 13 | 0 |
| Total duration of those tasks | 5,030 ms | 0 ms |
| Frames longer than 50 ms | 18 | 0 |
| Style recalculation time | 1,739 ms | 42 ms |
| 3D loaded during ordinary scrolling | Yes | No |
| Swipe sequence reaches the page bottom | No | Yes |

These are controlled development measurements, not FPS or responsiveness claims
for every Redmi device. A physical-device retest should use the deployed preview
or production build after the fix is merged.
