import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/restaurantData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!TESTIMONIALS || TESTIMONIALS.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!TESTIMONIALS || TESTIMONIALS.length === 0) return null;

  const handlePrev = () => {
    soundscape.playClickSound();
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    soundscape.playClickSound();
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const currentRev = TESTIMONIALS[activeIndex % TESTIMONIALS.length] || TESTIMONIALS[0];

  return (
    <section id="reviews" className="py-24 relative z-10 bg-[#09090b]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#d4af37]">
            Balaji Family Guest Impressions
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Words of <span className="text-gold-gradient">Admiration</span>
          </h2>
        </div>

        {/* Testimonial Card Stage */}
        <div className="relative glass-panel-gold rounded-3xl p-8 sm:p-12 border border-[#d4af37]/40 shadow-[0_20px_60px_rgba(212,175,55,0.15)] text-center space-y-6">
          <Quote className="w-12 h-12 text-[#d4af37]/40 mx-auto animate-bounce" />

          <p className="font-serif-luxury text-xl sm:text-3xl text-white italic font-light leading-relaxed max-w-3xl mx-auto">
            "{currentRev.quote}"
          </p>

          <div className="flex justify-center items-center gap-1">
            {[...Array(currentRev.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 pt-4 border-t border-[#d4af37]/20">
            <img
              src={currentRev.avatar}
              alt={currentRev.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-[#d4af37]"
            />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-white text-base">{currentRev.name}</h4>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-xs text-amber-300/90 font-medium">{currentRev.role}</p>
              <span className="text-[10px] text-zinc-400">{currentRev.date}</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between absolute inset-y-0 left-4 right-4 pointer-events-none">
            <button
              onClick={handlePrev}
              className="pointer-events-auto p-3 rounded-full bg-black/60 border border-zinc-800 text-zinc-300 hover:text-white hover:border-[#d4af37] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto p-3 rounded-full bg-black/60 border border-zinc-800 text-zinc-300 hover:text-white hover:border-[#d4af37] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundscape.playClickSound();
                setActiveIndex(idx);
              }}
              className={`h-2 rounded-full transition-all ${
                activeIndex % TESTIMONIALS.length === idx ? 'w-8 bg-[#d4af37]' : 'w-2 bg-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
