import React, { useState } from 'react';
import { FaGithub, FaLink, FaFile } from 'react-icons/fa';
import projectData from '../../data/project-data';
import * as styles from '../css/projects.module.css';

const imageSrc = (file) => {
  const img = require(`../../images/${file}`);
  return img.default || img;
};

const business = projectData.filter(p => p.category === 'business');
const technical = projectData.filter(p => p.category !== 'business');
const INITIAL_TECH = 6;

const FeaturedCard = ({ p }) => {
  const href = p.website || p.website2 || p.github;
  return (
    <a className={styles.featured} href={href} target="_blank" rel="noopener noreferrer">
      <div className={styles.featuredImage}>
        <img src={imageSrc(p.image)} alt={p.title} loading="lazy" />
      </div>
      <div className={styles.featuredBody}>
        {p.technologies && <span className={styles.tag}>{p.technologies}</span>}
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <span className={styles.cta}>View deck →</span>
      </div>
    </a>
  );
};

const TechCard = ({ p }) => (
  <article className={styles.tech}>
    <img src={imageSrc(p.image)} alt={p.title} loading="lazy" />
    <div className={styles.techBody}>
      <h3>{p.title}</h3>
      {p.technologies && <span className={styles.techStack}>{p.technologies}</span>}
      <p>{p.description}</p>
      <div className={styles.links}>
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}><FaGithub /> Code</a>
        )}
        {p.website && (
          <a href={p.website} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} link`}><FaLink /> Link</a>
        )}
        {p.website2 && (
          <a href={p.website2} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} document`}><FaFile /> Doc</a>
        )}
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const techShown = showAll ? technical : technical.slice(0, INITIAL_TECH);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Projects</p>
        <h1 className={styles.headline}>Business cases, analytics and things I’ve built.</h1>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>MBA &amp; business work</h2>
        <div className={styles.featuredGrid}>
          {business.map(p => <FeaturedCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Earlier technical work</h2>
        <p className={styles.sectionIntro}>
          Apps, design prototypes and ML projects from my Computer Science years at NUS.
        </p>
        <div className={styles.techGrid}>
          {techShown.map(p => <TechCard key={p.id} p={p} />)}
        </div>
        {technical.length > INITIAL_TECH && (
          <button className={styles.toggle} onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show fewer ↑' : `Show all ${technical.length} projects ↓`}
          </button>
        )}
      </section>
    </main>
  );
};

export default Projects;
