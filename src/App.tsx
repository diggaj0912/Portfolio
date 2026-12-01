import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Cursor } from './components/Cursor';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { setLenis } from './lib/scroll';
import { Hero } from './sections/Hero';

// Below-the-fold sections are split into their own chunk so the hero paints first.
const Below = lazy(() => import('./sections/BelowFold'));

export default function App() {
  const [ready, setReady] = useState(false);

  // Smooth scrolling (skipped for reduced-motion users and touch devices, which already scroll natively)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || touch) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    setLenis(lenis);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Honour deep links such as /#work once the lazy sections exist
  useEffect(() => {
    if (!ready || !location.hash) return;
    const id = location.hash.slice(1);
    const tryScroll = (n = 0) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (n < 20) setTimeout(() => tryScroll(n + 1), 100);
    };
    tryScroll();
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Below />
        </Suspense>
      </main>
    </MotionConfig>
  );
}
