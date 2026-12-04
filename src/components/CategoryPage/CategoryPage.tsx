import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import styles from './CategoryPage.module.css';

type CategoryPageProps = {
  title: string;
};

export default function CategoryPage({ title }: CategoryPageProps) {
  return (
    <div className={styles.page}>
      <header>
        <Navbar />
      </header>
      <main id="content" className={styles.content} tabIndex={-1}>
        <p className={styles.eyebrow}>Sneaker Shop</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>This collection is coming soon.</p>
        <Link className={styles.back} to="/">
          Back to home
        </Link>
      </main>
    </div>
  );
}
