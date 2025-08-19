'use client';

import { FiSend, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import styles from '../../../styles/contact.module.css';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    success: false,
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: '' });

    try {
      // Replace these with your actual EmailJS credentials
      const serviceId = 'service_3la31bt';
      const templateId = 'template_zk6s1yl';
      const publicKey = '3BMIH0vlQcKDBYQxe';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message
        },
        publicKey
      );

      setSubmitStatus({
        success: true,
        message: 'Message sent successfully! I will get back to you soon.'
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus({
        success: false,
        message: 'Failed to send message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`${styles.contactSection} reveal`}>
      <div className={styles.contactContent}>
        <div className={styles.contactInfo}>
          <h2>Get In Touch</h2>
          <p>
            <FiMail className="inline-icon" /> Email: 
            <a href="mailto:mothukurimadhuri96@gmail.com"> mothukurimadhuri96@gmail.com</a>
          </p>
          <p>
            <FiLinkedin className="inline-icon" /> LinkedIn: 
            <a href="https://linkedin.com/in/madhuri-mothukuri-3109a8287" target="_blank" rel="noopener noreferrer"> Profile</a>
          </p>
          <p>
            <FiGithub className="inline-icon" /> GitHub: 
            <a href="https://github.com/Madhuri-0607" target="_blank" rel="noopener noreferrer"> Madhuri-0607</a>
          </p>
        </div>
        <form className={styles.contactForm} onSubmit={handleContactSubmit}>
          <input 
            type="text" 
            name="name"
            placeholder="Your name" 
            value={formData.name}
            onChange={handleInputChange}
            required 
          />
          <input 
            type="email" 
            name="email"
            placeholder="Your email" 
            value={formData.email}
            onChange={handleInputChange}
            required 
          />
          <textarea 
            rows="4" 
            name="message"
            placeholder="Your message" 
            value={formData.message}
            onChange={handleInputChange}
            required
          ></textarea>
          <button type="submit" disabled={isSubmitting}>
            <FiSend /> 
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          {submitStatus.message && (
            <p className={submitStatus.success ? styles.successMessage : styles.errorMessage}>
              {submitStatus.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}