"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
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

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    // Simulate network send — replace with real API call
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <h3 className={styles.head}>Let's build something futuristic</h3>
          <p className={styles.lead}>Reach out for collaborations, freelance work, or a friendly hello. I typically reply within 24–48 hours.</p>

          <div className={styles.contact}>
            <div className={styles.contactRow}>
              <span className={styles.contactIcon} aria-hidden>
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.26.2 2.5.57 3.56a1 1 0 01-.25 1.01l-2.2 2.22z"/></svg>
              </span>
              <div>
                <div className={styles.cTitle}>Phone</div>
                <a className={styles.cLink} href="tel:+94705045918">+94 705 045 918</a>
              </div>
            </div>

            <div className={styles.contactRow}>
              <span className={styles.contactIcon} aria-hidden>
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </span>
              <div>
                <div className={styles.cTitle}>Email</div>
                <a className={styles.cLink} href="mailto:chamathkasudhari37@gmail.com">chamathkasudhari37@gmail.com</a>
              </div>
            </div>

            <div className={styles.socials}>
              <a href="https://linkedin.com/in/sudhari-dayarathna" target="_blank" rel="noreferrer" className={styles.social} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.791-1.75-1.767s.784-1.767 1.75-1.767 1.75.791 1.75 1.767-.784 1.767-1.75 1.767zm13.5 11.268h-3v-5.604c0-1.337-.025-3.055-1.863-3.055-1.863 0-2.15 1.453-2.15 2.956v5.703h-3v-10h2.881v1.367h.041c.401-.762 1.379-1.563 2.839-1.563 3.037 0 3.599 2.001 3.599 4.602v5.594z"/></svg>
              </a>

              <a href="https://github.com/sudhari-dayarathna" target="_blank" rel="noreferrer" className={styles.social} aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.805 1.305 3.49.998.108-.776.42-1.305.76-1.605-2.665-.305-5.466-1.335-5.466-5.93 0-1.31.468-2.382 1.235-3.22-.135-.304-.54-1.527.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.045.138 3.003.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.65.24 2.872.12 3.176.765.838 1.23 1.91 1.23 3.22 0 4.61-2.805 5.62-5.475 5.915.43.37.81 1.096.81 2.21 0 1.595-.015 2.875-.015 3.27 0 .315.21.697.825.575C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.card} role="region" aria-label="Contact form">
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.fieldRow}>
              <label htmlFor="name" className={styles.label}>Full Name</label>
              <input id="name" name="name" className={styles.input} value={form.name} onChange={handleChange} placeholder="Your full name" required />
            </div>

            <div className={styles.fieldRow}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input id="email" name="email" type="email" className={styles.input} value={form.email} onChange={handleChange} placeholder="you@company.com" required />
            </div>

            <div className={styles.fieldRow}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea id="message" name="message" className={styles.textarea} value={form.message} onChange={handleChange} placeholder="Tell me about your project or question..." rows={6} required />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={`${styles.sendBtn} ${sending ? styles.sending : ''}`} disabled={sending} aria-live="polite">
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {sent && <div className={styles.toast} role="status">Message sent ✓</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
