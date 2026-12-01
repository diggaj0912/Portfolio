import { motion } from 'framer-motion';
import { Gavel, GraduationCap, Trophy, UsersRound } from 'lucide-react';
import { Counter } from '../components/Counter';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile } from '../config/profile';
import { EASE_OUT_EXPO } from '../lib/scroll';

const num = (s: string) => parseInt(s, 10) || 0;

export function Achievements() {
  const { wins, mentoring, judging, organised, organisedRole } = profile.achievements;
  const max = Math.max(...organised.map((e) => e.participants));
  const totalReach = organised.reduce((a, e) => a + e.participants, 0);

  return (
    <Section
      id="impact"
      index="05"
      eyebrow="Achievements & hackathons"
      title="Winning, mentoring,"
      accent="and making room for others."
      intro="Competing, coaching and judging are different jobs. Here they’re counted separately."
      className="overflow-hidden"
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* ── Wins ───────────────────────────────── */}
        {wins.map((w) => (
          <Reveal key={w.title} className="lg:col-span-7">
            <SpotlightCard glow="rgba(251,191,36,0.14)" className="noise h-full p-8 sm:p-10">
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/15 blur-[100px]" />
              <div aria-hidden="true" className="absolute right-6 top-6 text-amber-300/[0.07] sm:right-10 sm:top-10">
                <Trophy className="h-40 w-40 sm:h-56 sm:w-56" strokeWidth={0.8} />
              </div>
              <div className="relative flex h-full flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
                  <Trophy className="h-3.5 w-3.5" /> Won
                </span>
                <p className="mt-10 font-mono text-sm text-fog-400">{w.year}</p>
                <h3 className="mt-2 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                  {w.title}
                </h3>
                <p className="mt-3 font-serif text-2xl italic text-amber-100/90">{w.event}</p>
                <p className="mt-auto pt-10 text-[15px] text-fog-400">{w.detail}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}

        {/* ── Mentoring / Judging ────────────────── */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {[
            { ...mentoring, Icon: GraduationCap, tag: 'Mentored' },
            { ...judging, Icon: Gavel, tag: 'Judged' },
          ].map(({ count, label, detail, Icon, tag }, i) => (
            <Reveal key={label} delay={0.08 + i * 0.08} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-7 sm:p-8">
                <div className="relative flex items-center justify-between">
                  <span className="chip gap-1.5"><Icon className="h-3.5 w-3.5 text-accent-soft" /> {tag}</span>
                </div>
                <p className="relative mt-6 text-6xl font-semibold tracking-[-0.05em] text-gradient sm:text-7xl">
                  <Counter to={num(count)} suffix={count.replace(/\d+/, '')} />
                </p>
                <p className="relative mt-2 text-lg font-medium tracking-tight">{label}</p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-fog-400">{detail}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* ── Organised events ───────────────────── */}
        <Reveal className="lg:col-span-12">
          <SpotlightCard className="p-7 sm:p-10">
            <div className="relative grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="chip gap-1.5"><UsersRound className="h-3.5 w-3.5 text-accent-soft" /> Organised & supported</span>
                <p className="mt-6 text-6xl font-semibold tracking-[-0.05em] sm:text-7xl">
                  <span className="text-fog-500">~</span>
                  <Counter to={totalReach} suffix="" className="text-gradient" />
                </p>
                <p className="mt-2 text-lg font-medium tracking-tight">Participants across {organised.length} events</p>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">
                  Role: {organisedRole}. Figures are approximate registrations.
                </p>
              </div>
              <ul className="space-y-5 lg:col-span-8">
                {organised.map((e, i) => (
                  <li key={e.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[15px] font-medium text-fog-50">{e.name}</span>
                      <span className="font-mono text-sm text-fog-400">~{e.participants}</span>
                    </div>
                    <div className="mt-2 h-[6px] overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full origin-left rounded-full"
                        style={{ width: `${(e.participants / max) * 100}%`, background: 'var(--grad-accent)' }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.1 * i, ease: EASE_OUT_EXPO }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
