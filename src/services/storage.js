/**
 * StorageManager - LocalStorage Service for CINEMORA React
 */

const STORAGE_KEYS = {
  TMDB_API_KEY: 'cinemora_tmdb_apikey',
  OMDB_API_KEY: 'cinemora_omdb_apikey',
  WATCHLIST: 'cinemora_watchlist',
  RECENTLY_VIEWED: 'cinemora_recently_viewed',
  CONTINUE_WATCHING: 'cinemora_continue_watching',
  USER_RATINGS: 'cinemora_user_ratings'
};

export const StorageManager = {
  DEFAULT_OMDB_KEY: import.meta.env.VITE_OMDB_API_KEY || 'ff024c8',

  getApiKey() {
    return this.getOmdbApiKey();
  },

  setApiKey(key) {
    this.setOmdbApiKey(key);
  },

  getTmdbApiKey() {
    return localStorage.getItem(STORAGE_KEYS.TMDB_API_KEY) || import.meta.env.VITE_TMDB_API_KEY || '';
  },

  setTmdbApiKey(key) {
    if (!key || !key.trim()) {
      localStorage.removeItem(STORAGE_KEYS.TMDB_API_KEY);
    } else {
      localStorage.setItem(STORAGE_KEYS.TMDB_API_KEY, key.trim());
    }
  },

  getOmdbApiKey() {
    const key = localStorage.getItem(STORAGE_KEYS.OMDB_API_KEY);
    return (key && key.trim()) ? key.trim() : this.DEFAULT_OMDB_KEY;
  },

  setOmdbApiKey(key) {
    if (!key || !key.trim()) {
      localStorage.removeItem(STORAGE_KEYS.OMDB_API_KEY);
    } else {
      localStorage.setItem(STORAGE_KEYS.OMDB_API_KEY, key.trim());
    }
  },

  getWatchlist() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addToWatchlist(movie) {
    const list = this.getWatchlist();
    const idx = list.findIndex(m => m.id === movie.id || m.imdbID === movie.imdbID);
    const item = { ...movie, savedAt: new Date().toISOString() };
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.unshift(item);
    }
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(list));
    return list;
  },

  removeFromWatchlist(movieId) {
    const list = this.getWatchlist();
    const updated = list.filter(m => (m.id !== movieId && m.imdbID !== movieId));
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
    return updated;
  },

  isInWatchlist(movieId) {
    const list = this.getWatchlist();
    return list.some(m => m.id === movieId || m.imdbID === movieId);
  },

  getRecentlyViewed() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecentlyViewed(movie) {
    if (!movie) return;
    let list = this.getRecentlyViewed();
    list = list.filter(m => (m.id !== movie.id && m.imdbID !== movie.imdbID));
    list.unshift({ ...movie, viewedAt: new Date().toISOString() });
    if (list.length > 12) list = list.slice(0, 12);
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(list));
    return list;
  },

  saveUserRating(movieId, rating) {
    try {
      const ratings = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_RATINGS) || '{}');
      ratings[movieId] = { rating, updatedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEYS.USER_RATINGS, JSON.stringify(ratings));
      return ratings[movieId];
    } catch (e) {
      return null;
    }
  },

  getUserRating(movieId) {
    try {
      const ratings = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_RATINGS) || '{}');
      return ratings[movieId] || null;
    } catch (e) {
      return null;
    }
  }
};
