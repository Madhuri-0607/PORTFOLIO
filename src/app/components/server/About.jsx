import React from 'react';
import styles from '../../../styles/about.module.css';

export default function About() {
  return (
    <section id="about" className={styles['about-section']}>
      <div className={styles['about-container']}>
        <div className={styles['about-grid']}>
          {/* Avatar + Short Intro */}
          <div className={styles['about-avatar-box']}>
            <img
              src="/content.jpg"
              alt="Profile"
              className={styles['about-avatar']}
            />
            <div className={styles['about-name-title']}>
              <h2 className={styles['about-headline']}>Madhuri</h2>
              <p className={styles['about-subhead']}>AI & Full Stack Developer</p>
            </div>
          </div>
          {/* Highlights / Feature List */}
          <div className={styles['about-highlights']}>
            <ul>
              <li className={styles['highlight-item']}>
                <span className={styles['highlight-dot']}></span>
                <span>Final-year Computer Science student specializing in AI/ML and Full Stack Development</span>
              </li>
              <li className={styles['highlight-item']}>
                <span className={styles['highlight-dot']}></span>
                <span>Built 10+ projects integrating AI models with responsive web applications</span>
              </li>
              <li className={styles['highlight-item']}>
                <span className={styles['highlight-dot']}></span>
                <span>Proficient in Python, JavaScript, Next.js, React, and modern AI frameworks</span>
              </li>
              <li className={styles['highlight-item']}>
                <span className={styles['highlight-dot']}></span>
                <span>Passionate about creating AI-powered solutions with exceptional user experiences</span>
              </li>
            </ul>
          </div>
        </div>
        {/* Modern Card Info*/}
        <div className={styles['about-info-card']}>
          <div className={styles['about-info-items']}>
            <div className={styles['about-info-item']}>
              <div className={styles['about-info-icon']}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3a3 3 0 11-6 0 3 3 0 016 0zm0 2c1.66 0 3 1.34 3 3a3 3 0 01-3 3 3 3 0 01-3-3c0-1.66 1.34-3 3-3zm0 14a7 7 0 01-7-7c0-1 .19-1.96.53-2.83A4.992 4.992 0 0012 10a4.992 4.992 0 007.47 4.17A7 7 0 0112 19z"/></svg>
              </div>
              <p className={styles['about-info-text']}>
                <strong className={styles['about-info-label']}>Focus:</strong> Building intelligent web applications that combine cutting-edge AI with intuitive interfaces
              </p>
            </div>
            <div className={styles['about-info-item']}>
              <div className={styles['about-info-icon']}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.07 4.93a10 10 0 00-14.14 0 1 1 0 101.41 1.41 8 8 0 0111.31 0 1 1 0 101.41-1.41zM4.93 19.07a8 8 0 0111.31 0 1 1 0 001.41-1.41 10 10 0 00-14.14 0 1 1 0 001.41 1.41z"/></svg>
              </div>
              <p className={styles['about-info-text']}>
                <strong className={styles['about-info-label']}>Technical Skills:</strong> 
                Python • JavaScript/TypeScript • Next.js • React • Node.js • 
                TensorFlow • PyTorch • Transformers • NLP • Computer Vision • 
                REST APIs • GraphQL • Docker • Git
              </p>
            </div>
            <div className={styles['about-info-item']}>
              <div className={styles['about-info-icon']}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <p className={styles['about-info-text']}>
                <strong className={styles['about-info-label']}>Professional Approach:</strong> 
                Strong problem-solving skills • Agile methodology • Clean code advocate • 
                Continuous learner • Team collaborator • Effective communicator
              </p>
            </div>
            <div className={styles['about-info-item']}>
              <div className={styles['about-info-icon']}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8z"/></svg>
              </div>
              <p className={styles['about-info-text']}>
                <strong className={styles['about-info-label']}>Current Focus:</strong> 
                Exploring multimodal AI systems • Optimizing model inference for web • 
                Building end-to-end AI applications • Contributing to open-source projects
              </p>
            </div>
          </div>
          <div className={styles['about-cta']}>
            Let's build the future of intelligent applications together
          </div>
        </div>
      </div>
    </section>
  );
}