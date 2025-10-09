import React from 'react';
import styles from './Hero.module.css';
import Image from 'next/image';

const Hero = () => {
  return (
  <section id="hero" className={styles.heroSection}>
      <div className={styles.left}>
        <h1 className={styles.typing}>
          I am Sudhari Dayarathna
        </h1>
        <p className={styles.description}>
          I am a Software Engineer
        </p>
      </div>
      <div className={styles.right}>
        <div className={styles.profileWrapper}>
          <div className={styles.glowBorder}>
            <div className={styles.rotatingRing} aria-hidden="true" />
            <Image
              src="/image_1.jpeg"
              alt="Profile"
              width={200}
              height={200}
              className={styles.profileImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
