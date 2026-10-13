import React from 'react';
import { 
  ArrowRight, 
  Mail, 
  Download, 
  Terminal, 
  MapPin, 
  Sparkles, 
  CheckCircle,
  Database,
  Layers,
  Server
} from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Slider = () => {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background ambient decorative glow effects */}
      <div className="hero-glow-bg hero-glow-1" />
      <div className="hero-glow-bg hero-glow-2" />
      <div className="hero-grid-pattern" />

      <div className="hero-container">
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-badge-wrapper">
            <span className="status-pulse-dot" />
            <span className="status-text">Available for Full-Stack Opportunities</span>
            <span className="status-divider">•</span>
            <span className="status-location">
              <MapPin size={13} className="inline-icon" /> Junagadh, India
            </span>
          </div>

          {/* Name & Title */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-gradient">Ankit Mor</span>
          </h1>

          <div className="hero-role-badge">
            <Layers size={18} className="role-icon" />
            <span className="role-text">Full-Stack Developer — MERN Stack</span>
          </div>

          {/* Short Introduction strictly based on uploaded resume */}
          <p className="hero-summary">
            MERN Stack developer with hands-on experience building responsive web apps, 
            REST APIs, and full stack projects. Proficient in JavaScript, Node.js, Express.js, 
            MongoDB, and modern deployment platforms. Eager to contribute to scalable, 
            efficient web applications in a collaborative team environment.
          </p>

          {/* Action Buttons */}
          <div className="hero-cta-group">
            <a
              href="#work"
              onClick={(e) => scrollToSection(e, 'work')}
              className="btn btn-primary"
            >
              <span>View My Work</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn btn-secondary"
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </a>

            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn btn-outline"
              title="Download original resume PDF without modification"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Proof & Quick Profiles */}
          <div className="hero-social-row">
            <span className="social-label">Find me on:</span>
            <a
              href="https://github.com/ankitmor96/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ankit-mor/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Hero Interactive / Visual Terminal Card */}
        <div className="hero-visual">
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="terminal-title">
                <Terminal size={14} />
                <span>ankit@mern-stack:~</span>
              </div>
              <div className="terminal-status">LIVE</div>
            </div>

            <div className="terminal-body">
              <div className="code-line">
                <span className="token-prompt">$</span>
                <span className="token-command"> cat developer.json</span>
              </div>
              <pre className="code-block">
{`{
  "name": "Ankit Mor",
  "role": "Full-Stack Developer",
  "specialization": "MERN Stack",
  "location": "Junagadh, India",
  "education": {
    "degree": "BCA (Bachelor of Computer Application)",
    "institution": "Patel Kelavani Mandal (PKM)",
    "grade": "First Class with Distinction",
    "cgpa": "7.92 / 10"
  },
  "coreTech": [
    "MongoDB", "Express.js",
    "React.js", "Node.js"
  ],
  "openForHire": true
}`}
              </pre>

              <div className="code-line">
                <span className="token-prompt">$</span>
                <span className="token-command"> npm run verify-status</span>
              </div>
              <div className="terminal-output">
                <span className="success-tag">
                  <CheckCircle size={13} /> Ready to ship robust web apps & REST APIs
                </span>
              </div>
            </div>

            {/* Quick floating stat pills */}
            <div className="floating-metric metric-1">
              <Database size={16} className="metric-icon" />
              <div>
                <div className="metric-title">Full-Stack</div>
                <div className="metric-desc">MERN & REST APIs</div>
              </div>
            </div>

            <div className="floating-metric metric-2">
              <Server size={16} className="metric-icon" />
              <div>
                <div className="metric-title">CGPA 7.92 / 10</div>
                <div className="metric-desc">Distinction in BCA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
