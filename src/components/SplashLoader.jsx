import React, { useEffect, useState } from 'react';

export function SplashLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="splash-overlay">
      <div className="splash-spotlight">
        <div style={{ fontSize: '3.5rem' }}>🎬</div>
      </div>
      <h1 className="splash-title">CINEMORA</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '8px' }}>
        FUTURISTIC CINEMA UNIVERSE
      </p>
    </div>
  );
}
