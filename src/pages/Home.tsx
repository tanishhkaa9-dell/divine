import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from '../components/Cursor';
import { DragRail } from '../components/DragRail';
import { IconArrow, IconClock, IconDrag, IconPause, IconPlay, IconWhatsApp } from '../components/Icons';
import { TinStage } from '../components/TinStage';
import { DISHES, DishKey, VIDEO_CHAPTERS } from '../data/catalog';
import { PRODUCTS } from '../data/products';
import { TOUR as RANGES, countIn } from '../data/ranges';
import { Photo, useInView, usePrefersReducedMotion } from '../lib/media';
import { scrollToEl, scrollToY } from '../lib/smooth';
import { SITE, whatsappLink } from '../lib/site';

const HeroScene = lazy(() => import('../three/HeroScene'));
const RangeScene = lazy(() => import('../three/RangeScene'));

export default function Home() {
  return (
    <>
      <Hero />
      <RangeTour />
      <Dishes />
      <TinSizes />
      <FarmToTin />
      <Films />
      <TradeBand />
    </>
  );
}

/* ---------------------------------------------------------------- Hero */

function Hero() {
  const host = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: host, offset: ['start start', 'end start'] });
  const fade = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.45], [0, -60]);
  const reduced = usePrefersReducedMotion();

  const lines = ['Open a tin.', 'Dinner is', 'halfway there.'];
  return (
    <section ref={host} data-theme="dark" className="relative h-[150svh] bg-forest text-white" aria-label="Introduction">
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        {/* light: a soft leaf glow and a saffron sunrise behind the tins */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_55%_at_72%_48%,rgba(166,221,62,0.20),transparent_70%),radial-gradient(40%_35%_at_76%_86%,rgba(245,161,28,0.28),transparent_70%),linear-gradient(180deg,#062a17_0%,#0a3a20_100%)]" />
        <svg aria-hidden="true" className="absolute -bottom-[1px] left-0 h-[22svh] w-full text-saffron/90" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0 160 C 380 60, 900 40, 1440 110 L1440 200 L0 200 Z" fill="currentColor" opacity="0.14" />
          <path d="M0 185 C 420 120, 980 95, 1440 150 L1440 200 L0 200 Z" fill="currentColor" opacity="0.22" />
        </svg>

        <TinStage
          scrollHost={host}
          label="Three Divine tins: tomato puree, mango pulp and sliced black olives. Drag to turn them"
          className="absolute inset-x-0 bottom-[3svh] top-[44svh] md:top-[50svh] lg:inset-y-0 lg:left-[38%] lg:right-0"
          fallback={
            <div className="flex h-full items-center justify-center gap-[2%] pb-[6%]">
              <img src="/tins/pack/mango-pulp.webp" alt="" className="h-[52%] w-auto -rotate-6 opacity-90" />
              <img src="/tins/pack/tomato-puree.webp" alt="" className="h-[66%] w-auto" />
              <img src="/tins/pack/black-olives.webp" alt="" className="h-[52%] w-auto rotate-6 opacity-90" />
            </div>
          }
        >
          {(spin, active, red, ready) => (
            <Suspense fallback={null}>
              <HeroScene spin={spin} active={active} reduced={red} onReady={ready} />
            </Suspense>
          )}
        </TinStage>

        <motion.div style={reduced ? undefined : { opacity: fade, y: lift }} className="shell pointer-events-none relative flex h-full flex-col pt-28 md:pt-36 lg:justify-center lg:pt-16">
          <div className="pointer-events-auto max-w-[44rem] lg:max-w-[46%]">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[0.9rem] text-white/85"
            >
              <span className="size-2 rounded-full bg-leaf" aria-hidden="true" /> DIVINE and DOLCE, from Ambala, Haryana
            </motion.p>
            <h1 className="t-hero">
              {lines.map((l, i) => (
                <span key={l} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="t-lead mt-6 max-w-[34rem] text-white/80 max-lg:hidden"
            >
              {countIn('all')} products, from olives and mushrooms to fruit cocktail, mango pulp and soya chaap. Made from fresh fruit and vegetables bought directly from farmers, in home packs and catering tins.
            </motion.p>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Magnetic>
                <button type="button" className="btn btn-saffron" onClick={() => scrollToEl('#range', 0)}>
                  See the range <IconArrow className="size-5" />
                </button>
              </Magnetic>
              <Link to="/trade" className="btn glass text-white max-sm:hidden">Bulk and trade orders</Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          style={reduced ? undefined : { opacity: fade }}
          className="glass pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-[0.85rem] text-white/85 md:bottom-8 md:left-auto md:right-10 md:translate-x-0"
        >
          <IconDrag className="size-4 text-leaf" /> Drag to turn the tins
        </motion.p>
      </div>
    </section>
  );
}

/* --------------------------------------------------- The range, pinned */

function RangeTour() {
  const host = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  const keys = RANGES.map((r) => r.tin!);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = host.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, total)));
        const i = Math.floor(p * RANGES.length);
        setIndex((old) => (old === i ? old : i));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const jump = (i: number) => {
    const el = host.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (total * (i + 0.5)) / RANGES.length;
    scrollToY(top);
  };

  const r = RANGES[index];
  return (
    <section
      id="range"
      ref={host}
      data-theme="light"
      aria-label="Our canned ranges"
      className="relative"
      style={{ height: `${RANGES.length * 80 + 20}svh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden transition-colors duration-700" style={{ background: `linear-gradient(180deg, ${r.tint}, #f2f5ef 85%)` }}>
        <div className="shell grid h-full grid-rows-[auto_1fr_auto] gap-4 pb-6 pt-24 md:grid-cols-12 md:grid-rows-1 md:items-center md:gap-10 md:pb-0 md:pt-20">
          {/* list */}
          <div className="md:col-span-5">
            <h2 className="t-h1 max-md:text-[2rem]">Five ranges in the tin.</h2>
            <p className="t-body mt-3 max-w-[30rem] text-ink-2 max-md:hidden">Scroll to turn the tin to the next range, or pick one. Kitchen essentials are in <Link to="/products?range=essentials" className="font-semibold text-green underline underline-offset-4">all products</Link>.</p>
            <ol className="mt-8 hidden gap-1 md:grid" aria-label="Ranges">
              {RANGES.map((x, i) => (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === index}
                    className={`group flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition-colors ${i === index ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
                  >
                    <span className={`font-display text-sm font-bold tabular-nums ${i === index ? 'text-green' : 'text-ink-2/60'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={`font-display text-[1.15rem] font-semibold tracking-tight ${i === index ? 'text-ink' : 'text-ink-2'}`}>{x.name}</span>
                    <span className="ml-auto text-[0.85rem] text-ink-2">{countIn(x.id)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* stage: photo panel with the 3D tin in front */}
          <div className="relative min-h-0 md:col-span-7 md:h-[78svh]">
            <div className="frame absolute inset-0 rounded-[2rem] bg-forest">
              <AnimatePresence initial={false}>
                <motion.div key={r.photo} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
                  <Photo src={r.photo} alt="" sizes="(min-width: 768px) 58vw, 100vw" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/10 to-transparent md:from-forest/55" />
            </div>
            <TinStage
              label={`${r.tinName} tin. Drag to turn it`}
              className="absolute inset-y-0 right-0 w-[62%] md:w-[58%]"
              fallback={<div className="flex h-full items-center justify-center"><img src={`/tins/pack/${r.tin}.webp`} alt="" className="h-[58%] w-auto" /></div>}
            >
              {(spin, active, red, ready) => (
                <Suspense fallback={null}>
                  <RangeScene keys={keys} index={index} spin={spin} active={active} reduced={red || reduced} onReady={ready} />
                </Suspense>
              )}
            </TinStage>
            <div className="glass pointer-events-auto absolute bottom-4 left-4 max-w-[min(23rem,50%)] rounded-3xl !bg-forest/60 p-5 text-white max-md:hidden">
              <AnimatePresence mode="wait">
                <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                  <p className="t-small font-semibold text-leaf">{countIn(r.id)} products</p>
                  <h3 className="t-h3 mt-1">{r.name}</h3>
                  <p className="t-small mt-2 text-white/85">{r.line}</p>
                  <Link to={`/products?range=${r.id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-saffron hover:underline">
                    See all {countIn(r.id)} <IconArrow className="size-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* phone caption */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="t-h3">{r.name}</h3>
                  <span className="shrink-0 whitespace-nowrap text-[0.85rem] text-ink-2">{index + 1} of {RANGES.length}</span>
                </div>
                <p className="t-small mt-1.5 text-ink-2">{r.line}</p>
                <Link to={`/products?range=${r.id}`} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-green">
                  See all {countIn(r.id)} <IconArrow className="size-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
            <div className="mt-2 flex gap-1.5" aria-hidden="true">
              {RANGES.map((x, i) => (
                <span key={x.id} className={`h-1 flex-1 rounded-full transition-colors ${i <= index ? 'bg-green' : 'bg-ink/12'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Dishes rail */

const DISH_RANGE: Record<DishKey, string> = {
  pizza: 'olives-pickles',
  chaap: 'tomato-meals',
  punjabi: 'tomato-meals',
  dessert: 'fruits',
  mexican: 'olives-pickles',
};

function Dishes() {
  const dishes = Object.entries(DISHES) as [DishKey, (typeof DISHES)[DishKey]][];
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-forest py-24 text-white md:py-32" aria-labelledby="dishes-h">
      <div className="shell mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="dishes-h" className="t-h1 max-w-[14ch]">What a tin turns into.</h2>
        <p className="t-lead max-w-[30rem] text-white/75">Five dinners our tins are made for. Drag through them, then open the range behind each one.</p>
      </div>
      <DragRail label="Dishes made with Divine tins" tone="dark">
        {dishes.map(([key, d]) => (
          <Link
            key={key}
            to={`/products?range=${DISH_RANGE[key]}`}
            draggable={false}
            className="lift group relative block h-[30rem] w-[min(80vw,24rem)] shrink-0 overflow-hidden rounded-[2rem] md:h-[34rem] md:w-[26rem]"
          >
            <div className="frame absolute inset-0"><Photo src={d.img} alt={d.alt} sizes="420px" /></div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent" />
            <div className="glass absolute inset-x-3 bottom-3 rounded-3xl p-5">
              <p className="flex items-center gap-2 text-[0.85rem] font-semibold text-leaf">
                <IconClock className="size-4" /> {d.badge.split('•')[0].trim()}
              </p>
              <h3 className="t-h3 mt-1.5">{d.label}</h3>
              <p className="t-small mt-2 text-white/80">With {d.cans.map((c) => c.title.toLowerCase()).slice(0, 3).join(', ')}.</p>
            </div>
          </Link>
        ))}
      </DragRail>
    </section>
  );
}

/* --------------------------------------------------- Two tin sizes */

const SIZE_PICKS = [
  { id: 'dolce-black-olives-sliced', label: 'Black olives' },
  { id: 'dolce-jalapenos-sliced', label: 'Jalapeños' },
  { id: 'dolce-fruit-cocktail-regular', label: 'Fruit cocktail' },
  { id: 'dolce-sliced-mushroom', label: 'Sliced mushroom' },
  { id: 'dolce-tomato-puree', label: 'Tomato puree' },
  { id: 'dolce-baby-corn', label: 'Baby corn' },
];

function TinSizes() {
  const [k, setK] = useState(SIZE_PICKS[0].id);
  const p = PRODUCTS.find((x) => x.id === k)!;
  const kg = (s: string) => (s.endsWith('kg') ? parseFloat(s) * 1000 : parseFloat(s));
  const [small, large] = [...p.packs].sort((a, b) => kg(a.size) - kg(b.size));
  return (
    <section data-theme="light" className="bg-mist py-24 md:py-32" aria-labelledby="sizes-h">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 id="sizes-h" className="t-h1 max-w-[13ch]">A pack for the shelf. A tin for the kitchen.</h2>
          <p className="t-lead max-w-[32rem] text-ink-2 md:justify-self-end">Many products come in a retail pack and a catering tin. Pick one to compare them.</p>
        </div>
        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5" role="tablist" aria-label="Product">
          {SIZE_PICKS.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={x.id === k} className="chip" onClick={() => setK(x.id)}>{x.label}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.25fr]" role="tabpanel" aria-label={p.name}>
          {[
            { pk: small, who: 'For shops and homes', h: 'h-28 sm:h-32 md:h-36', bg: 'bg-white', ink: 'text-ink' },
            { pk: large, who: 'For commercial kitchens', h: 'h-36 sm:h-44 md:h-48', bg: 'bg-green', ink: 'text-white' },
          ].map((c) => (
            <article key={c.who} className={`relative flex min-h-[20rem] flex-col overflow-hidden rounded-[2rem] p-6 md:p-8 ${c.bg} ${c.ink}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`t-small font-semibold ${c.bg === 'bg-green' ? 'text-leaf' : 'text-green'}`}>{c.who}</p>
                  <AnimatePresence mode="wait">
                    <motion.p key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="mt-2 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-tight">
                      {c.pk.size}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className={`flex w-[45%] shrink-0 items-start justify-end ${c.h}`}>
                  <AnimatePresence mode="wait">
                    <motion.img key={k} src={p.pack} alt="" className="max-h-full max-w-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)]" initial={{ opacity: 0, y: 30, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ type: 'spring', stiffness: 200, damping: 22 }} />
                  </AnimatePresence>
                </div>
              </div>
              <dl className="mt-auto grid gap-3 pt-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-current/15 pb-2"><dt className="t-small opacity-75">Packs per carton</dt><dd className="font-display text-2xl font-semibold tabular-nums">{c.pk.units}</dd></div>
                <div className="flex items-baseline justify-between gap-4 border-b border-current/15 pb-2"><dt className="t-small opacity-75">Drained weight</dt><dd className="font-display text-2xl font-semibold tabular-nums">{c.pk.drained ?? '–'}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <p className="t-small mt-4 text-ink-2">{`DOLCE ${p.name}. Pack sizes from the February 2026 catalogue.`}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------ Farm to tin, stacked */

const STEPS = [
  { title: 'Bought from farmers', body: 'Fresh fruit and vegetables are procured directly from farmers.', photo: 'indian_farmers_harvest_1796627161320' },
  { title: 'Processed under strict hygiene', body: 'Our products are made by some of India’s renowned, certified manufacturers under strict hygiene conditions.', photo: 'hygienic_ambala_packing_1796627162476' },
  { title: 'Packed for every kitchen', body: 'Retail packs for shops and homes, and 2.65 to 3.1 kg tins for commercial kitchens, in cartons of 5 to 50.', photo: 'green_peas_splash_1796623360427' },
  { title: 'Sent across India', body: `Cartons go out from Ambala to stores, distributors and kitchens in ${SITE.regions.slice(0, 4).join(', ')} and beyond.`, photo: 'hero_studio_flatlay_1796598094539' },
];

function FarmToTin() {
  return (
    <section data-theme="light" className="bg-mist-2 py-24 md:py-32" aria-labelledby="farm-h">
      <div className="shell grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <h2 id="farm-h" className="t-h1">From the farm to your shelf.</h2>
            <p className="t-lead mt-5 max-w-[26rem] text-ink-2">How a Divine or Dolce product reaches you.</p>
          </div>
        </div>
        <ol className="grid gap-6 md:col-span-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="md:sticky" style={{ top: `calc(6rem + ${i * 1.25}rem)` }}>
              <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-40px_rgba(6,42,23,0.45)] sm:grid-cols-[1.1fr_1fr]">
                <div className="frame aspect-[4/3] sm:aspect-auto sm:min-h-[20rem]"><Photo src={s.photo} alt="" sizes="(min-width: 768px) 30vw, 100vw" /></div>
                <div className="flex flex-col p-6 md:p-8">
                  <span className="grid size-11 place-items-center rounded-full bg-green font-display text-lg font-bold text-white">{i + 1}</span>
                  <h3 className="t-h2 mt-5 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">{s.title}</h3>
                  <p className="t-body mt-3 text-ink-2">{s.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Films */

const FILMS = VIDEO_CHAPTERS.filter((v) => v.videoUrl.startsWith('/videos/'));

function Films() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(box, '0px');
  const reduced = usePrefersReducedMotion();
  const c = FILMS[i];

  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [inView, playing, i]);

  return (
    <section data-theme="dark" className="bg-forest py-24 text-white md:py-32" aria-labelledby="films-h">
      <div className="shell">
        <h2 id="films-h" className="t-h1 max-w-[16ch]">Straight from the tin.</h2>
        <div ref={box} className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[2rem] bg-black sm:aspect-video">
          <video
            ref={video}
            key={c.videoUrl}
            src={c.videoUrl}
            poster={c.videoUrl.replace('.mp4', '.webp')}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={c.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="glass absolute right-4 top-4 grid size-12 place-items-center rounded-full"
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? <IconPause className="size-5" /> : <IconPlay className="size-5" />}
          </button>
          <div className="absolute inset-x-3 bottom-3 grid gap-2 sm:inset-x-5 sm:bottom-5 sm:grid-cols-3" role="tablist" aria-label="Films">
            {FILMS.map((v, n) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={n === i}
                onClick={() => { setI(n); setPlaying(true); }}
                className={`rounded-2xl p-3 text-left transition-colors sm:p-4 ${n === i ? 'bg-white text-ink' : 'glass text-white hover:bg-white/20'} ${n === i ? '' : 'max-sm:hidden'}`}
              >
                <span className="block font-semibold leading-snug">{v.title}</span>
                <span className={`t-small mt-1 block ${n === i ? 'text-ink-2' : 'text-white/70'} max-sm:hidden`}>{v.highlight}</span>
              </button>
            ))}
          </div>
          <div className="absolute left-4 top-4 flex gap-1.5 sm:hidden">
            {FILMS.map((v, n) => (
              <button key={v.id} type="button" onClick={() => setI(n)} aria-label={`Film ${n + 1}: ${v.title}`} className="grid size-11 place-items-center">
                <span className={`h-1.5 w-7 rounded-full ${n === i ? 'bg-saffron' : 'bg-white/40'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- Trade band */

function TradeBand() {
  return (
    <section data-theme="light" className="bg-mist py-24 md:py-28" aria-labelledby="trade-h">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-saffron px-6 py-14 text-forest md:px-14 md:py-20">
          <img src="/catalogue/packs/divine-tomato-puree.webp" alt="" aria-hidden="true" className="absolute -bottom-12 right-[5%] hidden h-[30rem] w-auto rotate-[8deg] drop-shadow-[0_30px_30px_rgba(6,42,23,0.35)] lg:block" loading="lazy" />
          <img src="/catalogue/packs/divine-button-mushroom-large.webp" alt="" aria-hidden="true" className="absolute -bottom-20 right-[24%] hidden h-[24rem] w-auto -rotate-[10deg] drop-shadow-[0_30px_30px_rgba(6,42,23,0.35)] lg:block" loading="lazy" />
          <div className="relative max-w-[36rem]">
            <h2 id="trade-h" className="t-h1">Stocking a store or running a kitchen?</h2>
            <p className="t-lead mt-5 text-forest/85">
              We supply distributors, supermarkets, restaurants, caterers and bakeries from Ambala, by the carton: 12 to 48 retail packs, or 6 catering tins.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a className="btn bg-forest text-white hover:bg-green" href={whatsappLink('Hello, I would like trade prices for Divine Agro Foods products.')} target="_blank" rel="noreferrer">
                  <IconWhatsApp className="size-5" /> Ask for trade prices
                </a>
              </Magnetic>
              <Link to="/trade" className="btn border border-forest/25 bg-white/40 text-forest hover:bg-white/60">Become a distributor</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
