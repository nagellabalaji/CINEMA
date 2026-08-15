import React, { useState, useEffect } from 'react';
import { DISHES } from '../data/restaurantData';
import { ChevronLeft, ChevronRight, Star, Crown, Plus } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function FeaturedCarousel({ onAddToCart, onSelectDish }) {
  const featuredDishes = DISHES.filter((d) => d.isSpecial || d.isPopular);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredDishes.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredDishes.length]);

  const handlePrev = () => {
    soundscape.playClickSound();
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev === 0 ? featuredDishes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    soundscape.playClickSound();
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % featuredDishes.length);
  };

  const currentDish = featuredDishes[currentIndex];

  return (
    <section id="featured" className="py-24 relative z-10 bg-gradient-to-b from-[#09090b] via-[#121215] to-[#09090b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-xs font-semibold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5 text-[#d4af37]" /> Crown Jewel 5-Star Selection
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Featured <span className="text-gold-gradient">Masterpieces</span>
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-[#d4af37] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-[#d4af37] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Showcase Card */}
        <div className="relative glass-panel rounded-3xl p-6 sm:p-10 border border-[#d4af37]/30 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Visual Stage */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full aspect-square max-w-md rounded-3xl overflow-hidden border border-[#d4af37]/40 shadow-2xl group">
              <img
                src={currentDish.image}
                alt={currentDish.name}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#d4af37]/40 text-amber-300 text-xs font-bold flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-[#d4af37]" /> Chef Recommendation
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="flex items-center gap-1 bg-black/60 px-3 py-1.5 rounded-xl backdrop-blur-md font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {currentDish.rating} Rating
                </span>
                <span className="bg-black/60 px-3 py-1.5 rounded-xl backdrop-blur-md font-semibold text-emerald-400">
                  {currentDish.prepTime}
                </span>
              </div>
            </div>
          </div>

          {/* Right Details Content */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-bold text-amber-400">
                  {currentDish.category}
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-xs text-zinc-400">{currentDish.calories}</span>
              </div>

              <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white leading-tight">
                {currentDish.name}
              </h3>

              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                {currentDish.description}
              </p>

              {/* Ingredients Badges */}
              <div className="space-y-2 pt-2">
                <span className="text-xs uppercase font-semibold text-zinc-400 block">Key Ingredients:</span>
                <div className="flex flex-wrap gap-2">
                  {currentDish.ingredients.map((ing, idx) => (
                    <span key={idx} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 rounded-xl">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Action */}
            <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-zinc-400 block">Price Per Serving</span>
                <span className="text-3xl font-bold text-gold-gradient">₹{currentDish.price}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onSelectDish(currentDish)}
                  className="px-5 py-3 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs font-semibold hover:border-[#d4af37] transition-all"
                >
                  View Details
                </button>
                <button
                  onClick={() => {
                    soundscape.playSuccessChime();
                    onAddToCart(currentDish);
                  }}
                  className="px-6 py-3 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {featuredDishes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundscape.playClickSound();
                setIsAutoPlaying(false);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-8 bg-[#d4af37]' : 'w-2 bg-zinc-800 hover:bg-zinc-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
