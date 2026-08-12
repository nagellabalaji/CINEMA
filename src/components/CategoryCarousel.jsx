import React, { useRef } from 'react';
import { MovieCard } from './MovieCard';

export function CategoryCarousel({ title, icon, movies, isSavedCheckFn, onOpenDetails, onToggleWatchlist, id }) {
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
          <span className="title-icon">{icon}</span> {title}
        </h3>
        <div className="carousel-controls">
          <button className="carousel-btn prev-btn" onClick={() => handleScroll('prev')}>‹</button>
          <button className="carousel-btn next-btn" onClick={() => handleScroll('next')}>›</button>
        </div>
      </div>
      <div className="carousel-track" ref={trackRef}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isSaved={isSavedCheckFn(movie.imdbID)}
            onOpenDetails={onOpenDetails}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  );
}
