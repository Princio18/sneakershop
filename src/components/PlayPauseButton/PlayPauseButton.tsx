import { FiPause, FiPlay } from 'react-icons/fi';
import styles from './PlayPauseButton.module.css';

type PlayPauseButtonProps = {
  isPlaying: boolean;
  onToggle: () => void;
};

export default function PlayPauseButton({ isPlaying, onToggle }: PlayPauseButtonProps) {
  return (
    <button
      className={styles.button}
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause slideshow and music' : 'Play slideshow and music'}
      aria-pressed={isPlaying}
    >
      <span className={styles.circle} aria-hidden="true">
        {isPlaying ? <FiPause /> : <FiPlay />}
      </span>
      <span className={styles.label}>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
    </button>
  );
}
