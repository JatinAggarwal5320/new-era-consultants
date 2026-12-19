import { desktopMotionQuery, useLightweightViewer } from './device.js';

const section = document.querySelector('#hardware');
if (section) {
  const launch = section.querySelector('#activate-viewer');
  const close = section.querySelector('#close-viewer');
  const loading = section.querySelector('#loading-state');
  const fallback = section.querySelector('#viewer-fallback');
  const controls = section.querySelector('.hardware-study-controls');
  const tools = section.querySelector('.viewer-tools');
  const hint = section.querySelector('#viewer-hint');
  let controller;
  let pending = false;
  let unavailable = false;

  function showPoster() {
    controller?.pause();
    section.dataset.viewerState = 'poster';
    launch.hidden = false; close.hidden = true; loading.hidden = true;
    controls.hidden = true; tools.hidden = true;
    hint.textContent = 'CONCEPT DOOR PULL · BRUSHED BRASS';
    section.querySelector('#viewer').setAttribute('aria-label', 'Concept door pull preview');
  }
  function showUnavailable() {
    unavailable = true; showPoster();
    section.dataset.viewerState = 'unavailable';
    launch.hidden = true; fallback.hidden = false;
  }
  async function activate(event) {
    const requested = event?.type === 'click';
    if (pending || unavailable) return;
    pending = true;
    section.dataset.viewerState = 'loading';
    launch.hidden = true; loading.hidden = false;
    try {
      // The loading state gets a painted frame before any shader/texture setup.
      await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
      if (!controller) {
        const { initProductViewer } = await import('./product-viewer.js');
        controller = initProductViewer(section);
      }
      if (!controller) { showUnavailable(); return; }
      controller.resume();
      section.dataset.viewerState = 'active';
      loading.hidden = true; close.hidden = false;
      controls.hidden = false; tools.hidden = false;
      hint.textContent = desktopMotionQuery.matches ? 'MOVE TO SHIFT THE LIGHT · DRAG TO ROTATE' : 'DRAG TO ROTATE · USE THE BUTTONS TO ZOOM';
      section.querySelector('#viewer').setAttribute('aria-label', 'Interactive concept door pull');
      section.querySelector('#study-announcement').textContent = 'Interactive view ready. Use the finish and view controls to explore.';
      if (requested) close.focus({ preventScroll: true });
    } catch {
      showUnavailable();
    } finally { pending = false; }
  }
  launch.addEventListener('click', activate);
  close.addEventListener('click', () => { showPoster(); launch.focus({ preventScroll: true }); });
  section.addEventListener('viewer-unavailable', showUnavailable);
  showPoster();

  // Touchscreens and lower-memory/data-saving devices load 3D only on request.
  const autoStart = () => !useLightweightViewer() && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && autoStart()) { observer.disconnect(); activate(); }
  }, { rootMargin: '200px' });
  observer.observe(section);
  desktopMotionQuery.addEventListener('change', () => {
    const rect = section.getBoundingClientRect();
    if (!controller && autoStart() && rect.top < innerHeight + 200 && rect.bottom > -200) { observer.disconnect(); activate(); }
  });
}
