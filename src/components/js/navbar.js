import React, { useState, useEffect } from 'react';
import { Link, withPrefix } from 'gatsby';
import { Menu, X, QrCode } from 'lucide-react';

import * as styles from '../css/navbar.module.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    if (!qrOpen) return;
    const onKey = (e) => e.key === 'Escape' && setQrOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [qrOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const navLinks = (linkClass) =>
    links.map(({ to, label }) => (
      <li key={to}>
        <Link
          to={to}
          className={linkClass}
          activeClassName={styles.active}
          partiallyActive={to !== '/'}
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <nav className={`${styles.navbar} ${scrolled || open ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.mark}>RP</span>
          <span className={styles.brandName}>Raveen Prabhu</span>
        </Link>

        <ul className={styles.links}>{navLinks(styles.link)}</ul>

        <div className={styles.right}>
          <div className={styles.qrWrap}>
            <button
              className={styles.qrButton}
              onClick={() => setQrOpen(!qrOpen)}
              aria-label="Show QR code for this site"
              aria-expanded={qrOpen}
            >
              <QrCode size={18} />
            </button>
            {qrOpen && (
              <>
                <div className={styles.qrBackdrop} onClick={() => setQrOpen(false)} />
                <div className={styles.qrPopover} role="dialog" aria-label="QR code">
                  <img src={withPrefix('/qr-raveenprabhu.svg')} alt="QR code linking to raveenprabhu.com" />
                  <p className={styles.qrTitle}>Scan to open on your phone</p>
                  <p className={styles.qrUrl}>raveenprabhu.com</p>
                </div>
              </>
            )}
          </div>
          <a
            className={styles.resume}
            href={withPrefix('/RaveenPrabhuCV.pdf')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
          <button
            className={styles.menuButton}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`${styles.sheet} ${open ? styles.sheetOpen : ''}`}>
        <ul>{navLinks(styles.sheetLink)}</ul>
        <div className={styles.sheetQr}>
          <img src={withPrefix('/qr-raveenprabhu.svg')} alt="QR code linking to raveenprabhu.com" />
          <p className={styles.qrTitle}>Scan to open raveenprabhu.com</p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
