import React, { useState, useEffect } from 'react';
import { Code2, Mail, Download } from 'lucide-react';

const ROLES = [
  'Full-Stack Developer — MERN Stack',
  'Ex-Intern @ Techish Innovation (4 Months)',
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

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-root bg-dev-pattern">
      <div className="container-xl">
        <div className="hero-text-center">
          <p className="hero-eyebrow">Hello World! I&apos;m</p>
          <h1 className="hero-name">ankit mor</h1>

          <div className="hero-role-rotator">
            <span className="hero-status-dot" />
            <span>{ROLES[roleIndex]}</span>
          </div>

          <p className="hero-desc">
            I&apos;m a Full-Stack MERN Developer from Junagadh with a completed 4-month internship at{' '}
            <strong style={{ color: '#4ade80' }}>Techish Innovation</strong>. I build responsive React
            interfaces, scalable Node.js &amp; Express REST APIs, and clean MongoDB-backed web apps.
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
              className="btn-outline-emerald"
              style={{ borderColor: '#374151', color: '#e5e7eb' }}
            >
              <Download size={18} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* Interactive Developer Desk Showcase */}
        <div className="workspace-stage">
          <div className="ambient-glow-purple" />
          <div className="ambient-glow-green" />

          <div className="desk-monitor-shell">
            {/* Sticky Notes */}
            <div className="sticky-note sticky-note-yellow" aria-hidden="true">
              <strong>TODO:</strong>
              <br />
              Ship clean REST APIs &amp; React UI
            </div>
            <div className="sticky-note sticky-note-blue" aria-hidden="true">
              <strong>DONE:</strong>
              <br />
              4mo Intern @ Techish Innovation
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
                  <div className="spec-divider">-----------------------------</div>
                  <div className="spec-line">
                    <span className="spec-key">Role:</span> Full-Stack Developer (MERN)
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Internship:</span> Techish Innovation (4 Months)
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Location:</span> Junagadh, India
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Education:</span> BCA (Distinction · 7.92 CGPA)
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Core Stack:</span> MongoDB, Express, React, Node
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Editor:</span> VS Code + GitHub Copilot
                  </div>
                  <div className="spec-line">
                    <span className="spec-key">Status:</span>{' '}
                    <span style={{ color: '#4ade80' }}>Open for Full-Stack Roles</span>
                  </div>
                </div>
              ) : (
                <div className="neofetch-specs">
                  <div className="spec-title">$ cat experience/techish.json</div>
                  <div className="spec-divider">-----------------------------</div>
                  <div className="spec-line">{'{'}</div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;company&quot;</span>: &quot;Techish Innovation&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;duration&quot;</span>: &quot;4 Months&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;role&quot;</span>: &quot;Full-Stack Developer Intern&quot;,
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;stack&quot;</span>: [&quot;React&quot;, &quot;Node.js&quot;, &quot;Express&quot;, &quot;MongoDB&quot;],
                  </div>
                  <div className="spec-line">
                    &nbsp;&nbsp;<span className="spec-key">&quot;completed&quot;</span>: <span style={{ color: '#4ade80' }}>true</span>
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
                <span className="code-str">&apos;MERN&apos;</span>;
              </div>
              <div>
                &nbsp;&nbsp;<span className="code-kw">const</span> intern ={' '}
                <span className="code-str">&apos;Techish (4m)&apos;</span>;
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

          {/* Neon Desk Slab + Steaming Coffee Mug */}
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
