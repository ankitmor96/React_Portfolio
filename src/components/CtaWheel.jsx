import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Code2,
  Utensils,
  Moon,
  RotateCw,
  Server,
  Layers,
  Award,
  Sparkles,
} from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import SpotlightCard from './SpotlightCard';

const PHRASES = [
  'Build Scalable Apps',
  'Architect REST APIs',
  'Ship MERN Products',
  'Join Your Engineering Team',
];

const CtaWheel = () => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [sectionRef, isVisible] = useReveal(0.16);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    let delay = deleting ? 42 : 78;

    if (!deleting && charIdx === current.length) {
      delay = 1400;
    } else if (deleting && charIdx === 0) {
      delay = 280;
    }

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="cta-wheel-section bg-dev-pattern">
      <div className="cta-purple-aura" />

      <div className="container-xl" style={{ position: 'relative', zIndex: 2 }}>
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`} style={{ marginBottom: '1rem' }}>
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

        {/* Top, Left, Center Wheel, Right, Bottom Orbit Layout */}
        <div className="cta-orbit-grid">
          {/* TOP CARD */}
          <SpotlightCard
            as="a"
            href="#experience"
            onClick={(e) => scrollTo(e, 'experience')}
            className={`cta-orbit-card cta-pos-top reveal-top ${isVisible ? 'visible' : ''}`}
            style={{ '--stagger-delay': '120ms' }}
          >
            <div className="cta-orbit-badge">
              <Briefcase size={13} />
              <span>6 Months Completed</span>
            </div>
            <div className="cta-orbit-title">Techish Innovation</div>
            <p className="cta-orbit-sub">
              Full-Stack MERN Internship building production UI &amp; REST APIs.
            </p>
          </SpotlightCard>

          {/* LEFT CARD */}
          <SpotlightCard
            as="a"
            href="#projects"
            onClick={(e) => scrollTo(e, 'projects')}
            className={`cta-orbit-card cta-pos-left reveal-left ${isVisible ? 'visible' : ''}`}
            style={{ '--stagger-delay': '240ms' }}
          >
            <div className="cta-orbit-badge">
              <Server size={13} />
              <span>Backend &amp; Auth</span>
            </div>
            <div className="cta-orbit-title">Scalable REST APIs</div>
            <p className="cta-orbit-sub">
              Node.js, Express, MongoDB, JWT, Bcrypt &amp; Razorpay payments.
            </p>
          </SpotlightCard>

          {/* CENTER SPINNING WHEEL */}
          <div className={`cta-pos-center reveal-stagger ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '200ms' }}>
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

              <a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className="wheel-center-btn">
                <Briefcase size={18} />
                <span>Hire Me</span>
              </a>
            </div>
            <div className="wheel-reflection" aria-hidden="true" />
          </div>

          {/* RIGHT CARD */}
          <SpotlightCard
            as="a"
            href="#skills"
            onClick={(e) => scrollTo(e, 'skills')}
            className={`cta-orbit-card cta-pos-right reveal-right ${isVisible ? 'visible' : ''}`}
            style={{ '--stagger-delay': '340ms' }}
          >
            <div className="cta-orbit-badge">
              <Layers size={13} />
              <span>Frontend &amp; AI</span>
            </div>
            <div className="cta-orbit-title">Modern React &amp; AI</div>
            <p className="cta-orbit-sub">
              React.js, ES6+, TypeScript, Docker, AWS &amp; ChatGPT / HF APIs.
            </p>
          </SpotlightCard>

          {/* BOTTOM CARD */}
          <SpotlightCard
            as="a"
            href="#contact"
            onClick={(e) => scrollTo(e, 'contact')}
            className={`cta-orbit-card cta-pos-bottom reveal-bottom ${isVisible ? 'visible' : ''}`}
            style={{ '--stagger-delay': '420ms' }}
          >
            <div className="cta-orbit-badge">
              <Award size={13} />
              <span>Ready to Collaborate</span>
            </div>
            <div className="cta-orbit-title">Full-Stack MERN Engineer</div>
            <p className="cta-orbit-sub">
              <Sparkles size={12} style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--accent)', marginRight: '4px' }} />
              Available immediately for Full-Stack Developer roles.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default CtaWheel;
