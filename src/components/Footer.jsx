import React from 'react';
import { Code2, Link as LinkIcon, Mail, User, FolderGit2, Briefcase, Cpu, Download, Heart, Coffee } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './TechIcons';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer-section bg-dev-pattern">
      <div className="container-xl">
        <div className="footer-grid-3">
          {/* Brand Column */}
          <div>
            <div className="brand-link" style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
              <Code2 size={24} className="led-glow" style={{ color: '#4ade80' }} />
              <span>ankit mor</span>
            </div>
            <p style={{ color: '#d1d5db', fontSize: '0.94rem', maxWidth: '330px', lineHeight: 1.65 }}>
              Building scalable MERN Stack web apps, RESTful APIs, and clean user experiences.
            </p>
            <div className="social-icon-row" style={{ marginTop: '1.25rem' }}>
              <a
                href="https://github.com/ankitmor96/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                aria-label="GitHub"
              >
                <GitHubBrandIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-mor/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                aria-label="LinkedIn"
              >
                <LinkedInBrandIcon size={18} />
              </a>
              <a
                href="mailto:ankitmor1811@gmail.com"
                className="social-circle-link"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">
              <LinkIcon size={17} />
              <span>Quick Links</span>
            </h4>
            <ul className="footer-links-list">
              <li>
                <a href="#about">
                  <User size={15} />
                  <span>About</span>
                </a>
              </li>
              <li>
                <a href="#experience">
                  <Briefcase size={15} />
                  <span>Experience (Techish)</span>
                </a>
              </li>
              <li>
                <a href="#skills">
                  <Cpu size={15} />
                  <span>Skills</span>
                </a>
              </li>
              <li>
                <a href="#projects">
                  <FolderGit2 size={15} />
                  <span>Projects</span>
                </a>
              </li>
              <li>
                <a href="#contact">
                  <Mail size={15} />
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Resume & Availability */}
          <div>
            <h4 className="footer-heading">
              <Download size={17} />
              <span>Resume &amp; Hiring</span>
            </h4>
            <p style={{ color: '#d1d5db', fontSize: '0.92rem', marginBottom: '1rem', lineHeight: 1.6 }}>
              Open to Full-Stack / MERN Developer roles. Grab a copy of my latest resume anytime.
            </p>
            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn-emerald"
              style={{ width: '100%' }}
            >
              <Download size={17} />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span>© {CURRENT_YEAR} ankit mor. Crafted with</span>
            <Heart size={15} color="#4ade80" fill="#4ade80" />
            <span>and</span>
            <Coffee size={15} color="#4ade80" />
            <span>.</span>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="#home" style={{ color: '#9ca3af' }}>Back to Top</a>
            <a href="https://github.com/ankitmor96/" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
