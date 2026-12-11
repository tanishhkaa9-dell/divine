import { AnimatePresence, motion } from 'motion/react';
import { useDeferredValue, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { IconSearch } from '../components/Icons';
import { PageHead } from '../components/PageHead';
import { BRAND_NAMES, ProductCard, useDetail } from '../components/Products';
import { CatalogueButton } from '../components/CatalogueButton';
import { BrandKey, PRODUCTS, RangeKey } from '../data/products';
import { RANGES, countIn } from '../data/ranges';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const range = (params.get('range') as RangeKey | null) ?? 'all';
  const brand = (params.get('brand') as BrandKey | null) ?? 'all';
  const [q, setQ] = useState('');
  const query = useDeferredValue(q.trim().toLowerCase());
  const detail = useDetail();

  const set = (key: 'range' | 'brand', value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { preventScrollReset: true, replace: true });
  };

  const list = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (range === 'all' || p.range === range) &&
          (brand === 'all' || p.brand === brand) &&
          (!query || `${p.name} ${p.grade ?? ''} ${p.description} ${p.bestFor} ${BRAND_NAMES[p.brand]}`.toLowerCase().includes(query)),
      ),
    [range, brand, query],
  );

  return (
    <>
      <PageHead
        title="Every product we make."
        lead={`${countIn('all')} products from the February 2026 catalogue, under the DIVINE and DOLCE brands. Open one for pack sizes, cartons and uses.`}
        aside={<CatalogueButton />}
      />
      <section data-theme="light" className="bg-mist pb-24">
        <div className="sticky top-[5.5rem] z-40 pt-4">
          <div className="shell">
            <div className="glass-light flex flex-col gap-3 rounded-[1.75rem] p-3 lg:flex-row lg:items-center">
              <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 lg:mx-0 lg:flex-1 lg:px-0" role="group" aria-label="Range">
                <button type="button" className="chip" aria-pressed={range === 'all'} onClick={() => set('range', 'all')}>
                  All <span className="opacity-60">{countIn('all')}</span>
                </button>
                {RANGES.map((c) => (
                  <button key={c.id} type="button" className="chip" aria-pressed={range === c.id} onClick={() => set('range', c.id)}>
                    {c.name} <span className="opacity-60">{countIn(c.id)}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <label className="relative flex-1 lg:w-52 lg:flex-none">
                  <span className="sr-only">Search products</span>
                  <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-2" />
                  <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-4 text-base outline-none focus:border-green" />
                </label>
                <select aria-label="Brand" value={brand} onChange={(e) => set('brand', e.target.value)} className="h-11 rounded-full border border-line bg-white px-4 text-[0.95rem] font-medium outline-none focus:border-green">
                  <option value="all">All brands</option>
                  <option value="divine">DIVINE</option>
                  <option value="dolce">DOLCE</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="shell mt-8">
          <p className="t-small mb-5 text-ink-2" aria-live="polite">{list.length === 1 ? '1 product' : `${list.length} products`}</p>
          {list.length === 0 ? (
            <div className="rounded-[2rem] bg-white p-10 text-center">
              <p className="t-h3">Nothing matches “{q}”.</p>
              <p className="t-body mt-2 text-ink-2">Try a shorter word, or clear the filters.</p>
              <button type="button" className="btn btn-green mt-6" onClick={() => { setQ(''); setParams({}, { replace: true }); }}>Clear filters</button>
            </div>
          ) : (
            <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence initial={false}>
                {list.map((p) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
                    <ProductCard p={p} onOpen={(id) => detail.open('product', id)} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </section>
    </>
  );
}
