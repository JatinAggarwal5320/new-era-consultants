// Keep touch browsing inexpensive even on phones with a high-density screen.
export const desktopMotionQuery = matchMedia('(min-width: 801px) and (hover: hover) and (pointer: fine)');
export function useLightweightViewer() {
  return !desktopMotionQuery.matches || Boolean(navigator.connection?.saveData) || (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4);
}
