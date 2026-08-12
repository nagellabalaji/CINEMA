import React, { useRef } from 'react';
import { MovieCard3D } from './MovieCard3D';

export function MovieCarousel3D({ title, icon, movies, isSavedCheckFn, onOpenDetails, onToggleWatchlist, id }) {
  const trackRef = useRef(null);

  const handleScroll = (direction) => {
    if (!trackRef.current) return;
    const scrollAmount = trackRef.current.clientWidth * 0.75;
    trackRef.current.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="category-section" id={id}>
      <div className="section-header">
        <h3 className="section-title">
          <span>{icon}</span> {title}
        </h3>
        <div className="carousel-controls">
          <button className="carousel-btn" onClick={() => handleScroll('prev')}>‹</button>
          <button className="carousel-btn" onClick={() => handleScroll('next')}>›</button>
        </div>
      </div>
      <div className="carousel-track" ref={trackRef}>
        {movies.map((movie) => {
          const movieId = movie.id || movie.imdbID;
          return (
            <MovieCard3D
              key={movieId}
              movie={movie}
              isSaved={isSavedCheckFn(movieId)}
              onOpenDetails={onOpenDetails}
              onToggleWatchlist={onToggleWatchlist}
            />
          );
        })}
      </div>
    </section>
  );
}
