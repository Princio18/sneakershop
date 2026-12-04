import type { CSSProperties } from 'react';
import type { Phase } from '../../hooks/useSlideshow';
import styles from './Stripes.module.css';

type StripesProps = {
  phase: Phase;
};

type StripeStyle = CSSProperties & {
  '--i': number;
};

const STRIPE_COUNT = 4;
const FIRST_LEFT = 41.2;
const STEP = 4.8;

export default function Stripes({ phase }: StripesProps) {
  const phaseClass =
    phase === 'exiting' ? styles.exiting : phase === 'entering' ? styles.entering : '';

  return (
    <div className={styles.parallax} aria-hidden="true">
      <div className={styles.stripes}>
        {Array.from({ length: STRIPE_COUNT }, (_, index) => {
          const style: StripeStyle = {
            '--i': index,
            left: `${FIRST_LEFT + index * STEP}%`,
          };

          return <span key={index} className={`${styles.stripe} ${phaseClass}`} style={style} />;
        })}
      </div>
    </div>
  );
}
