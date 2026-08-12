import React from 'react';

export function UniverseMoodExplorer({ activeMood, onSelectMood }) {
  const moods = [
    { id: 'all', icon: '✨', name: 'All Discoveries' },
    { id: 'feel-good', icon: '🍿', name: 'Feel-Good' },
    { id: 'dark-mysterious', icon: '🌙', name: 'Dark & Mysterious' },
    { id: 'future-worlds', icon: '🚀', name: 'Future Worlds' },
    { id: 'romance', icon: '❤️', name: 'Romance' },
    { id: 'spooky', icon: '👻', name: 'Horror Night' },
    { id: 'comedy', icon: '😂', name: 'Comedy' },
    { id: 'action', icon: '💥', name: 'Action Packed' },
    { id: 'mind-blowing', icon: '🧠', name: 'Mind Bending' }
  ];

  return (
    <section className="category-section" id="discover-section">
      <div className="section-header">
        <h3 className="section-title">
          <span>🌌</span> EXPLORE THE MOVIE UNIVERSE
        </h3>
      </div>
      <div className="mood-grid">
        {moods.map((m) => (
          <div 
            key={m.id}
            className={`mood-tile ${activeMood === m.id ? 'active' : ''}`}
            onClick={() => onSelectMood(m.id)}
          >
            <div className="mood-tile-icon">{m.icon}</div>
            <div className="mood-tile-name">{m.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
