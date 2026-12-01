import { useEffect, useState } from 'react';

/**
 * Returns the id of the section crossing the upper-middle of the viewport.
 * Works with lazily-rendered sections: it re-attaches whenever new sections mount.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observed = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        setActive(ids.find((id) => visible.get(id)) ?? '');
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    const attach = () => {
      ids.forEach((id) => {
        if (observed.has(id)) return;
        const el = document.getElementById(id);
        if (el) {
          io.observe(el);
          observed.add(id);
        }
      });
      if (observed.size === ids.length) mo.disconnect();
    };
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });
    attach();
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [ids]);

  return active;
}
