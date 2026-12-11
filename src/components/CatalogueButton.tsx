import { CATALOGUE_PDF } from '../data/products';

export function CatalogueButton({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <a
      href={CATALOGUE_PDF}
      download
      className={`btn ${tone === 'dark' ? 'glass text-white' : 'btn-ghost-light'}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v11M7 10l5 5 5-5M5 19h14" />
      </svg>
      Download catalogue (PDF, 7 MB)
    </a>
  );
}
