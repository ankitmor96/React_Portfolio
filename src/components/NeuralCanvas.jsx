import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport floating particle dots animation across the entire portfolio.
 */
const NeuralCanvas = ({ accentRgb = '59, 130, 246', theme = 'dark' }) => {
  const canvasRef = useRef(null);
  const accentRef = useRef(accentRgb);
  const themeRef = useRef(theme);

  useEffect(() => {
    accentRef.current = accentRgb;
  }, [accentRgb]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let width = 0;
    let height = 0;
    const mouse = { x: -999, y: -999 };
    const particles = [];
    const COUNT = 84;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < COUNT; i += 1) {
      const depth = i % 3 === 0 ? 0.55 : i % 3 === 1 ? 0.85 : 1.15;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28 * depth,
        vy: -(Math.random() * 0.34 + 0.12) * depth,
        r: (Math.random() * 1.4 + 0.9) * depth,
        baseAlpha: 0.28 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2,
        glow: i % 5 === 0,
      });
    }

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const rgb = accentRef.current;
      const isDark = themeRef.current === 'dark';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Gentle cursor repel on nearby particles
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const push = ((110 - dist) / 110) * 0.55;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0022 + p.phase);
        const alpha = p.baseAlpha * twinkle * (isDark ? 1 : 0.85);

        if (p.glow) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-canvas-global" aria-hidden="true" />;
};

export default NeuralCanvas;
