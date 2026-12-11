import { EnquiryForm } from '../components/EnquiryForm';
import { IconPhone, IconWhatsApp } from '../components/Icons';
import { PageHead } from '../components/PageHead';
import { CatalogueButton } from '../components/CatalogueButton';
import { PRODUCTS } from '../data/products';
import { Photo } from '../lib/media';
import { SITE, whatsappLink } from '../lib/site';

const TERMS = [
  { k: 'Products', v: `${PRODUCTS.length} under DIVINE and DOLCE` },
  { k: 'Retail packs', v: '440 g to 850 g, 12 to 48 a carton' },
  { k: 'Catering tins', v: '2.65 to 3.1 kg, 6 a carton' },
  { k: 'Dispatch', v: 'Cartons sent from Ambala, Haryana' },
];

const BOXES = [
  { badge: 'Pizza and café', title: 'Pizzeria and café box', includes: 'DOLCE sliced black and green olives, jalapeños, red paprika, sliced mushroom and tomato puree, with DIVINE corn meal.', perfectFor: 'Pizzerias, cafés, cloud kitchens and quick-service menus.', image: 'loaded_olive_pizza_1796623722163', alt: 'Pizza topped with olives' },
  { badge: 'Dessert and bakery', title: 'Dessert and bakery box', includes: 'Pineapple slices, fruit cocktail, red cherries with stem, and Alphonso or Totapuri mango pulp.', perfectFor: 'Bakeries, ice cream parlours, dessert counters and wedding caterers.', image: 'pineapple_upside_cake_1796623721342', alt: 'Pineapple upside-down cake' },
  { badge: 'North Indian kitchen', title: 'Dhaba and everyday gravy box', includes: 'Veg soya chaap, sarson da saag, whole peeled tomato, tomato puree and green peas.', perfectFor: 'Dhabas, restaurants, canteens and North Indian buffet caterers.', image: 'editorial_sarson_saag_1796625020252', alt: 'Sarson da saag' },
];

export default function Trade() {
  return (
    <>
      <PageHead
        title="Supply Divine in your region."
        lead="We work with distributors, supermarkets, restaurants, caterers and bakeries. Send an enquiry and the trade desk replies with prices and sample tins."
        aside={
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-saffron" href={whatsappLink('Hello, I would like trade prices for Divine Agro Foods products.')} target="_blank" rel="noreferrer">
              <IconWhatsApp className="size-5" /> WhatsApp the trade desk
            </a>
            <a className="btn glass text-white" href={SITE.phoneHref}><IconPhone className="size-5" /> {SITE.phoneDisplay}</a>
            <CatalogueButton />
          </div>
        }
      >
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map((t) => (
            <div key={t.k} className="glass rounded-3xl p-5">
              <dt className="t-small text-leaf">{t.k}</dt>
              <dd className="mt-1.5 font-display text-[1.2rem] font-semibold leading-snug">{t.v}</dd>
            </div>
          ))}
        </dl>
      </PageHead>

      <section data-theme="light" className="bg-mist py-20 md:py-28" aria-labelledby="boxes-h">
        <div className="shell">
          <h2 id="boxes-h" className="t-h1 max-w-[16ch]">Ready-made assortments.</h2>
          <p className="t-lead mt-4 max-w-[36rem] text-ink-2">Suggested mixes for common kitchens. Tell us your menu and we will adjust them.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {BOXES.map((c) => (
              <article key={c.title} className="flex flex-col overflow-hidden rounded-[2rem] bg-white">
                <div className="frame aspect-[16/10]"><Photo src={c.image} alt={c.alt} sizes="(min-width: 1024px) 33vw, 100vw" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="t-small font-semibold text-green">{c.badge}</p>
                  <h3 className="t-h3 mt-1">{c.title}</h3>
                  <p className="t-body mt-3 text-ink"><span className="font-semibold">In the box: </span>{c.includes}</p>
                  <p className="t-small mt-3 text-ink-2">{c.perfectFor}</p>
                  <div className="mt-auto pt-6" />
                  <a
                    className="btn btn-green self-start"
                    href={whatsappLink(`Hello, I'd like to order "${c.title}". Please share prices.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <IconWhatsApp className="size-5" /> Ask about this box
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-theme="dark" id="enquiry" className="relative overflow-hidden py-20 text-white md:py-28" aria-labelledby="enq-h">
        <div className="absolute inset-0"><Photo src="hygienic_ambala_packing_1796627162476" alt="" sizes="100vw" /></div>
        <div className="absolute inset-0 bg-forest/80" />
        <div className="shell relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="enq-h" className="t-h1">Send a trade enquiry.</h2>
            <p className="t-lead mt-5 text-white/80">Tell us what you need and where. We currently dispatch across:</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {SITE.regions.map((r) => <li key={r} className="glass rounded-full px-3.5 py-1.5 text-[0.9rem]">{r}</li>)}
            </ul>
          </div>
          <div className="glass rounded-[2rem] p-5 md:p-8 lg:col-span-7">
            <EnquiryForm tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
