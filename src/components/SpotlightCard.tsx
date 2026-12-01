import { useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & { children: ReactNode; glow?: string };

/** Card with a soft radial highlight that follows the pointer. */
export function SpotlightCard({ children, className = '', glow, style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`);
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      className={`card spotlight ${className}`}
      style={{ ...(glow ? ({ '--spot': glow } as CSSProperties) : {}), ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
