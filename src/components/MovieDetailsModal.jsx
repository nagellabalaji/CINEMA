import React, { useState, useEffect } from 'react';
import { StorageManager } from '../services/storage';

export function MovieDetailsModal({ details, isOpen, onClose, isSaved, onToggleWatchlist, showToast }) {
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    if (details && details.imdbID) {
      const ratedObj = StorageManager.getUserRating(details.imdbID);
      setUserRating(ratedObj ? ratedObj.rating : 0);
    }
  }, [details]);

  if (!isOpen || !details) return null;

  const posterUrl = (details.Poster && details.Poster !== 'N/A')
    ? details.Poster
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80';

  const handleStarClick = (star) => {
    setUserRating(star);
    StorageManager.saveUserRating(details.imdbID, star);
    showToast(`Rated "${details.Title}" ${star}/5 Stars! ⭐`, '⭐');
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target.classList.contains('modal-overlay') && onClose()}>
      <div className="modal-card">
        <button className="modal-close-btn" onClick={onClose}>✕</button>
        <div className="modal-body">
          <div>
            <img className="modal-poster-img" src={posterUrl} alt={details.Title} />
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                className={`btn ${isSaved ? 'btn-secondary' : 'btn-primary'}`}
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => onToggleWatchlist(details)}
              >
                {isSaved ? '♥ Saved in Favorites' : '♡ Add to Favorites'}
              </button>
            </div>

            <div style={{ marginTop: '20px', background: 'rgba(139, 92, 246, 0.15)', border: '1px solid rgba(139, 92, 246, 0.3)', padding: '14px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#c084fc', marginBottom: '6px' }}>YOUR CINEVERSE RATING</div>
              <div style={{ fontSize: '1.5rem', cursor: 'pointer', color: 'var(--accent-amber)' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} onClick={() => handleStarClick(star)}>
                    {star <= userRating ? '★' : '☆'}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="modal-title">{details.Title}</h2>
            
            <div className="modal-tags">
              <span className="modal-tag" style={{ background: 'rgba(245, 158, 11, 0.2)', color: 'var(--accent-amber)', borderColor: 'rgba(245, 158, 11, 0.4)' }}>
                ★ IMDb {details.imdbRating || '8.5'}
              </span>
              <span className="modal-tag">{details.Year}</span>
              <span className="modal-tag">{details.Rated || 'PG-13'}</span>
              <span className="modal-tag">{details.Runtime || '120 min'}</span>
            </div>

            <p className="modal-plot">{details.Plot || 'No plot summary available for this film.'}</p>

            <div className="modal-info-grid">
              <div className="info-item">
                <div className="info-label">Genre</div>
                <div className="info-value">{details.Genre || 'N/A'}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Director</div>
                <div className="info-value">{details.Director || 'N/A'}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Cast</div>
                <div className="info-value">{details.Actors || 'N/A'}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Box Office</div>
                <div className="info-value">{details.BoxOffice || 'N/A'}</div>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🎬</span> Official Trailer
              </h4>
              <div className="trailer-container">
                <iframe 
                  src={`https://www.youtube-nocookie.com/embed/${details.youtubeId || 'YoHD9XEInc0'}?autoplay=0&rel=0`} 
                  title="Movie Trailer" 
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
