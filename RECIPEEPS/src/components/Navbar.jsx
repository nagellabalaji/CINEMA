import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Wine, Volume2, VolumeX, Menu, X, Crown, Calendar, Globe } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenReservation,
  onOpenSommelierGuide
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['hero', 'recipe-finder', 'menu', 'featured', 'sommelier', 'showcase', 'about', 'chefs', 'reviews', 'gallery', 'reservation'];
      const scrollPosition = window.scrollY + 200;

      for (let sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMusic = () => {
    soundscape.playClickSound();
    const playing = soundscape.toggleAmbientLounge();
    setIsMusicPlaying(playing);
  };

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'recipe-finder', label: 'Recipe Finder 🍽️' },
    { id: 'menu', label: 'Menu' },
    { id: 'featured', label: 'Featured' },
    { id: 'sommelier', label: 'Pairing Guide' },
    { id: 'about', label: 'Heritage' },
    { id: 'chefs', label: 'Master Chefs' },
    { id: 'reservation', label: 'Reservations' }
  ];

  const scrollToSection = (id) => {
    soundscape.playClickSound();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'py-3 glass-nav shadow-2xl backdrop-blur-xl' : 'py-6 bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Branding */}
          <div
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d4af37] via-[#f59e0b] to-[#991b1b] p-[1.5px] shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.8)] transition-all">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#d4af37] group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-widest text-gold-gradient group-hover:tracking-wider transition-all duration-300">
                BALAJI RESTAURANT
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#d4af37] font-bold">
                5 STAR HOTEL DINING
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-black/40 border border-[#d4af37]/20 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-3 py-1.5 text-xs font-medium uppercase tracking-widest transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-[#d4af37] font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_8px_#d4af37]" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Sommelier Guide Trigger Button */}
            <button
              onClick={() => {
                soundscape.playClickSound();
                onOpenSommelierGuide();
              }}
              title="Launch Pairing Guide"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37]/20 transition-all shadow-[0_0_12px_rgba(212,175,55,0.2)] hover:scale-105"
            >
              <Wine className="w-3.5 h-3.5 text-amber-300" />
              <span>Pairing Guide</span>
            </button>

            {/* Ambient Music Toggle */}
            <button
              onClick={toggleMusic}
              title={isMusicPlaying ? 'Mute Ambient Lounge Music' : 'Play Ambient Lounge Music'}
              className={`p-2.5 rounded-full border transition-all ${
                isMusicPlaying
                  ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  : 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              {isMusicPlaying ? (
                <Volume2 className="w-4 h-4 animate-bounce" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* Search Trigger */}
            <button
              onClick={() => {
                soundscape.playClickSound();
                onOpenSearch();
              }}
              className="p-2.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-[#d4af37] hover:border-[#d4af37]/50 transition-all"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => {
                soundscape.playClickSound();
                onOpenCart();
              }}
              className="relative p-2.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-[#d4af37] hover:border-[#d4af37]/50 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-600 to-amber-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center shadow-lg border border-black animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Glowing Book Table CTA */}
            <button
              onClick={() => {
                soundscape.playClickSound();
                onOpenReservation();
              }}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gold-glow-button"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>

            {/* Mobile Drawer Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-6 lg:hidden animate-fade-in">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <Crown className="w-6 h-6 text-[#d4af37]" />
              <span className="font-serif-luxury text-xl font-bold text-gold-gradient">
                BALAJI RESTAURANT
              </span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-full border border-zinc-700 text-zinc-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-4 py-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left font-serif-luxury text-2xl text-zinc-300 hover:text-[#d4af37] transition-colors py-2 border-b border-zinc-900"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-zinc-800">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenSommelierGuide();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] font-semibold"
            >
              <Wine className="w-4 h-4 text-amber-400" />
              <span>Launch Pairing Guide</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-black bg-gold-glow-button text-center"
            >
              Book 5-Star Table
            </button>
          </div>
        </div>
      )}
    </>
  );
}
