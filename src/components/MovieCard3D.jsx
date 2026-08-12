import React from 'react';

export function MovieCard3D({ movie, isSaved, onOpenDetails, onToggleWatchlist }) {
  const posterUrl = (movie.Poster && movie.Poster !== 'N/A')
    ? movie.Poster
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80';

  const movieId = movie.id || movie.imdbID;
  const ratingDisplay = movie.imdbRating ? movie.imdbRating : '8.5';
  const typeLabel = movie.Type ? movie.Type.toUpperCase() : 'MOVIE';

  return (
    <div className="movie-card" onClick={() => onOpenDetails(movieId)}>
      <div className="card-poster-wrapper">
        <img className="card-poster" src={posterUrl} alt={movie.Title} loading="lazy" />
        <button 
          className={`card-save-btn ${isSaved ? 'saved' : ''}`}
          title={isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(movie);
          }}
        >
          {isSaved ? '♥' : '♡'}
        </button>
        <div className="card-rating-badge">★ {ratingDisplay}</div>
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span className="card-type-tag">{typeLabel}</span>
          <span>•</span>
          <span>{movie.Year}</span>
        </div>
        <h3 className="card-title">{movie.Title}</h3>
        <p className="card-genre-text">{movie.Genre ? movie.Genre : 'Cinematic Experience'}</p>
      </div>
    </div>
  );
}
