"use client";
import React, { useState } from 'react';
import styles from './Navbar.module.css';

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>Sudhari Dayarathna</div>
        <nav className={styles.nav}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>
        <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span className={`${styles.bar} ${open ? styles.open : ''}`}></span>
          <span className={`${styles.bar} ${open ? styles.open : ''}`}></span>
          <span className={`${styles.bar} ${open ? styles.open : ''}`}></span>
        </button>
      </div>

      <aside className={`${styles.panel} ${open ? styles.show : ''}`}>
        <div className={styles.panelInner}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)} className={styles.panelLink}>
              {l.label}
            </a>
          ))}
        </div>
      </aside>
    </header>
  );
}
