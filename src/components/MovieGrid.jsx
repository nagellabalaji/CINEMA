import React from 'react';
import { MovieCard } from './MovieCard';

export function MovieGrid({
  movies,
  isLoading,
  gridTitle,
  resultsCount,
  totalResults,
  isSavedCheckFn,
  onOpenDetails,
  onToggleWatchlist,
  onLoadMore,
  hasMore
}) {
  return (
    <main>
      <div className="section-header" style={{ marginTop: '20px' }}>
        <h3 className="section-title">
          <span className="title-icon">🍿</span> {gridTitle}
        </h3>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isLoading ? 'Searching...' : `Showing ${resultsCount} of ${totalResults}`}
        </span>
      </div>

      <div className="movies-grid">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton-card"></div>
          ))
        ) : movies && movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              isSaved={isSavedCheckFn(movie.imdbID)}
              onOpenDetails={onOpenDetails}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🍿</div>
            <h3 className="empty-title">No Movies Found</h3>
            <p className="empty-desc">Try adjusting your search query or picking a different mood!</p>
          </div>
        )}
      </div>

      {!isLoading && hasMore && (
        <div className="pagination-container">
          <button className="btn btn-secondary" onClick={onLoadMore}>
            <span>Load More Discoveries</span>
          </button>
        </div>
      )}
    </main>
  );
}
