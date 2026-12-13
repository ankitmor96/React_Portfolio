import React from 'react';
import NeuralCanvas from './NeuralCanvas';

/**
 * Full-portfolio animated ambient background (interactive constellation + drifting orbs + dot-grid).
 */
const BackgroundAmbient = ({ accentRgb, theme }) => {
  return (
    <div className="ambient-backdrop-layer" aria-hidden="true">
      <div className="ambient-dot-grid" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <NeuralCanvas accentRgb={accentRgb} theme={theme} />
    </div>
  );
};

export default BackgroundAmbient;
