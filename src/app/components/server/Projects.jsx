import styles from '../../../styles/projects.module.css';

export default function Projects() {
  const projects = [
    {
      title: "Sign Language Translator",
      description: "Real-time gestures → text using MediaPipe, TensorFlow, OpenCV.",
      tags: ["Python", "TensorFlow", "OpenCV"],
      link: "https://github.com/Madhuri-0607/sign-language-translator",
      linkText: "View on GitHub"
    },
    {
      title: "Speech Recognition System",
      description: "Wav2Vec2-based live mic/file transcription, Streamlit UI.",
      tags: ["Python", "Wav2Vec2", "Streamlit"],
      link: "https://github.com/Madhuri-0607/SPEECH-RECOGNITION-SYSTEM",
      linkText: "View on GitHub"
    },
    {
      title: "AI Travel Planner",
      description: "Generates personalized itineraries using GPT + preferences.",
      tags: ["Python", "Streamlit", "NLP"],
      link: "https://github.com/Madhuri-0607/AI-powered-travel-planner",
      linkText: "View on GitHub"
    },
    {
      title: "Text Summarization Tool",
      description: "Hugging Face Transformers to condense long articles.",
      tags: ["Transformers", "NLP"],
      link: "https://github.com/Madhuri-0607/TEXT-SUMMARIZATION-TOOL",
      linkText: "View on GitHub"
    },
    {
      title: "3D Game (Three.js)",
      description: "Interactive browser game with movement and scoring.",
      tags: ["Three.js", "JavaScript"],
      link: "https://github.com/Madhuri-0607/Orb-Collector",
      linkText: "View on GitHub"
    }
  ];

  return (
    <section id="projects" className={styles["projects-section"]}>
      <div className={styles["projects-container"]}>
        <h2 className={styles["projects-title"]}>Projects</h2>
        <div className={styles["projects-list"]}>
          {projects.map((project, index) => (
            <article key={index} className={styles["project-card"]}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles["project-tags"]}>
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles["project-tag"]}>{tag}</span>
                ))}
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
              >
                {project.linkText}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}