import React, { useState, useEffect } from 'react';
import { Code2, Download, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-root">
      <div className="navbar-inner">
        <a href="#home" onClick={(e) => scrollTo(e, '#home')} className="brand-link">
          <Code2 size={24} className="led-glow" style={{ color: '#4ade80' }} />
          <span>
            ankit mor<span className="brand-cursor" aria-hidden="true" />
          </span>
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links-desktop">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className={`nav-item-link ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                    <span className="nav-underline" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-right-actions">
          <a
            href="/assets/Ankit_Mor_Resume.pdf"
            download="Ankit_Mor_Resume.pdf"
            className="btn-nav-resume btn-nav-resume-desktop"
          >
            <Download size={15} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <ul className="mobile-drawer-list">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            );
          })}
          <li style={{ marginTop: '0.5rem' }}>
            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn-emerald"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
