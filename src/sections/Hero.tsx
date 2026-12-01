import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { Magnetic } from '../components/Magnetic';
import { SplitReveal } from '../components/Reveal';
import { SocialRow } from '../components/Socials';
import { profile } from '../config/profile';
import { heroLqip } from '../lib/heroLqip';
import { EASE_OUT_EXPO, scrollToId } from '../lib/scroll';

const widths = [640, 1080, 1600, 2200];
const srcSet = (ext: string) => widths.map((w) => `/images/hero-${w}.${ext} ${w}w`).join(', ');
const SIZES = '(min-width: 1024px) 60vw, 100vw';

const proof = [
  { k: 'Now', v: `${profile.currentRole}, ${profile.currentCompany}` },
  { k: 'Won', v: 'National hackathon · CodeSangam 2024' },
  { k: 'Mentored', v: '20+ hackathons · judged 10+' },
  { k: 'Founded', v: 'Driftsman — custom merchandise' },
];

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, delay, ease: EASE_OUT_EXPO },
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950"
    >
      {/* ── Portrait ─────────────────────────────────────────── */}
      <motion.div
        className="absolute inset-x-0 top-0 -z-10 h-[68svh] sm:h-[78svh] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[62%] lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_38%)]"
        style={{ y: imgY, scale: imgScale }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
      >
        <picture>
          <source type="image/avif" srcSet={srcSet('avif')} sizes={SIZES} />
          <source type="image/webp" srcSet={srcSet('webp')} sizes={SIZES} />
          <img
            src="/images/hero-1600.webp"
            alt="Portrait of Diggaj Sharma in a dark blazer under violet stage lighting"
            width={2359}
            height={1996}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_12%] [filter:saturate(0.85)_contrast(1.05)_brightness(0.82)]"
            style={{ backgroundImage: `url(${heroLqip})`, backgroundSize: 'cover' }}
          />
        </picture>
        {/* mobile/tablet: melt the bottom of the portrait into the page */}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,10,0.55)_0%,rgba(5,5,10,0)_22%,rgba(5,5,10,0)_45%,rgba(5,5,10,0.8)_78%,#05050a_100%)] lg:hidden" />
      </motion.div>

      {/* ── Lighting & legibility overlays ───────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* desktop: fade portrait into the black text column */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(5,5,10,0.7)_30%,rgba(5,5,10,0.45)_48%,rgba(5,5,10,0.1)_70%,rgba(5,5,10,0)_100%)] lg:block" />
        {/* desktop: top/bottom vignette */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(5,5,10,0.6)_0%,rgba(5,5,10,0)_22%,rgba(5,5,10,0)_70%,#05050a_100%)] lg:block" />
        {/* cinematic colour light */}
        <div className="absolute -left-[10%] top-[-20%] h-[70vh] w-[70vh] rounded-full bg-accent/25 blur-[140px] animate-drift" />
        <div className="absolute bottom-[-25%] right-[5%] h-[60vh] w-[60vh] rounded-full bg-accent-blue/20 blur-[150px] animate-drift-slow" />
      </div>

      {/* ── Content ──────────────────────────────────────────── */}
      <motion.div style={{ y: contentY, opacity: fade }} className="container-site flex flex-1 flex-col justify-end pb-6 pt-[50svh] sm:pb-10 sm:pt-[56svh] lg:justify-center lg:pb-0 lg:pt-24">
        <div className="max-w-[46rem]">
          <motion.p {...enter(0.1)} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs text-fog-200 backdrop-blur-md sm:text-[13px]">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.currentRole} <span className="text-fog-500">@</span> {profile.currentCompany}
          </motion.p>

          <h1 className="text-[clamp(3.25rem,12vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.045em] lg:text-[clamp(5rem,7.2vw,7.5rem)]">
            {ready ? (
              <>
                <SplitReveal text={profile.firstName} immediate delay={0.15} className="block" />
                <SplitReveal text={profile.lastName} immediate delay={0.28} className="block" wordClassName="text-gradient pr-[0.04em]" />
              </>
            ) : (
              <span className="opacity-0">{profile.name}</span>
            )}
          </h1>

          <motion.p {...enter(0.55)} className="mt-6 text-2xl leading-[1.15] tracking-tight text-fog-50 sm:text-3xl lg:text-[2.35rem]">
            {profile.hero.titleLines[0]}{' '}
            <span className="font-serif italic text-fog-200">
              {profile.hero.titleLines.slice(1).join(' ')}
            </span>
          </motion.p>

          <motion.p {...enter(0.68)} className="mt-5 max-w-[38rem] text-[15px] leading-relaxed text-fog-400 sm:text-base">
            {profile.hero.intro}
          </motion.p>

          <motion.div {...enter(0.8)} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work'); }} className="btn btn-primary group">
                Explore my work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }} className="btn btn-ghost">
                Let’s connect
              </a>
            </Magnetic>
            <SocialRow className="ml-0 sm:ml-2" />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Credential bar ───────────────────────────────────── */}
      <motion.div {...enter(1)} className="container-site relative pb-7 pt-10 lg:pt-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-[repeat(4,1fr)_auto] lg:gap-10">
          {proof.map((p) => (
            <div key={p.k}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-fog-500">{p.k}</p>
              <p className="mt-1.5 text-[13px] leading-snug text-fog-200 sm:text-sm">{p.v}</p>
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-between gap-6 lg:col-span-1 lg:flex-col lg:items-end lg:justify-start">
            <p className="flex items-center gap-1.5 text-[13px] text-fog-400">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </p>
            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); scrollToId('about'); }}
              className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-fog-400 hover:text-fog-50"
            >
              Scroll
              <span className="relative h-9 w-[1px] overflow-hidden bg-white/15">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-white" />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
