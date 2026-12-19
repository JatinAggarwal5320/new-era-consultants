import { desktopMotionQuery } from './device.js';

const section = document.querySelector('#hardware');
if (section) {
  const viewer = section.querySelector('#viewer');
  const launch = section.querySelector('#activate-viewer');
  const poster = section.querySelector('.viewer-poster');
  const close = section.querySelector('#close-viewer');
  const loading = section.querySelector('#loading-state');
  const fallback = section.querySelector('#viewer-fallback');
  const controls = section.querySelector('.hardware-study-controls');
  const tools = section.querySelector('.viewer-tools');
  const hint = section.querySelector('#viewer-hint');
  let controller;
  let module;
  let pending = false;
  let unavailable = false;
  let userClosed = false;
  let near = false;
  let lastScroll = 0;
  let timer = 0;
  let idle = 0;
  let posterTimer = 0;

  const automatic = () => !userClosed && !navigator.connection?.saveData && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cancelScheduled() {
    clearTimeout(timer);
    if (idle && 'cancelIdleCallback' in window) cancelIdleCallback(idle);
    idle = 0;
  }
  function enableControls(enabled) {
    controls.querySelectorAll('button,fieldset').forEach(control => { control.disabled = !enabled; });
    tools.querySelectorAll('button').forEach(control => { control.disabled = !enabled; });
  }
  function showPoster() {
    clearTimeout(posterTimer);
    poster.hidden = false;
    controller?.pause();
    section.dataset.viewerState = 'poster';
    launch.hidden = automatic(); close.hidden = true; loading.hidden = true;
    controls.hidden = false; tools.hidden = false; enableControls(false);
    hint.textContent = 'CONCEPT DOOR PULL · BRUSHED BRASS';
    viewer.setAttribute('aria-label', 'Concept door pull preview');
  }
  function showUnavailable() {
    unavailable = true; cancelScheduled(); showPoster();
    section.dataset.viewerState = 'unavailable';
    launch.hidden = true; fallback.hidden = false;
    controls.hidden = true; tools.hidden = true;
  }
  async function activate(event) {
    const requested = event?.type === 'click';
    const resumed = Boolean(controller);
    if (pending || unavailable) return;
    cancelScheduled(); pending = true;
    section.dataset.viewerState = 'loading';
    launch.hidden = true; loading.hidden = false;
    try {
      await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
      if (!controller) {
        module ||= await import('./product-viewer.js');
        // If browsing resumed during the download, leave the matching poster in
        // place and wait for another quiet moment before allocating the scene.
        if (!requested && !desktopMotionQuery.matches && (!near || performance.now() - lastScroll < 450)) { showPoster(); return; }
        controller = await module.initProductViewer(section);
      }
      if (!controller) { showUnavailable(); return; }
      controller.resume();
      section.dataset.viewerState = 'active';
      // Keep the matching still beneath the canvas while its original fade completes.
      if (resumed || matchMedia('(prefers-reduced-motion: reduce)').matches) poster.hidden = true;
      else posterTimer = setTimeout(() => { if (section.dataset.viewerState === 'active') poster.hidden = true; }, 750);
      loading.hidden = true; close.hidden = false;
      controls.hidden = false; tools.hidden = false; enableControls(true);
      hint.textContent = desktopMotionQuery.matches ? 'MOVE TO SHIFT THE LIGHT · DRAG TO ROTATE' : 'DRAG SIDEWAYS TO ROTATE · SCROLL TO BROWSE';
      viewer.setAttribute('aria-label', 'Interactive concept door pull');
      section.querySelector('#study-announcement').textContent = 'Interactive view ready. Use the finish and view controls to explore.';
      if (requested) close.focus({ preventScroll: true });
    } catch {
      showUnavailable();
    } finally {
      pending = false;
      if (!controller && !unavailable) scheduleAutomatic();
    }
  }
  function scheduleAutomatic() {
    cancelScheduled();
    if (!near || pending || controller || unavailable || !automatic()) return;
    if (desktopMotionQuery.matches) { activate(); return; }
    // The entrance stays automatic, but scene setup never starts mid-swipe.
    timer = setTimeout(() => {
      const start = () => { idle = 0; if (near && automatic() && performance.now() - lastScroll >= 450) activate(); };
      if ('requestIdleCallback' in window) idle = requestIdleCallback(start, { timeout: 1000 }); else start();
    }, 500);
  }
  launch.addEventListener('click', activate);
  close.addEventListener('click', () => { userClosed = true; cancelScheduled(); showPoster(); launch.focus({ preventScroll: true }); });
  section.addEventListener('viewer-unavailable', showUnavailable);
  showPoster();

  new IntersectionObserver(([entry]) => { near = entry.isIntersecting; scheduleAutomatic(); }, {
    rootMargin: desktopMotionQuery.matches ? '200px' : '0px',
  }).observe(viewer);
  addEventListener('scroll', () => { lastScroll = performance.now(); scheduleAutomatic(); }, { passive: true });
  desktopMotionQuery.addEventListener('change', scheduleAutomatic);
}
