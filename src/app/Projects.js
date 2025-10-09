"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';
import Image from 'next/image';

const projects = [
  {
    title: 'Bus Reservation System',
    desc: 'A PHP and MySQL-based system allowing users to reserve bus seats online, view routes, and track booking status.',
    thumb: '/image_3.jpg',
    repo: '#',
    demo: '#',
  },
  {
    title: 'Hotel Management System',
    desc: 'A web-based Hotel Management System built using PHP and MySQL. It helps manage travel bookings, packages, customer details, and payments efficiently.',
    thumb: '/image_2.jpg',
    repo: 'https://github.com/SUDHAR0000000/hotel-web',
    demo: '#',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const [visibleItems, setVisibleItems] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = el.querySelectorAll('[data-project]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-project');
            setVisibleItems((s) => ({ ...s, [id]: true }));
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>PROJECTS</h2>
          <span className={styles.divider} />
        </div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <article
              key={p.title}
              data-project={i}
              className={`${styles.card} ${visibleItems[i] ? styles.entered : ''}`}>
              <div className={styles.thumb}>
                <Image src={p.thumb} alt={p.title} fill style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.projectTitle}>{p.title}</h3>
                <p className={styles.desc}>{p.desc}</p>
                <div className={styles.actions}>
                  <a className={styles.btnOutline} href={p.repo} target="_blank" rel="noopener noreferrer">GitHub Repo</a>
                  <a className={styles.btn} href={p.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
