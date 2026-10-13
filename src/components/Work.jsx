import React, { useState } from 'react';
import { 
  ExternalLink, 
  Code, 
  Server, 
  Database, 
  Cloud, 
  Cpu, 
  Wrench, 
  GraduationCap, 
  Languages, 
  CheckCircle2, 
  Layers,
  Sparkles,
  Calendar,
  Award
} from 'lucide-react';

const Work = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Exact projects strictly from Ankit Mor's resume
  const projects = [
    {
      id: 'quiz-app',
      title: 'Quiz - App',
      category: 'frontend',
      liveUrl: 'https://quiz-appscom.netlify.app/',
      technologies: ['JavaScript (ES6+)', 'HTML5', 'Bootstrap5', 'CSS'],
      bulletPoints: [
        'Developed a interactive and responsive quiz app to users’ knowledge across multiple topics.',
        'Implemented question navigation, score calculation, and result generation features.'
      ],
      tag: 'Interactive Web App',
      featured: true
    },
    {
      id: 'jwt-auth',
      title: 'Jwt - Authentication',
      category: 'backend',
      liveUrl: 'https://jwt-authentication-3-865a.onrender.com',
      technologies: ['Node.js', 'Express.js', 'MongoDB (Compass)', 'Bcrypt', 'JWT'],
      bulletPoints: [
        'Built a secure user authentication and authorization system. Implemented user registration, login, logout.',
        'Used Bcrypt for password hashing and JWT token-based authentication. Applied middleware-based routes.'
      ],
      tag: 'Security & Auth System',
      featured: true
    },
    {
      id: 'cartbit-food',
      title: 'CartBit-Food',
      category: 'backend',
      liveUrl: 'https://cartbit-backend-project7v52.onrender.com/',
      technologies: ['Node.js', 'Express.js', 'MongoDB (Atlas, Compass)', 'Razorpay API'],
      bulletPoints: [
        'Developed a food ordering backend with CRUD operations for users, restaurants, providers, foods, categories, and orders.',
        'Integrated Razorpay payments and secure order management.'
      ],
      tag: 'E-Commerce & Food Backend',
      featured: true
    },
    {
      id: 'portfolio-v1',
      title: 'Portfolio Website',
      category: 'frontend',
      liveUrl: 'https://wonderful-portfolios.netlify.app',
      technologies: ['HTML5', 'CSS3', 'Bootstrap5', 'JavaScript'],
      bulletPoints: [
        'Developed a responsive personal portfolio website.',
        'Implemented modern UI design.'
      ],
      tag: 'Responsive UI Design',
      featured: false
    }
  ];

  // Exact technical skills strictly from Ankit Mor's resume
  const skillCategories = [
    {
      name: 'Frontend',
      icon: <Layers size={20} className="cat-icon" />,
      skills: ['HTML5', 'CSS3', 'Bootstrap5']
    },
    {
      name: 'Backend',
      icon: <Server size={20} className="cat-icon" />,
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT', 'OAuth 2.0']
    },
    {
      name: 'Databases',
      icon: <Database size={20} className="cat-icon" />,
      skills: ['MongoDB (Atlas, Compass)', 'MySQL']
    },
    {
      name: 'DevOps & Cloud',
      icon: <Cloud size={20} className="cat-icon" />,
      skills: ['Docker', 'AWS (EC2 Basic)', 'CI/CD Pipeline (Github Actions)', 'Git', 'GitHub', 'Render', 'Netlify', 'Vercel']
    },
    {
      name: 'Languages',
      icon: <Code size={20} className="cat-icon" />,
      skills: ['JavaScript (ES6+)', 'TypeScript', 'C', 'C++']
    },
    {
      name: 'AI & Tooling',
      icon: <Wrench size={20} className="cat-icon" />,
      skills: ['GitHub Pages', 'GitHub Copilot', 'Hugging Face API', 'ChatGPT API', 'Postman']
    }
  ];

  // Exact education and qualifications from resume
  const education = [
    {
      institution: 'Patel Kelavani Mandal (PKM)',
      location: 'Junagadh, India',
      duration: 'Jun 2023 – Jun 2026',
      degree: 'BCA - Bachelor of Computer Application',
      honor: 'First Class with Distinction',
      metric: 'CGPA: 7.92 / 10'
    },
    {
      institution: 'Red And White Skill Education (RNW)',
      location: 'Bhavnagar, India',
      duration: 'supt 2025',
      degree: 'Full - Stack Web Development',
      honor: 'Specialized Professional Training',
      metric: 'MERN Stack'
    }
  ];

  // Exact languages from resume
  const languages = [
    { name: 'English', proficiency: 'Intermediate' },
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'Gujarati', proficiency: 'Native' }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="work" className="work-section">
      <div className="section-container">
        
        {/* Projects Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Featured Key Projects</span>
          </div>
          <h2 className="section-title">
            Crafted with Precision & <span className="highlight-gradient">Production Code</span>
          </h2>
          <p className="section-subtitle">
            Hands-on projects covering full-stack authentication, payment integrations, 
            RESTful API services, and responsive web applications.
          </p>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Projects ({projects.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${activeTab === 'backend' ? 'active' : ''}`}
              onClick={() => setActiveTab('backend')}
            >
              Backend & Full-Stack (2)
            </button>
            <button
              type="button"
              className={`filter-btn ${activeTab === 'frontend' ? 'active' : ''}`}
              onClick={() => setActiveTab('frontend')}
            >
              Frontend & UI (2)
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card-header">
                <span className="project-tag">{project.tag}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-indicator"
                  title="Open live project"
                >
                  <span className="live-dot" />
                  <span>Live App</span>
                </a>
              </div>

              <h3 className="project-title">{project.title}</h3>

              <div className="project-bullet-list">
                {project.bulletPoints.map((bullet, idx) => (
                  <div key={idx} className="project-bullet-item">
                    <CheckCircle2 size={16} className="bullet-icon" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="project-tech-stack">
                <div className="tech-stack-label">Technologies:</div>
                <div className="tech-tags-wrapper">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project btn-project-primary"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={16} />
                </a>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project btn-project-secondary"
                >
                  <span>View Project</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Skills Section */}
        <div id="skills" className="skills-sub-section">
          <div className="section-header">
            <div className="section-badge">
              <Cpu size={14} />
              <span>Technical Skills</span>
            </div>
            <h2 className="section-title">
              Technical Expertise & <span className="highlight-gradient">Stack</span>
            </h2>
            <p className="section-subtitle">
              Verified skills and technologies directly from my resume.
            </p>
          </div>

          <div className="skills-grid">
            {skillCategories.map((cat) => (
              <div key={cat.name} className="skill-card">
                <div className="skill-card-head">
                  <div className="skill-cat-icon-box">{cat.icon}</div>
                  <h3 className="skill-cat-name">{cat.name}</h3>
                </div>
                <div className="skill-pills-list">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Qualifications Section */}
        <div id="education" className="education-sub-section">
          <div className="section-header">
            <div className="section-badge">
              <GraduationCap size={14} />
              <span>Academic & Training</span>
            </div>
            <h2 className="section-title">
              Education & <span className="highlight-gradient">Languages</span>
            </h2>
          </div>

          <div className="edu-lang-layout">
            {/* Education Timeline Cards */}
            <div className="education-list">
              {education.map((edu, idx) => (
                <div key={idx} className="edu-card">
                  <div className="edu-badge-row">
                    <span className="edu-duration">
                      <Calendar size={14} className="inline-icon" /> {edu.duration}
                    </span>
                    <span className="edu-metric-pill">
                      <Award size={14} className="inline-icon" /> {edu.metric}
                    </span>
                  </div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <div className="edu-institution">{edu.institution}</div>
                  <div className="edu-details-row">
                    <span className="edu-location">{edu.location}</span>
                    <span className="edu-dot">•</span>
                    <span className="edu-honor">{edu.honor}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages Card */}
            <div className="languages-card">
              <div className="lang-card-header">
                <div className="skill-cat-icon-box">
                  <Languages size={20} className="cat-icon" />
                </div>
                <h3 className="lang-card-title">Languages Known</h3>
              </div>
              <p className="lang-card-desc">
                Multilingual communication for collaborative engineering environments.
              </p>
              <div className="languages-list">
                {languages.map((lang) => (
                  <div key={lang.name} className="lang-item">
                    <div className="lang-info">
                      <span className="lang-name">{lang.name}</span>
                      <span className="lang-proficiency">{lang.proficiency}</span>
                    </div>
                    <div className="lang-progress-bar">
                      <div 
                        className="lang-progress-fill" 
                        style={{ 
                          width: lang.proficiency === 'Native' ? '100%' : '75%' 
                        }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Work;
