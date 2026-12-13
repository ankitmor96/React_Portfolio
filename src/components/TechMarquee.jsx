import React from 'react';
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

const MARQUEE_TECHS = [
  { name: 'JavaScript', icon: <JsBadgeIcon size={22} /> },
  { name: 'React.js', icon: <ReactBrandIcon size={24} /> },
  { name: 'Node.js', icon: <NodeBrandIcon size={24} /> },
  { name: 'Express.js', icon: <ExpressBrandIcon size={24} /> },
  { name: 'MongoDB', icon: <MongoBrandIcon size={24} /> },
  { name: 'PostgreSQL', icon: <PostgresBrandIcon size={24} /> },
  { name: 'TypeScript', icon: <TypeScriptBrandIcon size={22} /> },
  { name: 'HTML5', icon: <Html5BrandIcon size={24} /> },
  { name: 'CSS3', icon: <Css3BrandIcon size={24} /> },
  { name: 'Bootstrap 5', icon: <BootstrapBrandIcon size={22} /> },
  { name: 'MySQL', icon: <MysqlBrandIcon size={24} /> },
  { name: 'Docker', icon: <DockerBrandIcon size={24} /> },
  { name: 'AWS EC2', icon: <AwsBrandIcon size={24} /> },
];

const TechMarquee = () => {
  const repeated = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <div className="marquee-bar" aria-label="Technology stack marquee">
      <div className="marquee-track">
        {repeated.map((tech, idx) => (
          <div key={`${tech.name}-${idx}`} className="marquee-item">
            {tech.icon}
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
