"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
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
    <section id="contact" ref={ref} className={`${styles.contact} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Contact</h2>
        <p className={styles.lead}>I'd love to hear from you — here are the best ways to reach me.</p>

        <div className={styles.items}>
          <a href="tel:+94783019629" className={styles.item} aria-label="Phone">
            <span className={styles.icon} aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.26.2 2.5.57 3.56a1 1 0 01-.25 1.01l-2.2 2.22z" />
              </svg>
            </span>
            <span className={styles.label}>+94 783019629</span>
          </a>

          <a href="https://linkedin.com/in/sudhari-dayarathna" target="_blank" rel="noopener noreferrer" className={styles.item} aria-label="LinkedIn">
            <span className={styles.icon} aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.791-1.75-1.767s.784-1.767 1.75-1.767 1.75.791 1.75 1.767-.784 1.767-1.75 1.767zm13.5 11.268h-3v-5.604c0-1.337-.025-3.055-1.863-3.055-1.863 0-2.15 1.453-2.15 2.956v5.703h-3v-10h2.881v1.367h.041c.401-.762 1.379-1.563 2.839-1.563 3.037 0 3.599 2.001 3.599 4.602v5.594z"/>
              </svg>
            </span>
            <span className={styles.label}>linkedin.com/in/sudhari-dayarathna</span>
          </a>
        </div>
      </div>
    </section>
  );
}
