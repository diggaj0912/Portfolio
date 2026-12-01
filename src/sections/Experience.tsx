import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile } from '../config/profile';

export function Experience() {
  const items = profile.experience.filter((e) => !e.hidden);
  const lineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 70%', 'end 60%'] });

  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Where I’ve"
      accent="shipped."
      intro="From enterprise LLM deployments to defence research and a company of my own — each role sharpened a different edge."
    >
      <ol ref={lineRef} className="relative space-y-6 lg:space-y-8">
        {/* Timeline rail */}
        <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-white/[0.08] lg:left-[calc(25%-0.5px)]">
          <motion.div className="h-full w-full origin-top" style={{ scaleY: scrollYProgress, background: 'linear-gradient(180deg,#a5a3ff,#3b82f6,#22d3ee)' }} />
        </div>

        {items.map((job) => (
          <li key={job.id} className="relative grid gap-4 pl-8 lg:grid-cols-4 lg:gap-12 lg:pl-0">
            {/* node */}
            <span aria-hidden="true" className="absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border border-white/25 bg-ink-950 lg:left-[calc(25%-7.5px)]">
              <span className={`h-[5px] w-[5px] rounded-full ${job.current ? 'bg-emerald-400' : 'bg-accent-soft'}`} />
            </span>

            <Reveal className="lg:pr-12 lg:text-right">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fog-400">{job.period || job.type}</p>
              <p className="mt-1.5 text-sm text-fog-500">{job.location}</p>
              {job.current && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Current
                </span>
              )}
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-3">
              <SpotlightCard className="p-6 sm:p-8">
                <div className="relative flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{job.org}</h3>
                    <p className="mt-1 text-[15px] text-accent-soft">{job.role} <span className="text-fog-500">· {job.type}</span></p>
                  </div>
                  {job.metrics?.map((m) => (
                    <div key={m.label} className="text-right">
                      <p className="text-3xl font-semibold tracking-tight text-gradient">{m.value}</p>
                      <p className="text-xs text-fog-400">{m.label}</p>
                    </div>
                  ))}
                </div>
                <p className="relative mt-5 text-[15px] leading-relaxed text-fog-200">{job.summary}</p>
                <ul className="relative mt-5 space-y-2.5">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fog-400">
                      <ArrowUpRight className="mt-1 h-3.5 w-3.5 flex-none text-accent-soft" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {job.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
