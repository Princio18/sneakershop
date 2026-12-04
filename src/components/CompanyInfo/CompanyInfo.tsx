import type { CSSProperties } from 'react';
import { FiFacebook, FiInstagram } from 'react-icons/fi';
import { FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import styles from './CompanyInfo.module.css';

type CompanyInfoProps = {
  bgColor: string;
};

type CompanyStyle = CSSProperties & {
  '--current-bg': string;
};

const SOCIALS = [
  { label: 'Instagram', icon: <FiInstagram /> },
  { label: 'Facebook', icon: <FiFacebook /> },
  { label: 'X (Twitter)', icon: <FaXTwitter /> },
  { label: 'WhatsApp', icon: <FaWhatsapp /> },
];

export default function CompanyInfo({ bgColor }: CompanyInfoProps) {
  const style: CompanyStyle = { '--current-bg': bgColor };

  return (
    <aside className={styles.company} style={style}>
      <p className={styles.intro}>
        Quality, comfort and style for every step. We design sneakers made to last and strive to
        earn and keep your trust.
      </p>

      <ul className={styles.socials}>
        {SOCIALS.map((social) => (
          <li key={social.label}>
            <a className={styles.social} href="#" aria-label={social.label}>
              {social.icon}
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.contact}>
        <a href="mailto:kwassidkp@gmail.com">kwassidkp@gmail.com</a>
        <a href="tel:+2289944545">+228 9944545</a>
      </div>
    </aside>
  );
}
