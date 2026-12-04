import { useState } from 'react';
import { FiMenu, FiShoppingBag, FiUser, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo/logo_of_entreprise.png';
import { FX } from '../../config';
import { navLinks } from '../../data/navigation';
import { useScrolled } from '../../hooks/useScrolled';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(FX.NAV_SCROLL_THRESHOLD_PX);
  const navbarClass = scrolled ? `${styles.navbar} ${styles.scrolled}` : styles.navbar;

  return (
    <nav className={navbarClass} aria-label="Main">
      <Link className={styles.logo} to="/" aria-label="Sneaker Shop home">
        <picture>
          <source srcSet="/images/logo-of-entreprise.webp" type="image/webp" />
          <img src={logo} alt="Sneaker Shop" width={318} height={112} decoding="async" />
        </picture>
      </Link>

      <ul className={styles.links}>
        {navLinks.map((link) => (
          <li key={link.label} className={`${styles.linkItem} ${styles[link.position]}`}>
            <Link className={styles.link} to={link.to}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <ul className={styles.icons}>
        <li className={styles.userIcon}>
          <button className={styles.iconButton} type="button" aria-label="Account">
            <FiUser />
          </button>
        </li>
        <li className={styles.cartIcon}>
          <button className={styles.iconButton} type="button" aria-label="Cart, 2 items">
            <FiShoppingBag />
            <span className={styles.badge}>2</span>
          </button>
        </li>
      </ul>

      <button
        className={styles.burger}
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      {menuOpen ? (
        <div id="mobile-menu" className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className={styles.mobileLink}
              to={link.to}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </nav>
  );
}
