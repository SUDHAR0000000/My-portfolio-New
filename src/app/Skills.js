"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

/* Inline minimal SVG icons to avoid external dependency on react-icons */
function IconJS(props) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#f7df1e" />
      <text x="32" y="41" textAnchor="middle" fontSize="28" fontWeight="700" fill="#111" fontFamily="Arial, Helvetica, sans-serif">JS</text>
    </svg>
  );
}

function IconReact(props) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g stroke="#61dafb" strokeWidth="2" fill="none">
        <ellipse cx="32" cy="32" rx="18" ry="8" transform="rotate(30 32 32)" />
        <ellipse cx="32" cy="32" rx="18" ry="8" transform="rotate(-30 32 32)" />
        <ellipse cx="32" cy="32" rx="18" ry="8" />
      </g>
      <circle cx="32" cy="32" r="4" fill="#61dafb" />
    </svg>
  );
}

function IconNext(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#111827" />
      <path d="M20 44 L34 20 L48 44" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCSS(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#264de4" />
      <path d="M20 16h24l-2 24-10 6-10-6-2-24z" fill="#fff" />
    </svg>
  );
}

function IconTailwind(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#06b6d4" />
      <path d="M16 40c6-6 12 0 20-8 6-6 12 0 12 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function IconGit(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#f05032" />
      <path d="M34 20l10 10-6 6M20 44l8-8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="34" cy="20" r="3.5" fill="#fff" />
      <circle cx="20" cy="44" r="3.5" fill="#fff" />
    </svg>
  );
}

function IconGH(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#0f1724" />
      <text x="32" y="40" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" fontFamily="Arial, Helvetica, sans-serif">GH</text>
    </svg>
  );
}

function IconHTML(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#e34f26" />
      <path d="M16 14l3.2 36L32 52l12.8-1.8L48 14H16z" fill="#fff" opacity="0.95" />
      <path d="M32 44l-7-2V20h3v18l4 1 4-1V20h3v22l-7 2z" fill="#e34f26" />
    </svg>
  );
}

function IconJava(props) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="8" fill="#5382a1" />
      <path d="M32 18c6 4 10 8 6 14-4 6-10 6-16 6 6 0 8 2 14 2 6 0 12-2 14-8 2-6-4-14-18-18z" fill="#fff" opacity="0.9" />
      <path d="M24 38c4 2 8 2 12 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const skills = [
  { name: 'JavaScript', Icon: IconJS },
  { name: 'React', Icon: IconReact },
  { name: 'Next.js', Icon: IconNext },
  { name: 'CSS', Icon: IconCSS },
  { name: 'HTML', Icon: IconHTML },
  { name: 'Java', Icon: IconJava },
  { name: 'Tailwind', Icon: IconTailwind },
  { name: 'Git', Icon: IconGit },
  { name: 'GitHub', Icon: IconGH },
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
        <div className={styles.header}>
          <h2 className={styles.title}>SKILLS</h2>
          <span className={styles.line} />
        </div>

        <div className={styles.row}>
          {skills.map((s) => {
            const Icon = s.Icon;
            return (
              <div key={s.name} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon className={styles.icon} aria-hidden="true" />
                </div>
                <div className={styles.label}>{s.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
