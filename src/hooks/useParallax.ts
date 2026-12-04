import { useEffect, useRef } from 'react';
import { FX } from '../config';

export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      if (last === 0) last = now;
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      const ease = 1 - Math.exp(-delta / FX.PARALLAX_TAU_S);

      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      element.style.setProperty('--px', currentX.toFixed(4));
      element.style.setProperty('--py', currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (frame === 0) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      start();
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    element.addEventListener('pointermove', handleMove);
    element.addEventListener('pointerleave', handleLeave);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', handleLeave);
      element.style.removeProperty('--px');
      element.style.removeProperty('--py');
    };
  }, []);

  return ref;
}
