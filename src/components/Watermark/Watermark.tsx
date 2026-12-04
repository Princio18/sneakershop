import styles from './Watermark.module.css';

export default function Watermark() {
  return (
    <div className={styles.parallax} aria-hidden="true">
      <div className={styles.watermark}>NIKE</div>
    </div>
  );
}
