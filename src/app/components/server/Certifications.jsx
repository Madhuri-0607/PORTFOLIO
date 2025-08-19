import { useState } from 'react';
import { FiDownload, FiEye, FiX } from 'react-icons/fi';
import styles from '../../../styles/certificate.module.css';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const certifications = [
    {
      name: "Advanced Emerging Tech — SAP & Edunet",
      link: "/codeadvance.pdf",
      id: "CU25_25432",
      issuer: "Edunet Foundation & SAP"
    },
    {
      name: "Innovation Marathon — Code Unnati",
      link: "/codeinnovation.pdf",
      id: "INNOV24",
      issuer: "Edunet Foundation"
    },
    {
      name: "Web Development — Internshala",
      link: "/webdev.pdf",
      id: "dpgf79t1aumvfmdb",
      grade: "Grade A",
      issuer: "Scholiverse Educare"
    },
    {
      name: "AIML Internship — CODTECH",
      link: "/codetech.pdf",
      id: "CODF104",
      duration: "Apr-May 2025",
      issuer: "CODTECH IT Solutions"
    }
  ];

  const openModal = (cert) => {
    setSelectedCert(cert);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCert(null);
  };

  return (
    <section id="certifications" className={styles["certificate-section"]}>
      <div className={styles["certificate-container"]}>
        <h2 className={styles["certificate-title"]}>Certifications</h2>
        <div className={styles["certificate-cards"]}>
          {certifications.map((cert, index) => (
            <div key={index} className={styles["certificate-card"]}>
              <h3>{cert.name}</h3>
              <div className={styles["certificate-actions"]}>
                <button 
                  onClick={() => openModal(cert)}
                  aria-label="View certificate"
                >
                  <FiEye /> View
                </button>
                <a 
                  href={cert.link} 
                  download
                  aria-label="Download certificate"
                >
                  <FiDownload /> Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {showModal && selectedCert && (
        <div className={styles["certificate-modal"]}>
          <div className={styles["modal-content"]}>
            <button 
              className={styles["close-btn"]}
              onClick={closeModal}
              aria-label="Close modal"
            >
              <FiX />
            </button>
            <h3>{selectedCert.name}</h3>
            <div className={styles["certificate-details"]}>
              {selectedCert.issuer && <p><strong>Issued by:</strong> {selectedCert.issuer}</p>}
              {selectedCert.id && <p><strong>Certificate ID:</strong> {selectedCert.id}</p>}
              {selectedCert.grade && <p><strong>Grade:</strong> {selectedCert.grade}</p>}
              {selectedCert.duration && <p><strong>Duration:</strong> {selectedCert.duration}</p>}
            </div>
            <div className={styles["modal-actions"]}>
              <a 
                href={selectedCert.link} 
                className={`${styles["primary"]}`}
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FiEye /> View Full Certificate
              </a>
              <a 
                href={selectedCert.link} 
                className={`${styles["secondary"]}`}
                download
              >
                <FiDownload /> Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}