import React, { useState, useEffect } from 'react';
import { Crown, Sparkles, Calendar, Users, Clock, Award, Star, Flame } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function HeroSection({ onOpenReservation, onExploreMenu, onOpenSommelierGuide }) {
  const [typedIndex, setTypedIndex] = useState(0);
  const phrases = [
    "Where Ancestral Recipes Meet 5-Star Luxury Warmth",
    "15+ Years of Royal Hospitality & Wholesome Feasts",
    "Bespoke Private Family Dining & Royal Thali Feasts",
    "An Unforgettable Taste of Authentic Heritage"
  ];

  // Quick reservation form state in Hero
  const [guestCount, setGuestCount] = useState('4 Guests');
  const [resDate, setResDate] = useState('Today');
  const [resTime, setResTime] = useState('8:00 PM');

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedIndex((prev) => (prev + 1) % phrases.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleHeroReserveSubmit = (e) => {
    e.preventDefault();
    soundscape.playClickSound();
    onOpenReservation({ guestCount, resDate, resTime });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Image with Cinematic Lighting */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90"
          alt="Balaji Restaurant 5 Star Hotel Ambiance"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.35] contrast-125 transition-transform duration-10000 hover:scale-110"
        />
        {/* Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-black/80" />
        <div className="absolute inset-0 bg-radial-vignette opacity-70" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading & Quick Booking */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Crown Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-gold border border-[#d4af37]/40 shadow-[0_0_20px_rgba(212,175,55,0.25)]">
            <Crown className="w-4 h-4 text-[#d4af37] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#f3e5ab]">
              5 STAR HOTEL CERTIFIED LUXURY DINING
            </span>
            <div className="flex items-center gap-0.5 ml-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
              ))}
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold font-serif-luxury leading-[1.1] text-white tracking-tight">
            BALAJI RESTAURANT <br />
            <span className="text-gold-gradient drop-shadow-[0_4px_25px_rgba(212,175,55,0.4)]">
              5 STAR HOTEL
            </span> <br />
            Royal Heritage Gastronomy
          </h1>

          {/* Dynamic Cycling Phrase */}
          <div className="h-10 flex items-center">
            <p className="text-lg sm:text-xl text-zinc-300 font-light italic tracking-wide transition-all duration-500 transform">
              "{phrases[typedIndex]}"
            </p>
          </div>

          {/* Glassmorphism Quick Booking Card embedded in Hero */}
          <div className="w-full max-w-xl glass-panel p-4 sm:p-5 rounded-2xl border border-[#d4af37]/30 shadow-2xl backdrop-blur-xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" /> Reserve 5-Star Table
              </span>
              <span className="text-[11px] text-zinc-400">Live Seat Availability: <span className="text-emerald-400 font-bold">14 Tables Open</span></span>
            </div>

            <form onSubmit={handleHeroReserveSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Guests */}
              <div className="bg-black/60 border border-zinc-800 rounded-xl px-3 py-2 flex flex-col focus-within:border-[#d4af37] transition-all">
                <label className="text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#d4af37]" /> Guests
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="2 Guests" className="bg-zinc-900">2 Guests (Couples)</option>
                  <option value="4 Guests" className="bg-zinc-900">4 Guests (Family)</option>
                  <option value="6 Guests" className="bg-zinc-900">6 Guests (Grand Family)</option>
                  <option value="10+ Guests" className="bg-zinc-900">10+ Guests (Royal Feast)</option>
                </select>
              </div>

              {/* Date */}
              <div className="bg-black/60 border border-zinc-800 rounded-xl px-3 py-2 flex flex-col focus-within:border-[#d4af37] transition-all">
                <label className="text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#d4af37]" /> Date
                </label>
                <select
                  value={resDate}
                  onChange={(e) => setResDate(e.target.value)}
                  className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="Today" className="bg-zinc-900">Tonight</option>
                  <option value="Tomorrow" className="bg-zinc-900">Tomorrow</option>
                  <option value="This Weekend" className="bg-zinc-900">This Weekend</option>
                  <option value="Next Week" className="bg-zinc-900">Next Week</option>
                </select>
              </div>

              {/* Time */}
              <div className="bg-black/60 border border-zinc-800 rounded-xl px-3 py-2 flex flex-col focus-within:border-[#d4af37] transition-all">
                <label className="text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#d4af37]" /> Seating Time
                </label>
                <select
                  value={resTime}
                  onChange={(e) => setResTime(e.target.value)}
                  className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="7:00 PM" className="bg-zinc-900">7:00 PM (Family Dinner)</option>
                  <option value="8:30 PM" className="bg-zinc-900">8:30 PM (Prime Seating)</option>
                  <option value="9:30 PM" className="bg-zinc-900">9:30 PM (Late Night Feast)</option>
                </select>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="sm:col-span-3 py-3 rounded-xl font-bold uppercase tracking-wider text-black bg-gold-glow-button flex items-center justify-center gap-2 text-xs shadow-lg mt-1"
              >
                <span>Find & Book 5-Star Table</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onExploreMenu}
              className="px-8 py-3.5 rounded-full border-2 border-[#d4af37] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#d4af37] hover:text-black transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-105"
            >
              Explore Menu
            </button>
            <button
              onClick={onOpenSommelierGuide}
              className="px-6 py-3.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white font-medium text-xs uppercase tracking-wider flex items-center gap-2 hover:border-[#d4af37]/60 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Pairing Guide</span>
            </button>
          </div>
        </div>

        {/* Right Column: Signature Dish Display */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#d4af37]/30 via-red-600/20 to-transparent blur-3xl animate-pulse-glow" />

          <div className="relative group perspective-1000">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full p-2 bg-gradient-to-br from-[#d4af37]/40 via-zinc-800/80 to-[#991b1b]/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transform group-hover:rotate-6 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85"
                alt="Balaji Special Royal Thali Feast"
                className="w-full h-full object-cover rounded-full filter contrast-110 shadow-2xl animate-spin-slow"
              />
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-24 h-24 rounded-full bg-black/60 backdrop-blur-md border border-[#d4af37]/50 flex flex-col items-center justify-center shadow-2xl">
                  <Award className="w-7 h-7 text-[#d4af37] animate-bounce" />
                  <span className="text-[9px] font-bold text-amber-200 tracking-wider text-center">BALAJI THALI</span>
                </div>
              </div>
            </div>

            {/* Floating Info Tag */}
            <div className="absolute -top-4 -left-6 glass-panel px-4 py-2.5 rounded-xl border border-[#d4af37]/40 shadow-xl flex items-center gap-3 animate-float">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xs">
                👑
              </div>
              <div>
                <p className="text-xs font-bold text-white">Balaji Royal Thali</p>
                <p className="text-[10px] text-zinc-400">5-Star Special • ₹850</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
