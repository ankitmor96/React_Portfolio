import React from 'react';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, Award, MapPin } from 'lucide-react';

const EDUCATION = [
  {
    institution: 'Patel Kelavani Mandal (PKM)',
    location: 'Junagadh, India',
    duration: 'Jun 2023 – Jun 2026',
    degree: 'BCA — Bachelor of Computer Application',
    detail: 'First Class with Distinction',
    score: 'CGPA: 7.92 / 10',
  },
  {
    institution: 'Red And White Skill Education (RNW)',
    location: 'Bhavnagar, India',
    duration: 'Sept 2025',
    degree: 'Full-Stack Web Development',
    detail: 'Specialized Professional Training',
    score: 'MERN Stack',
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-pad">
      <div className="container-xl">
        <div className="section-head">
          <h2 className="section-title">
            Experience &amp; <span className="accent">Education</span>
          </h2>
          <p className="section-subtitle">
            Real-world industry internship experience paired with strong academic foundations in Computer Applications.
          </p>
        </div>

        <div className="exp-grid">
          {/* Featured Internship Card: Techish Innovation */}
          <article className="exp-featured-card">
            <div className="exp-top-badges">
              <span className="exp-badge-completed">
                <Briefcase size={14} />
                <span>Completed Internship</span>
              </span>
              <span className="exp-duration-pill">
                <Calendar size={14} style={{ color: '#4ade80' }} />
                <span>4 Months</span>
              </span>
            </div>

            <h3 className="exp-company">Techish Innovation</h3>
            <div className="exp-role">Full-Stack Developer Intern — MERN Stack</div>

            <ul className="exp-bullets">
              <li>
                <CheckCircle2 size={17} />
                <span>
                  Completed a 4-month full-stack development internship building responsive web interfaces and production-ready RESTful APIs.
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} />
                <span>
                  Worked across the MERN stack (MongoDB, Express.js, React.js, Node.js), implementing modular components, backend routes, and database schemas.
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} />
                <span>
                  Collaborated with the engineering team using Git/GitHub workflows, Postman API testing, and modern deployment pipelines.
                </span>
              </li>
            </ul>

            <div className="project-tech-pills" style={{ marginTop: '1.35rem' }}>
              {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub'].map((tag) => (
                <span key={tag} className="project-tech-pill" style={{ color: '#4ade80', borderColor: 'rgba(74,222,128,0.28)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Education Cards */}
          <div className="edu-stack">
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="edu-card-mini">
                <div className="edu-meta-row">
                  <span className="edu-time">
                    <Calendar size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }} />
                    {edu.duration}
                  </span>
                  <span className="edu-score">
                    <Award size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    {edu.score}
                  </span>
                </div>

                <h3 className="edu-title">
                  <GraduationCap size={17} style={{ color: '#4ade80', display: 'inline', verticalAlign: '-3px', marginRight: '7px' }} />
                  {edu.degree}
                </h3>
                <div className="edu-org">{edu.institution}</div>
                <div style={{ color: '#9ca3af', fontSize: '0.82rem', marginTop: '0.4rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span>
                    <MapPin size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '3px' }} />
                    {edu.location}
                  </span>
                  <span>•</span>
                  <span style={{ color: '#cbd5e1' }}>{edu.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
