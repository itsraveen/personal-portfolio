import React, { useState } from 'react';
import { withPrefix } from 'gatsby';
import * as styles from '../css/experience.module.css';
import { workExperiences, educations, leadershipExperiences } from '../../data/experience-data';

const VISIBLE = 3;

// "Eye-share (Norway & Singapore)" -> ["Eye-share", "Norway & Singapore"]
const splitPlace = (place = '') => {
  const m = place.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? [m[1], m[2]] : [place, null];
};

const imageSrc = (file) => {
  const img = require(`../../images/${file}`);
  return img.default || img;
};

const Entry = ({ exp }) => {
  const [open, setOpen] = useState(false);
  const [org, location] = splitPlace(exp.place);
  const bullets = exp.responsibilities || exp.extraDetails || [];
  const shown = bullets.slice(0, VISIBLE);
  const hidden = bullets.slice(VISIBLE);
  const hasMore = hidden.length > 0 || (exp.achievements || []).length > 0 || (exp.images || []).length > 0;

  return (
    <article className={styles.entry}>
      <div className={styles.meta}>
        <span className={styles.dates}>{exp.duration}</span>
        {location && <span className={styles.location}>{location}</span>}
      </div>

      <div className={styles.body}>
        <span className={styles.node} aria-hidden="true" />
        <h3 className={styles.org}>
          {org}
          {exp.link && (
            <a href={exp.link} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
              {exp.link.replace(/^https?:\/\//, '')} ↗
            </a>
          )}
        </h3>
        <p className={styles.role}>{exp.title}</p>
        <p className={styles.metaMobile}>
          {exp.duration}{location ? ` · ${location}` : ''}
        </p>
        {exp.subDescription && <p className={styles.summary}>{exp.subDescription}</p>}

        {shown.length > 0 && (
          <ul className={styles.bullets}>
            {shown.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}

        {open && (
          <div className={styles.more}>
            {hidden.length > 0 && (
              <ul className={styles.bullets}>
                {hidden.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            )}
            {(exp.achievements || []).map((a, i) => (
              <p key={i} className={styles.achievement}>🏆 {a}</p>
            ))}
            {(exp.images || []).length > 0 && (
              <div className={styles.gallery}>
                {exp.images.map(img => (
                  <figure key={img.src}>
                    <img src={imageSrc(img.src)} alt={img.caption} loading="lazy" />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        )}

        {hasMore && (
          <button className={styles.toggle} onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? 'Show less ↑' : 'More details & photos ↓'}
          </button>
        )}
      </div>
    </article>
  );
};

const Section = ({ id, title, items }) => (
  <section id={id} className={styles.section}>
    <h2 className={styles.sectionTitle}>{title}</h2>
    <div className={styles.timeline}>
      {items.map(exp => <Entry key={exp.id} exp={exp} />)}
    </div>
  </section>
);

const Experience = () => (
  <main className={styles.page}>
    <header className={styles.header}>
      <p className={styles.eyebrow}>Experience</p>
      <h1 className={styles.headline}>Where I’ve worked and what I’ve built.</h1>
      <a className={styles.resume} href={withPrefix('/RaveenPrabhuCV.pdf')} target="_blank" rel="noopener noreferrer">
        Download full resume →
      </a>
    </header>

    <Section id="work" title="Work" items={workExperiences} />
    <Section id="education" title="Education" items={educations} />
    <Section id="leadership" title="Leadership" items={leadershipExperiences} />
  </main>
);

export default Experience;
