// Skills.jsx
import styles from '../../../styles/skills.module.css';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "C", "JavaScript", "HTML5", "CSS3"],
      icon: "💻"
    },
    {
      title: "AI/ML & Data Science",
      skills: ["NumPy", "Pandas", "Scikit-learn", "OpenCV", "Transformers", "TensorFlow", "MediaPipe"],
      icon: "🤖"
    },
    {
      title: "Web Development",
      skills: ["Next.js", "Streamlit", "Three.js", "Responsive Design"],
      icon: "🌐"
    },
    {
      title: "Tools & Platforms",
      skills: ["Git & GitHub", "VS Code", "Jupyter", "Google Colab"],
      icon: "🛠️"
    },
    {
      title: "Core Knowledge",
      skills: ["Machine Learning", "Data Structures", "DBMS", "OOP"],
      icon: "🧠"
    }
  ];

  return (
    <section id="skills" className={styles["skills-section"]}>
      <div className={styles["skills-container"]}>
        <h2 className={styles["skills-title"]}>Technical Expertise</h2>
        <p className={styles["skills-subtitle"]}>
          Proficient in cutting-edge technologies to build AI solutions and responsive web applications
        </p>
        
        <div className={styles["skills-grid"]}>
          {skillCategories.map((category, index) => (
            <div key={index} className={styles["category-card"]}>
              <div className={styles["category-header"]}>
                <span className={styles["category-icon"]}>{category.icon}</span>
                <h3 className={styles["category-title"]}>{category.title}</h3>
              </div>
              <div className={styles["skills-list"]}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className={styles["skill-tag"]}>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}