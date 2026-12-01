import type { ReactNode } from 'react';
import { Reveal, SplitReveal } from './Reveal';

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  /** Optional italic serif fragment appended to the title. */
  accent?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Consistent section scaffold: numbered eyebrow, editorial heading, optional intro. */
export function Section({ id, index, eyebrow, title, accent, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 lg:py-40 ${className}`}>
      <div className="container-site">
        <header className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-12">
            <p className="eyebrow">
              <span className="font-mono text-accent-soft">{index}</span>
              <span className="h-px w-8 bg-white/20" />
              {eyebrow}
            </p>
          </Reveal>
          <h2 id={`${id}-title`} className="text-display-lg font-semibold lg:col-span-8">
            <SplitReveal text={title} />
            {accent && (
              <>
                {' '}
                <SplitReveal text={accent} delay={0.15} className="font-serif font-normal italic text-fog-200" />
              </>
            )}
          </h2>
          {intro && (
            <Reveal delay={0.15} className="self-end lg:col-span-4">
              <p className="text-base leading-relaxed text-fog-400 sm:text-lg">{intro}</p>
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
