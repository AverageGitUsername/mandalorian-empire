import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a DOM element is currently intersecting the viewport.
 * Automatically returns true if IntersectionObserver is unavailable.
 */
export function useElementVisible(ref) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0]) setVisible(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}

/**
 * Runs a requestAnimationFrame loop only when `active` is true and the
 * browser tab is visible (document.hidden === false).
 */
export function useRafLoop(callback, active) {
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    if (!active) return undefined;
    let rafId = 0;
    let stopped = false;

    const loop = time => {
      if (stopped) return;
      if (!document.hidden) {
        cbRef.current(time);
      }
      rafId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (!document.hidden && !stopped && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(loop);

    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active]);
}
