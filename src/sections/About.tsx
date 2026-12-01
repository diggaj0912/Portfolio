import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { profile } from '../config/profile';

export function About() {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: quoteRef, offset: ['start 85%', 'end 45%'] });
  const words = profile.manifesto.split(' ');

  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Engineer by craft."
      accent="Builder by instinct."
    >
      {/* Manifesto — words light up as you scroll */}
      <p ref={quoteRef} className="mb-20 max-w-5xl text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.15] tracking-tight lg:mb-28">
        {words.map((w, i) => (
          <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </ScrollWord>
        ))}
      </p>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <figure className="relative overflow-hidden rounded-[28px] border border-white/[0.08]">
            <img
              src="/images/headshot-900.webp"
              srcSet="/images/headshot-500.webp 500w, /images/headshot-900.webp 900w"
              sizes="(min-width: 1024px) 38vw, 92vw"
              alt="Diggaj Sharma"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover [filter:saturate(0.8)_brightness(0.9)]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div>
                <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
                <p className="text-sm text-fog-400">{profile.headline}</p>
              </div>
              <span className="chip whitespace-nowrap">{profile.location}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="space-y-6 text-[17px] leading-[1.75] text-fog-400 sm:text-lg">
            {profile.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? 'text-fog-200' : ''}>{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
            {profile.about.pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.08} className="bg-ink-950 p-6">
                <p className="font-mono text-xs text-accent-soft">0{i + 1}</p>
                <h3 className="mt-3 text-base font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function ScrollWord({ children, progress, range }: { children: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}
