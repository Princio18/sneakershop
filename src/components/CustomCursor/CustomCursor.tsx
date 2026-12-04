import { useEffect, useRef, useState } from 'react';
import { FX } from '../../config';
import styles from './CustomCursor.module.css';

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, [role="button"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!FX.ENABLE_CUSTOM_CURSOR) return undefined;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();

    fine.addEventListener('change', update);
    reduced.addEventListener('change', update);

    return () => {
      fine.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!enabled || !cursor) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let last = 0;
    let hasPosition = false;
    let hovering = false;

    const setScale = (value: string) => {
      cursor.style.setProperty('--cursor-scale', value);
    };

    const tick = (now: number) => {
      if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        hasPosition = true;
      }

      if (last === 0) last = now;
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      const ease = 1 - Math.exp(-delta / FX.CURSOR_TAU_S);

      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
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
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.dataset.visible = 'true';
      start();
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target;
      const isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));

      if (isInteractive === hovering) return;

      hovering = isInteractive;
      setScale(hovering ? '3' : '1');
    };

    const handleDown = () => setScale('2.4');
    const handleUp = () => setScale(hovering ? '3' : '1');
    const handleLeave = () => {
      cursor.dataset.visible = 'false';
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerover', handleOver);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('blur', handleLeave);

    const root = document.documentElement;
    const handleRootLeave = () => handleLeave();
    root.addEventListener('pointerleave', handleRootLeave);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerover', handleOver);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('blur', handleLeave);
      root.removeEventListener('pointerleave', handleRootLeave);
      root.classList.remove('has-custom-cursor');
      cursor.style.removeProperty('--cursor-scale');
      cursor.style.removeProperty('transform');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
      <span className={styles.dot} />
    </div>
  );
}
