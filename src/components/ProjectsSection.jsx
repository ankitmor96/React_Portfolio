import React, { useState, useEffect, useRef } from 'react';
import {
  UtensilsCrossed,
  ShieldCheck,
  HelpCircle,
  Layout,
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  Lock,
  CreditCard,
  CheckCircle2,
  X,
  Play,
  LayoutGrid,
} from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import { GitHubBrandIcon } from './TechIcons';
import SpotlightCard from './SpotlightCard';

const PROJECTS = [
  {
    id: 'cartbit-food',
    title: 'CartBit-Food',
    category: 'backend',
    liveUrl: 'https://cartbit-backend-project7v52.onrender.com/',
    githubUrl: 'https://github.com/ankitmor96/',
    description:
      'Food ordering backend supporting full CRUD for users, restaurants, providers, foods, categories, and orders with Razorpay payment integration.',
    highlights: [
      'Built modular RESTful APIs for users, restaurants, food providers, categories, and order management.',
      'Integrated Razorpay payment gateway with secure order verification & status updates.',
      'Structured MongoDB Atlas & Compass collections for reliable relational food-order workflows.',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Razorpay API'],
    icon: <UtensilsCrossed size={20} />,
    previewType: 'cartbit',
  },
  {
    id: 'jwt-auth',
    title: 'Jwt - Authentication',
    category: 'backend',
    liveUrl: 'https://jwt-authentication-3-865a.onrender.com',
    githubUrl: 'https://github.com/ankitmor96/',
    description:
      'Secure authentication & authorization API featuring user registration, login/logout flows, Bcrypt password hashing, and protected JWT middleware routes.',
    highlights: [
      'Implemented registration, login, and logout endpoints with strict input validation.',
      'Used Bcrypt password hashing and signed JWT tokens for stateless session security.',
      'Protected private endpoints with custom Express authorization middleware.',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Bcrypt', 'JWT'],
    icon: <ShieldCheck size={20} />,
    previewType: 'jwt',
  },
  {
    id: 'quiz-app',
    title: 'Quiz - App',
    category: 'frontend',
    liveUrl: 'https://quiz-appscom.netlify.app/',
    githubUrl: 'https://github.com/ankitmor96/',
    description:
      'Interactive, responsive quiz web application testing multi-topic knowledge with smooth question navigation, live scoring, and instant result generation.',
    highlights: [
      'Interactive multi-topic quiz engine with real-time question navigation.',
      'Dynamic score tracking and instant result breakdown at completion.',
      'Responsive mobile-first layout built with Bootstrap5 and clean ES6+ JavaScript.',
    ],
    technologies: ['JavaScript (ES6+)', 'HTML5', 'Bootstrap5', 'CSS3'],
    icon: <HelpCircle size={20} />,
    previewType: 'quiz',
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio Website (v1)',
    category: 'frontend',
    liveUrl: 'https://wonderful-portfolios.netlify.app',
    githubUrl: 'https://github.com/ankitmor96/',
    description:
      'Responsive personal developer portfolio website showcasing early frontend craftsmanship, clean layout structure, and mobile-first UI design.',
    highlights: [
      'Designed and deployed a clean, responsive personal portfolio website.',
      'Structured project showcases, skills, and contact links with Bootstrap5 & CSS3.',
    ],
    technologies: ['HTML5', 'CSS3', 'Bootstrap5', 'JavaScript'],
    icon: <Layout size={20} />,
    previewType: 'portfolio',
  },
];

const ProjectPreviewArt = ({ type }) => {
  if (type === 'cartbit') {
    return (
      <div
        className="project-preview-inner"
        style={{
          background: '#0f172a',
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--accent)', background: 'var(--accent-soft)', padding: '0.2rem 0.55rem', borderRadius: '6px' }}>
            POST /api/orders/checkout
          </span>
          <CreditCard size={18} color="#38bdf8" />
        </div>
        <div style={{ background: '#162033', border: '1px solid #26334a', borderRadius: '8px', padding: '0.75rem', fontSize: '0.72rem', color: '#cbd5e1' }}>
          <div style={{ color: '#94a3b8' }}>{'{ "status": 200, "gateway": "Razorpay" }'}</div>
          <div style={{ color: 'var(--accent)', marginTop: '0.25rem' }}>✓ CRUD: Users · Restaurants · Foods · Orders</div>
        </div>
      </div>
    );
  }

  if (type === 'jwt') {
    return (
      <div
        className="project-preview-inner"
        style={{
          background: '#0f172a',
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>AUTH_MIDDLEWARE :: VERIFIED</span>
          <Lock size={18} style={{ color: 'var(--accent)' }} />
        </div>
        <div style={{ background: '#162033', border: '1px solid var(--accent-border)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.72rem' }}>
          <div style={{ color: '#93c5fd' }}>Bearer eyJhbGciOiJIUzI1NiIs...</div>
          <div style={{ color: '#94a3b8', marginTop: '0.25rem' }}>bcrypt.compare(hash) → <span style={{ color: 'var(--accent)' }}>authorized</span></div>
        </div>
      </div>
    );
  }

  if (type === 'quiz') {
    return (
      <div
        className="project-preview-inner"
        style={{
          background: '#0f172a',
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#38bdf8' }}>
          <span>Q 04 / 10</span>
          <span style={{ color: '#facc15' }}>Score: 90%</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent)', borderRadius: '6px', padding: '0.45rem 0.6rem', fontSize: '0.72rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <CheckCircle2 size={13} /> A. ES6+ Async
          </div>
          <div style={{ background: '#162033', border: '1px solid #26334a', borderRadius: '6px', padding: '0.45rem 0.6rem', fontSize: '0.72rem', color: '#94a3b8' }}>
            B. Callbacks
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="project-preview-inner"
      style={{
        background: '#0f172a',
        padding: '1.15rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ef4444' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#eab308' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#22c55e' }} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>Hello, I&apos;m</div>
        <div style={{ color: '#f8fafc', fontWeight: 800, fontSize: '1.1rem' }}>Ankit Mor — v1</div>
        <div style={{ color: '#94a3b8', fontSize: '0.7rem' }}>HTML5 · CSS3 · Bootstrap5 · JS</div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('marquee');
  const [sectionRef, isVisible] = useReveal(0.12);
  const [selectedProject, setSelectedProject] = useState(null);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedProject);
  }, [selectedProject]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (viewMode !== 'marquee') return undefined;
    pausedRef.current = false;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;

    let offsetPx = 0;
    let lastTime = performance.now();
    let animId;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (!pausedRef.current && !modalOpenRef.current && halfWidth > 0) {
        offsetPx += 48 * dt;
        if (offsetPx >= halfWidth) {
          offsetPx -= halfWidth;
        }
        track.style.transform = `translate3d(-${offsetPx}px, 0, 0)`;
      }

      const vpRect = viewport.getBoundingClientRect();
      const vpCenter = vpRect.left + vpRect.width / 2;
      const falloff = Math.max(vpRect.width * 0.44, 240);

      const cards = track.children;
      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - vpCenter);
        const linear = Math.max(0, 1 - dist / falloff);
        const focus = Math.pow(linear, 1.35);

        const scale = 0.84 + focus * 0.22;
        const opacity = 0.56 + focus * 0.44;
        card.style.setProperty('--mq-scale', scale.toFixed(3));
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(1 + focus * 10));
        card.classList.toggle('is-center-focus', focus > 0.62);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [viewMode, activeTab]);

  const filtered =
    activeTab === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === activeTab);

  const marqueeBase = filtered.length < 4 ? [...filtered, ...filtered] : filtered;
  const marqueeList = [...marqueeBase, ...marqueeBase];

  const renderProjectCard = (project, key, extraClass = '', extraStyle = {}) => (
    <SpotlightCard
      as="article"
      key={key}
      onClick={() => setSelectedProject(project)}
      className={`project-card-v2 clickable-pop-card ${extraClass}`}
      style={extraStyle}
    >
      <div className="project-preview-box">
        <ProjectPreviewArt type={project.previewType} />
      </div>

      <div className="project-body-v2">
        <div className="project-title-row">
          <h3 className="project-title-left">
            {project.icon}
            <span>{project.title}</span>
          </h3>
          <span className="project-live-tag">
            <span className="hero-status-dot" style={{ width: '6px', height: '6px' }} />
            Live
          </span>
        </div>

        <div style={{ marginBottom: '0.65rem' }}>
          <span className="project-category-chip">
            {project.category === 'backend' ? 'Backend & API' : 'Frontend & UI'}
          </span>
        </div>

        <p className="project-desc-v2">{project.description}</p>

        <div className="project-tech-pills">
          {project.technologies.map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links-row" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="project-icon-link"
              aria-label={`${project.title} GitHub`}
            >
              <GitHubBrandIcon size={18} />
              <span>GitHub</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="project-icon-link"
              style={{ color: 'var(--accent)' }}
              aria-label={`${project.title} Live Demo`}
            >
              <ExternalLink size={17} />
              <span>Live Demo</span>
            </a>
          </div>

          <span className="card-click-hint">
            <span>Details</span>
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </SpotlightCard>
  );

  return (
    <section id="projects" ref={sectionRef} className="section-band section-pad">
      <div className="container-xl">
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">
            Latest <span className="accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-deployed full-stack backends, authentication systems, and interactive frontend apps. Hover to pause or click any card for details.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="filter-pills-row">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`filter-pill-btn ${activeTab === 'all' ? 'active' : ''}`}
            >
              All Projects ({PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('backend')}
              className={`filter-pill-btn ${activeTab === 'backend' ? 'active' : ''}`}
            >
              Backend &amp; APIs (2)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('frontend')}
              className={`filter-pill-btn ${activeTab === 'frontend' ? 'active' : ''}`}
            >
              Frontend &amp; UI (2)
            </button>
          </div>

          <div className="view-mode-switch" role="group" aria-label="Project display mode">
            <button
              type="button"
              onClick={() => setViewMode('marquee')}
              className={`view-mode-btn ${viewMode === 'marquee' ? 'active' : ''}`}
            >
              <Play size={13} />
              <span>Auto-Scroll</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
            >
              <LayoutGrid size={13} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {viewMode === 'marquee' ? (
          <div
            ref={viewportRef}
            onMouseEnter={() => { pausedRef.current = true; }}
            onMouseLeave={() => { pausedRef.current = false; }}
            className={`projects-marquee-viewport reveal ${isVisible ? 'visible' : ''}`}
          >
            <div ref={trackRef} key={activeTab} className="projects-marquee-track projects-marquee-js">
              {marqueeList.map((project, idx) =>
                renderProjectCard(project, `${project.id}-mq-${idx}`, 'project-marquee-card')
              )}
            </div>
          </div>
        ) : (
          <div className="projects-grid-2">
            {filtered.map((project, idx) =>
              renderProjectCard(
                project,
                project.id,
                `${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} ${isVisible ? 'visible' : ''}`,
                { '--stagger-delay': `${idx * 150}ms` }
              )
            )}
          </div>
        )}

        <div className="projects-bottom-cta">
          <a
            href="https://github.com/ankitmor96/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-emerald"
          >
            <span>View More on GitHub</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Project Detail Popup Modal */}
      {selectedProject && (
        <div
          className="detail-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} project details`}
        >
          <div className="detail-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="detail-modal-header">
              <div>
                <span className="project-live-tag" style={{ marginBottom: '0.55rem' }}>
                  <span className="hero-status-dot" style={{ width: '6px', height: '6px' }} />
                  Live Deployed Project
                </span>
                <h3 className="project-title-left" style={{ fontSize: '1.45rem' }}>
                  {selectedProject.icon}
                  <span>{selectedProject.title}</span>
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="detail-modal-close"
                aria-label="Close project popup"
              >
                <X size={18} />
              </button>
            </div>

            <div className="project-preview-box" style={{ borderRadius: '10px', marginTop: '1.1rem', border: '1px solid var(--border-subtle)' }}>
              <ProjectPreviewArt type={selectedProject.previewType} />
            </div>

            <p style={{ color: 'var(--text-main)', fontSize: '0.96rem', lineHeight: 1.65, marginTop: '1.15rem' }}>
              {selectedProject.description}
            </p>

            <ul className="exp-bullets" style={{ marginTop: '1rem' }}>
              {selectedProject.highlights.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="project-tech-pills" style={{ marginTop: '1.25rem' }}>
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="project-tech-pill" style={{ color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)' }}>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.9rem' }}
              >
                <ExternalLink size={16} />
                <span>Open Live Demo</span>
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-emerald"
                style={{ padding: '0.7rem 1.25rem', fontSize: '0.9rem' }}
              >
                <GitHubBrandIcon size={16} />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
