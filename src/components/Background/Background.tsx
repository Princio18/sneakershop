import styles from './Background.module.css';

type BackgroundProps = {
  color: string;
};

export default function Background({ color }: BackgroundProps) {
  return (
    <div className={styles.layer} style={{ backgroundColor: color }} aria-hidden="true">
      <span className={styles.halo} />
      <span className={styles.shade} />
    </div>
  );
}
