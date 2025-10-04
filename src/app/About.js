"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';

export default function About() {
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className={`${styles.about} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>About</h2>
        <p className={styles.intro}>
          Hi — I’m Sudhari Dayarathna, a Software Engineer who builds modern web
          applications and enjoys learning new technologies. I focus on creating
          fast, accessible, and delightful user experiences.
        </p>

        <div className={styles.socials}>
          <a
            href="https://github.com/sudhari-dayarathna"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.icon}
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.805 1.305 3.49.998.108-.776.42-1.305.76-1.605-2.665-.305-5.466-1.335-5.466-5.93 0-1.31.468-2.382 1.235-3.22-.135-.304-.54-1.527.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.045.138 3.003.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.65.24 2.872.12 3.176.765.838 1.23 1.91 1.23 3.22 0 4.61-2.805 5.62-5.475 5.915.43.37.81 1.096.81 2.21 0 1.595-.015 2.875-.015 3.27 0 .315.21.697.825.575C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
