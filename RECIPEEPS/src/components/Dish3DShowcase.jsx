import React, { useState } from 'react';
import { Sparkles, Flame, Droplets, Plus } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function Dish3DShowcase({ onAddToCart }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const showcaseDish = {
    id: 'dish-1',
    name: 'Balaji Royal Special Thali Feast',
    price: 850,
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85'
  };

  return (
    <section id="showcase" className="py-24 relative z-10 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#d4af37]">
            Interactive 3D Sensory Experience
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Anatomical <span className="text-gold-gradient">Gastronomy</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light">
            Hover & move your cursor over the plate to experience 3D depth, floating saffron dust, and steam dynamics.
          </p>
        </div>

        {/* Parallax Container */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative max-w-4xl mx-auto h-[480px] sm:h-[550px] glass-panel-gold rounded-3xl border border-[#d4af37]/40 shadow-[0_25px_90px_rgba(212,175,55,0.2)] flex items-center justify-center overflow-hidden cursor-crosshair"
        >
          {/* Ambient Lighting Background */}
          <div className="absolute inset-0 bg-radial-vignette opacity-80" />
          <div className="absolute w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

          {/* Central 3D Dish Image */}
          <div
            className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full transition-transform duration-150 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg) scale(1.05)`
            }}
          >
            <img
              src={showcaseDish.image}
              alt="3D Culinary Dish"
              className="w-full h-full object-cover rounded-full shadow-[0_30px_70px_rgba(0,0,0,0.9)] border-4 border-[#d4af37]/30"
            />
            {/* Steam Animation Elements */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-16 h-20 bg-gradient-to-t from-white/20 to-transparent blur-xl animate-float pointer-events-none" />
          </div>

          {/* Floating Ingredient Tag #1: Saffron Basmati */}
          <div
            className="absolute top-12 left-8 sm:left-16 glass-panel px-4 py-3 rounded-2xl border border-amber-400/40 shadow-xl z-20 flex items-center gap-3 transition-transform duration-200"
            style={{
              transform: `translate3d(${mouseOffset.x * -1.5}px, ${mouseOffset.y * -1.5}px, 0)`
            }}
          >
            <div className="w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Saffron Basmati</p>
              <p className="text-[10px] text-zinc-400">Aged Kashmir saffron</p>
            </div>
          </div>

          {/* Floating Ingredient Tag #2: Charcoal Tandoori */}
          <div
            className="absolute bottom-16 left-6 sm:left-20 glass-panel px-4 py-3 rounded-2xl border border-red-500/40 shadow-xl z-20 flex items-center gap-3 transition-transform duration-200"
            style={{
              transform: `translate3d(${mouseOffset.x * 2}px, ${mouseOffset.y * 2}px, 0)`
            }}
          >
            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-300">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Clay Tandoori</p>
              <p className="text-[10px] text-zinc-400">Charcoal pot roasted</p>
            </div>
          </div>

          {/* Floating Ingredient Tag #3: Cultured Butter */}
          <div
            className="absolute top-20 right-8 sm:right-16 glass-panel px-4 py-3 rounded-2xl border border-emerald-500/40 shadow-xl z-20 flex items-center gap-3 transition-transform duration-200"
            style={{
              transform: `translate3d(${mouseOffset.x * 1.8}px, ${mouseOffset.y * 1.8}px, 0)`
            }}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-300">
              <Droplets className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Cultured Desi Ghee</p>
              <p className="text-[10px] text-zinc-400">Hand-churned butter</p>
            </div>
          </div>

          {/* Floating CTA Badge */}
          <div className="absolute bottom-6 right-6 z-20">
            <button
              onClick={() => {
                soundscape.playSuccessChime();
                onAddToCart(showcaseDish);
              }}
              className="px-6 py-3 rounded-2xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xl hover:scale-105 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Experience Dish (₹850)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
