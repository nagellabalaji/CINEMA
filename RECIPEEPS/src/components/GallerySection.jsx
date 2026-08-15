import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { Maximize2, X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [beforeAfterPos, setBeforeAfterPos] = useState(50); // percentage for before/after comparison

  const categories = ['All', 'Ambiance', 'Dishes', 'Private Dining', 'Behind the Scenes'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-24 relative z-10 bg-gradient-to-b from-[#09090b] via-[#121215] to-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#d4af37]">
            Visual Artistry & Atmosphere
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Sensory <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="text-sm text-zinc-400 font-light">
            Explore our gilded dining halls, rare vintages, and high-art culinary creations.
          </p>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundscape.playClickSound();
                setActiveCategory(cat);
              }}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-gold-glow-button text-black font-bold shadow-lg scale-105'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                soundscape.playClickSound();
                setLightboxImage(item);
              }}
              className="relative group glass-card rounded-3xl overflow-hidden border border-zinc-800/80 cursor-pointer break-inside-avoid"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]">
                  {item.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-luxury text-xl font-bold text-white">{item.title}</h3>
                  <Maximize2 className="w-5 h-5 text-amber-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Before / After Culinary Transformation Feature */}
        <div className="mt-20 glass-panel-gold rounded-3xl p-8 border border-[#d4af37]/40 shadow-2xl max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-300 flex items-center justify-center gap-1">
              <SlidersHorizontal className="w-4 h-4" /> Culinary Transformation
            </span>
            <h3 className="font-serif-luxury text-2xl font-bold text-white">
              Raw Artisanal Ingredients → Plated Masterpiece
            </h3>
            <p className="text-xs text-zinc-300">Drag the slider left or right to reveal the culinary transformation.</p>
          </div>

          <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-zinc-700 select-none">
            {/* After Image (Plated Masterpiece) */}
            <img
              src={GALLERY_ITEMS[1].image}
              alt="Plated Masterpiece"
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Before Image (Raw Ingredients) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${beforeAfterPos}%` }}
            >
              <img
                src={GALLERY_ITEMS[1].beforeImage}
                alt="Raw Ingredients"
                className="w-full h-full object-cover max-w-none"
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            {/* Divider Line */}
            <div
              className="absolute inset-y-0 w-1 bg-[#d4af37] shadow-[0_0_15px_#d4af37] z-10 cursor-ew-resize flex items-center justify-center"
              style={{ left: `${beforeAfterPos}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-[#d4af37] text-black font-bold text-xs flex items-center justify-center shadow-lg">
                ↔
              </div>
            </div>

            {/* Interactive Slider Input Overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={beforeAfterPos}
              onChange={(e) => setBeforeAfterPos(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
            />
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-fade-in">
            <div className="relative max-w-4xl w-full glass-panel rounded-3xl overflow-hidden border border-[#d4af37]/40 shadow-2xl p-4">
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-black/70 border border-zinc-700 text-zinc-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl"
              />

              <div className="p-4 text-center space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold">
                  {lightboxImage.category}
                </span>
                <h4 className="font-serif-luxury text-xl font-bold text-white">{lightboxImage.title}</h4>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
