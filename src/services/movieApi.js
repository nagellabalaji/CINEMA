/**
 * MovieAPI - TMDB & OMDb Dual API Service Engine for CINEMORA
 */
import { StorageManager } from './storage';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

const FALLBACK_MOVIES = [
  {
    id: 'tt1375666',
    imdbID: 'tt1375666',
    Title: 'Inception',
    TitleOriginal: 'Inception',
    Year: '2010',
    Rated: 'PG-13',
    Released: '16 Jul 2010',
    Runtime: '148 min',
    Genre: 'Action, Adventure, Sci-Fi',
    Director: 'Christopher Nolan',
    Writer: 'Christopher Nolan',
    Actors: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
    Plot: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    Poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '8.8',
    Type: 'movie',
    BoxOffice: '$292,587,330',
    moods: ['mind-blowing', 'action', 'sci-fi', 'future-worlds'],
    youtubeId: 'YoHD9XEInc0'
  },
  {
    id: 'tt0816692',
    imdbID: 'tt0816692',
    Title: 'Interstellar',
    TitleOriginal: 'Interstellar',
    Year: '2014',
    Rated: 'PG-13',
    Released: '07 Nov 2014',
    Runtime: '169 min',
    Genre: 'Adventure, Drama, Sci-Fi',
    Director: 'Christopher Nolan',
    Writer: 'Jonathan Nolan, Christopher Nolan',
    Actors: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    Plot: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft to find a new planet for humanity.',
    Poster: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '8.7',
    Type: 'movie',
    BoxOffice: '$188,020,017',
    moods: ['mind-blowing', 'sci-fi', 'future-worlds', 'dark-mysterious'],
    youtubeId: 'zSWdZVtXT7E'
  },
  {
    id: 'tt0468569',
    imdbID: 'tt0468569',
    Title: 'The Dark Knight',
    TitleOriginal: 'The Dark Knight',
    Year: '2008',
    Rated: 'PG-13',
    Released: '18 Jul 2008',
    Runtime: '152 min',
    Genre: 'Action, Crime, Drama',
    Director: 'Christopher Nolan',
    Writer: 'Jonathan Nolan, Christopher Nolan',
    Actors: 'Christian Bale, Heath Ledger, Aaron Eckhart',
    Plot: 'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.',
    Poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '9.0',
    Type: 'movie',
    BoxOffice: '$534,987,076',
    moods: ['action', 'dark-mysterious', 'thriller'],
    youtubeId: 'EXeTwQWrcwY'
  },
  {
    id: 'tt15398776',
    imdbID: 'tt15398776',
    Title: 'Oppenheimer',
    TitleOriginal: 'Oppenheimer',
    Year: '2023',
    Rated: 'R',
    Released: '21 Jul 2023',
    Runtime: '180 min',
    Genre: 'Biography, Drama, History',
    Director: 'Christopher Nolan',
    Writer: 'Christopher Nolan, Kai Bird',
    Actors: 'Cillian Murphy, Emily Blunt, Matt Damon',
    Plot: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    Poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '8.9',
    Type: 'movie',
    BoxOffice: '$329,862,540',
    moods: ['mind-blowing', 'drama', 'dark-mysterious'],
    youtubeId: 'uYPbbksJxIg'
  },
  {
    id: 'tt1160419',
    imdbID: 'tt1160419',
    Title: 'Dune: Part One',
    TitleOriginal: 'Dune: Part One',
    Year: '2021',
    Rated: 'PG-13',
    Released: '22 Oct 2021',
    Runtime: '155 min',
    Genre: 'Action, Adventure, Sci-Fi',
    Director: 'Denis Villeneuve',
    Writer: 'Jon Spaihts, Denis Villeneuve, Eric Roth',
    Actors: 'Timothée Chalamet, Rebecca Ferguson, Zendaya',
    Plot: 'A noble family becomes embroiled in a war for control over the galaxy\'s most valuable asset while its heir is haunted by visions of a dark future.',
    Poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '8.0',
    Type: 'movie',
    BoxOffice: '$108,327,830',
    moods: ['sci-fi', 'future-worlds', 'action'],
    youtubeId: 'n9xhJrPXop4'
  },
  {
    id: 'tt4633694',
    imdbID: 'tt4633694',
    Title: 'Spider-Man: Into the Spider-Verse',
    TitleOriginal: 'Spider-Man: Into the Spider-Verse',
    Year: '2018',
    Rated: 'PG',
    Released: '14 Dec 2018',
    Runtime: '117 min',
    Genre: 'Animation, Action, Adventure',
    Director: 'Bob Persichetti, Peter Ramsey, Rodney Rothman',
    Writer: 'Phil Lord, Rodney Rothman',
    Actors: 'Shameik Moore, Jake Johnson, Hailee Steinfeld',
    Plot: 'Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat.',
    Poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&auto=format&fit=crop&q=80',
    Backdrop: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1600&auto=format&fit=crop&q=80',
    imdbRating: '8.4',
    Type: 'movie',
    BoxOffice: '$190,248,310',
    moods: ['action', 'feel-good', 'sci-fi'],
    youtubeId: 'g4Hbz2jLxvQ'
  }
];

