import { desktopMotionQuery } from './device.js';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const useScrollMotion = () => !reducedMotion.matches && !navigator.connection?.saveData;
const useDepthMotion = () => desktopMotionQuery.matches && !reducedMotion.matches && !navigator.connection?.saveData;
const main = document.querySelector('main');
const footer = document.querySelector('#site-footer');
const nav = document.querySelector('#primary-nav');
const menuToggle = document.querySelector('#menu-toggle');
const collectionMenu = document.querySelector('.collection-menu');

export function closeNavigation(restoreFocus = false) {
  document.body.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  main.inert = false;
  if (footer) footer.inert = false;
  collectionMenu.open = false;
  if (restoreFocus) menuToggle.focus();
}
menuToggle.addEventListener('click', () => {
  if (document.body.classList.contains('nav-open')) return closeNavigation(true);
  document.body.classList.add('nav-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close navigation');
  main.inert = true;
  if (footer) footer.inert = true;
  nav.querySelector('summary').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('nav-open')) { event.preventDefault(); closeNavigation(true); }
  if (event.key === 'Escape' && collectionMenu.open) { event.preventDefault(); collectionMenu.open = false; collectionMenu.querySelector('summary').focus(); }
  if (event.key !== 'Tab' || !document.body.classList.contains('nav-open')) return;
  const items = [menuToggle, ...nav.querySelectorAll('a, button, summary')].filter(element => !element.disabled && element.getClientRects().length);
  if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
  if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeNavigation()));
document.addEventListener('click', event => { if (!collectionMenu.contains(event.target)) collectionMenu.open = false; });
matchMedia('(max-width: 800px)').addEventListener('change', () => closeNavigation());

// Pointer listeners are only installed for a desktop pointing device.
let pointerEffectsBound = false;
function bindPointerEffects() {
  if (pointerEffectsBound || !useDepthMotion()) return;
  pointerEffectsBound = true;
  document.querySelectorAll('[data-depth]').forEach(surface => {
    let frame = 0;
    surface.addEventListener('pointermove', event => {
      if (!useDepthMotion()) return;
      const rect = surface.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const strength = Number(surface.dataset.depth) * 6;
        surface.style.setProperty('--rx', `${(0.5 - y) * strength}deg`);
        surface.style.setProperty('--ry', `${(x - 0.5) * strength}deg`);
        surface.style.setProperty('--mx', `${x * 100}%`);
        surface.style.setProperty('--my', `${y * 100}%`);

      });
    });
    surface.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      surface.style.removeProperty('--rx'); surface.style.removeProperty('--ry');
    });
  });

  const hero = document.querySelector('.hero-composition');
  if (hero) {
    let frame = 0;
    hero.addEventListener('pointermove', event => {
      if (!useDepthMotion()) return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        hero.style.setProperty('--hero-x', `${x * 24}px`);
        hero.style.setProperty('--hero-y', `${y * 18}px`);
        hero.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
        hero.style.setProperty('--my', `${(y + 0.5) * 100}%`);
      });
    });
    hero.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      hero.style.setProperty('--hero-x', '0px'); hero.style.setProperty('--hero-y', '0px');
    });
  }
}
bindPointerEffects();
desktopMotionQuery.addEventListener('change', bindPointerEffects);

// Progressive enhancement: content stays visible if scripting or observation is unavailable.
const revealTargets = document.querySelectorAll('[data-reveal], .section-heading, .introduction>*, .hardware-copy, .hardware-object, .room-showcase, .contact-main, .contact-details');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-revealed'); observer.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  revealTargets.forEach(target => { target.setAttribute('data-reveal', ''); observer.observe(target); });
  document.documentElement.classList.add('motion-ready');
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) { document.documentElement.classList.remove('motion-ready'); observer.disconnect(); }
  });
}

// Native scrolling is retained; only the visible image layers are offset.
const parallaxTargets = [...document.querySelectorAll('[data-parallax]')];
let activeParallax = new Set(parallaxTargets);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) activeParallax.add(entry.target); else activeParallax.delete(entry.target);
  }), { rootMargin: '150px' });
  parallaxTargets.forEach(target => observer.observe(target));
}
const progress = document.querySelector('.scroll-progress');
let scrollFrame = 0;
let scrollRange = 1;
function paintScroll() {
  scrollFrame = 0;
  // A local transform avoids invalidating inherited styles throughout the page.
  if (progress) progress.style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, Math.max(0, scrollY / scrollRange)) : 0})`;
  if (!useScrollMotion()) return;
  for (const target of activeParallax) {
    const rect = target.getBoundingClientRect();
    const distance = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight));
    const image = target.querySelector('img');
    if (image) image.style.setProperty('--scroll-y', `${distance * Number(target.dataset.parallax)}px`);
  }
}
function scheduleScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll); }
function measureScrollRange() { scrollRange = document.documentElement.scrollHeight - innerHeight; scheduleScroll(); }
addEventListener('scroll', scheduleScroll, { passive: true });
addEventListener('resize', measureScrollRange, { passive: true });
addEventListener('load', measureScrollRange, { once: true });
if ('ResizeObserver' in window) new ResizeObserver(measureScrollRange).observe(document.body);
measureScrollRange();
