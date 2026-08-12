import React from 'react';

export function SearchBar({
  searchQuery,
  onSearchChange,
  onSearchClear,
  onSearchSubmit,
  filterType,
  onTypeChange,
  filterYear,
  onYearChange,
  filterGenre,
  onGenreChange,
  filterSort,
  onSortChange,
  activeVibe,
  onVibeChange
}) {
  const vibes = [
    { id: 'all', label: '✨ All Discoveries' },
    { id: 'mind-blowing', label: '⚡ Mind-Blowing' },
    { id: 'feel-good', label: '🍿 Feel-Good' },
    { id: 'action', label: '🔥 Action Packed' },
    { id: 'romance', label: '💖 Romantic' },
    { id: 'spooky', label: '👻 Spooky Thrills' },
    { id: 'sci-fi', label: '🚀 Sci-Fi' },
    { id: 'drama', label: '🎭 Emotional' }
  ];

  return (
    <section className="search-filter-container" id="search-section">
      <div className="search-bar-wrapper">
        <span className="search-icon">🔍</span>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search films, actors, directors, franchises..." 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
          autoComplete="off" 
        />
        {searchQuery.length > 0 && (
          <button className="search-clear-btn" style={{ display: 'block' }} onClick={onSearchClear} title="Clear search">
            ✕
          </button>
        )}
      </div>

      <div className="filters-wrapper">
        <select className="filter-select" value={filterType} onChange={(e) => onTypeChange(e.target.value)}>
          <option value="">All Types</option>
          <option value="movie">Movies Only</option>
          <option value="series">TV Series</option>
        </select>

        <select className="filter-select" value={filterYear} onChange={(e) => onYearChange(e.target.value)}>
          <option value="">Any Release Year</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
          <option value="2020">2020s</option>
          <option value="2010">2010s</option>
          <option value="2000">2000s</option>
          <option value="1990">90s Classics</option>
        </select>

        <select className="filter-select" value={filterGenre} onChange={(e) => onGenreChange(e.target.value)}>
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Drama">Drama</option>
          <option value="Comedy">Comedy</option>
          <option value="Horror">Horror</option>
          <option value="Romance">Romance</option>
          <option value="Animation">Animation</option>
        </select>

        <select className="filter-select" value={filterSort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="popular">Sort: Popular</option>
          <option value="rating">Sort: Highest Rating</option>
          <option value="latest">Sort: Newest</option>
          <option value="oldest">Sort: Oldest</option>
        </select>

        <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={onSearchSubmit}>
          <span>Search CineVerse</span>
        </button>
      </div>

      <div className="vibe-chips-container">
        {vibes.map(v => (
          <button 
            key={v.id} 
            className={`vibe-chip ${activeVibe === v.id ? 'active' : ''}`}
            onClick={() => onVibeChange(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
    </section>
  );
}
