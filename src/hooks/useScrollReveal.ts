import { useEffect, useRef, useState } from 'react';

interface UseScrollRevealOptions {
  staggerMs?: number;
  threshold?: number;
}

/**
 * Observes an element entering the viewport and exposes a `data-reveal` state
 * with optional stagger delay, falling back to visible if IntersectionObserver is unavailable.
 */
export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {},
) {
  const { staggerMs = 0, threshold = 0.12 } = options;
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return {
    ref,
    revealProps: {
      'data-reveal': isVisible ? 'visible' : 'pending',
      style: staggerMs > 0 ? ({ '--reveal-delay': `${staggerMs}ms` } as React.CSSProperties) : undefined,
    },
  };
}
