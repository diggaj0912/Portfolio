import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EASE_OUT_EXPO } from '../lib/scroll';

const SEEN_KEY = 'ds-intro-seen';

/**
 * Brief branded intro (~1.3s). Shown once per browser session, skipped for reduced motion.
 * It never blocks content: the page renders underneath and is interactive immediately after.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(SEEN_KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) {
      onDone();
      return;
    }
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* storage unavailable — fine */
      }
      setShow(false);
    }, 1350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Diggaj <span className="font-serif font-normal italic text-fog-200">Sharma</span>
              </motion.p>
            </div>
            <div className="h-px w-48 overflow-hidden bg-white/10">
              <motion.div
                className="h-full w-full origin-left"
                style={{ background: 'var(--grad-accent)' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
