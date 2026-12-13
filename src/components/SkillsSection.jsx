import React, { useState } from 'react';
import { Cpu, GitBranch, KeyRound, Send, Sparkles } from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import SpotlightCard from './SpotlightCard';
import {
  JsBadgeIcon,
  ReactBrandIcon,
  NodeBrandIcon,
  MongoBrandIcon,
  ExpressBrandIcon,
  TypeScriptBrandIcon,
  Html5BrandIcon,
  Css3BrandIcon,
  BootstrapBrandIcon,
  DockerBrandIcon,
  AwsBrandIcon,
  MysqlBrandIcon,
  PostgresBrandIcon,
} from './TechIcons';

const SKILLS = [
  {
    name: 'JavaScript',
    sub: 'Frontend & Backend (ES6+)',
    category: 'frontend',
    accent: '#facc15',
    glow: 'rgba(250, 204, 21, 0.22)',
    icon: <JsBadgeIcon size={40} />,
  },
  {
    name: 'React.js',
    sub: 'Interactive UI & Components',
    category: 'frontend',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.22)',
    icon: <ReactBrandIcon size={42} className="spin-on-hover" />,
  },
  {
    name: 'Node.js',
    sub: 'Backend Runtime & APIs',
    category: 'backend',
    accent: '#4ade80',
    glow: 'rgba(74, 222, 128, 0.22)',
    icon: <NodeBrandIcon size={42} />,
  },
  {
    name: 'Express.js',
    sub: 'RESTful API Framework',
    category: 'backend',
    accent: '#e2e8f0',
    glow: 'rgba(226, 232, 240, 0.16)',
    icon: <ExpressBrandIcon size={42} />,
  },
  {
    name: 'MongoDB',
    sub: 'NoSQL · Atlas & Compass',
    category: 'cloud',
    accent: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.22)',
    icon: <MongoBrandIcon size={42} />,
  },
  {
    name: 'TypeScript',
    sub: 'Type-Safe JS Development',
    category: 'frontend',
    accent: '#60a5fa',
    glow: 'rgba(96, 165, 250, 0.22)',
    icon: <TypeScriptBrandIcon size={40} />,
  },
  {
    name: 'HTML5',
    sub: 'Semantic Markup Language',
    category: 'frontend',
    accent: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.22)',
    icon: <Html5BrandIcon size={40} />,
  },
  {
    name: 'CSS3',
    sub: 'Modern Styling & Layout',
    category: 'frontend',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.22)',
    icon: <Css3BrandIcon size={40} />,
  },
  {
    name: 'Bootstrap 5',
    sub: 'Responsive UI Framework',
    category: 'frontend',
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.22)',
    icon: <BootstrapBrandIcon size={40} />,
  },
  {
    name: 'JWT & OAuth 2.0',
    sub: 'Auth, Bcrypt & Middleware',
    category: 'backend',
    accent: '#4ade80',
    glow: 'rgba(74, 222, 128, 0.22)',
    icon: <KeyRound size={38} color="#4ade80" />,
  },
  {
    name: 'PostgreSQL',
    sub: 'Relational SQL Database',
    category: 'cloud',
    accent: '#60a5fa',
    glow: 'rgba(96, 165, 250, 0.22)',
    icon: <PostgresBrandIcon size={40} />,
  },
  {
    name: 'MySQL',
    sub: 'Relational SQL Queries',
    category: 'cloud',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.22)',
    icon: <MysqlBrandIcon size={40} />,
  },
  {
    name: 'Docker',
    sub: 'Containers & Deployments',
    category: 'cloud',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.22)',
    icon: <DockerBrandIcon size={42} />,
  },
  {
    name: 'AWS (EC2)',
    sub: 'Cloud Hosting & CI/CD',
    category: 'cloud',
    accent: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.22)',
    icon: <AwsBrandIcon size={42} />,
  },
  {
    name: 'Git & GitHub Actions',
    sub: 'Version Control & Pipelines',
    category: 'tools',
    accent: '#fb7185',
    glow: 'rgba(251, 113, 133, 0.22)',
    icon: <GitBranch size={38} color="#fb7185" />,
  },
  {
    name: 'Postman',
    sub: 'API Testing & Docs',
    category: 'tools',
    accent: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.22)',
    icon: <Send size={36} color="#fb923c" />,
  },
  {
    name: 'AI APIs & C/C++',
    sub: 'ChatGPT, Hugging Face, Copilot',
    category: 'tools',
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.22)',
    icon: <Sparkles size={38} color="#c084fc" />,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Auth' },
  { id: 'cloud', label: 'Databases & Cloud' },
  { id: 'tools', label: 'AI & Tooling' },
];

const SkillsSection = () => {
  const [filter, setFilter] = useState('all');
  const [sectionRef, isVisible] = useReveal(0.12);

  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="skills" ref={sectionRef} className="section-band section-pad">
      <div className="container-xl">
        <div className={`section-head reveal-top ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">
            My <span className="accent">Skills</span>
          </h2>
          <p className="section-subtitle">
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Full-stack developer</span> crafting
            scalable web applications with JavaScript, React, Node.js, and MongoDB.
          </p>
        </div>

        <div className="filter-pills-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`filter-pill-btn ${filter === cat.id ? 'active' : ''}`}
            >
              <Cpu size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid-4">
          {visibleSkills.map((skill, idx) => {
            const directions = ['reveal-left', 'reveal-top', 'reveal-bottom', 'reveal-right'];
            const dirClass = directions[idx % 4];
            return (
              <SpotlightCard
                key={skill.name}
                spotlightColor={skill.glow}
                className={`skill-tile ${dirClass} ${isVisible ? 'visible' : ''}`}
                style={{
                  '--tile-accent': skill.accent,
                  '--tile-glow': skill.glow,
                  '--stagger-delay': `${Math.min(idx * 85, 680)}ms`,
                }}
              >
                <div className="skill-tile-icon">{skill.icon}</div>
                <h3 className="skill-tile-title">{skill.name}</h3>
                <p className="skill-tile-sub">{skill.sub}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
