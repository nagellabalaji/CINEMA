import React, { useState } from 'react';
import { Wine, Check, RefreshCw, X, ShoppingBag } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function SommelierGuide({ isOpen, onClose, onAddMultipleToCart }) {
  const [mood, setMood] = useState('romantic');
  const [dietary, setDietary] = useState('omnivore');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  if (!isOpen) return null;

  const moods = [
    { id: 'romantic', label: 'Romantic Candlelight', icon: '💖' },
    { id: 'michelin', label: '5-Star Royal Feast', icon: '👑' },
    { id: 'sensory', label: 'Sensory Gastronomy', icon: '✨' },
    { id: 'business', label: 'VIP Business Dinner', icon: '💼' }
  ];

  const dietaries = [
    { id: 'omnivore', label: 'Chef Signature (Omnivore)' },
    { id: 'pescatarian', label: 'Seafood & Tandoori' },
    { id: 'vegetarian', label: 'Royal Botanical & Paneer' }
  ];

  const handleGenerateRecommendation = () => {
    soundscape.playClickSound();
    setIsAnalyzing(true);
    setRecommendation(null);

    setTimeout(() => {
      soundscape.playSuccessChime();
      setIsAnalyzing(false);

      if (dietary === 'vegetarian') {
        setRecommendation({
          title: "The Royal Botanical & Truffle Paneer Experience",
          pairing: "Fresh Mango Thandai & Cardamom Masala Chai",
          notes: "Curated by Chef Balaji around rare saffron-infused paneer tikka, 24-hour slow cooked dal makhani, and pistachio kulfi.",
          dishes: [
            { name: "Crispy Saffron Paneer Tikka", price: 420 },
            { name: "Dal Makhani Velvet Royale", price: 390 },
            { name: "Saffron Pistachio Kulfi & Gulab Jamun", price: 280 }
          ],
          totalPrice: 1090
        });
      } else if (dietary === 'pescatarian') {
        setRecommendation({
          title: "Balaji Tandoori & Deep Sea Gastronomy",
          pairing: "Spiced Pomegranate Cooler & Mint Chaas",
          notes: "Focused on tandoori charcoal marinades, saffron dum rice, and cooling tropical mint elixirs.",
          dishes: [
            { name: "Hyderabadi Dum Biryani Imperial", price: 680 },
            { name: "Crispy Saffron Paneer Tikka", price: 420 },
            { name: "Saffron Pistachio Kulfi & Gulab Jamun", price: 280 }
          ],
          totalPrice: 1380
        });
      } else {
        setRecommendation({
          title: "The Crown Balaji Royal Thali Symphony",
          pairing: "Royal Spice & Mango Elixir",
          notes: "Our signature 5-star culinary feast: Royal thali with saffron basmati, butter chicken grand legacy, and pistachio dessert.",
          dishes: [
            { name: "Balaji Royal Special Thali Feast", price: 850 },
            { name: "Butter Chicken Grand Legacy", price: 580 },
            { name: "Saffron Pistachio Kulfi & Gulab Jamun", price: 280 }
          ],
          totalPrice: 1710
        });
      }
    }, 1200);
  };

  const handleAddAllToCart = () => {
    if (!recommendation) return;
    soundscape.playSuccessChime();
    onAddMultipleToCart(recommendation.dishes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-2xl glass-panel-gold rounded-3xl p-6 sm:p-8 border border-[#d4af37]/50 shadow-[0_25px_70px_rgba(212,175,55,0.25)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-[#d4af37] flex items-center justify-center text-[#d4af37]">
              <Wine className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-gold-gradient">
                Balaji Flavor & Beverage Matcher
              </h3>
              <p className="text-xs text-zinc-400">Handcrafted Multi-Course Gastronomy & Beverage Pairing</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Select Mood */}
        <div className="space-y-4 mb-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-amber-200">
            1. Select Dining Vibe & Occasion
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {moods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                className={`p-3 rounded-2xl border text-xs font-medium flex flex-col items-center gap-2 transition-all ${
                  mood === m.id
                    ? 'border-[#d4af37] bg-[#d4af37]/20 text-white shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-xl">{m.icon}</span>
                <span className="text-center">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Select Dietary */}
        <div className="space-y-4 mb-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-amber-200">
            2. Dietary Preference
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {dietaries.map((d) => (
              <button
                key={d.id}
                onClick={() => setDietary(d.id)}
                className={`py-2.5 px-4 rounded-xl border text-xs font-medium transition-all ${
                  dietary === d.id
                    ? 'border-[#d4af37] bg-[#d4af37]/20 text-white font-bold'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerateRecommendation}
          disabled={isAnalyzing}
          className="w-full py-3.5 rounded-2xl font-bold uppercase tracking-wider text-black bg-gold-glow-button flex items-center justify-center gap-2 text-xs mb-6 shadow-xl"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Matching Balaji Royal Flavor Profiles...</span>
            </>
          ) : (
            <>
              <Wine className="w-4 h-4" />
              <span>Match 5-Star Tasting Menu</span>
            </>
          )}
        </button>

        {/* Result Card */}
        {recommendation && (
          <div className="bg-black/60 border border-[#d4af37]/40 rounded-2xl p-5 space-y-4 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">Chef Handcrafted 5-Star Menu</span>
                <h4 className="font-serif-luxury text-lg font-bold text-white">{recommendation.title}</h4>
              </div>
              <span className="text-xl font-bold text-gold-gradient">₹{recommendation.totalPrice}</span>
            </div>

            <div className="flex items-start gap-2 text-xs text-amber-200/90 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
              <Wine className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300">Beverage Pairing: </span>
                {recommendation.pairing}
              </div>
            </div>

            <p className="text-xs text-zinc-300 italic">"{recommendation.notes}"</p>

            {/* Dish List */}
            <div className="space-y-2">
              {recommendation.dishes.map((dish, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-zinc-900">
                  <span className="text-zinc-200 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#d4af37]" /> {dish.name}
                  </span>
                  <span className="font-semibold text-zinc-400">₹{dish.price}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleAddAllToCart}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Entire 5-Star Experience to Order</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
