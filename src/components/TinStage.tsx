import { ReactNode, useEffect, useRef, useState } from 'react';
import { hasWebGL, useInView, usePrefersReducedMotion } from '../lib/media';
import { SpinState, newSpin } from '../three/spin';

/**
 * Hosts a 3D tin scene. Handles finger and mouse dragging (horizontal drag spins the tin,
 * vertical swipes still scroll the page), pointer tilt, pausing off screen, and a still
 * pack shot for browsers without WebGL.
 */
export function TinStage({
  className = '',
  fallback,
  label = 'Drag to turn the tin',
  scrollHost,
  children,
}: {
  className?: string;
  fallback: ReactNode;
  label?: string;
  /** Element whose scroll progress (0 at top of viewport, 1 when scrolled past) drives spin.scroll */
  scrollHost?: React.RefObject<HTMLElement | null>;
  children: (spin: SpinState, active: boolean, reduced: boolean, onReady: () => void) => ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const spin = useRef<SpinState>(newSpin());
  const inView = useInView(wrap, '120px');
  const reduced = usePrefersReducedMotion();
  const [gl] = useState(() => hasWebGL());
  const [mounted, setMounted] = useState(false);
  const [hinted, setHinted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => { if (inView) setMounted(true); }, [inView]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const s = spin.current;
    let lastX = 0, lastT = 0, startX = 0, startY = 0, decided = false, id = -1;
    const down = (e: PointerEvent) => {
      id = e.pointerId; startX = lastX = e.clientX; startY = e.clientY; lastT = performance.now(); decided = e.pointerType === 'mouse';
      if (decided) { s.dragging = true; el.setPointerCapture(id); }
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.pointerType === 'mouse') {
        s.px = ((e.clientX - r.left) / r.width) * 2 - 1;
        s.py = ((e.clientY - r.top) / r.height) * 2 - 1;
      }
      if (e.pointerId !== id) return;
      if (!decided) {
        const dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
        if (dx + dy < 6) return;
        decided = true;
        if (dx > dy) { s.dragging = true; el.setPointerCapture(id); } else { id = -1; return; }
      }
      if (!s.dragging) return;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      const d = (e.clientX - lastX) * 0.012;
      s.angle += d;
      s.velocity = Math.max(-14, Math.min(14, d / dt));
      lastX = e.clientX; lastT = now;
      if (!hinted) setHinted(true);
    };
    const up = () => { s.dragging = false; id = -1; };
    const leave = () => { s.px = 0; s.py = 0; };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('pointerleave', leave);
    };
  }, [hinted]);

  // scroll progress of the host section
  useEffect(() => {
    const host = scrollHost?.current;
    if (!host) return;
    let raf = 0;
    const tick = () => {
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      spin.current.scroll = p;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollHost]);

  // keyboard: arrow keys turn the tin
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { spin.current.angle -= 0.35; spin.current.velocity = -1.5; }
    if (e.key === 'ArrowRight') { spin.current.angle += 0.35; spin.current.velocity = 1.5; }
  };

  return (
    <div
      ref={wrap}
      className={`select-none ${/\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'} ${className}`}
      style={{ touchAction: 'pan-y' }}
      data-cursor={gl ? 'Drag' : undefined}
      tabIndex={gl ? 0 : -1}
      role={gl ? 'img' : undefined}
      aria-label={gl ? `${label}. Use the left and right arrow keys to turn it.` : undefined}
      onKeyDown={onKey}
    >
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 0 : 1 }} aria-hidden={ready}>
        {fallback}
      </div>
      {gl && mounted && (
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
          {children(spin.current, inView, reduced, () => setReady(true))}
        </div>
      )}
    </div>
  );
}
