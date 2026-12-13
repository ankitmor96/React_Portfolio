import React, { useState, useEffect } from 'react';
import { Code2, Mail, Download, Briefcase, Award, Camera } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { GitHubBrandIcon, LinkedInBrandIcon } from './TechIcons';

const ROLES = [
  'Full-Stack Developer — MERN Stack',
  'Full-Stack Developer Intern @ Techish Innovations',
  'Node.js, Express & MongoDB Engineer',
  'React.js UI & REST API Builder',
];

const ASCII_EMBLEM = `    .-------.
   /  _____  \\
  |  |  _  |  |
  |  | (_) |  |
  |  |_____|  |
   \\  \\___/  /
    '-------'
   MERN :: DEV`;

const HeroWorkspace = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [monitorTab, setMonitorTab] = useState('neofetch');
  const [photoMissing, setPhotoMissing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-root bg-dev-pattern">
      <div className="container-xl" style={{ position: 'relative', zIndex: 2 }}>
        {/* Left Intro + Right Profile Photo Split */}
        <div className="hero-split-grid">
          <div className="hero-left-col">
            <p className="hero-eyebrow">Hello World! I&apos;m</p>
            <h1 className="hero-name">Ankit Mor</h1>

            <div className="hero-role-rotator">
              <span className="hero-status-dot" />
              <span>{ROLES[roleIndex]}</span>
            </div>

            <p className="hero-desc">
              MERN Stack developer with hands-on experience building responsive web apps, REST APIs, and
              full-stack projects—currently working as a Full-Stack Developer Intern at{' '}
              <strong style={{ color: 'var(--accent)' }}>Techish Innovations</strong> (August 2026 – Present).
            </p>

            <div className="hero-cta-row">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="btn-emerald"
              >
                <Code2 size={18} />
                <span>View Projects</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="btn-outline-emerald"
              >
                <Mail size={18} />
                <span>Contact Me</span>
              </a>

              <a
                href="/assets/Ankit_Mor_Resume.pdf"
                download="Ankit_Mor_Resume.pdf"
                className="btn-outline-emerald btn-neutral-outline"
              >
                <Download size={18} />
                <span>Resume PDF</span>
              </a>
            </div>

            <div className="hero-social-strip">
              <a
                href="https://github.com/ankitmor96/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
              >
                <GitHubBrandIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-mor/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
              >
                <LinkedInBrandIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Side: Profile Photo Showcase */}
          <div className="hero-right-col">
            <div className="hero-photo-stage">
              <div className="hero-photo-glow" aria-hidden="true" />

              <SpotlightCard className="hero-photo-card">
                <div className="hero-photo-frame">
                  {!photoMissing ? (
                    <img
                      src="/assets/profile.jpg"
                      alt="Ankit Mor — Full-Stack MERN Developer"
                      className="hero-photo-img"
                      onError={() => setPhotoMissing(true)}
                    />
                  ) : (
                    <div className="hero-photo-fallback">
                      <div className="hero-photo-avatar-ring">AM</div>
                      <div className="font-code" style={{ fontWeight: 800, color: 'var(--text-heading)', fontSize: '1.1rem' }}>
                        Ankit Mor
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: '240px' }}>
                        <Camera size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px', color: 'var(--accent)' }} />
                        Add your photo at <code style={{ color: 'var(--accent)' }}>public/assets/profile.jpg</code>
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>

              <div className="photo-float-badge photo-float-badge-top">
                <Briefcase size={17} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div>
                  <div className="font-code" style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                    Techish Innovations
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Aug 2026 – Present · 6m</div>
                </div>
              </div>

              <div className="photo-float-badge photo-float-badge-bottom">
                <Award size={17} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div>
                  <div className="font-code" style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                    MERN Stack
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>MongoDB · MySQL · PostgreSQL</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Developer Desk Showcase */}
        <div className="workspace-stage">
          <div className="ambient-glow-soft" />

          <div className="desk-monitor-shell">
            {/* Sticky Notes */}
            <div className="sticky-note sticky-note-yellow" aria-hidden="true">
              <strong>TODO:</strong>
              <br />
              Ship clean REST APIs &amp; React UI
            </div>
            <div className="sticky-note sticky-note-blue" aria-hidden="true">
              <strong>INTERN:</strong>
              <br />
              Techish Innovations (Aug 2026–Now)
            </div>

            {/* Monitor Top Bar */}
            <div className="monitor-titlebar">
              <div className="traffic-dots">
                <span className="dot-mac" style={{ background: '#ef4444' }} />
                <span className="dot-mac" style={{ background: '#eab308' }} />
                <span className="dot-mac" style={{ background: '#22c55e' }} />
              </div>

              <span className="font-code" style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Ankit_Mor — workspace
              </span>

              <div className="monitor-tabs">
                <button
                  type="button"
                  onClick={() => setMonitorTab('neofetch')}
                  className={`monitor-tab-btn ${monitorTab === 'neofetch' ? 'active' : ''}`}
                >
                  neofetch
                </button>
                <button
                  type="button"
                  onClick={() => setMonitorTab('experience')}
                  className={`monitor-tab-btn ${monitorTab === 'experience' ? 'active' : ''}`}
                >
                  intern.json
                </button>
              </div>
            </div>

            {/* Monitor Terminal Body */}
            <div className="monitor-screen">
              <pre className="ascii-art">{ASCII_EMBLEM}</pre>

              {monitorTab === 'neofetch' ? (
                <div className="neofetch-specs">
                  <div className="spec-title">ankit_mor@mern-workspace</div>
                  <div className="spec-divider">--------------------------------</div>
                  <div className="spec-line">
                    <span className="spec-key">Role:</span> Full-Stack Developer (MERN)
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Internship:</span> Techish Innovations (Aug 2026 – Present)
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Location:</span> Junagadh, India
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Degree:</span> Bachelor of Computer Applications
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Databases:</span> MongoDB, MySQL, PostgreSQL
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Tools:</span> Docker, AWS, GitHub Actions, Postman
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Status:</span>{' '}
                    <span style={{ color: 'var(--accent)' }}>Open for Full-Stack Roles</span>
                  </div>
                </div>
              ) : (
                <div className="neofetch-specs">
                  <div className="spec-title">$ cat experience/techish.json</div>
                  <div className="spec-divider">--------------------------------</div>
                  <div className="spec-line">{'{'}</div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;company&quot;</span>: &quot;Techish Innovations&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;period&quot;</span>: &quot;August 2026 – Present&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;duration&quot;</span>: &quot;6 Months&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;role&quot;</span>: &quot;Full-Stack Developer Intern&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;stack&quot;</span>: [&quot;React&quot;, &quot;Node.js&quot;, &quot;Express&quot;, &quot;MongoDB&quot;, &quot;PostgreSQL&quot;]
                  </div>
                  <div className="spec-line">{'}'}</div>
                </div>
              )}
            </div>

            {/* Overlapping Code Snippet Card */}
            <div className="floating-code-card" aria-hidden="true">
              <div>
                <span className="code-kw">import</span> React <span className="code-kw">from</span>{' '}
                <span className="code-str">&apos;react&apos;</span>;
              </div>
              <div style={{ marginTop: '0.35rem' }}>
                <span className="code-kw">const</span>{' '}
                <span className="code-fn">AnkitWorkspace</span> = () =&gt; {'{'}
              </div>
              <div>
                &nbsp;&nbsp;<span className="code-kw">const</span> stack ={' '}
                <span className="code-str">&apos;MERN Stack&apos;</span>;
              </div>
              <div>
                &nbsp;&nbsp;<span className="code-kw">const</span> intern ={' '}
                <span className="code-str">&apos;Techish (6m)&apos;</span>;
              </div>
              <div style={{ marginTop: '0.35rem' }}>
                &nbsp;&nbsp;<span className="code-kw">return</span> (
              </div>
              <div>
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-tag">Portfolio</span> stack=
                {'{stack}'} exp={'{intern}'} /&gt;
              </div>
              <div>&nbsp;&nbsp;);</div>
              <div>{'}'};</div>
            </div>
          </div>

          {/* Desk Base Slab + Steaming Coffee Mug */}
          <div className="neon-desk-slab">
            <div className="desk-coffee-mug" aria-hidden="true">
              <div className="coffee-steam">
                <span />
                <span />
              </div>
              <div className="coffee-body">COFFEE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroWorkspace;
