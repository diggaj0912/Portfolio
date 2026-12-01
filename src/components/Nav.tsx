import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../config/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { EASE_OUT_EXPO, scrollToId } from '../lib/scroll';
import { SocialRow } from './Socials';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'impact', label: 'Impact' },
  { id: 'community', label: 'Community' },
  { id: 'events', label: 'Events' },
  { id: 'contact', label: 'Contact' },
];
const IDS = NAV_ITEMS.map((n) => n.id);

export function Nav() {
  const active = useActiveSection(IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>

      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
        style={{ scaleX: progress, background: 'var(--grad-accent)' }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-site flex h-16 items-center justify-between sm:h-[72px]">
          <a href="#top" onClick={go('top')} className="group flex items-center gap-2.5" aria-label="Diggaj Sharma — back to top">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/[0.04] text-[13px] font-semibold tracking-tight transition-colors group-hover:border-accent/60">
              DS
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-fog-200 sm:block">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-ink-900/50 p-1 backdrop-blur-md lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative z-10 block rounded-full px-4 py-2 text-[13px] transition-colors duration-300 ${
                    active === item.id ? 'text-white' : 'text-fog-400 hover:text-fog-50'
                  }`}
                >
                  {item.label}
                </a>
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.09]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost hidden !px-4 !py-2 text-[13px] sm:inline-flex"
            >
              Résumé <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 flex flex-col bg-ink-950/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ul className="flex flex-1 flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.6, ease: EASE_OUT_EXPO }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className={`flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight ${active === item.id ? 'text-white' : 'text-fog-400'}`}
                  >
                    <span className="font-mono text-xs text-accent-soft">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-center justify-between">
              <SocialRow />
              <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn btn-ghost !px-4 !py-2.5 text-sm">
                Résumé <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
