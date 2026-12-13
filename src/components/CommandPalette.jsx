import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, Download, ExternalLink } from 'lucide-react';

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  const closePalette = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      label: 'Go to 6-Month Techish Innovation Experience',
      tag: '#experience',
      icon: <ArrowRight size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        closePalette();
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Go to About & Live Counters',
      tag: '#about',
      icon: <ArrowRight size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        closePalette();
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Go to Skills & Tech Stack',
      tag: '#skills',
      icon: <ArrowRight size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        closePalette();
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Go to Latest Projects',
      tag: '#projects',
      icon: <ArrowRight size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        closePalette();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Go to Contact Section',
      tag: '#contact',
      icon: <ArrowRight size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        closePalette();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Download Ankit_Mor_Resume.pdf',
      tag: 'PDF',
      icon: <Download size={16} style={{ color: 'var(--accent)' }} />,
      run: () => {
        const link = document.createElement('a');
        link.href = '/assets/Ankit_Mor_Resume.pdf';
        link.download = 'Ankit_Mor_Resume.pdf';
        link.click();
        closePalette();
      },
    },
    {
      label: 'Open GitHub Profile (ankitmor96)',
      tag: 'External',
      icon: <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />,
      run: () => {
        window.open('https://github.com/ankitmor96/', '_blank', 'noopener,noreferrer');
        closePalette();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    `${a.label} ${a.tag}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="cmd-backdrop" onClick={closePalette} role="dialog" aria-modal="true" aria-label="Quick navigation command palette">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Search size={18} style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or action..."
            className="cmd-search-input"
          />
          <span className="kbd-hint">ESC</span>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '1rem', color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.88rem' }}>
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button key={item.label} type="button" onClick={item.run} className="cmd-item-btn">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                <span className="kbd-hint">{item.tag}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
