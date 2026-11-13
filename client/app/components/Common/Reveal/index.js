/**
 *
 * Reveal
 * Adds `is-revealed` to its element the first time it scrolls into view.
 * The animation itself lives in CSS (styles/editorial/_motion.scss), so the
 * variant is just a class: fade-up (default), mask, scale, fade.
 * Respects prefers-reduced-motion and falls back to visible when
 * IntersectionObserver is unavailable.
 */

import React, { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useReveal = (options = {}) => {
  const { threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = options;
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return undefined;
    }

    // Already on screen at mount (e.g. content that arrives after a fetch):
    // reveal on the next frame so the transition still plays, without
    // depending on the observer's first callback.
    const rect = node.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewH * 0.92 && rect.bottom > 0) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, revealed];
};

const Reveal = ({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) => {
  const [ref, revealed] = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant}${revealed ? ' is-revealed' : ''}${
        className ? ` ${className}` : ''
      }`}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
