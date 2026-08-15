import React, { useState, useEffect } from 'react';
import { MENU_CATEGORIES, DISHES } from '../data/restaurantData';
import {
  fetchAllRecipes,
  searchRecipesApi,
  fetchRecipesByTag,
  fetchRecipesByMealType
} from '../services/dummyJsonApi';
import { Star, Heart, Clock, Plus, Eye, Sparkles, Filter, RefreshCw, Globe } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function MenuSection({ onAddToCart, onSelectDish, favorites, onToggleFavorite }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [dietaryFilter, setDietaryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Live API State
  const [apiRecipes, setApiRecipes] = useState([]);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [useLiveApi, setUseLiveApi] = useState(true);

  const dietaryOptions = ['all', 'Michelin Starred', 'Italian', 'Asian', 'Dinner', 'Lunch', 'Gluten-Free', 'Vegetarian'];

  // Fetch live recipes from DummyJSON API on filter changes
  useEffect(() => {
    let isMounted = true;
    
    async function loadRecipes() {
      if (!useLiveApi) return;
      setIsLoadingApi(true);

      try {
        let fetchedData = [];
        if (searchQuery.trim().length > 0) {
          fetchedData = await searchRecipesApi(searchQuery);
        } else if (dietaryFilter === 'Italian' || dietaryFilter === 'Asian') {
          fetchedData = await fetchRecipesByTag(dietaryFilter);
        } else if (dietaryFilter === 'Dinner' || dietaryFilter === 'Lunch') {
          fetchedData = await fetchRecipesByMealType(dietaryFilter);
        } else {
          fetchedData = await fetchAllRecipes(30);
        }

        if (isMounted) {
          // Transform DummyJSON items into our luxury dish model
          const formatted = fetchedData.map((r, idx) => ({
            id: `api-${r.id}`,
            name: r.name,
            category: r.mealType?.[0]?.toLowerCase().includes('dinner') ? 'mains-nonveg' : 'starters',
            price: Math.floor(r.caloriesPerServing / 4) || 65 + (idx * 5) % 40,
            rating: r.rating || 4.9,
            reviewsCount: r.reviewCount || 50 + idx * 3,
            prepTime: `${r.prepTimeMinutes + r.cookTimeMinutes || 20} min`,
            calories: `${r.caloriesPerServing || 450} kcal`,
            image: r.image,
            isSpecial: r.rating > 4.8,
            isPopular: true,
            dietary: [...(r.tags || []), ...(r.mealType || [])],
            ingredients: r.ingredients || ['Artisanal Spices', 'Organic Greens'],
            description: `Exquisite ${r.cuisine || 'International'} creation crafted with ${r.ingredients?.slice(0, 3).join(', ')}.`,
            winePairing: 'Sommelier Recommended Cellar Vintage 2018',
            chefNotes: `Inspired by traditional ${r.cuisine} gastronomy elevated with thermal precision.`
          }));

          setApiRecipes(formatted);
        }
      } catch (err) {
        console.warn('API error fallback:', err);
      } finally {
        if (isMounted) setIsLoadingApi(false);
      }
    }

    loadRecipes();
    return () => { isMounted = false; };
  }, [searchQuery, dietaryFilter, useLiveApi]);

  // Combine curated dishes & live API dishes
  const combinedDishes = useLiveApi && apiRecipes.length > 0 ? [...DISHES, ...apiRecipes] : DISHES;

  const filteredDishes = combinedDishes.filter((dish) => {
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dish.ingredients.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 relative z-10 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> Haute Cuisine & Live Recipe API
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Our Interactive <span className="text-gold-gradient">Gastronomic Menu</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Every dish is an edible masterpiece engineered by Executive Master Chef Antoine Laurent, powered by live DummyJSON Recipe API integration.
          </p>

          {/* Source Toggle Pill */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => {
                soundscape.playClickSound();
                setUseLiveApi(!useLiveApi);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                useLiveApi
                  ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>DummyJSON API Live Sync: {useLiveApi ? 'ENABLED 🌐' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Search & Filters Toolbar */}
        <div className="space-y-6 mb-12">
          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 pb-2">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundscape.playClickSound();
                  setActiveCategory(cat.id);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                    : 'bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dietary & API Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-zinc-500 flex items-center gap-1 mr-2">
              <Filter className="w-3.5 h-3.5" /> API Filters:
            </span>
            {dietaryOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  soundscape.playClickSound();
                  setDietaryFilter(opt);
                }}
                className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  dietaryFilter === opt
                    ? 'bg-[#d4af37]/20 border border-[#d4af37] text-[#d4af37]'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {opt === 'all' ? 'All Live Filters' : opt}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Indicator */}
        {isLoadingApi && (
          <div className="flex items-center justify-center gap-2 py-8 text-amber-300 text-xs font-bold animate-pulse">
            <RefreshCw className="w-4 h-4 animate-spin" /> Fetching live recipes from DummyJSON API...
          </div>
        )}

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map((dish) => {
            const isFav = favorites.includes(dish.id);
            return (
              <div
                key={dish.id}
                className="group relative glass-card rounded-3xl overflow-hidden border border-zinc-800/80 hover:border-[#d4af37]/50 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Top Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/40" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    {dish.id.startsWith('api-') ? (
                      <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                        <Globe className="w-3 h-3" /> DummyJSON Live
                      </span>
                    ) : dish.isSpecial ? (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 text-black text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Crown Special
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] font-medium">
                        {dish.category}
                      </span>
                    )}

                    {/* Favorite Heart Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        soundscape.playClickSound();
                        onToggleFavorite(dish.id);
                      }}
                      className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                        isFav
                          ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.6)] scale-110'
                          : 'bg-black/60 text-zinc-400 hover:text-red-400 hover:bg-black/80'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Stats Banner over Image */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-zinc-300">
                    <span className="flex items-center gap-1 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-md">
                      <Star className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                      <span className="font-bold text-white">{dish.rating}</span>
                      <span className="text-zinc-400">({dish.reviewsCount})</span>
                    </span>

                    <span className="flex items-center gap-1 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-md">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>{dish.prepTime}</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        onClick={() => onSelectDish(dish)}
                        className="font-serif-luxury text-xl font-bold text-white group-hover:text-gold-gradient transition-colors cursor-pointer"
                      >
                        {dish.name}
                      </h3>
                      <span className="text-xl font-bold text-gold-gradient shrink-0">${dish.price}</span>
                    </div>

                    <p className="text-xs text-zinc-400 line-clamp-2 font-light">
                      {dish.description}
                    </p>
                  </div>

                  {/* Ingredients Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {dish.ingredients.slice(0, 3).map((ing, i) => (
                      <span key={i} className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">
                        {ing}
                      </span>
                    ))}
                    {dish.ingredients.length > 3 && (
                      <span className="text-[10px] bg-zinc-900 text-zinc-500 px-1.5 py-0.5 rounded-md">
                        +{dish.ingredients.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-3 pt-3 border-t border-zinc-900">
                    <button
                      onClick={() => onSelectDish(dish)}
                      className="flex-1 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>Quick Details</span>
                    </button>

                    <button
                      onClick={() => {
                        soundscape.playSuccessChime();
                        onAddToCart(dish);
                      }}
                      className="py-2.5 px-4 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1 shadow-md hover:scale-105 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
