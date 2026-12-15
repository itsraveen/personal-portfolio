import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import * as styles from '../css/footerbar.module.css';

const links = [
  { href: 'https://www.linkedin.com/in/raveenprabhu/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'https://github.com/itsraveen', label: 'GitHub', Icon: FaGithub },
  { href: 'mailto:raveenprabhu99@gmail.com', label: 'Email', Icon: FaEnvelope },
];

const FooterBar = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.cta}>
        <p className={styles.kicker}>Let’s talk</p>
        <h2 className={styles.title}>Looking for Summer 2027 roles at fintech &amp; AI startups.</h2>
        <a className={styles.mail} href="mailto:raveenprabhu99@gmail.com">raveenprabhu99@gmail.com →</a>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Raveen Prabhu · Boston, MA</span>
        <nav className={styles.icons} aria-label="Social links">
          {links.map(({ href, label, Icon }) => (
            <a key={label} href={href} aria-label={label}
               target={href.startsWith('http') ? '_blank' : undefined}
               rel="noopener noreferrer">
              <Icon />
            </a>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);

export default FooterBar;
