import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../lib/media';

/** The opening band of every inner page: dark, with the title entering once. */
export function PageHead({ title, lead, aside, children }: { title: string; lead?: string; aside?: ReactNode; children?: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section data-theme="dark" className="grain relative overflow-hidden bg-forest pb-14 pt-36 text-white md:pb-20 md:pt-44">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_70%_at_85%_10%,rgba(166,221,62,0.16),transparent_70%),radial-gradient(40%_60%_at_100%_100%,rgba(245,161,28,0.16),transparent_70%)]" />
      <div className="shell relative grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h1 className="t-h1 overflow-hidden">
            <motion.span className="block" initial={reduced ? false : { y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              {title}
            </motion.span>
          </h1>
          {lead && <p className="t-lead mt-5 max-w-[40rem] text-white/80">{lead}</p>}
        </div>
        {aside && <div className="md:col-span-4 md:justify-self-end">{aside}</div>}
      </div>
      {children && <div className="shell relative mt-10">{children}</div>}
    </section>
  );
}
