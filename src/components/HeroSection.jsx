import React from 'react';

export function HeroSection({ movie, onOpenDetails }) {
  if (!movie) return null;

  const posterUrl = (movie.Poster && movie.Poster !== 'N/A')
    ? movie.Poster
    : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80';

  return (
    <section 
      className="hero-section" 
      id="hero-section"
      style={{ backgroundImage: `url('${posterUrl}')` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">✨ Featured • Movie of the Day</div>
        <h2 className="hero-title">{movie.Title}</h2>
        <div className="hero-meta">
          <span className="rating-chip">★ IMDb {movie.imdbRating || '8.8'}</span>
          <span>{movie.Year || '2023'}</span>
          <span>{movie.Rated || 'PG-13'}</span>
          <span>{movie.Runtime || '148 min'}</span>
          <span>{movie.Genre || 'Action • Sci-Fi'}</span>
        </div>
        <p className="hero-desc">{movie.Plot || 'Discover cinema masterpieces on CineVerse.'}</p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => onOpenDetails(movie.imdbID)}>
            <span>🎬 View Details</span>
          </button>
          <button className="btn btn-glow" onClick={() => onOpenDetails(movie.imdbID)}>
            <span>▶ Watch Trailer</span>
          </button>
        </div>
      </div>
    </section>
  );
}
