'use client';
import React, { useEffect, useRef } from 'react';

/** A soft glow that follows the pointer or finger. Draws only while it is moving. */
const Cursor = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const draw = () => {
      const factor = still.matches ? 1 : 0.15;
      current.x += (target.x - current.x) * factor;
      current.y += (target.y - current.y) * factor;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${current.x}px, ${current.y}px) translate(-50%, -50%)`;
      }
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5;
      frame = moving ? requestAnimationFrame(draw) : 0;
    };

    const follow = (point) => {
      if (!point) return;
      target.x = point.clientX;
      target.y = point.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMouse = (e) => follow(e);
    const onTouch = (e) => follow(e.touches[0]);

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchstart', onTouch);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed left-0 top-0 h-[800px] w-[800px] md:h-[1500px] md:w-[1500px] pointer-events-none z-50 mix-blend-screen"
      style={{
        transform: 'translate(-50%, -50%)',
        background:
          'radial-gradient(circle at center, rgba(4, 0, 41, 0.9) 0%, rgba(3, 0, 31, 0.7) 20%, rgba(2, 0, 20, 0.5) 40%, rgba(1, 0, 10, 0.3) 60%, rgba(0, 0, 0, 0) 80%)',
        filter: 'blur(30px)',
        willChange: 'transform',
      }}
    />
  );
};

export default Cursor;
