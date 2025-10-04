"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

const skills = [
  { name: 'JavaScript', level: 90 },
  { name: 'React.js', level: 88 },
  { name: 'Next.js', level: 82 },
  { name: 'CSS', level: 85 },
  { name: 'HTML', level: 95 },
  { name: 'Java', level: 75 },
  { name: 'Git', level: 86 },
];

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className={`${styles.skills} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Skills</h2>
        <div className={styles.grid}>
          {skills.map((s) => (
            <div key={s.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.skillName}>{s.name}</span>
                <span className={styles.skillLevel}>{s.level}%</span>
              </div>
              <div className={styles.progress}>
                <div className={styles.progressBar} style={{ width: visible ? `${s.level}%` : '4%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
