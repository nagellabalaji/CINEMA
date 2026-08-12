import React from 'react';
import { StorageManager } from '../services/storage';
import { MovieCard3D } from './MovieCard3D';

export function ProfileView({ watchlist, isSavedCheckFn, onOpenDetails, onToggleWatchlist }) {
  const recentlyViewed = StorageManager.getRecentlyViewed();

  return (
    <section className="profile-dashboard" id="profile-section">
      <div className="profile-header">
        <div className="profile-avatar">🍿</div>
        <div>
          <h2 style={{ fontFamily: 'Outfit', fontSize: '2rem', fontWeight: 900 }}>MY CINEMA PROFILE</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Personalized Watch History & Cinema Statistics</p>
        </div>
      </div>

      <div className="profile-stats-grid" style={{ marginBottom: '40px' }}>
        <div className="stat-card">
          <div className="stat-number">{watchlist.length}</div>
          <div className="stat-label">Watchlist Saved</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{recentlyViewed.length}</div>
          <div className="stat-label">Recently Viewed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">Sci-Fi & Action</div>
          <div className="stat-label">Favorite Genres</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">★ 8.8</div>
          <div className="stat-label">Average Movie Score</div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 className="section-title" style={{ marginBottom: '20px' }}>
          <span>💖</span> My Watchlist Collection ({watchlist.length})
        </h3>
        {watchlist.length === 0 ? (
          <div className="empty-state" style={{ padding: '40px' }}>
            <p style={{ color: 'var(--text-muted)' }}>No movies saved to watchlist yet. Click the heart icon on any movie card to add it!</p>
          </div>
        ) : (
          <div className="movies-grid">
            {watchlist.map((movie) => {
              const movieId = movie.id || movie.imdbID;
              return (
                <MovieCard3D
                  key={movieId}
                  movie={movie}
                  isSaved={true}
                  onOpenDetails={onOpenDetails}
                  onToggleWatchlist={onToggleWatchlist}
                />
              );
            })}
          </div>
        )}
      </div>

      {recentlyViewed.length > 0 && (
        <div>
          <h3 className="section-title" style={{ marginBottom: '20px' }}>
            <span>🕒</span> Recently Viewed History
          </h3>
          <div className="movies-grid">
            {recentlyViewed.map((movie) => {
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
        </div>
      )}
    </section>
  );
}
