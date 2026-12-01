import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, CircleDashed } from 'lucide-react';
import { useRef } from 'react';
import { GitHubIcon } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile, type Project, type ProjectStatus } from '../config/profile';
import { useFinePointer } from '../hooks/useMediaQuery';

const STATUS: Record<ProjectStatus, { label: string; cls: string }> = {
  live: { label: 'Live', cls: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300' },
  shipped: { label: 'Shipped', cls: 'border-accent/30 bg-accent/10 text-accent-soft' },
  research: { label: 'Research · ongoing', cls: 'border-teal-400/25 bg-teal-400/10 text-teal-300' },
  'in-development': { label: 'In development', cls: 'border-amber-400/25 bg-amber-400/10 text-amber-300' },
  venture: { label: 'Venture', cls: 'border-orange-400/25 bg-orange-400/10 text-orange-300' },
};

export function Projects() {
  const visible = profile.projects.filter((p) => !p.hidden);
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      index="04"
      eyebrow="Selected work"
      title="Things I’ve"
      accent="built & shipped."
      intro="AI agents, LLM products, research and a real business. Every project links to code or a live build wherever one exists."
    >
      <div className="space-y-6 lg:space-y-8">
        {featured.map((p, i) => (
          <Reveal key={p.id}>
            <FeaturedCard project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.06} className="h-full">
            <CompactCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Generated cover art — used when a project has no screenshot. */
function Cover({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.name} preview`} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
  }
  return (
    <div className="relative h-full w-full overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 85% 0%, ${project.accent}55, transparent 60%), radial-gradient(90% 80% at 0% 100%, ${project.accent}22, transparent 60%), #0b0b13` }} />
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">{project.category}</span>
        <p className={`font-semibold leading-[0.9] tracking-[-0.05em] text-white/90 ${large ? 'text-[clamp(2.75rem,6vw,5.5rem)]' : 'text-4xl'}`}>
          {project.name}
        </p>
      </div>
      <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full blur-3xl" style={{ background: `${project.accent}40` }} />
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2.5 text-[13px]">
          {project.status === 'venture' ? 'Visit' : 'Live demo'} <ArrowUpRight className="h-3.5 w-3.5" />
          <span className="sr-only"> — {project.name} (opens in new tab)</span>
        </a>
      )}
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5 text-[13px]">
          <GitHubIcon className="h-3.5 w-3.5" /> Source
          <span className="sr-only"> — {project.name} on GitHub (opens in new tab)</span>
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project, flip }: { project: Project; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 150, damping: 20 });
  const s = STATUS[project.status];

  return (
    <SpotlightCard glow={`${project.accent}26`} className="grid lg:grid-cols-2">
      <div
        ref={ref}
        className={`relative aspect-[16/11] [perspective:1200px] lg:aspect-auto lg:min-h-[480px] ${flip ? 'lg:order-2' : ''}`}
        onPointerMove={(e) => {
          if (!fine) return;
          const r = ref.current!.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
      >
        <motion.div className="absolute inset-3 overflow-hidden rounded-[20px] border border-white/[0.08] sm:inset-4" style={fine ? { rotateX: rx, rotateY: ry } : undefined}>
          <Cover project={project} large />
        </motion.div>
      </div>

      <div className="relative flex flex-col p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${s.cls}`}>{s.label}</span>
          <span className="text-xs text-fog-500">{project.category}</span>
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h3>
        <p className="mt-2 font-serif text-xl italic text-fog-200 sm:text-2xl">{project.tagline}</p>

        <dl className="mt-7 space-y-5 text-[15px] leading-relaxed">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-fog-500">Problem</dt>
            <dd className="mt-1.5 text-fog-400">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-fog-500">What it does</dt>
            <dd className="mt-1.5 text-fog-200">{project.description}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-fog-500">My role</dt>
            <dd className="mt-1.5 text-fog-400">{project.contribution}</dd>
          </div>
        </dl>

        {project.features && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2" aria-label="Features">
            {project.features.map((f) => (
              <li key={f.label} className={`flex items-start gap-2 text-[13px] ${f.done ? 'text-fog-200' : 'text-fog-500'}`}>
                {f.done ? (
                  <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-400" aria-label="Implemented" />
                ) : (
                  <CircleDashed className="mt-0.5 h-3.5 w-3.5 flex-none text-amber-400" aria-label="In development" />
                )}
                <span>
                  {f.label}
                  {!f.done && <em className="not-italic text-amber-300/80"> — in development</em>}
                </span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <Links project={project} />
        </div>
      </div>
    </SpotlightCard>
  );
}

function CompactCard({ project }: { project: Project }) {
  const s = STATUS[project.status];
  return (
    <SpotlightCard glow={`${project.accent}22`} className="group flex h-full flex-col">
      <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-[18px] border border-white/[0.07]">
        <div className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
          <Cover project={project} />
        </div>
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-6 pt-3">
        <div className="flex items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${s.cls}`}>{s.label}</span>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1 text-sm text-fog-200">{project.tagline}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-fog-400">{project.description}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-fog-500"><span className="text-fog-400">Role — </span>{project.contribution}</p>
        {project.features && (
          <ul className="mt-3 space-y-1">
            {project.features.map((f) => (
              <li key={f.label} className="flex items-start gap-2 text-[12px] text-fog-400">
                {f.done ? <Check className="mt-0.5 h-3 w-3 flex-none text-emerald-400" aria-label="Done" /> : <CircleDashed className="mt-0.5 h-3 w-3 flex-none text-amber-400" aria-label="In development" />}
                {f.label}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border border-white/[0.07] px-2.5 py-0.5 text-[11px] text-fog-400">{t}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Links project={project} />
        </div>
      </div>
    </SpotlightCard>
  );
}
