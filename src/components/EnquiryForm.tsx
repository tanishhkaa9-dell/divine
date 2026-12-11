import { FormEvent, useState } from 'react';
import { mailLink, whatsappLink } from '../lib/site';
import { IconMail, IconWhatsApp } from './Icons';

const TYPES = ['Distributor or stockist', 'Supermarket or store', 'Restaurant, hotel or caterer', 'Café or bakery', 'Home order'];

/**
 * The site has no server, so the enquiry is written into a WhatsApp or email message
 * that the visitor sends themselves. Nothing is stored.
 */
export function EnquiryForm({ tone = 'light', defaultType }: { tone?: 'light' | 'dark'; defaultType?: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState(defaultType ?? TYPES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const message = () =>
    [
      'Hello Divine Agro Foods, I have a trade enquiry.',
      `Name: ${name.trim()}`,
      `Business: ${type}`,
      city.trim() && `City: ${city.trim()}`,
      `Phone: ${phone.trim()}`,
      note.trim() && `Details: ${note.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const valid = () => {
    if (!name.trim()) return 'Add your name so the trade desk knows who to reply to.';
    if (phone.replace(/\D/g, '').length < 10) return 'Add a 10-digit phone or WhatsApp number.';
    return '';
  };

  const send = (e: FormEvent, via: 'whatsapp' | 'email') => {
    e.preventDefault();
    const v = valid();
    setError(v);
    if (v) return;
    const url = via === 'whatsapp' ? whatsappLink(message()) : mailLink(`Trade enquiry: ${type}`, message());
    window.open(url, via === 'whatsapp' ? '_blank' : '_self', 'noopener');
  };

  const dark = tone === 'dark';
  const field = `w-full rounded-2xl px-4 py-3.5 text-base outline-none transition-[box-shadow,border-color] focus:ring-3 ${
    dark
      ? 'border border-white/20 bg-white/8 text-white placeholder:text-white/45 focus:border-leaf focus:ring-leaf/25'
      : 'border border-line bg-white text-ink placeholder:text-ink-2/60 focus:border-green focus:ring-green/15'
  }`;
  const lab = `mb-1.5 block text-[0.9rem] font-semibold ${dark ? 'text-white/85' : 'text-ink'}`;

  return (
    <form onSubmit={(e) => send(e, 'whatsapp')} noValidate className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className={lab}>Your name</span>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </label>
      <label className="block">
        <span className={lab}>Phone or WhatsApp</span>
        <input className={field} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" required />
      </label>
      <label className="block">
        <span className={lab}>Type of business</span>
        <select className={field} value={type} onChange={(e) => setType(e.target.value)}>
          {TYPES.map((t) => <option key={t} className="text-ink">{t}</option>)}
        </select>
      </label>
      <label className="block">
        <span className={lab}>City</span>
        <input className={field} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
      </label>
      <label className="block sm:col-span-2">
        <span className={lab}>What do you need?</span>
        <textarea className={`${field} min-h-28 resize-y`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Products, tin size and rough monthly quantity" />
      </label>
      {error && (
        <p role="alert" className={`sm:col-span-2 rounded-2xl px-4 py-3 text-[0.95rem] font-medium ${dark ? 'bg-saffron/15 text-saffron' : 'bg-saffron/15 text-[#7a4a00]'}`}>
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-saffron"><IconWhatsApp className="size-5" /> Send on WhatsApp</button>
        <button type="button" onClick={(e) => send(e, 'email')} className={`btn ${dark ? 'glass text-white' : 'btn-ghost-light'}`}>
          <IconMail className="size-5" /> Send by email
        </button>
        <p className={`t-small ${dark ? 'text-white/65' : 'text-ink-2'}`}>Opens your app with the message written. Nothing is stored on this site.</p>
      </div>
    </form>
  );
}
