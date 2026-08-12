import React from 'react';

export function FavoritesDrawer({ isOpen, onClose, watchlist, onRemoveItem, onSelectMovie }) {
  if (!isOpen) return null;

  return (
    <div className={`drawer-overlay ${isOpen ? 'active' : ''}`} onClick={(e) => e.target.classList.contains('drawer-overlay') && onClose()}>
      <div className="drawer">
        <div className="drawer-header">
          <h3 className="drawer-title">💖 Your Favorites</h3>
          <button className="modal-close-btn" style={{ position: 'relative', top: 0, right: 0 }} onClick={onClose}>✕</button>
        </div>

        <div className="drawer-list">
          {!watchlist || watchlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 10px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>💖</div>
              <p style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>Your Favorites List is empty.</p>
              <p style={{ fontSize: '0.85rem' }}>Click the heart icon on any movie to add it to your collection!</p>
            </div>
          ) : (
            watchlist.map((item) => {
              const posterUrl = (item.Poster && item.Poster !== 'N/A')
                ? item.Poster
                : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80';

              return (
                <div key={item.imdbID} className="drawer-item" onClick={() => onSelectMovie(item.imdbID)}>
                  <img className="drawer-item-img" src={posterUrl} alt={item.Title} />
                  <div className="drawer-item-info">
                    <div className="drawer-item-title">{item.Title}</div>
                    <div className="drawer-item-meta">{item.Year} • ★ {item.imdbRating || '8.5'}</div>
                  </div>
                  <button 
                    className="drawer-remove-btn" 
                    title="Remove"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem(item.imdbID);
                    }}
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
