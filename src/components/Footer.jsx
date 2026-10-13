import React from 'react';
import { ArrowUp, Mail, Code2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-root">
      <div className="footer-container">
        
        {/* Top footer row with info and quick actions */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-badge">
                <Code2 size={20} className="logo-icon" />
              </div>
              <span className="footer-name">Ankit Mor</span>
            </div>
            <p className="footer-title">
              Full-Stack Developer — MERN Stack
            </p>
            <p className="footer-desc">
              Building scalable, efficient web applications and RESTful APIs with modern technologies.
            </p>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-heading">Social & Connect</h4>
            <div className="footer-social-links">
              <a
                href="https://github.com/ankitmor96/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-item"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ankit-mor/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-item"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>

              <a
                href="mailto:ankitmor1811@gmail.com"
                className="footer-social-item"
                aria-label="Send Email"
              >
                <Mail size={18} />
                <span>ankitmor1811@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#work">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom footer row with copyright and Back to Top button */}
        <div className="footer-bottom-row">
          <div className="footer-copyright">
            <span>© {currentYear} <strong>Ankit Mor</strong>. All rights reserved.</span>
            <span className="footer-tagline">Crafted with React & Clean Code.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-back-to-top"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <div className="arrow-icon-circle">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
