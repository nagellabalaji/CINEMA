import React from 'react';

export function Navbar({ watchlistCount, onOpenWatchlist, onOpenApiKeyModal }) {
  return (
    <header className="navbar">
      <a href="#" className="brand">
        <div className="brand-icon">🎬</div>
        <div>
          <h1 className="brand-name">CineVerse</h1>
          <div className="brand-tagline">Cinematic Universe</div>
        </div>
      </a>

      <ul className="nav-menu">
        <li><a href="#" className="nav-link active">Home</a></li>
        <li><a href="#search-section" className="nav-link">Movies</a></li>
        <li><a href="#trending-section" className="nav-link">Trending</a></li>
        <li><a href="#top-rated-section" className="nav-link">Top Rated</a></li>
        <li><a href="#upcoming-section" className="nav-link">Upcoming</a></li>
      </ul>

      <div className="nav-actions">
        <button className="btn btn-glow" onClick={onOpenApiKeyModal} title="Configure API Key">
          <span>🔑</span> <span>API Key</span>
        </button>
        <button className="btn btn-secondary" onClick={onOpenWatchlist}>
          <span>💖</span> <span>Favorites</span>
          <span className="badge-count">{watchlistCount}</span>
        </button>
      </div>
    </header>
  );
}
