import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { IconArrow } from './Icons';

/**
 * A horizontal row that scrolls natively (swipe on touch, trackpad or wheel with shift).
 * Arrow buttons move it a card at a time. There is no mouse dragging.
 */
export function DragRail({ children, label, tone = 'light' }: { children: ReactNode; label: string; tone?: 'light' | 'dark' }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [max, setMax] = useState(0);

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setMax(Math.max(0, el.scrollWidth - el.clientWidth));
    setPos(el.scrollLeft);
  }, []);
  useEffect(() => {
    measure();
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    el.addEventListener('scroll', measure, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', measure); };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.firstElementChild?.firstElementChild as HTMLElement | null;
    const w = (card?.offsetWidth ?? 320) + 20;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  const btn = tone === 'dark' ? 'glass text-white' : 'bg-white text-ink border border-line';
  return (
    <div role="region" aria-label={label} className="relative">
      <div ref={scroller} className="no-scrollbar overflow-x-auto overscroll-x-contain">
        <div className="flex w-max gap-5 pb-2 pl-[max(1.25rem,calc((100vw-1360px)/2+3rem))] pr-[max(1.25rem,calc((100vw-1360px)/2+3rem))] max-sm:pl-5 max-sm:pr-5">
          {children}
        </div>
      </div>
      <div className="shell mt-6 flex items-center gap-4">
        <div className={`h-[3px] flex-1 overflow-hidden rounded-full ${tone === 'dark' ? 'bg-white/15' : 'bg-ink/10'}`} aria-hidden="true">
          <div
            className="h-full rounded-full bg-saffron"
            style={{ width: max ? `${Math.max(12, Math.min(100, (pos / max) * 88 + 12))}%` : '100%' }}
          />
        </div>
        <button type="button" className={`grid size-12 place-items-center rounded-full ${btn} disabled:opacity-35`} onClick={() => step(-1)} disabled={pos <= 1} aria-label="Previous">
          <IconArrow className="size-5 rotate-180" />
        </button>
        <button type="button" className={`grid size-12 place-items-center rounded-full ${btn} disabled:opacity-35`} onClick={() => step(1)} disabled={pos >= max - 1} aria-label="Next">
          <IconArrow className="size-5" />
        </button>
      </div>
    </div>
  );
}
