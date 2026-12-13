import React, { useRef } from 'react';

/**
 * Interactive card wrapper that tracks pointer position for a smooth radial spotlight & border highlight.
 */
const SpotlightCard = ({
  as = 'div',
  className = '',
  style,
  children,
  spotlightColor = 'var(--accent-soft)',
  ...rest
}) => {
  const cardRef = useRef(null);
  const Tag = as;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <Tag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      style={{ '--spotlight-color': spotlightColor, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default SpotlightCard;
