import React, { useState } from 'react';
import { TIMELINE_EVENTS, STATS } from '../data/restaurantData';
import { Award, Crown, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function AboutTimeline() {
  const [activeYear, setActiveYear] = useState('2018');

  return (
    <section id="about" className="py-24 relative z-10 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5" /> Our Illustrious Legacy
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white leading-tight">
              A Legacy of <span className="text-gold-gradient">Michelin Distinction</span> & Culinary Science
            </h2>

            <p className="text-sm text-zinc-300 font-light leading-relaxed">
              Founded in Paris, L'ÉTOILE D'OR has redefined modern high-table gastronomy. By pairing rare wild ingredients with precise thermal culinary alchemy and hyper-sustainable zero-carbon sourcing, we create edible memories that resonate forever.
            </p>

            {/* Quote Block */}
            <div className="p-5 rounded-2xl glass-panel-gold border-l-4 border-l-[#d4af37] text-xs italic text-amber-200/90 space-y-2">
              <p className="font-serif-luxury text-sm">
                "Cooking is not merely combining flavors; it is an act of spiritual transformation where nature's finest gifts are elevated into human joy."
              </p>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold block not-italic">
                — Master Chef Antoine Laurent
              </span>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-56 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=85"
                  alt="Luxury Interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="h-40 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=85"
                  alt="Wine Cellar"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="pt-8 space-y-4">
              <div className="h-40 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85"
                  alt="Kitchen Alchemy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="h-56 rounded-2xl overflow-hidden border border-[#d4af37]/40 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=85"
                  alt="Plated Artistry"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Timeline Section */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#d4af37]/30 shadow-2xl space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#d4af37]">
              Chronicles of Excellence
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white">
              The Journey to 3 Michelin Stars
            </h3>
          </div>

          {/* Year Buttons Row */}
          <div className="flex items-center justify-between border-b border-zinc-800 overflow-x-auto no-scrollbar gap-4 pb-4">
            {TIMELINE_EVENTS.map((event) => (
              <button
                key={event.year}
                onClick={() => {
                  soundscape.playClickSound();
                  setActiveYear(event.year);
                }}
                className={`flex flex-col items-center gap-2 min-w-[100px] transition-all ${
                  activeYear === event.year ? 'scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <span
                  className={`text-xl sm:text-2xl font-bold font-serif-luxury ${
                    activeYear === event.year ? 'text-gold-gradient' : 'text-zinc-400'
                  }`}
                >
                  {event.year}
                </span>
                <div
                  className={`w-3 h-3 rounded-full border-2 transition-all ${
                    activeYear === event.year
                      ? 'bg-[#d4af37] border-white shadow-[0_0_12px_#d4af37]'
                      : 'bg-zinc-800 border-zinc-600'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Active Year Event Box */}
          {(() => {
            const ev = TIMELINE_EVENTS.find((e) => e.year === activeYear) || TIMELINE_EVENTS[2];
            return (
              <div className="bg-black/60 p-6 sm:p-8 rounded-2xl border border-[#d4af37]/40 shadow-xl animate-fade-in grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-3 text-center md:text-left">
                  <span className="text-4xl sm:text-6xl font-serif-luxury font-bold text-gold-gradient">
                    {ev.year}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-zinc-400 block mt-1">Milestone</span>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h4 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white">{ev.title}</h4>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Live Statistics Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
          {STATS.map((st, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl border border-zinc-800 text-center space-y-2 hover:border-[#d4af37]/50 transition-all"
            >
              <div className="text-2xl sm:text-4xl font-bold text-gold-gradient font-serif-luxury">
                {st.prefix} {st.count}
              </div>
              <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                {st.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
