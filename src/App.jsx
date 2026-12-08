import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import HeroWorkspace from './components/HeroWorkspace';
import TechMarquee from './components/TechMarquee';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import CtaWheel from './components/CtaWheel';
import ProjectsSection from './components/ProjectsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(pct);
      setShowTopBtn(window.scrollY > 360);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="portfolio-app">
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <Header />

      <main>
        <HeroWorkspace />
        <TechMarquee />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <CtaWheel />
        <ProjectsSection />
        <Contact />
      </main>

      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        className={`floating-scroll-top ${showTopBtn ? 'visible' : ''}`}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}

export default App;
