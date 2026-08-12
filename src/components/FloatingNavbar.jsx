import React from 'react';

export function FloatingNavbar({ 
  watchlistCount, 
  activeTab, 
  onSelectTab, 
  onOpenSearch, 
  onOpenApiKeyModal 
}) {
  return (
    <header className="navbar">
      <a href="#" className="brand" onClick={() => onSelectTab('home')}>
        <div className="brand-icon">🎬</div>
        <div>
          <h1 className="brand-name">CINEMORA</h1>
          <div className="brand-tagline">Cinema Universe</div>
        </div>
      </a>

      <ul className="nav-menu">
        <li>
          <a className={`nav-link ${activeTab === 'home' ? 'active' : ''}`} onClick={() => onSelectTab('home')}>
            Home
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => onSelectTab('discover')}>
            Discover
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeTab === 'trending' ? 'active' : ''}`} onClick={() => onSelectTab('trending')}>
            Trending
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeTab === 'cinema' ? 'active' : ''}`} onClick={() => onSelectTab('cinema')}>
            My Cinema
          </a>
        </li>
      </ul>

      <div className="nav-actions">
        <button className="btn btn-secondary" onClick={onOpenSearch} title="Search Movie Universe">
          <span>🔍</span> <span>Search</span>
        </button>
        <button className="btn btn-glow" onClick={onOpenApiKeyModal} title="Configure API Keys">
          <span>🔑</span> <span>API Key</span>
        </button>
        <button className="btn btn-primary" onClick={() => onSelectTab('cinema')}>
          <span>💖</span> <span>Watchlist</span>
          <span className="badge-count">{watchlistCount}</span>
        </button>
      </div>
    </header>
  );
}
