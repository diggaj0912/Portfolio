import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

/** Smoothly scroll to a section id (with or without '#'). Falls back to native scrolling. */
export function scrollToId(id: string) {
  const target = document.getElementById(id.replace(/^#/, ''));
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: id === 'top' ? 0 : -64, duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id.replace(/^#/, '')}`);
}

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
