import React, { useState } from 'react';
import {
  UtensilsCrossed,
  ShieldCheck,
  HelpCircle,
  Layout,
  ExternalLink,
  ArrowRight,
  Lock,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';
import { GitHubBrandIcon } from './TechIcons';

const PROJECTS = [
  {
    id: 'cartbit-food',
    title: 'CartBit-Food',
    category: 'backend',
    liveUrl: 'https://cartbit-backend-project7v52.onrender.com/',
    githubUrl: 'https://github.com/ankitmor96/',
    description:
      'Food ordering backend supporting full CRUD for users, restaurants, providers, foods, categories, and orders with Razorpay payment integration.',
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
          background: 'linear-gradient(135deg, #052e16 0%, #0f172a 65%, #1e1b4b 100%)',
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: '#4ade80', background: 'rgba(34,197,94,0.14)', padding: '0.2rem 0.55rem', borderRadius: '6px' }}>
            POST /api/orders/checkout
          </span>
          <CreditCard size={18} color="#38bdf8" />
        </div>
        <div style={{ background: 'rgba(2,6,23,0.8)', border: '1px solid #1f2937', borderRadius: '8px', padding: '0.75rem', fontSize: '0.72rem', color: '#cbd5e1' }}>
          <div style={{ color: '#9ca3af' }}>{'{ "status": 200, "gateway": "Razorpay" }'}</div>
          <div style={{ color: '#4ade80', marginTop: '0.25rem' }}>✓ CRUD: Users · Restaurants · Foods · Orders</div>
        </div>
      </div>
    );
  }

  if (type === 'jwt') {
    return (
      <div
        className="project-preview-inner"
        style={{
          background: 'linear-gradient(135deg, #090d16 0%, #064e3b 100%)',
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: '#34d399' }}>AUTH_MIDDLEWARE :: VERIFIED</span>
          <Lock size={18} color="#4ade80" />
        </div>
        <div style={{ background: 'rgba(2,6,23,0.85)', border: '1px solid rgba(74,222,128,0.3)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.72rem' }}>
          <div style={{ color: '#c084fc' }}>Bearer eyJhbGciOiJIUzI1NiIs...</div>
          <div style={{ color: '#94a3b8', marginTop: '0.25rem' }}>bcrypt.compare(hash) → <span style={{ color: '#4ade80' }}>authorized</span></div>
        </div>
      </div>
    );
  }

  if (type === 'quiz') {
    return (
      <div
        className="project-preview-inner"
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 65%, #064e3b 100%)',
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
          <div style={{ background: 'rgba(34,197,94,0.2)', border: '1px solid #4ade80', borderRadius: '6px', padding: '0.45rem 0.6rem', fontSize: '0.72rem', color: '#4ade80', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <CheckCircle2 size={13} /> A. ES6+ Async
          </div>
          <div style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid #334155', borderRadius: '6px', padding: '0.45rem 0.6rem', fontSize: '0.72rem', color: '#94a3b8' }}>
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
        background: 'linear-gradient(135deg, #030712 0%, #111827 70%, #052e16 100%)',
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
        <div style={{ color: '#4ade80', fontSize: '0.72rem' }}>Hello, I&apos;m</div>
        <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.1rem' }}>Ankit Mor — v1</div>
        <div style={{ color: '#9ca3af', fontSize: '0.7rem' }}>HTML5 · CSS3 · Bootstrap5 · JS</div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === activeTab);

  return (
    <section id="projects" className="section-band section-pad">
      <div className="container-xl">
        <div className="section-head">
          <h2 className="section-title">
            Latest <span className="accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-deployed full-stack backends, authentication systems, and interactive frontend apps.
          </p>
        </div>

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

        <div className="projects-grid-2">
          {filtered.map((project) => (
            <article key={project.id} className="project-card-v2">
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

                <p className="project-desc-v2">{project.description}</p>

                <div className="project-tech-pills">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links-row">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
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
                    className="project-icon-link"
                    style={{ color: '#4ade80' }}
                    aria-label={`${project.title} Live Demo`}
                  >
                    <ExternalLink size={17} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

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
    </section>
  );
};

export default ProjectsSection;
