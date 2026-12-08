import React from 'react';
import { User, Code2 } from 'lucide-react';

const TOOLBOX_PILLS = [
  { label: 'JavaScript (ES6+)', bg: 'rgba(234, 179, 8, 0.12)', border: 'rgba(250, 204, 21, 0.45)', color: '#facc15' },
  { label: 'React.js', bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.45)', color: '#38bdf8' },
  { label: 'Node.js', bg: 'rgba(34, 197, 94, 0.12)', border: 'rgba(74, 222, 128, 0.45)', color: '#4ade80' },
  { label: 'Express.js', bg: 'rgba(148, 163, 184, 0.12)', border: 'rgba(148, 163, 184, 0.4)', color: '#e2e8f0' },
  { label: 'MongoDB', bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(52, 211, 153, 0.45)', color: '#34d399' },
  { label: 'TypeScript', bg: 'rgba(59, 130, 246, 0.12)', border: 'rgba(96, 165, 250, 0.45)', color: '#60a5fa' },
  { label: 'HTML5 & CSS3', bg: 'rgba(249, 115, 22, 0.12)', border: 'rgba(251, 146, 60, 0.45)', color: '#fb923c' },
  { label: 'Bootstrap5', bg: 'rgba(168, 85, 247, 0.12)', border: 'rgba(192, 132, 252, 0.45)', color: '#c084fc' },
  { label: 'Docker & AWS', bg: 'rgba(14, 165, 233, 0.12)', border: 'rgba(56, 189, 248, 0.45)', color: '#38bdf8' },
  { label: 'Git & CI/CD', bg: 'rgba(244, 63, 94, 0.12)', border: 'rgba(251, 113, 133, 0.45)', color: '#fb7185' },
];

const PROFICIENCY = [
  { label: 'Backend (Node.js, Express, REST APIs, Auth)', pct: 90 },
  { label: 'Frontend (React.js, JS ES6+, HTML5/CSS3)', pct: 85 },
  { label: 'Databases & Cloud (MongoDB, MySQL, Docker, AWS)', pct: 80 },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-band section-pad">
      <div className="container-xl">
        <div className="section-head">
          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>
          <p className="section-subtitle">
            Passionate MERN Stack developer focused on clean architecture, secure REST APIs, and responsive user experiences.
          </p>
        </div>

        <div className="about-profile-banner">
          <div className="about-profile-name">ankit mor</div>
          <div className="about-profile-role">Full-Stack Developer — MERN Stack</div>
        </div>

        <div className="two-col-grid">
          {/* Who I Am */}
          <div className="dark-card">
            <h3 className="card-heading-row">
              <User size={21} className="card-heading-icon" />
              <span>Who I Am</span>
            </h3>

            <p className="about-bio-p">
              I&apos;m a Full-Stack Developer specializing in the MERN stack (MongoDB, Express.js, React.js, and Node.js),
              with hands-on industry experience gained during my <strong style={{ color: '#4ade80' }}>4-month internship at Techish Innovation</strong>.
            </p>

            <p className="about-bio-p">
              I enjoy turning ideas into reliable, scalable web applications—from designing secure JWT &amp; OAuth 2.0 authentication
              and payment-integrated REST APIs to crafting clean, responsive frontends.
            </p>

            <div className="about-quick-facts">
              <div className="quick-fact-item">
                <div className="quick-fact-label">Internship</div>
                <div className="quick-fact-val" style={{ color: '#4ade80' }}>Techish Innovation (4m)</div>
              </div>
              <div className="quick-fact-item">
                <div className="quick-fact-label">Education</div>
                <div className="quick-fact-val">BCA · 7.92 / 10 CGPA</div>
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
          </div>

          {/* My Toolbox */}
          <div className="dark-card">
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
                    <div className="progress-fill" style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="toolbox-pills">
              {TOOLBOX_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="toolbox-pill"
                  style={{
                    backgroundColor: pill.bg,
                    borderColor: pill.border,
                    color: pill.color,
                  }}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
