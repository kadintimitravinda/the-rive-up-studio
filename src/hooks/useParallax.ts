import { useMotionValue, useSpring, type MotionValue } from 'motion/react';
import { useEffect, type RefObject } from 'react';

interface ParallaxResult {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Tracks pointer movement within a container and exposes smooth spring values
 * ranging from -1 to 1 so surreal hero layers can drift with subtle depth.
 */
export function useParallax(ref: RefObject<HTMLElement | null>): ParallaxResult {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 90, damping: 22, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, rawX, rawY]);

  return { x, y };
}
