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
        <div style={{ gridColumn: '1 / -1' }}>
          <h3 className={styles.head}>Let's build something futuristic</h3>
        </div>

        <div className={styles.left}>
          <p className={styles.lead}>I'm open to collaborations, freelance work, and new ideas. If you have a project or just want to chat about technology, send a message — I typically respond within 24–48 hours.</p>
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
