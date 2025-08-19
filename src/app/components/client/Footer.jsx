//src/app/components/client/Footer.jsx

'use client';

import { useEffect, useRef } from "react";
import styles from '../../../styles/footer.module.css';

export default function Footer() {
  const yearRef = useRef(null);

  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = new Date().getFullYear();
    }
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.copyright}>
            © <span ref={yearRef}></span> Mothukuri Madhuri
          </p>
          
          <div className={styles.links}>
            <a href="https://github.com/Madhuri-0607" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/madhuri-mothukuri-3109a8287" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:mothukurimadhuri96@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}