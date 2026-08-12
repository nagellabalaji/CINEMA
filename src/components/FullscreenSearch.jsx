import React, { useState, useEffect } from 'react';
import { MovieAPI } from '../services/movieApi';
import { MovieCard3D } from './MovieCard3D';

export function FullscreenSearch({ isOpen, onClose, isSavedCheckFn, onOpenDetails, onToggleWatchlist }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIsLoading(true);
      const res = await MovieAPI.searchMovies(query);
      setIsLoading(false);
      if (res.success && res.movies) {
        setResults(res.movies);
      } else {
        setResults([]);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className={`search-overlay ${isOpen ? 'active' : ''}`}>
      <div className="search-overlay-header">
        <h2 className="search-overlay-title">SEARCH THE MOVIE UNIVERSE</h2>
        <button className="modal-close-btn" style={{ position: 'relative', top: 0, right: 0 }} onClick={onClose}>✕</button>
      </div>

      <input 
        type="text" 
        className="search-large-input" 
        placeholder="Type any movie title, actor, director, or franchise..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />

      <div style={{ flexGrow: 1, overflowY: 'auto' }}>
        {isLoading ? (
          <div className="movies-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton-card"></div>
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="movies-grid">
            {results.map((movie) => {
              const movieId = movie.id || movie.imdbID;
              return (
                <MovieCard3D
                  key={movieId}
                  movie={movie}
                  isSaved={isSavedCheckFn(movieId)}
                  onOpenDetails={(id) => {
                    onClose();
                    onOpenDetails(id);
                  }}
                  onToggleWatchlist={onToggleWatchlist}
                />
              );
            })}
          </div>
        ) : query.trim() ? (
          <div className="empty-state">
            <div className="empty-icon">🍿</div>
            <h3 className="empty-title">No Movies Found</h3>
            <p className="empty-desc">Try searching for "Oppenheimer", "Dune", "Batman", or "Avengers".</p>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>Explore Thousands of Films in CINEMORA</p>
            <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>Start typing above to see instant dynamic cinema search results.</p>
          </div>
        )}
      </div>
    </div>
  );
}
