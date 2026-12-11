import { animate, motion, useMotionValue } from 'motion/react';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { IconArrow } from './Icons';

/**
 * A horizontal row you can fling with a finger or drag with the mouse.
 * Arrow buttons move it a card at a time for keyboard and mouse-wheel users.
 */
export function DragRail({ children, label, tone = 'light' }: { children: ReactNode; label: string; tone?: 'light' | 'dark' }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const [pos, setPos] = useState(0);
  const dragged = useRef(false);

  const measure = useCallback(() => {
    if (!outer.current || !inner.current) return;
    setLimit(Math.min(0, outer.current.clientWidth - inner.current.scrollWidth));
  }, []);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (outer.current) ro.observe(outer.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, [measure]);
  useEffect(() => x.on('change', (v) => setPos(v)), [x]);

  const step = (dir: 1 | -1) => {
    const card = inner.current?.firstElementChild as HTMLElement | null;
    const w = (card?.offsetWidth ?? 320) + 20;
    const to = Math.max(limit, Math.min(0, x.get() - dir * w));
    animate(x, to, { type: 'spring', stiffness: 260, damping: 34 });
  };

  const btn = tone === 'dark' ? 'glass text-white' : 'bg-white text-ink border border-line';
  return (
    <div role="region" aria-label={label} className="relative">
      <div ref={outer} className="overflow-hidden" data-cursor="Drag">
        <motion.div
          ref={inner}
          className="flex w-max gap-5 pb-2 pl-[max(1.25rem,calc((100vw-1360px)/2+3rem))] pr-[max(1.25rem,calc((100vw-1360px)/2+3rem))] max-sm:pl-5 max-sm:pr-5"
          style={{ x, touchAction: 'pan-y' }}
          drag="x"
          dragConstraints={{ left: limit, right: 0 }}
          dragElastic={0.08}
          dragTransition={{ power: 0.35, timeConstant: 260 }}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={() => { setTimeout(() => { dragged.current = false; }, 60); }}
          onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); } }}
        >
          {children}
        </motion.div>
      </div>
      <div className="shell mt-6 flex items-center gap-4">
        <div className={`h-[3px] flex-1 overflow-hidden rounded-full ${tone === 'dark' ? 'bg-white/15' : 'bg-ink/10'}`} aria-hidden="true">
          <div
            className="h-full rounded-full bg-saffron"
            style={{ width: limit ? `${Math.max(12, Math.min(100, ((pos / limit) * 88) + 12))}%` : '100%' }}
          />
        </div>
        <button type="button" className={`grid size-12 place-items-center rounded-full ${btn} disabled:opacity-35`} onClick={() => step(-1)} disabled={pos >= -1} aria-label="Previous">
          <IconArrow className="size-5 rotate-180" />
        </button>
        <button type="button" className={`grid size-12 place-items-center rounded-full ${btn} disabled:opacity-35`} onClick={() => step(1)} disabled={pos <= limit + 1} aria-label="Next">
          <IconArrow className="size-5" />
        </button>
      </div>
    </div>
  );
}
