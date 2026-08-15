import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e) => {
      if (
        e.target.tagName === 'BUTTON' ||
        e.target.tagName === 'A' ||
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.getAttribute('role') === 'button'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer Glowing Ring */}
      <div
        className={`fixed top-0 left-0 pointer-events-none rounded-full z-50 transition-transform duration-100 ease-out ${
          isHovered
            ? 'w-14 h-14 bg-amber-500/20 border-2 border-[#d4af37] scale-125'
            : isClicking
            ? 'w-8 h-8 bg-red-500/30 border border-[#d4af37] scale-90'
            : 'w-10 h-10 border border-[#d4af37]/60'
        }`}
        style={{
          transform: `translate3d(${position.x - (isHovered ? 28 : isClicking ? 16 : 20)}px, ${
            position.y - (isHovered ? 28 : isClicking ? 16 : 20)
          }px, 0)`,
          boxShadow: isHovered ? '0 0 25px rgba(212, 175, 55, 0.6)' : '0 0 10px rgba(212, 175, 55, 0.2)'
        }}
      />
      {/* Inner Glowing Core Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-[#d4af37] rounded-full pointer-events-none z-50 shadow-[0_0_10px_#d4af37]"
        style={{
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0)`
        }}
      />
    </>
  );
}
