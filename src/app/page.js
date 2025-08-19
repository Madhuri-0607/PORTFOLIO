'use client';

import { useEffect, useState } from "react";
import Header from "./components/client/Header";
import Hero from "./components/client/Hero";
import About from "./components/server/About";
import Skills from "./components/server/Skills";
import Projects from "./components/server/Projects";
import Experience from "./components/server/Experience";
import Certifications from "./components/server/Certifications";
import Contact from "./components/client/Contact";
import Footer from "./components/client/Footer";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'));
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <Header scrolled={scrolled} />
      <Hero />
      <main>
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}