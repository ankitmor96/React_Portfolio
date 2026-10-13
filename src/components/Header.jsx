import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Code2, ArrowUpRight } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['home', 'work', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Work & Projects', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header-root ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Brand / Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="brand-logo"
        >
          <div className="logo-badge">
            <Code2 size={20} className="logo-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name">Ankit Mor<span className="brand-dot">.</span></span>
            <span className="brand-sub">MERN Stack Dev</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                    {isActive && <span className="nav-indicator" />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="header-actions">
            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn-resume-header"
              title="Download original resume PDF"
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                  <ArrowUpRight size={16} className="mobile-link-arrow" />
                </a>
              </li>
            );
          })}
          <li className="mobile-action-item">
            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn-resume-mobile"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Download size={18} />
              <span>Download Resume (PDF)</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
