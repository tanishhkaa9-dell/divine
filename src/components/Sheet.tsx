import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { lockScroll } from '../lib/smooth';
import { IconClose } from './Icons';

function useIsPhone() {
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

/**
 * A panel for details. On phones it is a bottom sheet you can drag down to close;
 * on larger screens it slides in from the right.
 */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const phone = useIsPhone();
  const panel = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const returnTo = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement;
    lockScroll(true);
    const t = setTimeout(() => panel.current?.focus(), 30);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', key);
      lockScroll(false);
      (returnTo.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[150]" role="dialog" aria-modal="true" aria-label={title}>
          <motion.button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 bg-forest/55 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            tabIndex={-1}
            className={
              phone
                ? 'absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col overflow-hidden rounded-t-[2rem] bg-mist outline-none'
                : 'absolute inset-y-3 right-3 flex w-[min(760px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[2rem] bg-mist outline-none shadow-2xl'
            }
            initial={phone ? { y: '100%' } : { x: '105%' }}
            animate={phone ? { y: 0 } : { x: 0 }}
            exit={phone ? { y: '100%' } : { x: '105%' }}
            transition={{ type: 'spring', damping: 34, stiffness: 320, mass: 0.9 }}
            drag={phone ? 'y' : false}
            dragListener={false}
            dragControls={controls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.9 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onClose();
            }}
          >
            {phone && (
              <div
                className="flex h-8 shrink-0 cursor-grab touch-none items-center justify-center"
                onPointerDown={(e) => controls.start(e)}
                aria-hidden="true"
              >
                <span className="h-1.5 w-12 rounded-full bg-ink/25" />
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="glass-light absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full text-ink"
            >
              <IconClose className="size-5" />
            </button>
            <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
