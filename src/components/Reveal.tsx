import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE_OUT_EXPO } from '../lib/scroll';

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number; children: ReactNode };

/** Fades + lifts content into view once. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type SplitProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate immediately on mount rather than when scrolled into view. */
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Classes for each word — use for effects like `text-gradient` that must sit on the transformed element. */
  wordClassName?: string;
};

/** Word-by-word masked reveal for editorial headlines. Screen readers get the plain string. */
export function SplitReveal({ text, className, delay = 0, stagger = 0.045, immediate = false, as = 'span', wordClassName = '' }: SplitProps) {
  const Tag = motion[as];
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <Tag className={className} aria-label={text} initial="hidden" {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${wordClassName}`}
            variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE_OUT_EXPO } } }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
