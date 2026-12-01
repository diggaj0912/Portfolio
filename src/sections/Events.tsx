import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { profile } from '../config/profile';
import { EASE_OUT_EXPO } from '../lib/scroll';

export function Events() {
  const [lead, ...others] = profile.gallery;

  return (
    <Section
      id="events"
      index="07"
      eyebrow="Events & speaking"
      title="In the room"
      accent="where builders meet."
      intro="Hackathons, workshops and developer days across the Google, Microsoft and Web3 ecosystems."
    >
      {/* Photo story */}
      <div className="grid gap-4 md:grid-cols-6">
        {lead && (
          <Photo item={lead} className="md:col-span-6 aspect-[16/10] md:aspect-[21/9]" sizes="(min-width: 1320px) 1240px, 100vw" />
        )}
        {others.map((g, i) => (
          <Photo key={g.src} item={g} delay={i * 0.06} className="md:col-span-2 aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
        ))}
      </div>

      {/* Ecosystems */}
      <div className="mt-20">
        <Reveal>
          <p className="eyebrow">Developer ecosystems I’ve worked with</p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 border-l border-t border-white/[0.08] sm:grid-cols-4">
          {profile.ecosystems.map((e, i) => (
            <motion.li
              key={e.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: EASE_OUT_EXPO }}
              className="group flex min-h-[88px] flex-col justify-between border-b border-r border-white/[0.08] p-5 transition-colors duration-500 hover:bg-white/[0.03] sm:min-h-[104px] sm:p-6"
            >
              <span className="text-[15px] font-medium leading-snug tracking-tight text-fog-200 transition-colors group-hover:text-white sm:text-lg">{e.name}</span>
              {e.role && <span className="text-xs text-fog-500">{e.role}</span>}
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

type GalleryItem = (typeof profile.gallery)[number];

function Photo({ item, className = '', sizes, delay = 0 }: { item: GalleryItem; className?: string; sizes: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <figure className="group relative h-full w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900">
        <img
          src={`${item.src}-1600.webp`}
          srcSet={`${item.src}-800.webp 800w, ${item.src}-1600.webp 1600w`}
          sizes={sizes}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo [filter:saturate(0.9)] group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/0 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
          <span className="text-sm font-medium text-fog-50 sm:text-base">{item.caption}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-fog-400">{item.date}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
