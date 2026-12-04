import { useEffect, useRef, useState } from 'react';
import styles from './SlideCounter.module.css';

type SlideCounterProps = {
  index: number;
  total: number;
};

const ROLL_MS = 600;

export default function SlideCounter({ index, total }: SlideCounterProps) {
  const [position, setPosition] = useState(index);
  const [resetting, setResetting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const previousRef = useRef(index);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const previous = previousRef.current;
    previousRef.current = index;

    if (index === 0 && previous === total - 1) {
      let resetFrame = 0;

      setResetting(false);
      setPosition(total);

      const resetTimer = window.setTimeout(() => {
        setResetting(true);
        setPosition(0);
        resetFrame = window.requestAnimationFrame(() => setResetting(false));
      }, ROLL_MS);

      return () => {
        window.clearTimeout(resetTimer);
        window.cancelAnimationFrame(resetFrame);
      };
    }

    setResetting(false);
    setPosition(index);
    return undefined;
  }, [index, reducedMotion, total]);

  const numbers = Array.from({ length: total + 1 }, (_, item) =>
    String((item % total) + 1).padStart(2, '0'),
  );

  return (
    <>
      <div className={styles.counter} aria-hidden="true">
        {reducedMotion ? (
          <span key={index} className={styles.fadeNumber}>
            {numbers[index]}
          </span>
        ) : (
          <span className={styles.window}>
            <span
              className={`${styles.list} ${resetting ? styles.noTransition : ''}`}
              style={{ transform: `translateY(-${position * 1.2}em)` }}
            >
              {numbers.map((number, item) => (
                <span key={item} className={styles.number}>
                  {number}
                </span>
              ))}
            </span>
          </span>
        )}
        <span className={styles.total}>/ {String(total).padStart(2, '0')}</span>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {total}
      </p>
    </>
  );
}
