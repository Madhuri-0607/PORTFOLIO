// Experience.jsx
import styles from '../../../styles/experience.module.css';

export default function Experience() {
  const experiences = [
    {
       title: "Frontend Developer Intern — Bhuvih HR Solutions Pvt. Ltd.",
      description: `Mar 2025 – Aug 2025
      • Contributing to Koluvu App, a scalable job platform built with Next.js (SSR) and modular architecture.
      • Implemented role-based dashboards (Employer, Employee, Admin) with secure authentication and routing.
      • Developed reusable UI components using React + TailwindCSS, improving dev speed and consistency.
      • Integrated Resume Builder, ATS Optimizer, and Mock Interview modules, enhancing platform functionality.
      • Optimized frontend performance (~30% faster loads) and improved user workflows via UX collaboration.`,
      highlight: true
    },
    {
      title: "AI/ML Projects — Independent / Academic",
      description: `2023 – 2025
      • Sign Language Translator: Developed a browser extension translating sign language in real-time for video content using MediaPipe + TensorFlow.
      • AI Travel Itinerary Planner: Built a Streamlit app generating personalized travel plans using NLP.
      • AI Chatbot: Created a chatbot using Python and OpenAI API, capable of answering questions and providing recommendations.`
    },
   
  ];

  return (
    <section id="experience" className={styles["experience-section"]}>
      <div className={styles["experience-container"]}>
        <h2 className={styles["experience-title"]}>Experience</h2>
        <div className={styles["experience-list"]}>
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className={`${styles["experience-card"]} ${exp.highlight ? styles["highlight-card"] : ''}`}
            >
              <h3>{exp.title}</h3>
              <div className={styles["description-wrapper"]}>
                {exp.description.split('\n').map((line, i) => (
                  i === 0 ? (
                    <p key={i} className={styles["date-line"]}>{line}</p>
                  ) : (
                    <p key={i} className={styles["bullet-point"]}>{line}</p>
                  )
                ))}
              </div>
              {exp.highlight && <div className={styles["highlight-glow"]}></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}