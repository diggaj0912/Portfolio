import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile } from '../config/profile';

export function Community() {
  return (
    <Section
      id="community"
      index="06"
      eyebrow="Community & leadership"
      title="Ecosystems I"
      accent="help grow."
      intro="Leadership roles across the developer communities where I learned to build — and now help others do the same."
    >
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
        {profile.community.map((c, i) => (
          <li key={c.org + c.role} className="bg-ink-950">
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <SpotlightCard className="group h-full !rounded-none !border-0 !bg-transparent p-7 sm:p-8">
                <div className="relative">
                  <p className="font-mono text-xs text-fog-500">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-white">{c.org}</h3>
                  <p className="mt-1 text-[15px] text-accent-soft">{c.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-fog-400">{c.detail}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
