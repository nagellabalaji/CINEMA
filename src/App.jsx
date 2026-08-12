import React, { useState, useEffect } from 'react';
import { SplashLoader } from './components/SplashLoader';
import { FloatingNavbar } from './components/FloatingNavbar';
import { HeroCinematic } from './components/HeroCinematic';
import { UniverseMoodExplorer } from './components/UniverseMoodExplorer';
import { MovieCarousel3D } from './components/MovieCarousel3D';
import { MovieGrid } from './components/MovieGrid';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { FullscreenSearch } from './components/FullscreenSearch';
import { ProfileView } from './components/ProfileView';
import { ApiKeyModal } from './components/ApiKeyModal';
import { Toast } from './components/Toast';

import { MovieAPI } from './services/movieApi';
import { StorageManager } from './services/storage';

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  // Hero & Category Data
  const [heroMovie, setHeroMovie] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [sciFiMovies, setSciFiMovies] = useState([]);

  // Grid / Search State
  const [gridMovies, setGridMovies] = useState([]);
  const [isLoadingGrid, setIsLoadingGrid] = useState(true);
  const [activeMood, setActiveMood] = useState('all');

  // Watchlist & Modals
  const [watchlist, setWatchlist] = useState(StorageManager.getWatchlist());
  const [selectedMovieDetail, setSelectedMovieDetail] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFullscreenSearchOpen, setIsFullscreenSearchOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  // Toast
  const [toast, setToast] = useState(null);
  const showToast = (message, icon = '✨') => {
    setToast({ message, icon });
    setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    loadHeroMovie();
    loadAllCategoryCarousels();
    loadDefaultGrid();
  }, []);

  const loadHeroMovie = async () => {
    const movie = await MovieAPI.getMovieOfTheDay();
    setHeroMovie(movie);
  };

  const loadAllCategoryCarousels = async () => {
    const trending = await MovieAPI.getCategoryMovies('trending');
    const popular = await MovieAPI.getCategoryMovies('popular');
    const topRated = await MovieAPI.getCategoryMovies('top_rated');
    const upcoming = await MovieAPI.getCategoryMovies('upcoming');
    const action = await MovieAPI.getCategoryMovies('action');
    const sciFi = await MovieAPI.getCategoryMovies('sci_fi');

    if (trending.success) setTrendingMovies(trending.movies);
    if (popular.success) setPopularMovies(popular.movies);
    if (topRated.success) setTopRatedMovies(topRated.movies);
    if (upcoming.success) setUpcomingMovies(upcoming.movies);
    if (action.success) setActionMovies(action.movies);
    if (sciFi.success) setSciFiMovies(sciFi.movies);
  };

  const loadDefaultGrid = async () => {
    setIsLoadingGrid(true);
    const res = await MovieAPI.searchMovies('marvel');
    setIsLoadingGrid(false);
    if (res.success && res.movies) {
      setGridMovies(res.movies);
    }
  };

  const handleSelectMood = (moodId) => {
    setActiveMood(moodId);
    setIsLoadingGrid(true);
    const res = MovieAPI.getMoviesByMood(moodId);
    setIsLoadingGrid(false);
    if (res.success && res.movies) {
      setGridMovies(res.movies);
    }
  };

  const handleOpenDetails = async (movieId) => {
    const res = await MovieAPI.getMovieDetails(movieId);
    if (res.success && res.details) {
      setSelectedMovieDetail(res.details);
      setIsDetailModalOpen(true);
      StorageManager.addRecentlyViewed(res.details);
    } else {
      showToast('Could not fetch movie details.', '❌');
    }
  };

  const handleToggleWatchlist = (movie) => {
    const movieId = movie.id || movie.imdbID;
    const isSaved = isSavedCheck(movieId);
    let updated;
    if (isSaved) {
      updated = StorageManager.removeFromWatchlist(movieId);
      showToast(`Removed "${movie.Title}" from Watchlist`);
    } else {
      updated = StorageManager.addToWatchlist(movie);
      showToast(`Added "${movie.Title}" to Watchlist! 💖`, '💖');
    }
    setWatchlist(updated);
  };

  const isSavedCheck = (movieId) => {
    return watchlist.some(m => m.id === movieId || m.imdbID === movieId);
  };

  return (
    <>
      <SplashLoader onComplete={() => setShowSplash(false)} />

      <div className="app-container">
        <FloatingNavbar 
          watchlistCount={watchlist.length}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenSearch={() => setIsFullscreenSearchOpen(true)}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {activeTab === 'cinema' ? (
          <ProfileView 
            watchlist={watchlist}
            isSavedCheckFn={isSavedCheck}
            onOpenDetails={handleOpenDetails}
            onToggleWatchlist={handleToggleWatchlist}
          />
        ) : (
          <>
            <HeroCinematic 
              movie={heroMovie}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
              isSaved={heroMovie ? isSavedCheck(heroMovie.id || heroMovie.imdbID) : false}
            />

            <UniverseMoodExplorer 
              activeMood={activeMood}
              onSelectMood={handleSelectMood}
            />

            <MovieCarousel3D 
              title="TRENDING NOW"
              icon="🔥"
              id="trending-section"
              movies={trendingMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieCarousel3D 
              title="POPULAR HITS"
              icon="⭐"
              id="popular-section"
              movies={popularMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieCarousel3D 
              title="TOP RATED CINEMA"
              icon="🏆"
              id="top-rated-section"
              movies={topRatedMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieCarousel3D 
              title="FUTURE WORLDS & SCI-FI"
              icon="🚀"
              id="scifi-section"
              movies={sciFiMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieCarousel3D 
              title="ACTION PACKED"
              icon="💥"
              id="action-section"
              movies={actionMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieCarousel3D 
              title="UPCOMING RELEASES"
              icon="🍿"
              id="upcoming-section"
              movies={upcomingMovies}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
            />

            <MovieGrid 
              movies={gridMovies}
              isLoading={isLoadingGrid}
              gridTitle="DISCOVERIES & SELECTIONS"
              resultsCount={gridMovies.length}
              totalResults={gridMovies.length}
              isSavedCheckFn={isSavedCheck}
              onOpenDetails={handleOpenDetails}
              onToggleWatchlist={handleToggleWatchlist}
              onLoadMore={() => {}}
              hasMore={false}
            />
          </>
        )}

        <footer className="footer">
          <p>© 2026 CINEMORA. Futuristic Cinema Platform. TMDB & OMDb API Powered.</p>
        </footer>

        <MovieDetailsModal 
          details={selectedMovieDetail}
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          isSaved={selectedMovieDetail ? isSavedCheck(selectedMovieDetail.id || selectedMovieDetail.imdbID) : false}
          onToggleWatchlist={handleToggleWatchlist}
          showToast={showToast}
        />

        <FullscreenSearch 
          isOpen={isFullscreenSearchOpen}
          onClose={() => setIsFullscreenSearchOpen(false)}
          isSavedCheckFn={isSavedCheck}
          onOpenDetails={handleOpenDetails}
          onToggleWatchlist={handleToggleWatchlist}
        />

        <ApiKeyModal 
          isOpen={isApiKeyModalOpen}
          onClose={() => setIsApiKeyModalOpen(false)}
          onApiKeySaved={() => {
            loadHeroMovie();
            loadAllCategoryCarousels();
            loadDefaultGrid();
          }}
          showToast={showToast}
        />

        <Toast toast={toast} />
      </div>
    </>
  );
}

export default App;
