import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RECIPES, RecipeItem } from '../data/catalog';
import { PRODUCTS, Pack, Product, RANGE_NAMES } from '../data/products';
import { Photo } from '../lib/media';
import { whatsappLink } from '../lib/site';
import { IconArrow, IconClock, IconWhatsApp } from './Icons';
import { Sheet } from './Sheet';

export const BRAND_NAMES = { divine: 'DIVINE', dolce: 'DOLCE' } as const;

/** Product and recipe details open from anywhere with ?product=id or ?recipe=id, so they can be shared. */
export function useDetail() {
  const [params, setParams] = useSearchParams();
  const open = useCallback(
    (kind: 'product' | 'recipe', id: string) => {
      const next = new URLSearchParams(params);
      next.delete('product');
      next.delete('recipe');
      next.set(kind, id);
      setParams(next, { preventScrollReset: true });
    },
    [params, setParams],
  );
  const close = useCallback(() => {
    const next = new URLSearchParams(params);
    next.delete('product');
    next.delete('recipe');
    setParams(next, { preventScrollReset: true, replace: true });
  }, [params, setParams]);
  return { productId: params.get('product'), recipeId: params.get('recipe'), open, close };
}

export const packLine = (k: Pack) => `${k.size} × ${k.units}`;

export function PackTable({ packs, tone = 'light' }: { packs: Pack[]; tone?: 'light' | 'dark' }) {
  const head = tone === 'dark' ? 'text-leaf border-white/25' : 'text-green border-green';
  const row = tone === 'dark' ? 'border-white/12' : 'border-line';
  return (
    <table className="w-full border-collapse text-[0.9rem] tabular-nums">
      <thead>
        <tr className={`border-b text-left text-[0.78rem] font-semibold ${head}`}>
          <th className="pb-1.5 font-semibold">Pack</th>
          <th className="pb-1.5 text-center font-semibold">Per carton</th>
          <th className="pb-1.5 text-right font-semibold">Drained</th>
        </tr>
      </thead>
      <tbody>
        {packs.map((k) => (
          <tr key={k.size + k.units} className={`border-b ${row}`}>
            <td className="py-1.5">{k.size}</td>
            <td className="py-1.5 text-center">{k.units}</td>
            <td className="py-1.5 text-right">{k.drained ?? '–'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ProductCard({ p, onOpen }: { p: Product; onOpen: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(p.id)}
      data-cursor="View"
      className="lift group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white text-left shadow-[0_1px_0_rgba(14,33,22,0.06),0_18px_40px_-28px_rgba(6,42,23,0.4)]"
    >
      <div className="frame aspect-[4/3] bg-mist-2">
        <Photo src={p.photo} alt="" sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw" />
        <img
          src={p.pack}
          alt={`${BRAND_NAMES[p.brand]} ${p.name} pack`}
          loading="lazy"
          className="absolute bottom-0 right-3 z-10 h-[52%] w-auto translate-y-[10%] drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-[2%] group-hover:rotate-[-4deg]"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-white/92 px-3 py-1.5 text-[0.78rem] font-bold text-forest shadow-sm">{BRAND_NAMES[p.brand]}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="t-h3">{p.name}</h3>
        {p.grade && <p className="t-small text-ink-2">{p.grade}</p>}
        <p className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {p.packs.map((k) => (
            <span key={k.size + k.units} className="rounded-full bg-mist px-2.5 py-1 text-[0.8rem] font-semibold text-green tabular-nums">{packLine(k)}</span>
          ))}
        </p>
      </div>
    </button>
  );
}

export function ProductSheet({ id, onClose, onOpenRecipe }: { id: string | null; onClose: () => void; onOpenRecipe: (id: string) => void }) {
  const p = PRODUCTS.find((x) => x.id === id) ?? null;
  const related = p ? PRODUCTS.filter((x) => x.range === p.range && x.id !== p.id).slice(0, 3) : [];
  const key = p?.name.split(/[ ,]/)[0].toLowerCase() ?? '';
  const recipe = p ? RECIPES.find((r) => r.ingredients.join(' ').toLowerCase().includes(key)) : undefined;
  return (
    <Sheet open={!!p} onClose={onClose} title={p?.name ?? 'Product'}>
      {p && (
        <article>
          <div className="relative aspect-[16/11] bg-forest md:aspect-[16/9]">
            <Photo src={p.photo} alt="" sizes="(min-width: 768px) 760px, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/15 to-transparent" />
            <img src={p.pack} alt={`${BRAND_NAMES[p.brand]} ${p.name} pack`} className="absolute bottom-4 right-5 h-[62%] w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]" />
            <div className="absolute bottom-5 left-5 right-[38%] text-white md:left-8">
              <p className="mb-2 flex flex-wrap gap-2 text-[0.8rem] font-semibold">
                <span className="rounded-full bg-white px-2.5 py-1 text-forest">{BRAND_NAMES[p.brand]}</span>
                <span className="rounded-full bg-white/15 px-2.5 py-1">{RANGE_NAMES[p.range]}</span>
              </p>
              <h2 className="t-h2">{p.name}</h2>
              {p.grade && <p className="mt-1 text-white/80">{p.grade}</p>}
            </div>
          </div>
          <div className="grid gap-8 p-6 md:p-8">
            <p className="t-lead text-ink">{p.description}</p>
            <section className="rounded-2xl bg-white p-5">
              <h3 className="t-h3 mb-3">Packing</h3>
              <PackTable packs={p.packs} />
              <p className="t-small mt-3 text-ink-2">From the February 2026 catalogue. Per carton is the number of packs in one shipping carton.</p>
            </section>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4"><dt className="t-small text-ink-2">Best for</dt><dd className="mt-1 font-semibold leading-snug">{p.bestFor}</dd></div>
              <div className="rounded-2xl bg-white p-4"><dt className="t-small text-ink-2">Prep</dt><dd className="mt-1 font-semibold leading-snug">{p.prep}</dd></div>
            </dl>
            <section>
              <h3 className="t-h3 mb-2">Taste and texture</h3>
              <p className="t-body text-ink-2">{p.taste}</p>
            </section>
            <section>
              <h3 className="t-h3 mb-3">How kitchens use it</h3>
              <ul className="grid gap-2">
                {p.uses.map((u) => (
                  <li key={u} className="t-body flex gap-3 rounded-2xl bg-white p-4">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-saffron" aria-hidden="true" />
                    {u}
                  </li>
                ))}
              </ul>
            </section>
            {p.storage && (
              <section className="rounded-2xl border border-line p-4">
                <h3 className="font-semibold">After opening</h3>
                <p className="t-small mt-1 text-ink-2">{p.storage}</p>
              </section>
            )}
            {recipe && <RecipeLink r={recipe} onOpen={onOpenRecipe} />}
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-saffron" target="_blank" rel="noreferrer" href={whatsappLink(`Hello, I'd like price and availability for ${BRAND_NAMES[p.brand]} ${p.name} (${p.packs.map(packLine).join(', ')}).`)}>
                <IconWhatsApp className="size-5" /> Ask price on WhatsApp
              </a>
              <Link to="/trade" className="btn btn-ghost-light" onClick={onClose}>Bulk and trade orders</Link>
            </div>
            {related.length > 0 && (
              <section>
                <h3 className="t-h3 mb-3">More in {RANGE_NAMES[p.range].toLowerCase()}</h3>
                <div className="grid grid-cols-3 gap-3">
                  {related.map((r) => (
                    <Link key={r.id} to={{ search: `?product=${r.id}` }} preventScrollReset replace className="lift block">
                      <div className="frame grid aspect-square place-items-center rounded-2xl bg-white p-3">
                        <img src={r.pack} alt="" className="h-full w-auto object-contain" loading="lazy" />
                      </div>
                      <p className="mt-2 text-[0.9rem] font-semibold leading-snug">{r.name}</p>
                      <p className="text-[0.8rem] text-ink-2">{BRAND_NAMES[r.brand]}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      )}
    </Sheet>
  );
}

function RecipeLink({ r, onOpen }: { r: RecipeItem; onOpen: (id: string) => void }) {
  return (
    <button type="button" onClick={() => onOpen(r.id)} className="lift flex items-center gap-4 rounded-2xl bg-white p-3 text-left">
      <div className="frame size-20 shrink-0 rounded-xl"><Photo src={r.image} alt="" sizes="80px" /></div>
      <div className="min-w-0">
        <p className="t-small text-ink-2">Cook with it</p>
        <p className="font-semibold leading-snug">{r.title}</p>
      </div>
      <IconArrow className="ml-auto size-5 shrink-0 text-green" />
    </button>
  );
}

export function RecipeSheet({ id, onClose }: { id: string | null; onClose: () => void }) {
  const r: RecipeItem | null = RECIPES.find((x) => x.id === id) ?? null;
  return (
    <Sheet open={!!r} onClose={onClose} title={r?.title ?? 'Recipe'}>
      {r && (
        <article>
          <div className="relative aspect-video bg-forest">
            <video src={r.videoUrl} poster={r.videoUrl.replace('.mp4', '.webp')} className="h-full w-full object-cover" autoPlay muted loop playsInline controls aria-label={`${r.title} video`} />
          </div>
          <div className="grid gap-8 p-6 md:p-8">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[0.9rem] font-semibold text-green"><IconClock className="size-4" /> {r.duration}</p>
              <h2 className="t-h2">{r.title}</h2>
              <p className="t-lead mt-3 text-ink-2">{r.summary}</p>
            </div>
            <section>
              <h3 className="t-h3 mb-3">You will need</h3>
              <ul className="grid gap-2">
                {r.ingredients.map((i) => (
                  <li key={i} className="t-body flex gap-3 rounded-2xl bg-white p-4"><span className="mt-2 size-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />{i}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="t-h3 mb-3">Method</h3>
              <ol className="grid gap-3">
                {r.steps.map((s, i) => (
                  <li key={s} className="flex gap-4 rounded-2xl bg-white p-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green font-display font-bold text-white">{i + 1}</span>
                    <span className="t-body pt-1">{s}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </article>
      )}
    </Sheet>
  );
}
