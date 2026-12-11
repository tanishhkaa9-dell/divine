import { Link } from 'react-router-dom';
import { RANGES } from '../data/ranges';
import { CatalogueButton } from './CatalogueButton';
import { SITE, whatsappLink } from '../lib/site';
import { NAV } from './Nav';
import { IconMail, IconPhone, IconPin, IconWhatsApp } from './Icons';

export function Footer() {
  return (
    <footer data-theme="dark" className="grain relative overflow-hidden bg-forest text-white">
      <div className="shell relative grid gap-12 pb-10 pt-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/brand/logo.webp" alt="Divine Agro Foods" width={500} height={392} className="h-24 w-auto" loading="lazy" />
          <p className="t-lead mt-6 max-w-[34ch] text-white/80">
            DIVINE and DOLCE canned foods for homes, cafés and caterers, from Ambala, Haryana.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-saffron" href={whatsappLink('Hello Divine Agro Foods!')} target="_blank" rel="noreferrer">
              <IconWhatsApp className="size-5" /> WhatsApp
            </a>
            <a className="btn glass text-white" href={SITE.phoneHref}>
              <IconPhone className="size-5" /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
        <nav aria-label="Product ranges" className="md:col-span-3">
          <h2 className="mb-4 font-display text-lg font-semibold">Ranges</h2>
          <ul className="grid gap-2.5">
            {RANGES.map((c) => (
              <li key={c.id}>
                <Link to={`/products?range=${c.id}`} className="text-white/75 transition-colors hover:text-leaf">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="mb-4 font-display text-lg font-semibold">Visit and write</h2>
          <ul className="grid gap-4 text-white/80">
            <li className="flex gap-3">
              <IconPin className="mt-0.5 size-5 shrink-0 text-leaf" />
              <a href={SITE.mapsHref} target="_blank" rel="noreferrer" className="hover:text-white">
                {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </a>
            </li>
            <li className="flex gap-3">
              <IconPhone className="mt-0.5 size-5 shrink-0 text-leaf" />
              <a href={SITE.feedbackHref} className="hover:text-white"><span className="block">Feedback and complaints</span><span className="block">{SITE.feedbackDisplay}</span></a>
            </li>
            <li className="flex gap-3">
              <IconMail className="mt-0.5 size-5 shrink-0 text-leaf" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </li>
          </ul>
          <div className="mt-8"><CatalogueButton /></div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-white/75 hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell relative">
        <p aria-hidden="true" className="pointer-events-none select-none font-display text-[clamp(4rem,17vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.06]">
          The power of purity
        </p>
        <div className="flex flex-col gap-2 border-t border-white/12 py-6 text-[0.85rem] text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Divine Agro Foods. All rights reserved.</p>
          <p>Ambala, Haryana, India</p>
        </div>
      </div>
    </footer>
  );
}
