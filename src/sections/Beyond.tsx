import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { profile } from '../config/profile';

export function Beyond() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-18%']);

  return (
    <section ref={ref} id="beyond" aria-labelledby="beyond-title" className="noise relative overflow-hidden border-y border-white/[0.06] bg-ink-900/40 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-[50vh] w-[80vw] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <motion.p
        aria-hidden="true"
        style={{ x }}
        className="pointer-events-none whitespace-nowrap text-[clamp(4rem,14vw,13rem)] font-semibold leading-none tracking-[-0.05em] text-white/[0.04]"
      >
        Beyond code — beyond code — beyond code
      </motion.p>

      <div className="container-site relative -mt-[clamp(2rem,6vw,5rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow"><span className="font-mono text-accent-soft">09</span><span className="h-px w-8 bg-white/20" />Beyond code</p>
            <h2 id="beyond-title" className="mt-6 text-display-md font-semibold">
              Technology is the tool. <span className="font-serif font-normal italic text-fog-200">People are the point.</span>
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fog-400">{profile.manifesto}</p>
          </Reveal>

          <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:col-span-7">
            {profile.beyond.map((b, i) => (
              <li key={b.title} className="group bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900">
                <Reveal delay={(i % 2) * 0.06}>
                  <span className="font-serif text-4xl italic text-white/15 transition-colors duration-500 group-hover:text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog-400">{b.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
