import React, { useState } from 'react';
import { CHEFS } from '../data/restaurantData';
import { Crown, Award, Sparkles, Globe, Share2, MessageSquare, RefreshCw } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function ChefSection() {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    soundscape.playClickSound();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="chefs" className="py-24 relative z-10 bg-gradient-to-b from-[#09090b] via-[#121215] to-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" /> Culinary Virtuosos
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Meet Our <span className="text-gold-gradient">Master Chefs</span>
          </h2>
          <p className="text-sm text-zinc-400 font-light">
            Click or hover on any chef's profile card to flip and discover their accolades and signature philosophy.
          </p>
        </div>

        {/* Chefs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHEFS.map((chef) => {
            const isFlipped = flippedCards[chef.id];
            return (
              <div
                key={chef.id}
                onClick={() => toggleFlip(chef.id)}
                className="perspective-1000 h-[480px] cursor-pointer group"
              >
                <div
                  className={`relative w-full h-full duration-700 transform-style-3d transition-transform ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT CARD SIDE */}
                  <div className="absolute inset-0 backface-hidden glass-card rounded-3xl overflow-hidden border border-zinc-800 group-hover:border-[#d4af37]/50 flex flex-col justify-between">
                    <div className="relative h-3/5 overflow-hidden">
                      <img
                        src={chef.image}
                        alt={chef.name}
                        className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                      
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#d4af37]/40 text-amber-300 text-[10px] font-bold">
                        {chef.experience}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]">
                          {chef.title}
                        </span>
                        <h3 className="font-serif-luxury text-2xl font-bold text-white">{chef.name}</h3>
                      </div>

                      <div className="p-3 rounded-xl bg-black/60 border border-zinc-800 text-[11px] text-zinc-300 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="font-medium text-amber-200">{chef.accolades}</span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-zinc-400 pt-2 border-t border-zinc-900">
                        <span>Tap to flip profile</span>
                        <RefreshCw className="w-3.5 h-3.5 text-[#d4af37] animate-spin-slow" />
                      </div>
                    </div>
                  </div>

                  {/* BACK CARD SIDE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel-gold rounded-3xl p-6 border border-[#d4af37]/50 flex flex-col justify-between shadow-2xl">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-3">
                        <div>
                          <h4 className="font-serif-luxury text-xl font-bold text-white">{chef.name}</h4>
                          <span className="text-[10px] uppercase font-semibold text-amber-300">{chef.title}</span>
                        </div>
                        <Crown className="w-5 h-5 text-[#d4af37]" />
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-bold">
                          Signature Creation:
                        </span>
                        <div className="p-3 rounded-xl bg-black/70 border border-[#d4af37]/30 text-xs font-bold text-gold-gradient">
                          ✨ {chef.signatureDish}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-bold">
                          Culinary Philosophy:
                        </span>
                        <p className="text-xs text-zinc-300 italic font-light leading-relaxed">
                          "{chef.bio}"
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#d4af37]/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button className="p-2 rounded-full bg-black/60 border border-zinc-800 text-zinc-300 hover:text-[#d4af37]">
                          <Globe className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-black/60 border border-zinc-800 text-zinc-300 hover:text-[#d4af37]">
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-black/60 border border-zinc-800 text-zinc-300 hover:text-[#d4af37]">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-[10px] text-zinc-400">Tap to flip back</span>
                    </div>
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
