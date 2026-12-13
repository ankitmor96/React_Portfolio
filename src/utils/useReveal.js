import { useEffect, useRef, useState } from 'react';

/**
 * Observe element intersection once and toggle visibility for smooth scroll animations.
 */
export function useReveal(threshold = 0.08) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

/**
 * Animate a numeric metric up from 0 when it enters the viewport.
 */
export function useCountUp(target, isVisible, durationMs = 1100, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return undefined;
    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = target * eased;
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, isVisible, durationMs, decimals]);

  return value;
}
