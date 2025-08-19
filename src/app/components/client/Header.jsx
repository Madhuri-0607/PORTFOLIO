//src/app/components/client/Header.jsx

'use client';

import { useState, useEffect } from "react";
import styles from '../../../styles/header.module.css';

export default function Header({ scrolled }) {
  const [activeLink, setActiveLink] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      
      setActiveLink(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.headerContent}>
        <div className={styles.brand}>
          <span className={styles.gradientText}>Madhuri</span>
        </div>
        
        <button 
          className={styles.mobileMenuButton} 
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
        
        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.active : ''}`}>
          {['about', 'skills', 'projects', 'experience', 'certifications', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`}
              className={`${styles.navLink} ${activeLink === item ? styles.active : ''}`}
              onClick={closeMobileMenu}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}