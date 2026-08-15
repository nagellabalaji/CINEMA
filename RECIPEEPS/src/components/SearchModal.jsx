import React, { useState } from 'react';
import { DISHES } from '../data/restaurantData';
import { Search, Mic, X, Star, Plus } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function SearchModal({ isOpen, onClose, onSelectDish, onAddToCart }) {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  if (!isOpen) return null;

  const results = DISHES.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.description.toLowerCase().includes(query.toLowerCase()) ||
    d.ingredients.some(i => i.toLowerCase().includes(query.toLowerCase()))
  );

  const handleVoiceSearch = () => {
    soundscape.playClickSound();
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setQuery('Biryani');
      soundscape.playSuccessChime();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/85 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-2xl glass-panel-gold rounded-3xl p-6 border border-[#d4af37]/50 shadow-2xl space-y-6">
        {/* Search Bar Input */}
        <div className="flex items-center gap-3 bg-black/80 border border-[#d4af37]/40 rounded-2xl px-4 py-3 shadow-inner">
          <Search className="w-5 h-5 text-[#d4af37]" />
          <input
            type="text"
            autoFocus
            placeholder="Search dishes, thali, biryani, paneer, drinks..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-white font-medium focus:outline-none"
          />
          {/* Simulated Voice Search */}
          <button
            onClick={handleVoiceSearch}
            title="Voice Search"
            className={`p-2 rounded-xl transition-all ${
              isListening ? 'bg-red-600 text-white animate-pulse' : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>

          <button onClick={onClose} className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isListening && (
          <p className="text-xs text-amber-300 animate-pulse text-center">
            🎙️ Listening... Speak dish name (e.g. "Hyderabadi Dum Biryani")
          </p>
        )}

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto space-y-3">
          {results.length === 0 ? (
            <p className="text-xs text-zinc-400 text-center py-8">No dishes found matching "{query}".</p>
          ) : (
            results.map((dish) => (
              <div
                key={dish.id}
                onClick={() => {
                  soundscape.playClickSound();
                  onSelectDish(dish);
                  onClose();
                }}
                className="flex items-center gap-4 p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-[#d4af37] cursor-pointer transition-all justify-between"
              >
                <img src={dish.image} alt={dish.name} className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-white">{dish.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="text-amber-400 font-bold flex items-center">
                      <Star className="w-3 h-3 fill-amber-400 mr-1" /> {dish.rating}
                    </span>
                    <span>•</span>
                    <span>{dish.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold text-gold-gradient text-sm">₹{dish.price}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      soundscape.playSuccessChime();
                      onAddToCart(dish);
                    }}
                    className="p-2 rounded-xl bg-gold-glow-button text-black font-bold text-xs"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
