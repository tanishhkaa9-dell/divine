import { useEffect, useRef } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '../lib/media';

/**
 * A two-part cursor: a dot that sits on the pointer and a ring that trails it.
 * Over links and buttons the ring grows; over anything with data-cursor="Label" it fills
 * and shows that label (Drag, View, Play). Only on mouse/trackpad, never on touch.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine) return;
    const html = document.documentElement;
    html.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const lerp = reduced ? 1 : 0.2;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      dot.current?.classList.remove('is-hidden');
      ring.current?.classList.remove('is-hidden');
    };
    const over = (e: Event) => {
      const t = e.target as Element | null;
      const labelled = t?.closest?.('[data-cursor]') as HTMLElement | null;
      const link = t?.closest?.('a, button, [role="button"], label, select, summary');
      const r = ring.current;
      if (!r) return;
      r.classList.toggle('is-label', !!labelled);
      r.classList.toggle('is-link', !labelled && !!link);
      if (label.current) label.current.textContent = labelled?.dataset.cursor ?? '';
      dot.current?.classList.toggle('is-hidden', !!labelled);
    };
    const leave = () => {
      dot.current?.classList.add('is-hidden');
      ring.current?.classList.add('is-hidden');
    };
    const tick = () => {
      rx += (x - rx) * lerp; ry += (y - ry) * lerp;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => {
      html.classList.remove('has-cursor');
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [fine, reduced]);

  if (!fine) return null;
  return (
    <>
      <div ref={ring} className="cursor-ring is-hidden" aria-hidden="true">
        <span ref={label} />
      </div>
      <div ref={dot} className="cursor-dot is-hidden" aria-hidden="true" />
    </>
  );
}

/** Pulls its child gently toward the pointer while hovered (mouse only). */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
    };
    const onLeave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [fine, reduced, strength]);
  return (
    <span ref={ref} className="inline-flex" style={{ transition: 'transform 380ms cubic-bezier(0.22,1,0.36,1)' }}>
      {children}
    </span>
  );
}
