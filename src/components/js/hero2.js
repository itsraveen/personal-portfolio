import React, { useState, useEffect } from 'react';
import * as styles from '../css/hero2.module.css';
import { StaticImage } from "gatsby-plugin-image";
import { withPrefix } from 'gatsby';
import { FaMapMarkerAlt } from 'react-icons/fa';

const proof = [
    { stat: '4 yrs', count: 4, suffix: ' yrs', label: 'B2B SaaS across Europe & Asia' },
    { stat: '0 → 1', label: 'Founded Gigspresso, a creator marketplace' },
    { stat: 'Day 1', label: 'Founding team, Eye-share Asia' },
];

const CountUp = ({ to, prefix = '', suffix = '' }) => {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return; }
        let raf; const start = performance.now(); const dur = 1200;
        const tick = (t) => {
            const p = Math.min((t - start) / dur, 1);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [to]);
    return <>{prefix}{n}{suffix}</>;
};

const Hero = () => {
    const [authOpen, setAuthOpen] = useState(false);

    useEffect(() => {
        if (!authOpen) return;
        const onKey = (e) => e.key === 'Escape' && setAuthOpen(false);
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
    }, [authOpen]);

    return (
    <header className={styles.hero}>
        <div className={styles.textSide}>
            <p className={styles.eyebrow}>Raveen Prabhu · MBA Candidate, BU Questrom ’28</p>
            <h1 className={styles.headline}>
                Former engineer, now on the business side of tech.
            </h1>
            <p className={styles.intro}>
                I helped take a Norwegian SaaS company into Asia, then founded a two-sided
                marketplace. Now I’m pursuing my MBA in Boston.
            </p>

            <ul className={styles.proof}>
                {proof.map(p => (
                    <li key={p.stat}>
                        <span className={styles.stat}>{p.count ? <CountUp to={p.count} prefix={p.prefix} suffix={p.suffix} /> : p.stat}</span>
                        <span className={styles.statLabel}>{p.label}</span>
                    </li>
                ))}
            </ul>

            <div className={styles.status}>
                <p className={styles.location}>
                    <FaMapMarkerAlt className={styles.pin} aria-hidden="true" />
                    Based in Boston, MA 🇺🇸
                </p>
                <p className={styles.current}>
                    <span className={styles.dot} aria-hidden="true" />
                    <span className={styles.longText}>Looking for Summer 2027 roles in strategy, GTM &amp; operations at fintech / AI startups</span>
                    <span className={styles.shortText}>Looking for Summer 2027 internships</span>
                </p>
                <button type="button" className={styles.authButton} onClick={() => setAuthOpen(true)}>
                    Work authorization <span aria-hidden="true">ⓘ</span>
                </button>
            </div>

            <div className={styles.actions}>
                <a className={styles.primary} href={withPrefix('/RaveenPrabhuCV.pdf')} target="_blank" rel="noopener noreferrer">
                    View Resume
                </a>
                <a className={styles.secondary} href="https://www.linkedin.com/in/raveenprabhu" target="_blank" rel="noopener noreferrer">
                    LinkedIn →
                </a>
                <a className={styles.secondary} href="mailto:raveenprabhu99@gmail.com">
                    Email →
                </a>
            </div>
        </div>

        <div className={styles.imageSide}>
            <StaticImage
                className={styles.photo}
                alt="Raveen Prabhu in Manhattan"
                src="../../images/profile5.png"
                placeholder="blurred"
            />
        </div>

        {authOpen && (
            <div className={styles.modalBackdrop} onClick={() => setAuthOpen(false)}>
                <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={e => e.stopPropagation()}>
                    <div className={styles.modalHead}>
                        <h3 id="auth-title">Work authorization</h3>
                        <button type="button" className={styles.modalClose} onClick={() => setAuthOpen(false)} aria-label="Close">×</button>
                    </div>
                    <div className={styles.authBody}>
                        <div>
                            <h4>Internship · CPT</h4>
                            <p>Authorized through BU for Summer 2027. No sponsorship and no cost to the employer.</p>
                        </div>
                        <div>
                            <h4>After graduation · up to 36 months of OPT</h4>
                            <p>My Management Science major is STEM-designated, so I get 12 months of OPT plus a 24-month STEM extension. No sponsorship and no cost to the employer. STEM OPT just needs an employer enrolled in E-Verify.</p>
                        </div>
                        <div>
                            <h4>Long term · H-1B1 (Singapore)</h4>
                            <p>A separate visa from the H-1B, only for Singapore and Chile citizens. No lottery: Singapore's 5,400 yearly spots have historically gone unfilled. The employer files a Labor Condition Application, and it's exempt from the new $100K H-1B fee.</p>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </header>
    );
};

export default Hero;
