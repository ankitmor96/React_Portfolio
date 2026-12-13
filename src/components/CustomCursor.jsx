import React, { useEffect, useRef, useState } from 'react';

/**
 * Custom desktop cursor matching a glowing cyan/blue center dot + smooth trailing outer ring.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncMedia = () => setEnabled(media.matches);
    syncMedia();
    media.addEventListener('change', syncMedia);
    return () => media.removeEventListener('change', syncMedia);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovered = false;
    let pressed = false;
    let animId;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, .clickable-pop-card, .spotlight-card';

    const updateStateClasses = () => {
      ring.classList.toggle('is-visible', visible);
      dot.classList.toggle('is-visible', visible);
      ring.classList.toggle('is-hover', hovered);
      dot.classList.toggle('is-hover', hovered);
      ring.classList.toggle('is-pressed', pressed);
      dot.classList.toggle('is-pressed', pressed);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const target = e.target;
      const nextHover = Boolean(target && target.closest && target.closest(interactiveSelector));
      if (nextHover !== hovered) {
        hovered = nextHover;
      }
      updateStateClasses();
    };

    const onMouseDown = () => {
      pressed = true;
      updateStateClasses();
    };

    const onMouseUp = () => {
      pressed = false;
      updateStateClasses();
    };

    const onMouseLeave = () => {
      visible = false;
      hovered = false;
      pressed = false;
      updateStateClasses();
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      animId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    animId = requestAnimationFrame(animateRing);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CustomCursor;