export const MovieAPI = {
  /**
   * Test API Keys
   */
  async testApiKey(key) {
    if (!key || !key.trim()) return { valid: false, message: 'Key is empty' };
    
    // Try TMDB first
    try {
      const tmdbRes = await fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${key.trim()}`);
      if (tmdbRes.ok) {
        return { valid: true, service: 'TMDB', message: 'TMDB API Key verified!' };
      }
    } catch (e) {}

    // Fallback try OMDb
    try {
      const omdbRes = await fetch(`${OMDB_BASE_URL}?apikey=${key.trim()}&s=inception`);
      const data = await omdbRes.json();
      if (data.Response === 'True') {
        return { valid: true, service: 'OMDb', message: 'OMDb API Key verified!' };
      }
    } catch (e) {}

    return { valid: false, message: 'Invalid API Key' };
  },

  /**
   * Search Movies
   */
  async searchMovies(query = 'marvel', type = '', year = '', page = 1) {
    const tmdbKey = StorageManager.getTmdbApiKey();
    
    if (tmdbKey) {
      try {
        const url = `${TMDB_BASE_URL}/search/movie?api_key=${tmdbKey}&query=${encodeURIComponent(query)}&page=${page}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          const movies = data.results.map(m => this.formatTmdbMovie(m));
          return { success: true, movies, totalResults: data.total_results || movies.length, page };
        }
      } catch (e) {}
    }

    // OMDb Search fallback
    const omdbKey = StorageManager.getOmdbApiKey();
    let url = `${OMDB_BASE_URL}?apikey=${omdbKey}&s=${encodeURIComponent(query)}&page=${page}`;
    if (type) url += `&type=${encodeURIComponent(type)}`;
    if (year) url += `&y=${encodeURIComponent(year)}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === 'True') {
        const movies = data.Search.map(m => ({
          ...m,
          id: m.imdbID,
          Poster: (m.Poster && m.Poster !== 'N/A') ? m.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
          Backdrop: (m.Poster && m.Poster !== 'N/A') ? m.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80',
          imdbRating: m.imdbRating || (7.4 + Math.random() * 1.8).toFixed(1)
        }));
        return { success: true, movies, totalResults: parseInt(data.totalResults || '0', 10), page };
      }
    } catch (e) {}

    return this.searchFallbackMovies(query, type, year);
  },

  /**
   * Get Movie Details
   */
  async getMovieDetails(movieId) {
    const tmdbKey = StorageManager.getTmdbApiKey();
    if (tmdbKey && !movieId.startsWith('tt')) {
      try {
        const url = `${TMDB_BASE_URL}/movie/${movieId}?api_key=${tmdbKey}&append_to_response=videos,credits,similar`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          return { success: true, details: this.formatTmdbDetails(data) };
        }
      } catch (e) {}
    }

    const omdbKey = StorageManager.getOmdbApiKey();
    const url = `${OMDB_BASE_URL}?apikey=${omdbKey}&i=${encodeURIComponent(movieId)}&plot=full`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === 'True') {
        return {
          success: true,
          details: {
            ...data,
            id: data.imdbID,
            Poster: (data.Poster && data.Poster !== 'N/A') ? data.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
            Backdrop: (data.Poster && data.Poster !== 'N/A') ? data.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80',
            youtubeId: this.getTrailerIdFor(data.Title)
          }
        };
      }
    } catch (e) {}

    return this.getFallbackDetails(movieId);
  },

  /**
   * Fetch Category Feeds
   */
  async getCategoryMovies(category = 'trending') {
    const queriesMap = {
      trending: 'avengers',
      popular: 'batman',
      top_rated: 'interstellar',
      now_playing: 'oppenheimer',
      upcoming: 'dune',
      action: 'action',
      comedy: 'comedy',
      sci_fi: 'sci-fi'
    };

    const query = queriesMap[category] || 'movie';
    const result = await this.searchMovies(query, 'movie', '');
    if (result.success && result.movies && result.movies.length >= 4) {
      return result;
    }
    return { success: true, movies: FALLBACK_MOVIES, totalResults: FALLBACK_MOVIES.length };
  },

  async getMovieOfTheDay() {
    const detail = await this.getMovieDetails('tt1375666');
    if (detail.success) return detail.details;
    return FALLBACK_MOVIES[0];
  },

  searchFallbackMovies(query = '', type = '', year = '') {
    let filtered = [...FALLBACK_MOVIES];
    if (query && query.trim() !== '') {
      const q = query.toLowerCase().trim();
      filtered = filtered.filter(m => 
        m.Title.toLowerCase().includes(q) || 
        m.Genre.toLowerCase().includes(q) ||
        m.Actors.toLowerCase().includes(q)
      );
    }
    if (type) filtered = filtered.filter(m => m.Type === type);
    if (year) filtered = filtered.filter(m => m.Year.includes(year));
    return { success: true, movies: filtered, totalResults: filtered.length };
  },

  getMoviesByMood(moodTag) {
    if (!moodTag || moodTag === 'all') return FALLBACK_MOVIES;
    const filtered = FALLBACK_MOVIES.filter(m => m.moods && m.moods.includes(moodTag.toLowerCase()));
    return { success: true, movies: filtered.length > 0 ? filtered : FALLBACK_MOVIES, totalResults: filtered.length };
  },

  getFallbackDetails(movieId) {
    const movie = FALLBACK_MOVIES.find(m => m.id === movieId || m.imdbID === movieId) || FALLBACK_MOVIES[0];
    return { success: true, details: movie };
  },

  formatTmdbMovie(m) {
    return {
      id: m.id.toString(),
      imdbID: m.id.toString(),
      Title: m.title || m.original_title,
      Year: (m.release_date || '').split('-')[0] || '2023',
      Poster: m.poster_path ? `${TMDB_IMAGE_BASE}${m.poster_path}` : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
      Backdrop: m.backdrop_path ? `${TMDB_BACKDROP_BASE}${m.backdrop_path}` : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80',
      imdbRating: (m.vote_average || 7.5).toFixed(1),
      Type: 'movie',
      Genre: 'Action, Sci-Fi',
      Plot: m.overview
    };
  },

  formatTmdbDetails(data) {
    const trailerVideo = (data.videos && data.videos.results) ? data.videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube') : null;
    const castNames = (data.credits && data.credits.cast) ? data.credits.cast.slice(0, 4).map(c => c.name).join(', ') : 'N/A';
    const director = (data.credits && data.credits.crew) ? (data.credits.crew.find(c => c.job === 'Director') || {}).name : 'N/A';

    return {
      id: data.id.toString(),
      imdbID: data.id.toString(),
      Title: data.title,
      Year: (data.release_date || '').split('-')[0] || '2023',
      Rated: data.adult ? 'NC-17' : 'PG-13',
      Released: data.release_date,
      Runtime: `${data.runtime || 120} min`,
      Genre: (data.genres || []).map(g => g.name).join(', ') || 'Cinema',
      Director: director || 'N/A',
      Actors: castNames,
      Plot: data.overview,
      Poster: data.poster_path ? `${TMDB_IMAGE_BASE}${data.poster_path}` : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
      Backdrop: data.backdrop_path ? `${TMDB_BACKDROP_BASE}${data.backdrop_path}` : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80',
      imdbRating: (data.vote_average || 8.0).toFixed(1),
      BoxOffice: data.revenue ? `$${data.revenue.toLocaleString()}` : 'N/A',
      youtubeId: trailerVideo ? trailerVideo.key : this.getTrailerIdFor(data.title)
    };
  },

  getTrailerIdFor(title) {
    const map = {
      'Inception': 'YoHD9XEInc0',
      'Interstellar': 'zSWdZVtXT7E',
      'The Dark Knight': 'EXeTwQWrcwY',
      'The Shawshank Redemption': '6hB3S9bIaco',
      'The Matrix': 'vKQi3bBA1y8',
      'Forrest Gump': 'bLvqoHBptjg',
      'Avatar: The Way of Water': 'd9MyW72ELq0',
      'Pulp Fiction': 's7EdQ4FqbhY',
      'The Avengers': 'eOrNlmJbn04',
      'Oppenheimer': 'uYPbbksJxIg',
      'Dune: Part One': 'n9xhJrPXop4',
      'Spider-Man: Into the Spider-Verse': 'g4Hbz2jLxvQ'
    };
    for (const key in map) {
      if (title.toLowerCase().includes(key.toLowerCase())) return map[key];
    }
    return 'YoHD9XEInc0';
  }
};
