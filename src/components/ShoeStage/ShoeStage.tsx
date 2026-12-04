import type { CSSProperties } from 'react';
import { FX, IMAGE_SIZES, IMAGE_WIDTHS } from '../../config';
import images from '../../data/images.manifest.json';
import type { Shoe } from '../../data/shoes';
import type { Phase } from '../../hooks/useSlideshow';
import styles from './ShoeStage.module.css';

type ShoeStageProps = {
  shoe: Shoe;
  phase: Phase;
};

export default function ShoeStage({ shoe, phase }: ShoeStageProps) {
  const phaseClass =
    phase === 'exiting' ? styles.exiting : phase === 'entering' ? styles.entering : '';
  const shadowClass =
    phase === 'exiting' ? styles.shadowExiting : phase === 'entering' ? styles.shadowEntering : '';
  const dimensions = images[shoe.id];
  const avifSources = IMAGE_WIDTHS.map((width) => `${shoe.imageBase}-${width}.avif ${width}w`).join(
    ', ',
  );
  const webpSources = IMAGE_WIDTHS.map((width) => `${shoe.imageBase}-${width}.webp ${width}w`).join(
    ', ',
  );

  return (
    <div className={styles.stage} style={{ '--shadow-color': shoe.shadowColor } as CSSProperties}>
      <div
        className={styles.float}
        style={
          {
            '--float-amp': FX.FLOAT_AMP,
            '--float-period': `${FX.FLOAT_PERIOD_S}s`,
          } as CSSProperties
        }
      >
        <div className={styles.parallax}>
          <div className={`${styles.motion} ${phaseClass}`}>
            <picture>
              <source type="image/avif" srcSet={avifSources} sizes={IMAGE_SIZES} />
              <source type="image/webp" srcSet={webpSources} sizes={IMAGE_SIZES} />
              <img
                className={styles.image}
                src={`${shoe.imageBase}-960.png`}
                alt={shoe.alt}
                width={dimensions.width}
                height={dimensions.height}
                decoding="async"
                draggable={false}
              />
            </picture>
          </div>
        </div>
      </div>
      <div className={`${styles.shadow} ${shadowClass}`} aria-hidden="true" />
    </div>
  );
}
