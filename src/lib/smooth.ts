import Lenis from 'lenis';

let lenis: Lenis | null = null;
let raf = 0;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3.2), touchMultiplier: 1.4 });
  const loop = (t: number) => {
    lenis?.raf(t);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}

export function stopSmoothScroll() {
  cancelAnimationFrame(raf);
  lenis?.destroy();
  lenis = null;
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0 });
}

export function scrollToEl(el: Element | string, offset = -80) {
  const target = typeof el === 'string' ? document.querySelector(el) : el;
  if (!target) return;
  if (lenis) lenis.scrollTo(target as HTMLElement, { offset });
  else (target as HTMLElement).scrollIntoView({ behavior: 'smooth' });
}

/** Freeze page scroll while a sheet or menu is open. */
export function lockScroll(locked: boolean) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}
