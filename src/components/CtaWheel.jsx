import React, { useState, useEffect } from 'react';
import { Briefcase, Code2, Utensils, Moon, RotateCw } from 'lucide-react';

const PHRASES = [
  'Build Scalable Apps',
  'Architect REST APIs',
  'Ship MERN Products',
  'Join Your Team',
];

const CtaWheel = () => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    const speed = deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1300);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx]);

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cta-wheel-section bg-dev-pattern">
      <div className="cta-purple-aura" />

      <div className="container-xl" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-head" style={{ marginBottom: '1.5rem' }}>
          <h2 className="section-title">
            Ready to{' '}
            <span className="typing-word">
              {PHRASES[phraseIdx].slice(0, charIdx)}
              <span className="typing-caret" aria-hidden="true" />
            </span>
          </h2>
          <p className="section-subtitle">
            My routine revolves around clean code, coffee, and continuous learning. Let&apos;s build something impactful together!
          </p>
        </div>

        <div className="wheel-wrapper">
          <div className="wheel-ring bg-square-grid" aria-hidden="true">
            <div className="wheel-spoke spoke-top">
              <Code2 size={18} />
              <span>CODE</span>
            </div>
            <div className="wheel-spoke spoke-right">
              <RotateCw size={18} />
              <span>REPEAT</span>
            </div>
            <div className="wheel-spoke spoke-bottom">
              <Moon size={18} />
              <span>SLEEP</span>
            </div>
            <div className="wheel-spoke spoke-left">
              <Utensils size={18} />
              <span>EAT</span>
            </div>
          </div>

          <a href="#contact" onClick={scrollToContact} className="wheel-center-btn">
            <Briefcase size={18} />
            <span>Hire Me</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaWheel;
