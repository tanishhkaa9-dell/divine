import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { lockScroll } from '../lib/smooth';
import { SITE, whatsappLink } from '../lib/site';
import { Magnetic } from './Cursor';
import { CATALOGUE_PDF } from '../data/products';
import { IconMenu, IconClose, IconWhatsApp } from './Icons';

export const NAV = [
  { to: '/products', label: 'Products' },
  { to: '/brands', label: 'Brands' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/trade', label: 'Trade & bulk' },
  { to: '/about', label: 'About' },
];

/** Reads the data-theme of whatever section sits under the bar. */
function useThemeUnderNav() {
  const [dark, setDark] = useState(true);
  const loc = useLocation();
  useEffect(() => {
    let raf = 0;
    const check = () => {
      const els = document.elementsFromPoint(window.innerWidth / 2, 36);
      const host = els.map((e) => e.closest('[data-theme]')).find(Boolean) as HTMLElement | undefined;
      setDark(host?.dataset.theme === 'dark');
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    check();
    const t = setTimeout(check, 120);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { clearTimeout(t); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [loc.pathname]);
  return dark;
}

export function Nav() {
  const dark = useThemeUnderNav();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => { lockScroll(open); return () => lockScroll(false); }, [open]);

  const tone = dark || open ? 'text-white' : 'text-ink';
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-saffron focus:px-5 focus:py-3 focus:font-semibold focus:text-forest">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-[100] pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="shell">
          <nav
            aria-label="Main"
            className={`flex h-16 items-center justify-between gap-4 rounded-full pl-3 pr-2 transition-colors duration-300 ${open ? 'bg-transparent' : dark ? 'glass !bg-forest/88' : 'glass-light !bg-white/88'} ${tone}`}
          >
            <Link to="/" className="flex shrink-0 items-center gap-3 rounded-full pr-2" aria-label="Divine Agro Foods, home">
              <img src="/brand/logo.webp" alt="" width={500} height={392} className="h-11 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]" />
              <span className="hidden font-display text-[1.05rem] font-semibold leading-none tracking-tight sm:block">
                Divine Agro Foods
              </span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `relative inline-flex h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors ${
                        isActive
                          ? dark ? 'bg-white/14 text-white' : 'bg-green text-white'
                          : dark ? 'text-white/85 hover:text-white' : 'text-ink/80 hover:text-ink'
                      }`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={CATALOGUE_PDF}
                download
                aria-label="Download catalogue (PDF)"
                className={`btn hidden h-12 md:inline-flex ${dark ? 'bg-white/14 text-white hover:bg-white/22' : 'btn-ghost-light'}`}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14" /></svg>
                Catalogue
              </a>
              <Magnetic>
                <a href={whatsappLink('Hello Divine Agro Foods, I would like to know more about your products.')} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="btn btn-saffron hidden h-12 sm:inline-flex">
                  <IconWhatsApp className="size-5" />
                  <span className="lg:sr-only xl:not-sr-only">WhatsApp us</span>
                </a>
              </Magnetic>
              <button
                type="button"
                className={`grid size-12 place-items-center rounded-full lg:hidden ${dark || open ? 'bg-white/12' : 'bg-ink/6'}`}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <IconClose className="size-6" /> : <IconMenu className="size-6" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[90] flex flex-col bg-forest/92 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 text-white backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.04 }}>
                  <NavLink to={n.to} end className={({ isActive }) => `block py-2.5 font-display text-[2.25rem] font-semibold tracking-tight ${isActive ? 'text-leaf' : 'text-white'}`}>
                    {n.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3">
              <a href={CATALOGUE_PDF} download className="btn glass w-full text-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14" /></svg>
                Download catalogue (PDF)
              </a>
              <a href={whatsappLink('Hello Divine Agro Foods, I would like to know more about your products.')} target="_blank" rel="noreferrer" className="btn btn-saffron w-full">
                <IconWhatsApp className="size-5" /> WhatsApp {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} className="btn glass w-full text-white">{SITE.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
