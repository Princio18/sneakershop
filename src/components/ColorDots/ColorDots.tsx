import type { CSSProperties } from 'react';
import type { Shoe } from '../../data/shoes';
import styles from './ColorDots.module.css';

type ColorDotsProps = {
  shoes: Shoe[];
  activeIndex: number;
  isPlaying: boolean;
  hasStarted: boolean;
  cycleKey: number;
  cycleMs: number;
  onSelect: (index: number) => void;
};

type DotStyle = CSSProperties & {
  '--dot': string;
};

const RADIUS = 15;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ColorDots({
  shoes,
  activeIndex,
  isPlaying,
  hasStarted,
  cycleKey,
  cycleMs,
  onSelect,
}: ColorDotsProps) {
  return (
    <div className={styles.dots} role="group" aria-label="Choose sneaker color">
      {shoes.map((shoe, index) => {
        const isActive = index === activeIndex;
        const style: DotStyle = { '--dot': shoe.dotColor };

        return (
          <button
            key={shoe.id}
            type="button"
            className={isActive ? styles.dotActive : styles.dot}
            style={style}
            aria-label={`Show ${shoe.colorName} Jordan`}
            aria-pressed={isActive}
            onClick={() => onSelect(index)}
          >
            {isActive && hasStarted && (
              <svg className={styles.ring} viewBox="0 0 36 36" aria-hidden="true">
                <circle className={styles.ringTrack} cx="18" cy="18" r={RADIUS} />
                <circle
                  key={cycleKey}
                  className={styles.ringProgress}
                  cx="18"
                  cy="18"
                  r={RADIUS}
                  strokeDasharray={CIRCUMFERENCE}
                  style={{
                    animationDuration: `${cycleMs}ms`,
                    animationPlayState: isPlaying ? 'running' : 'paused',
                  }}
                />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}
