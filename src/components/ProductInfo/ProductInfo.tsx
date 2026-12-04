import { FiArrowRight } from 'react-icons/fi';
import type { Shoe } from '../../data/shoes';
import type { Phase } from '../../hooks/useSlideshow';
import styles from './ProductInfo.module.css';

type ProductInfoProps = {
  shoe: Shoe;
  phase: Phase;
};

export default function ProductInfo({ shoe, phase }: ProductInfoProps) {
  return (
    <div className={styles.info} data-phase={phase}>
      <h1 className={styles.title}>{shoe.name}</h1>
      <p className={styles.description}>{shoe.description}</p>
      <a className={styles.detail} href="#">
        SEE DETAIL
        <FiArrowRight className={styles.arrow} aria-hidden="true" />
      </a>
    </div>
  );
}
