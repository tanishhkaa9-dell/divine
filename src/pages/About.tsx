import { EnquiryForm } from '../components/EnquiryForm';
import { IconMail, IconPhone, IconPin, IconWhatsApp } from '../components/Icons';
import { PageHead } from '../components/PageHead';
import { Photo } from '../lib/media';
import { SITE, whatsappLink } from '../lib/site';

const VALUES = [
  { title: 'Straight from farmers', body: 'We use fresh fruits and vegetables procured directly from farmers.', photo: 'made_in_india_farm_harvest_1796625443214' },
  { title: 'Strict hygiene', body: 'Our products are processed under strict hygiene conditions by some of India’s renowned and certified manufacturers.', photo: 'hygienic_ambala_packing_1796627162476' },
  { title: 'Two brands, one standard', body: 'DOLCE canned food is presented by Divine Agro Foods, alongside our DIVINE range.', photo: 'pure_veg_nutrition_table_1796627162876' },
];

const FAQ = [
  { q: 'Which brands do you sell?', a: 'DIVINE and DOLCE, both from Divine Agro Foods. Foodkart is also part of the family; ask the trade desk what is available.' },
  { q: 'What pack sizes and carton sizes are there?', a: 'Retail packs from 440 g to 850 g come 12 to 48 to a carton. Catering tins of 2.65 to 3.1 kg come 6 to a carton. Each product page and the PDF catalogue list the exact sizes.' },
  { q: 'How should I store a tin once it is open?', a: 'Move what is left into a clean glass or food-grade container. Keep olives, mushrooms and jalapeños covered in their brine, refrigerate, and use within 2 to 3 days.' },
  { q: 'How do I order in bulk or become a distributor?', a: 'Send a trade enquiry or message us on WhatsApp with your city, business type and the products you need. The trade desk replies with prices.' },
];

export default function About() {
  return (
    <>
      <PageHead
        title="Your trusted food partner."
        lead="DOLCE canned food is presented by Divine Agro Foods. We are committed to serving the best quality food, made from fresh fruits and vegetables procured directly from farmers."
      />
      <section data-theme="light" className="bg-mist py-20 md:py-28" aria-labelledby="values-h">
        <div className="shell">
          <h2 id="values-h" className="sr-only">What we care about</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map((v) => (
              <article key={v.title} className="overflow-hidden rounded-[2rem] bg-white">
                <div className="frame aspect-[4/3]"><Photo src={v.photo} alt="" sizes="(min-width: 768px) 33vw, 100vw" /></div>
                <div className="p-6">
                  <h3 className="t-h3">{v.title}</h3>
                  <p className="t-body mt-2 text-ink-2">{v.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-mist-2 py-20 md:py-28" aria-labelledby="contact-h">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="contact-h" className="t-h1">Talk to us.</h2>
            <p className="t-lead mt-4 text-ink-2">For store availability, restaurant orders or a distributorship.</p>
            <ul className="mt-8 grid gap-3">
              <li><a className="lift flex items-center gap-4 rounded-2xl bg-white p-4" href={whatsappLink('Hello Divine Agro Foods!')} target="_blank" rel="noreferrer"><span className="grid size-11 place-items-center rounded-full bg-green text-white"><IconWhatsApp className="size-5" /></span><span><span className="block font-semibold">WhatsApp</span><span className="t-small text-ink-2">{SITE.phoneDisplay}</span></span></a></li>
              <li><a className="lift flex items-center gap-4 rounded-2xl bg-white p-4" href={SITE.phoneHref}><span className="grid size-11 place-items-center rounded-full bg-green text-white"><IconPhone className="size-5" /></span><span><span className="block font-semibold">Trade desk</span><span className="t-small text-ink-2">{SITE.phoneDisplay}</span></span></a></li>
              <li><a className="lift flex items-center gap-4 rounded-2xl bg-white p-4" href={SITE.feedbackHref}><span className="grid size-11 place-items-center rounded-full bg-green text-white"><IconPhone className="size-5" /></span><span><span className="block font-semibold">Feedback and complaints</span><span className="t-small text-ink-2">{SITE.feedbackDisplay}</span></span></a></li>
              <li><a className="lift flex items-center gap-4 rounded-2xl bg-white p-4" href={`mailto:${SITE.email}`}><span className="grid size-11 place-items-center rounded-full bg-green text-white"><IconMail className="size-5" /></span><span><span className="block font-semibold">Email</span><span className="t-small text-ink-2">{SITE.email}</span></span></a></li>
              <li><a className="lift flex items-center gap-4 rounded-2xl bg-white p-4" href={SITE.mapsHref} target="_blank" rel="noreferrer"><span className="grid size-11 place-items-center rounded-full bg-green text-white"><IconPin className="size-5" /></span><span><span className="block font-semibold">Office</span><span className="t-small text-ink-2">{SITE.addressLines.join(', ')}</span></span></a></li>
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-5 md:p-8 lg:col-span-7">
            <h3 className="t-h3 mb-5">Write to us</h3>
            <EnquiryForm defaultType="Home order" />
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-mist py-20 md:py-28" aria-labelledby="faq-h">
        <div className="shell grid gap-10 md:grid-cols-12">
          <h2 id="faq-h" className="t-h1 md:col-span-4">Questions we hear often.</h2>
          <div className="grid gap-3 md:col-span-8">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white open:shadow-sm">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[1.15rem] font-semibold">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="t-body px-5 pb-5 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section data-theme="dark" className="relative h-[60svh] min-h-[22rem] overflow-hidden" aria-label="Our kitchen">
        <Photo src="family_dining_moments_1796627160607" alt="A family sharing dinner" sizes="100vw" />
      </section>
    </>
  );
}
