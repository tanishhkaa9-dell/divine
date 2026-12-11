import { Link } from 'react-router-dom';
import { IconArrow, IconClock, IconPlay } from '../components/Icons';
import { PageHead } from '../components/PageHead';
import { useDetail } from '../components/Products';
import { DISHES, RECIPES } from '../data/catalog';
import { Photo } from '../lib/media';

export default function Recipes() {
  const detail = useDetail();
  const [first, ...rest] = RECIPES;
  return (
    <>
      <PageHead title="Dinners that start with a tin." lead="Short recipes with a film for each. Everything here is ready in ten minutes or less." />
      <section data-theme="light" className="bg-mist py-16 md:py-24">
        <div className="shell grid gap-5 lg:grid-cols-2">
          {[first, ...rest].map((r, i) => (
            <button
              key={r.id}
              type="button"
              data-cursor="Play"
              onClick={() => detail.open('recipe', r.id)}
              className={`lift group relative overflow-hidden rounded-[2rem] text-left text-white ${i === 0 ? 'lg:row-span-2 min-h-[34rem]' : 'min-h-[22rem]'}`}
            >
              <div className="frame absolute inset-0"><Photo src={r.image} alt="" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent" />
              <span className="glass absolute right-4 top-4 grid size-14 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110">
                <IconPlay className="size-6" />
              </span>
              <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                <p className="flex items-center gap-2 text-[0.9rem] font-semibold text-leaf"><IconClock className="size-4" />{r.duration}</p>
                <h2 className={`mt-2 ${i === 0 ? 't-h1' : 't-h2'}`}>{r.title}</h2>
                <p className="t-body mt-2 max-w-[36rem] text-white/85">{r.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section data-theme="light" className="bg-mist pb-24">
        <div className="shell">
          <h2 className="t-h2">More ideas by dish</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Object.values(DISHES).map((d) => (
              <li key={d.label} className="lift overflow-hidden rounded-[1.5rem] bg-white">
                <div className="frame aspect-[4/3]"><Photo src={d.img} alt={d.alt} sizes="(min-width: 1024px) 20vw, 50vw" /></div>
                <div className="p-4">
                  <h3 className="font-display text-[1.1rem] font-semibold leading-tight">{d.label}</h3>
                  <ul className="t-small mt-2 grid gap-1 text-ink-2">
                    {d.cans.slice(0, 3).map((c) => <li key={c.title}>{c.title}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/products" className="btn btn-green mt-10">Browse all products <IconArrow className="size-5" /></Link>
        </div>
      </section>
    </>
  );
}
