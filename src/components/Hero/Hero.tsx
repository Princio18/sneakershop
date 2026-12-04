import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import noise from '../../assets/noise.svg';
import { TIMING } from '../../config';
import { shoes } from '../../data/shoes';
import { useParallax } from '../../hooks/useParallax';
import { useSlideshow } from '../../hooks/useSlideshow';
import Background from '../Background/Background';
import ColorDots from '../ColorDots/ColorDots';
import CompanyInfo from '../CompanyInfo/CompanyInfo';
import Navbar from '../Navbar/Navbar';
import PlayPauseButton from '../PlayPauseButton/PlayPauseButton';
import ProductInfo from '../ProductInfo/ProductInfo';
import ShoeStage from '../ShoeStage/ShoeStage';
import SlideCounter from '../SlideCounter/SlideCounter';
import Stripes from '../Stripes/Stripes';
import Watermark from '../Watermark/Watermark';
import styles from './Hero.module.css';

export default function Hero() {
  const {
    currentIndex,
    targetIndex,
    phase,
    isPlaying,
    hasStarted,
    cycleKey,
    cycleMs,
    togglePlay,
    selectSlide,
  } = useSlideshow();
  const audioRef = useRef<HTMLAudioElement>(null);
  const parallaxRef = useParallax<HTMLElement>();

  const shoe = shoes[currentIndex];
  const activeIndex = phase === 'idle' ? currentIndex : targetIndex;
  const backgroundShoe = shoes[activeIndex];

  useEffect(() => {
    shoes.forEach(({ imageBase }) => {
      const preload = new Image();
      preload.src = `${imageBase}-960.avif`;
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.6;

    if (isPlaying) {
      void audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      if (!audio) return;

      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');

    if (!(meta instanceof HTMLMetaElement)) return undefined;

    const previous = meta.content;
    meta.content = backgroundShoe.bgColor;

    return () => {
      meta.content = previous;
    };
  }, [backgroundShoe.bgColor]);

  const timingStyle = {
    '--bg-fade': `${TIMING.BG_FADE_MS}ms`,
    '--shoe-exit': `${TIMING.SHOE_EXIT_MS}ms`,
    '--shoe-enter': `${TIMING.SHOE_ENTER_MS}ms`,
    '--text-fade': `${TIMING.TEXT_FADE_MS}ms`,
    '--stripe-stagger': `${TIMING.STRIPE_STAGGER_MS}ms`,
  } as CSSProperties;

  return (
    <div
      className={styles.page}
      style={{ backgroundColor: backgroundShoe.bgColor, ...timingStyle }}
    >
      <header>
        <Navbar />
      </header>
      <main id="content" tabIndex={-1}>
        <div className={styles.hero}>
          <div className={styles.glow} aria-hidden="true" />
          <audio ref={audioRef} src="/audio/song.mp3" loop preload="none" />
          <section
            ref={parallaxRef}
            className={styles.card}
            aria-roledescription="carousel"
            aria-label="Featured sneakers"
          >
            <Background color={backgroundShoe.bgColor} />
            <Watermark />
            <Stripes phase={phase} />
            <ShoeStage shoe={shoe} phase={phase} />
            <SlideCounter index={activeIndex} total={shoes.length} />
            <ProductInfo shoe={shoe} phase={phase} />
            <ColorDots
              shoes={shoes}
              activeIndex={activeIndex}
              isPlaying={isPlaying}
              hasStarted={hasStarted}
              cycleKey={cycleKey}
              cycleMs={cycleMs}
              onSelect={selectSlide}
            />
            <CompanyInfo bgColor={backgroundShoe.bgColor} />
            <PlayPauseButton isPlaying={isPlaying} onToggle={togglePlay} />
            <div
              className={styles.grain}
              style={{ backgroundImage: `url(${noise})` }}
              aria-hidden="true"
            />
          </section>
        </div>
        {/* // TEMP */}
        <section id="featured" className={styles.featured} aria-label="Featured collection">
          <div className={styles.featuredInner}>
            <p className={styles.featuredEyebrow}>Featured collection</p>
            <h2 className={styles.featuredTitle}>More drops on the way</h2>
            <p className={styles.featuredText}>
              New colorways and limited releases will land here. Stay tuned.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
