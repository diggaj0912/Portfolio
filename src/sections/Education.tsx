import { Award, ArrowUpRight, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { profile } from '../config/profile';

export function Education() {
  const research = profile.projects.find((p) => p.status === 'research');
  return (
    <Section id="education" index="08" eyebrow="Education & certifications" title="Foundations" accent="in AI.">
      <div className="grid gap-4 lg:grid-cols-12">
        {profile.education.map((e) => (
          <Reveal key={e.school} className="lg:col-span-7">
            <SpotlightCard className="h-full p-8 sm:p-10">
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                  <GraduationCap className="h-5 w-5 text-accent-soft" strokeWidth={1.6} />
                </span>
                <p className="mt-8 font-mono text-sm text-fog-400">{e.period}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{e.degree}</h3>
                <p className="mt-2 font-serif text-2xl italic text-fog-200">{e.school}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {e.detail && <span className="chip">{e.detail}</span>}
                  <span className="chip">{e.location}</span>
                </div>
                {research && (
                  <p className="mt-8 border-t border-white/[0.08] pt-6 text-[15px] leading-relaxed text-fog-400">
                    <span className="text-fog-200">Current research — </span>
                    {research.name}: {research.tagline}
                  </p>
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}

        <div className="grid gap-4 lg:col-span-5">
          {profile.certifications.map((c, i) => {
            const body = (
              <div className="relative flex items-start gap-4">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <Award className="h-[18px] w-[18px] text-accent-soft" strokeWidth={1.6} />
                </span>
                <div className="flex-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-fog-500">Certification</p>
                  <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight">{c.name}</h3>
                  {c.issuer && <p className="mt-1 text-sm text-fog-400">{c.issuer}</p>}
                </div>
                {c.url && <ArrowUpRight className="h-4 w-4 text-fog-400" aria-hidden="true" />}
              </div>
            );
            return (
              <Reveal key={c.name} delay={0.08 + i * 0.08} className="h-full">
                <SpotlightCard className="h-full p-7">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="block" aria-label={`${c.name} credential (opens in new tab)`}>
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
