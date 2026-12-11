import { Link } from 'react-router-dom';
import { CatalogueButton } from '../components/CatalogueButton';
import { DragRail } from '../components/DragRail';
import { IconArrow, IconWhatsApp } from '../components/Icons';
import { PageHead } from '../components/PageHead';
import { useDetail } from '../components/Products';
import { BrandKey, PRODUCTS } from '../data/products';
import { Photo } from '../lib/media';
import { whatsappLink } from '../lib/site';

const BRANDS: { id: BrandKey; name: string; logo: string; line: string; story: string; photo: string; theme: 'dark' | 'light' }[] = [
  {
    id: 'divine',
    name: 'DIVINE',
    logo: '/brand/logo.webp',
    line: 'The power of purity',
    story: 'Our Premium Choice range in the new DIVINE pack: mushrooms, baby corn, tomato puree, pineapple, fruit cocktails and cherries, plus kitchen essentials.',
    photo: 'brands_heritage_kitchen_1796626545444',
    theme: 'dark',
  },
  {
    id: 'dolce',
    name: 'DOLCE',
    logo: '/brand/dolce.webp',
    line: 'DOLCE canned food, presented by Divine Agro Foods',
    story: 'Olives, jalapeños and pickles, fruits and mango pulp, mushrooms, corn and peas, tomatoes, baked beans and ready meals, in home packs and catering tins.',
    photo: 'fruit_pineapple_rings_cocktail_1796622801092',
    theme: 'light',
  },
];

export default function Brands() {
  const detail = useDetail();
  return (
    <>
      <PageHead title="Our brands." lead="Divine Agro Foods sells under DIVINE and DOLCE, and also offers Foodkart." aside={<CatalogueButton />} />
      {BRANDS.map((b) => {
        const items = PRODUCTS.filter((p) => p.brand === b.id);
        const dark = b.theme === 'dark';
        return (
          <section key={b.id} data-theme={b.theme} className={`py-20 md:py-28 ${dark ? 'bg-forest text-white' : 'bg-mist text-ink'}`} aria-labelledby={`b-${b.id}`}>
            <div className="shell grid gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <div className="mb-6 inline-grid h-28 place-items-center rounded-3xl bg-white px-5"><img src={b.logo} alt="" className="max-h-24 w-auto" loading="lazy" /></div>
                <p className={`text-[0.95rem] font-semibold ${dark ? 'text-leaf' : 'text-green'}`}>{b.line}</p>
                <h2 id={`b-${b.id}`} className="mt-2 font-display text-[clamp(3.5rem,9vw,7.5rem)] font-extrabold leading-[0.85] tracking-[-0.045em]">{b.name}</h2>
                <p className={`t-lead mt-6 max-w-[30rem] ${dark ? 'text-white/80' : 'text-ink-2'}`}>{b.story}</p>
                <Link to={`/products?brand=${b.id}`} className={`btn mt-8 ${dark ? 'btn-saffron' : 'btn-green'}`}>
                  See {items.length} {b.name} products <IconArrow className="size-5" />
                </Link>
              </div>
              <div className="frame aspect-[4/3] rounded-[2rem] md:col-span-7"><Photo src={b.photo} alt="" sizes="(min-width: 768px) 58vw, 100vw" /></div>
            </div>
            <div className="mt-14">
              <DragRail label={`${b.name} products`} tone={dark ? 'dark' : 'light'}>
                {items.map((p) => (
                  <button key={p.id} type="button" data-cursor="View" onClick={() => detail.open('product', p.id)} className={`lift w-[15rem] shrink-0 overflow-hidden rounded-[1.5rem] text-left ${dark ? 'bg-white/6' : 'bg-white'}`}>
                    <div className={`grid aspect-square place-items-center p-5 ${dark ? 'bg-white/5' : 'bg-mist'}`}>
                      <img src={p.pack} alt="" className="h-full w-auto object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.3)]" loading="lazy" draggable={false} />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-[1.1rem] font-semibold leading-tight">{p.name}</h3>
                      <p className={`t-small mt-1 ${dark ? 'text-white/70' : 'text-ink-2'}`}>{p.packs.map((k) => `${k.size} × ${k.units}`).join(', ')}</p>
                    </div>
                  </button>
                ))}
              </DragRail>
            </div>
          </section>
        );
      })}
      <section data-theme="dark" className="bg-forest py-20 text-white" aria-labelledby="b-foodkart">
        <div className="shell grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4"><div className="inline-grid h-28 place-items-center rounded-3xl bg-white px-6"><img src="/brand/foodkart.webp" alt="" className="max-h-20 w-auto" loading="lazy" /></div></div>
          <div className="md:col-span-8">
            <h2 id="b-foodkart" className="t-h1">Foodkart</h2>
            <p className="t-lead mt-4 max-w-[36rem] text-white/80">Foodkart is part of the Divine Agro Foods family. Its products are not listed in the current catalogue, so ask the trade desk what is available.</p>
            <a className="btn btn-saffron mt-7" href={whatsappLink('Hello, which Foodkart products are available?')} target="_blank" rel="noreferrer"><IconWhatsApp className="size-5" /> Ask about Foodkart</a>
          </div>
        </div>
      </section>
    </>
  );
}
