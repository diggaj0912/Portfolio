import { motion } from 'framer-motion';
import { Boxes, BrainCircuit, Code2, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile } from '../config/profile';
import { EASE_OUT_EXPO } from '../lib/scroll';

const icons = [BrainCircuit, Code2, Boxes, Users];
const glows = ['rgba(124,108,255,0.18)', 'rgba(59,130,246,0.18)', 'rgba(34,211,238,0.15)', 'rgba(236,72,153,0.14)'];

export function Skills() {
  const all = profile.skills.flatMap((s) => s.items);
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Capabilities"
      title="A full-stack AI engineer"
      accent="who speaks developer."
      intro="Equally at home inside an LLM pipeline, a production codebase, or a room of three hundred hackers."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {profile.skills.map((group, gi) => {
          const Icon = icons[gi % icons.length];
          return (
            <Reveal key={group.category} delay={gi * 0.06}>
              <SpotlightCard glow={glows[gi % glows.length]} className="h-full p-7 sm:p-9">
                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{group.category}</h3>
                    <p className="mt-1.5 text-sm text-fog-400">{group.blurb}</p>
                  </div>
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-accent-soft" strokeWidth={1.6} />
                  </span>
                </div>
                <motion.ul
                  className="relative mt-8 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ staggerChildren: 0.035 }}
                >
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      variants={{ hidden: { opacity: 0, y: 10, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } } }}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-fog-200 transition-colors duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-white"
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Ambient marquee of the whole stack */}
      <div aria-hidden="true" className="mask-fade-x mt-16 overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-tight text-white/[0.07] hover:[animation-play-state:paused]">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s} <span className="text-accent/40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
