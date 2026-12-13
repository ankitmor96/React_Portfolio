import React, { useState, useEffect } from 'react';
import { Code2, Download, Menu, X, ArrowUpRight, Command, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Header = ({ theme, onToggleTheme, onOpenPalette }) => {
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
          <Code2 size={24} className="led-glow" style={{ color: 'var(--accent)' }} />
          <span>
            Ankit Mor<span className="brand-cursor" aria-hidden="true" />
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
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-mode-pill theme-controls-desktop"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <>
                <Sun size={15} style={{ color: 'var(--accent)' }} />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={15} style={{ color: 'var(--accent)' }} />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="btn-nav-ai btn-nav-ai-desktop"
            title="Open Quick Navigation (Ctrl + K)"
          >
            <Command size={14} style={{ color: 'var(--accent)' }} />
            <span className="kbd-hint">Ctrl+K</span>
          </button>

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
          <li style={{ marginTop: '0.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn-outline-emerald"
              style={{ width: '100%', padding: '0.72rem' }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <a
              href="/assets/Ankit_Mor_Resume.pdf"
              download="Ankit_Mor_Resume.pdf"
              className="btn-emerald"
              style={{ width: '100%', padding: '0.72rem' }}
              onClick={() => setMobileOpen(false)}
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
