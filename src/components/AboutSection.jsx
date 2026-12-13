import React from 'react';
import { User, Code2 } from 'lucide-react';
import { useReveal, useCountUp } from '../utils/useReveal';
import SpotlightCard from './SpotlightCard';

const TOOLBOX_PILLS = [
  'JavaScript (ES6+)',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'TypeScript',
  'RESTful APIs',
  'JWT & OAuth 2.0',
  'Docker & AWS',
  'Git & CI/CD',
];

const PROFICIENCY = [
  { label: 'Backend (Node.js, Express, REST APIs, Auth)', pct: 90 },
  { label: 'Frontend (React.js, JS ES6+, HTML5, CSS3, Bootstrap 5)', pct: 85 },
  { label: 'Databases & Cloud (MongoDB, MySQL, PostgreSQL, Docker, AWS)', pct: 84 },
];

const AboutSection = () => {
  const [sectionRef, isVisible] = useReveal(0.15);
  const monthsCount = useCountUp(6, isVisible, 900);
  const apisCount = useCountUp(400, isVisible, 1250);
  const projectsCount = useCountUp(10, isVisible, 1000);
  const techCount = useCountUp(17, isVisible, 1100);

  return (
    <section id="about" ref={sectionRef} className="section-band section-pad">
      <div className="container-xl">
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>
          <p className="section-subtitle">
            Passionate MERN Stack developer focused on clean architecture, secure REST APIs, and responsive user experiences.
          </p>
        </div>

        {/* Animated Counters Strip (Left, Top, Bottom, Right) */}
        <div className="stats-strip-4">
          <SpotlightCard className={`stat-counter-card reveal-left ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '80ms' }}>
            <div className="stat-counter-num">{monthsCount} Months</div>
            <div className="stat-counter-label">Intern @ Techish Innovations</div>
          </SpotlightCard>
          <SpotlightCard className={`stat-counter-card reveal-top ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '200ms' }}>
            <div className="stat-counter-num">{apisCount}+</div>
            <div className="stat-counter-label">APIs Built &amp; Tested</div>
          </SpotlightCard>
          <SpotlightCard className={`stat-counter-card reveal-bottom ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '320ms' }}>
            <div className="stat-counter-num">{projectsCount}+</div>
            <div className="stat-counter-label">Projects Completed</div>
          </SpotlightCard>
          <SpotlightCard className={`stat-counter-card reveal-right ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '440ms' }}>
            <div className="stat-counter-num">{techCount}+</div>
            <div className="stat-counter-label">MERN, Cloud &amp; Tools</div>
          </SpotlightCard>
        </div>

        <div className="about-profile-banner">
          <div className="about-profile-name">Ankit Mor</div>
          <div className="about-profile-role">Full-Stack Developer — MERN Stack</div>
        </div>

        <div className="two-col-grid">
          {/* Who I Am (From Left) */}
          <SpotlightCard className={`dark-card reveal-left ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '160ms' }}>
            <h3 className="card-heading-row">
              <User size={21} className="card-heading-icon" />
              <span>Who I Am</span>
            </h3>

            <p className="about-bio-p">
              I&apos;m a Full-Stack Developer specializing in the MERN stack (MongoDB, Express.js, React.js, and Node.js),
              currently working as a Full-Stack Developer Intern at <strong style={{ color: 'var(--accent)' }}>Techish Innovations</strong> (August 2026 – Present · 6 Months).
            </p>

            <p className="about-bio-p">
              I have hands-on experience building responsive web apps, REST APIs, authentication systems (JWT &amp; OAuth 2.0),
              Razorpay payment integrations, and working across MongoDB, MySQL, and PostgreSQL databases.
            </p>

            <div className="about-quick-facts">
              <div className="quick-fact-item">
                <div className="quick-fact-label">Internship</div>
                <div className="quick-fact-val" style={{ color: 'var(--accent)' }}>Techish Innovations (6m)</div>
              </div>
              <div className="quick-fact-item">
                <div className="quick-fact-label">Specialization</div>
                <div className="quick-fact-val">MERN Stack &amp; APIs</div>
              </div>
              <div className="quick-fact-item">
                <div className="quick-fact-label">Location</div>
                <div className="quick-fact-val">Junagadh, Gujarat</div>
              </div>
              <div className="quick-fact-item">
                <div className="quick-fact-label">Languages</div>
                <div className="quick-fact-val">Gujarati · Hindi · English</div>
              </div>
            </div>
          </SpotlightCard>

          {/* My Toolbox (From Right) */}
          <SpotlightCard className={`dark-card reveal-right ${isVisible ? 'visible' : ''}`} style={{ '--stagger-delay': '320ms' }}>
            <h3 className="card-heading-row">
              <Code2 size={21} className="card-heading-icon" />
              <span>My Toolbox</span>
            </h3>

            <div className="progress-group">
              {PROFICIENCY.map((item) => (
                <div key={item.label}>
                  <div className="progress-label-row">
                    <span className="progress-name">{item.label}</span>
                    <span className="progress-pct">{item.pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: isVisible ? `${item.pct}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="toolbox-pills">
              {TOOLBOX_PILLS.map((label) => (
                <span key={label} className="toolbox-pill">
                  {label}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
