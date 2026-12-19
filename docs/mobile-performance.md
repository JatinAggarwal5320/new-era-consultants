# Mobile scrolling with the original visual direction

The owner reported slow Chrome scrolling on a low-end Redmi device and explicitly
prioritized retaining the site's royal aesthetic. This change is based on the
merged rebuild at `72670dd`.

## Visual behavior retained

- Original hero artwork, typography, colors, ornament and composition.
- Original mobile reveal choreography, including the 0.8/0.9-second transitions.
- Image parallax and the original frosted header with its 16 px backdrop blur.
- Automatic 3D on mobile when the display is visible and scrolling settles.
- Finish swatches and layer controls above the mobile display.
- Mouse-driven depth, parallax and full-quality rendering on desktop.

The hardware image is an exact-view poster of the concept model while its scene
loads. It does not replace automatic interaction with a required button. A manual
activation button is available for Data Saver, reduced-motion preference, or after
the visitor explicitly closes the interactive view.

## Work removed from the critical path

The original canvas captured vertical swipes, so users rotated the object instead
of scrolling. Touch action now permits vertical page panning; horizontal gestures
continue to rotate the model. This is verified against the active WebGL canvas,
not just the static poster.

On mobile, scene allocation waits for 500 ms of settled scrolling and an idle
opportunity, and is postponed again if browsing resumes during its module download.
Shaders compile asynchronously where supported. Once initialized, rendering settles
and pauses offscreen; closing/reopening reuses the same canvas.

The constant wood-grain and brushed-metal maps are pre-rendered assets, avoiding
procedural drawing on every visitor's device. Mobile uses antialiasing, a 1.5 pixel
ratio cap, appropriately sized textures and a 512 px soft-shadow map. Desktop keeps
the full environment and shadow quality. The original procedural generators remain
as a load-failure fallback.

Scroll progress changes only the progress element's transform. Page height is
cached with ResizeObserver. Parallax updates are limited to visible image leaves,
so they do not invalidate inherited styles throughout the document. Completed
reveal transitions release their translate layer. Identity perspective layers
that cannot move on a touch-only device are omitted without a visible change.

The existing decorative marble is a cached 7.4 KB raster of the same SVG rather
than live turbulence/displacement filters. Two-column thumbnails advertise their
actual display size instead of unnecessarily requesting full-width variants.

## Verification

- Same-viewport before/after captures and computed appearance comparisons.
- Mobile font, type size, color, header blur and reveal duration match the baseline.
- Mobile image parallax and the original entrance animation remain active.
- Automatic 3D after scrolling settles, active-canvas vertical scrolling and sideways rotation.
- Material changes, layer separation, pause/resume, and single-canvas reuse.
- Preserved desktop mouse movement and automatic full-quality 3D.
- Mobile navigation, real-room dialogs, catalogue search and category filtering.
- Reduced-motion preference, Data Saver, unavailable WebGL, and responsive layouts.

Records are in `docs/performance/mobile-verification.json` and
`docs/performance/mobile-scroll-comparison.json`. Before/after screenshots are in
`docs/previews/mobile-performance/`.

## Controlled scrolling comparison

Chromium touch emulation used a 393 x 852 CSS-pixel viewport, device scale factor
2, 6x CPU throttling and the same eleven native swipe gestures. Both the original
and refined builds were served locally to reduce network variation.

| Post-load metric | Original | Refined with motion retained |
| --- | ---: | ---: |
| Main-thread tasks longer than 50 ms | 13 | 0 |
| Total duration of those tasks | 5,030 ms | 0 ms |
| Frames longer than 50 ms | 18 | 0 |
| Style recalculation time | 1,739 ms | 161 ms |
| Swipe sequence reaches the page bottom | No | Yes |

The refined run postpones scene creation during the continuous swipe sequence;
a separate functional run verifies automatic activation once the visitor stops.
These measurements are not a physical Redmi benchmark or a guarantee for every
device. The real-device check should use the deployment preview or the production
build after merge.
