import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Award,
  MapPin,
  ArrowUpRight,
  X,
  Download,
} from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import SpotlightCard from './SpotlightCard';

const EDUCATION = [
  {
    institution: 'Patel Kelavani Mandal (PKM)',
    location: 'Junagadh, India',
    duration: 'Jun 2023 – Jun 2026',
    degree: 'BCA — Bachelor of Computer Applications',
    detail: 'First Class with Distinction',
    score: 'CGPA: 7.92 / 10',
  },
  {
    institution: 'Red And White Skill Education (RNW)',
    location: 'Bhavnagar, India',
    duration: 'Sept 2025',
    degree: 'Full-Stack Web Development',
    detail: 'Specialized Professional Training',
    score: 'MERN Stack',
  },
];

const INTERNSHIP_DETAILS = [
  'Contributing to backend development, REST API integration, and database management across real-world production projects.',
  'Building secure authentication flows, debugging issues, and developing end-to-end features using Node.js, Express.js, React.js, MongoDB & PostgreSQL.',
  'Collaborating with the engineering team using Git/GitHub workflows, Postman API testing, and modern deployment platforms.',
];

const ExperienceSection = () => {
  const [sectionRef, isVisible] = useReveal(0.14);
  const [showInternModal, setShowInternModal] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && showInternModal) {
        setShowInternModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showInternModal]);

  return (
    <section id="experience" ref={sectionRef} className="section-pad">
      <div className="container-xl">
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">
            Experience &amp; <span className="accent">Education</span>
          </h2>
          <p className="section-subtitle">
            Hands-on industry internship experience at Techish Innovations paired with strong academic foundations in Computer Applications.
          </p>
        </div>

        <div className="exp-grid">
          {/* Featured Internship Card: Techish Innovations */}
          <SpotlightCard
            as="article"
            role="button"
            tabIndex={0}
            onClick={() => setShowInternModal(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setShowInternModal(true);
              }
            }}
            className={`exp-featured-card clickable-pop-card reveal-left ${isVisible ? 'visible' : ''}`}
            style={{ '--stagger-delay': '120ms' }}
            aria-label="Open Techish Innovations internship details popup"
          >
            <div className="exp-top-badges">
              <span className="exp-badge-completed">
                <Briefcase size={14} />
                <span>August 2026 – Present</span>
              </span>
              <span className="exp-duration-pill">
                <Calendar size={14} style={{ color: 'var(--accent)' }} />
                <span>6 Months Experience</span>
              </span>
            </div>

            <h3 className="exp-company">Techish Innovations</h3>
            <div className="exp-role">Full-Stack Developer Intern — MERN Stack</div>

            <ul className="exp-bullets">
              {INTERNSHIP_DETAILS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="project-tech-pills" style={{ marginTop: '1.35rem', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Git & GitHub'].map((tag) => (
                  <span key={tag} className="project-tech-pill" style={{ color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className="card-click-hint">
                <span>View Details</span>
                <ArrowUpRight size={14} />
              </span>
            </div>
          </SpotlightCard>

          {/* Education Cards */}
          <div className="edu-stack">
            {EDUCATION.map((edu, idx) => (
              <SpotlightCard
                key={edu.institution}
                className={`edu-card-mini reveal-right ${isVisible ? 'visible' : ''}`}
                style={{ '--stagger-delay': `${240 + idx * 160}ms` }}
              >
                <div className="edu-meta-row">
                  <span className="edu-time">
                    <Calendar size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }} />
                    {edu.duration}
                  </span>
                  <span className="edu-score">
                    <Award size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    {edu.score}
                  </span>
                </div>

                <h3 className="edu-title">
                  <GraduationCap size={17} style={{ color: 'var(--accent)', display: 'inline', verticalAlign: '-3px', marginRight: '7px' }} />
                  {edu.degree}
                </h3>
                <div className="edu-org">{edu.institution}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '0.4rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span>
                    <MapPin size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '3px' }} />
                    {edu.location}
                  </span>
                  <span>•</span>
                  <span style={{ color: 'var(--text-main)' }}>{edu.detail}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>

      {/* Techish Innovations Internship Popup Modal */}
      {showInternModal && (
        <div
          className="detail-modal-backdrop"
          onClick={() => setShowInternModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Techish Innovations Internship Details"
        >
          <div className="detail-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="detail-modal-header">
              <div>
                <div className="exp-badge-completed" style={{ marginBottom: '0.65rem' }}>
                  <Briefcase size={14} />
                  <span>August 2026 – Present · 6 Months</span>
                </div>
                <h3 className="exp-company">Techish Innovations</h3>
                <div className="exp-role">Full-Stack Developer Intern — MERN Stack</div>
              </div>

              <button
                type="button"
                onClick={() => setShowInternModal(false)}
                className="detail-modal-close"
                aria-label="Close internship popup"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="exp-bullets" style={{ marginTop: '1.25rem' }}>
              {INTERNSHIP_DETAILS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="project-tech-pills" style={{ marginTop: '1.35rem' }}>
              {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Postman', 'Git & GitHub'].map((tag) => (
                <span key={tag} className="project-tech-pill" style={{ color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.6rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)' }}>
              <a
                href="/assets/Ankit_Mor_Resume.pdf"
                download="Ankit_Mor_Resume.pdf"
                className="btn-emerald"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.9rem' }}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={() => {
                  setShowInternModal(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline-emerald"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.9rem' }}
              >
                <span>Hire / Contact Ankit</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;
