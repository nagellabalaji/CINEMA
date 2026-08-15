import React, { useState } from 'react';
import { Crown, MapPin, Phone, Mail, Clock, Send, Globe, Share2, MessageSquare, Key } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function Footer({ onOpenEasterEgg }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    soundscape.playSuccessChime();
    setSubscribed(true);
  };

  const instagramShots = [
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=85',
    'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=85',
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=85',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=85',
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=400&q=85',
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=85'
  ];

  return (
    <footer className="relative z-10 bg-black border-t border-[#d4af37]/30 pt-20 pb-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Col 1: Branding & Secret Vault Button */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-[#d4af37]" />
              <div className="flex flex-col">
                <span className="font-serif-luxury text-2xl font-bold text-gold-gradient">
                  BALAJI RESTAURANT
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#d4af37] font-bold">
                  5 STAR HOTEL DINING
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Certified 5-Star Hotel Dining Sanctuary. Pairing authentic ancestral recipes with royal thalis, tandoori clay oven delicacies, and private family suites.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                <Globe className="w-4 h-4" />
              </button>
              <button className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

            {/* Secret Easter Egg Password Button */}
            <button
              onClick={() => {
                soundscape.playClickSound();
                onOpenEasterEgg();
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-all cursor-pointer"
            >
              <Key className="w-4 h-4 animate-bounce" />
              <span>Unlock Secret Chef Vault 🔑</span>
            </button>
          </div>

          {/* Col 2: Location & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif-luxury text-lg font-bold text-white border-b border-zinc-800 pb-2">
              5 Star Hotel Location & Hours
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Balaji Grand Palace, MG Road City Center, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>+91 98765 43210 / 080 4123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>concierge@balajirestaurant5star.in</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p><span className="text-white font-semibold">Lunch Seating:</span> 12:00 PM – 3:30 PM</p>
                  <p><span className="text-white font-semibold">Dinner Seating:</span> 7:00 PM – 11:30 PM</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Open 7 Days a Week • Dress Code: Smart Casual / Elegant</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Instagram Grid & Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif-luxury text-lg font-bold text-white border-b border-zinc-800 pb-2">
              VIP Royal Gazette Newsletter
            </h4>
            <p className="text-xs text-zinc-400">
              Subscribe to receive exclusive family thali offers, weekend festival specials, and royal table priority.
            </p>

            {!subscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter Email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold-glow-button text-black font-bold text-xs rounded-xl"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <p className="text-xs text-emerald-400 font-bold bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
                ✨ Thank you for subscribing to Balaji Royal Gazette!
              </p>
            )}

            {/* Instagram Grid */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 block mb-2">
                @BALAJI_RESTAURANT_5STAR
              </span>
              <div className="grid grid-cols-6 gap-2">
                {instagramShots.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="Instagram Post"
                    className="w-full h-12 rounded-lg object-cover border border-zinc-800 hover:border-[#d4af37] transition-all cursor-pointer"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 BALAJI RESTAURANT 5 STAR HOTEL. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#privacy" className="hover:text-zinc-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-zinc-300">Terms of VIP Service</a>
            <a href="#sitemap" className="hover:text-zinc-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
