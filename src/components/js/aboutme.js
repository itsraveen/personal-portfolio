import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import * as styles from "../css/aboutme.module.css";
import { aboutMeData } from "../../data/aboutme-data";

const AboutMe = () => (
  <main className={styles.page}>
    <section className={styles.intro}>
      <div className={styles.imageSide}>
        <StaticImage
          src="../../images/profile3.png"
          alt="Raveen Prabhu smiling against a textured cream wall"
          className={styles.photo}
          placeholder="blurred"
        />
      </div>
      <div className={styles.textSide}>
        <p className={styles.eyebrow}>About me</p>
        <h1 className={styles.headline}>{aboutMeData.headline}</h1>
        {aboutMeData.story.map((p, i) => (
          <p key={i} className={styles.body}>{p}</p>
        ))}
      </div>
    </section>

    <section className={styles.block}>
      <h2 className={styles.blockTitle}>Quick facts</h2>
      <dl className={styles.facts}>
        {aboutMeData.facts.map(f => (
          <div key={f.label} className={styles.fact}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section id="skills" className={styles.block}>
      <h2 className={styles.blockTitle}>Skills</h2>
      <div className={styles.skillGroups}>
        {aboutMeData.skills.map(g => (
          <div key={g.group} className={styles.skillGroup}>
            <h3>{g.group}</h3>
            <ul className={styles.chips}>
              {g.items.map(s => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </main>
);

export default AboutMe;
