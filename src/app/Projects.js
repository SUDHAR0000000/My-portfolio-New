"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';
import Image from 'next/image';

export default function Projects() {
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
    <section id="projects" ref={ref} className={`${styles.projects} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Featured Project</h2>
        <div className={styles.card}>
          <div className={styles.thumb}>
            <Image src="/project-travel.jpg" alt="Travel Management System" layout="fill" objectFit="cover" />
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.projectTitle}>Travel Management System</h3>
            <p className={styles.desc}>
              A web-based Travel Management System built using PHP and MySQL. It helps manage travel bookings, packages, customer details, and payments in a simple and efficient way.
            </p>
            <div className={styles.actions}>
              <a className={styles.btn} href="https://github.com/sudhari-dayarathna/travel-management" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
              <a className={styles.btnOutline} href="#" target="_blank" rel="noopener noreferrer">Live Demo</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
