import React from 'react';
import { X, Star, Clock, Flame, Wine, Plus, Heart } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function DishDetailModal({ dish, onClose, onAddToCart, isFavorite, onToggleFavorite }) {
  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-3xl glass-panel-gold rounded-3xl overflow-hidden border border-[#d4af37]/40 shadow-[0_25px_80px_rgba(0,0,0,0.9)] max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#d4af37]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Dish Image */}
        <div className="md:w-1/2 relative h-64 md:h-auto min-h-[280px]">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover filter contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-amber-300 text-xs font-bold border border-[#d4af37]/40">
              {dish.category.toUpperCase()}
            </span>

            <button
              onClick={() => {
                soundscape.playClickSound();
                onToggleFavorite(dish.id);
              }}
              className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                isFavorite
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-black/70 text-zinc-400 hover:text-red-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Right Side: Dish Narrative & Action */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">{dish.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400">
                  <div className="flex items-center text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" /> {dish.rating}
                  </div>
                  <span>•</span>
                  <div className="flex items-center text-zinc-300">
                    <Clock className="w-3.5 h-3.5 mr-1 text-amber-400" /> {dish.prepTime}
                  </div>
                  <span>•</span>
                  <div className="flex items-center text-zinc-300">
                    <Flame className="w-3.5 h-3.5 mr-1 text-red-400" /> {dish.calories}
                  </div>
                </div>
              </div>
              <span className="text-2xl font-bold text-gold-gradient">₹{dish.price}</span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed font-light">
              {dish.description}
            </p>

            {/* Chef Tasting Notes */}
            {dish.chefNotes && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 italic space-y-1">
                <span className="font-bold text-amber-300 uppercase text-[10px] tracking-wider block">
                  Master Chef Balaji Notes:
                </span>
                <p>"{dish.chefNotes}"</p>
              </div>
            )}

            {/* Beverage Pairing */}
            {dish.winePairing && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs">
                <Wine className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block">Recommended Beverage Pairing:</span>
                  <span className="text-zinc-200 font-semibold">{dish.winePairing}</span>
                </div>
              </div>
            )}

            {/* Ingredients List */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                Artisanal Ingredients:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dish.ingredients.map((ing, i) => (
                  <span key={i} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-lg">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={() => {
              soundscape.playSuccessChime();
              onAddToCart(dish);
              onClose();
            }}
            className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-black bg-gold-glow-button flex items-center justify-center gap-2 text-xs shadow-xl hover:scale-[1.02] transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Order (₹{dish.price})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
