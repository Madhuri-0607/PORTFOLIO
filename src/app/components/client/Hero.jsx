'use client';

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from '../../../styles/hero.module.css';

export default function Hero() {
  const typewriterRef = useRef(null);

  useEffect(() => {
    const lines = [
      "Turning ideas into smart apps.",
      "Building AI-powered, user-friendly experiences.",
      "Python • Next.js • Transformers • Streamlit"
    ];

    const el = typewriterRef.current;
    if (!el) return;

    let i = 0, j = 0, deleting = false, pause = 900;

    function type() {
      if (!el) return;
      const current = lines[i];
      if (!deleting) {
        el.textContent = current.slice(0, j++);
        if (j > current.length) { deleting = true; setTimeout(type, pause); return; }
      } else {
        el.textContent = current.slice(0, j--);
        if (j === 0) { deleting = false; i = (i + 1) % lines.length; }
      }
      setTimeout(type, deleting ? 30 : 45);
    }
    type();
  }, []);

  const handleResumeDownload = () => {
    // Replace with your actual resume download logic
    window.open('my_resume (1).pdf', '_blank');
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroBg}></div>
      
      {/* Floating particles */}
      <div className={styles.particles}>
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className={styles.particle}
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 20 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.6 + 0.1,
            }}
          />
        ))}
      </div>

      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1 className={styles.heroTitle}>
            Mothukuri <span className={`${styles.grad} gradient-text`}>Madhuri</span>
          </h1>
          <p className={styles.heroTag}>AI/ML Enthusiast & Frontend Developer</p>
          <p className={styles.heroType}>
            <span ref={typewriterRef} aria-live="polite"></span>
            <span className={styles.cursor}>|</span>
          </p>
          <div className={styles.heroCta}>
            <a href="#projects" className={`${styles.btn} ${styles.btnGrad}`}>
              View My Work
            </a>
            <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
              Contact Me
            </a>
            <button 
              onClick={handleResumeDownload}
              className={`${styles.btn} ${styles.btnResume}`}
            >
              Download Resume
            </button>
          </div>
        </div>

        <div className={styles.heroImageContainer}>
          <div className={styles.avatarFrame}>
            <div className={styles.avatarGlow}></div>
            <Image
              src="/madhuri-portrait.jpg"
              alt="Madhuri portrait"
              width={360}
              height={360}
              priority
              className={styles.avatarImage}
              onError={(e) => {
                e.target.src = 'https://placehold.co/400x400?text=Your+Image';
              }}
            />
          </div>
        </div>
      </div>

      <svg className={styles.heroWave} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,48 C240,96 480,0 720,24 C960,48 1200,120 1440,72 L1440,120 L0,120 Z"></path>
      </svg>
    </section>
  );
}