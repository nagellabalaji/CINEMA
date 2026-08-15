import React, { useState, useEffect } from 'react';
import {
  fetchAllRecipes,
  fetchRecipeById,
  searchRecipesApi,
  fetchRecipesByTag,
  fetchRecipesByMealType
} from '../services/dummyJsonApi';
import { Search, Filter, Globe, Star, Clock, Utensils, Sparkles, Code, CheckCircle, ChevronRight, Eye, Plus } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function RecipeFinderSection({ onAddToCart, onSelectDish }) {
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'single', 'search', 'tag', 'mealType'
  const [recipes, setRecipes] = useState([]);
  const [singleRecipeId, setSingleRecipeId] = useState('1');
  const [singleRecipe, setSingleRecipe] = useState(null);
  const [searchQuery, setSearchQuery] = useState('pizza');
  const [selectedTag, setSelectedTag] = useState('Italian');
  const [selectedMealType, setSelectedMealType] = useState('dinner');
  const [loading, setLoading] = useState(false);
  const [apiEndpointUrl, setApiEndpointUrl] = useState('https://dummyjson.com/recipes');

  const popularTags = ['Italian', 'Asian', 'Indian', 'Pakistani', 'American', 'Vegetarian', 'Snack', 'Dessert', 'Mexican'];
  const mealTypes = ['Dinner', 'Lunch', 'Breakfast', 'Snack', 'Beverage'];

  // Load recipes based on active tab and parameters
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        if (activeTab === 'all') {
          setApiEndpointUrl('https://dummyjson.com/recipes');
          const data = await fetchAllRecipes(24);
          if (isMounted) setRecipes(data);
        } else if (activeTab === 'single') {
          setApiEndpointUrl(`https://dummyjson.com/recipes/${singleRecipeId}`);
          const res = await fetchRecipeById(singleRecipeId || 1);
          if (isMounted) {
            setSingleRecipe(res);
            setRecipes(res ? [res] : []);
          }
        } else if (activeTab === 'search') {
          setApiEndpointUrl(`https://dummyjson.com/recipes/search?q=${searchQuery}`);
          const data = await searchRecipesApi(searchQuery);
          if (isMounted) setRecipes(data);
        } else if (activeTab === 'tag') {
          setApiEndpointUrl(`https://dummyjson.com/recipes/tag/${selectedTag}`);
          const data = await fetchRecipesByTag(selectedTag);
          if (isMounted) setRecipes(data);
        } else if (activeTab === 'mealType') {
          setApiEndpointUrl(`https://dummyjson.com/recipes/meal-type/${selectedMealType.toLowerCase()}`);
          const data = await fetchRecipesByMealType(selectedMealType.toLowerCase());
          if (isMounted) setRecipes(data);
        }
      } catch (err) {
        console.warn(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();
    return () => { isMounted = false; };
  }, [activeTab, singleRecipeId, searchQuery, selectedTag, selectedMealType]);

  const handleTabChange = (tab) => {
    soundscape.playClickSound();
    setActiveTab(tab);
  };

  return (
    <section id="recipe-finder" className="py-24 relative z-10 bg-gradient-to-b from-[#09090b] via-[#121215] to-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest shadow-lg">
            <Globe className="w-4 h-4 animate-spin-slow" /> Live DummyJSON Recipe API Finder
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Explore Global <span className="text-gold-gradient">Recipes Finder</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Search, filter by cuisine tag, meal type, or inspect individual recipes powered by live HTTP requests to <code className="text-amber-300 font-mono">dummyjson.com/recipes</code>.
          </p>
        </div>

        {/* 5 API Endpoint Tabs */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 border border-[#d4af37]/40 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 border-b border-[#d4af37]/20 pb-4">
            <button
              onClick={() => handleTabChange('all')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                activeTab === 'all'
                  ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <span>📦 1. All Recipes</span>
            </button>

            <button
              onClick={() => handleTabChange('single')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                activeTab === 'single'
                  ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <span>🍕 2. Single Recipe (#id)</span>
            </button>

            <button
              onClick={() => handleTabChange('search')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                activeTab === 'search'
                  ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <span>🔍 3. Search Recipes</span>
            </button>

            <button
              onClick={() => handleTabChange('tag')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                activeTab === 'tag'
                  ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <span>🍛 4. Filter by Tag</span>
            </button>

            <button
              onClick={() => handleTabChange('mealType')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                activeTab === 'mealType'
                  ? 'bg-gold-glow-button text-black shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <span>🍽️ 5. Filter Meal Type</span>
            </button>
          </div>

          {/* Interactive Controls Bar for selected tab */}
          <div className="bg-black/70 p-4 rounded-2xl border border-zinc-800 space-y-4">
            {/* Live Endpoint Display */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-400">
                <Code className="w-4 h-4 text-[#d4af37]" />
                <span className="text-zinc-500">Live Request:</span>
                <span className="text-amber-300 font-bold bg-zinc-900 px-3 py-1 rounded-lg border border-zinc-800">
                  GET {apiEndpointUrl}
                </span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-full font-sans font-bold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> 200 OK • Live Sync
              </span>
            </div>

            {/* Tab 2: Single ID Selector */}
            {activeTab === 'single' && (
              <div className="flex items-center gap-3 pt-2">
                <span className="text-xs text-zinc-400 font-semibold">Select Recipe ID:</span>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={singleRecipeId}
                  onChange={(e) => setSingleRecipeId(e.target.value)}
                  className="w-24 bg-zinc-900 border border-[#d4af37] rounded-xl px-3 py-1.5 text-xs text-white font-bold text-center focus:outline-none"
                />
                <span className="text-xs text-zinc-500">(e.g. ID #1, #2, #3...)</span>
              </div>
            )}

            {/* Tab 3: Search Input */}
            {activeTab === 'search' && (
              <div className="flex items-center gap-3 pt-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Type keyword e.g. pizza, pasta, chicken, salad..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-zinc-900 border border-[#d4af37] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Tab 4: Tags Pills */}
            {activeTab === 'tag' && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs text-zinc-400 font-semibold mr-2">Select Cuisine Tag:</span>
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      soundscape.playClickSound();
                      setSelectedTag(tag);
                    }}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                      selectedTag === tag
                        ? 'bg-[#d4af37] text-black font-bold'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* Tab 5: Meal Type Pills */}
            {activeTab === 'mealType' && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs text-zinc-400 font-semibold mr-2">Select Meal Category:</span>
                {mealTypes.map((mt) => (
                  <button
                    key={mt}
                    onClick={() => {
                      soundscape.playClickSound();
                      setSelectedMealType(mt);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                      selectedMealType === mt
                        ? 'bg-[#d4af37] text-black font-bold'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {mt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="text-center py-16 text-amber-300 font-bold text-sm animate-pulse flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 animate-spin" /> Fetching live recipes from DummyJSON API...
          </div>
        ) : recipes.length === 0 ? (
          <div className="text-center py-16 glass-panel rounded-3xl border border-zinc-800 max-w-md mx-auto space-y-3">
            <p className="text-zinc-400 text-sm">No recipes found for the current query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((item) => {
              const inrPrice = Math.floor(item.caloriesPerServing / 2) || 450;
              const convertedDish = {
                id: `dummy-${item.id}`,
                name: item.name,
                price: inrPrice,
                rating: item.rating || 4.9,
                prepTime: `${(item.prepTimeMinutes || 15) + (item.cookTimeMinutes || 15)} min`,
                calories: `${item.caloriesPerServing || 350} kcal`,
                image: item.image,
                ingredients: item.ingredients || ['Fresh Spices'],
                description: `Cuisine: ${item.cuisine || 'International'} • Difficulty: ${item.difficulty || 'Easy'}. ${item.instructions?.slice(0, 2).join(' ')}`,
                category: 'mains-veg',
                winePairing: 'Fresh Mango Lassi or Royal Spice Mocktail',
                chefNotes: `Prep time: ${item.prepTimeMinutes}m, Cook time: ${item.cookTimeMinutes}m.`
              };

              return (
                <div
                  key={item.id}
                  className="group glass-card rounded-3xl overflow-hidden border border-zinc-800 hover:border-[#d4af37]/50 transition-all flex flex-col justify-between"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/40" />

                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                      <Globe className="w-3 h-3" /> DummyJSON #{item.id}
                    </span>

                    <span className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-bold text-amber-300 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {item.rating} ({item.reviewCount || 40})
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          onClick={() => onSelectDish(convertedDish)}
                          className="font-serif-luxury text-xl font-bold text-white group-hover:text-gold-gradient cursor-pointer"
                        >
                          {item.name}
                        </h3>
                        <span className="text-xl font-bold text-gold-gradient shrink-0">₹{inrPrice}</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                        <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-amber-300">
                          {item.cuisine || 'Global'}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" /> {item.prepTimeMinutes + item.cookTimeMinutes} min
                        </span>
                        <span>•</span>
                        <span>{item.caloriesPerServing} kcal</span>
                      </div>

                      <p className="text-xs text-zinc-400 line-clamp-2 font-light pt-1">
                        Ingredients: {item.ingredients?.slice(0, 4).join(', ')}...
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-zinc-900">
                      <button
                        onClick={() => onSelectDish(convertedDish)}
                        className="flex-1 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                        <span>Inspect Recipe</span>
                      </button>

                      <button
                        onClick={() => {
                          soundscape.playSuccessChime();
                          onAddToCart(convertedDish);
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
        )}
      </div>
    </section>
  );
}
