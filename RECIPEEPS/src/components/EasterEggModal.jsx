import React, { useState } from 'react';
import { Crown, Sparkles, Key, Gift, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundscape } from '../utils/audioSynth';

export default function EasterEggModal({ isOpen, onClose }) {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  if (!isOpen) return null;

  const handleUnlock = (e) => {
    e.preventDefault();
    soundscape.playClickSound();
    if (password.trim().toUpperCase() === 'PARIS2026') {
      soundscape.playSuccessChime();
      confetti({ particleCount: 150, spread: 90 });
      setUnlocked(true);
    } else {
      alert('Incorrect Secret Password! Hint: PARIS2026');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-md glass-panel-gold rounded-3xl p-6 sm:p-8 border border-[#d4af37]/60 shadow-[0_25px_80px_rgba(212,175,55,0.3)] text-center space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-[#d4af37] flex items-center justify-center text-[#d4af37] mx-auto">
              <Key className="w-7 h-7 animate-bounce" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif-luxury text-2xl font-bold text-gold-gradient">
                Secret Chef Vault
              </h3>
              <p className="text-xs text-zinc-300">
                Enter the secret dining code to unlock a complimentary Dom Pérignon glass & truffle appetizer voucher.
              </p>
              <p className="text-[10px] text-amber-400/80 font-mono italic">Hint: Try entering "PARIS2026"</p>
            </div>

            <input
              type="text"
              placeholder="Enter Secret Code..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/80 border border-[#d4af37]/40 rounded-xl p-3 text-center text-xs text-white uppercase tracking-widest font-mono focus:border-[#d4af37]"
            />

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider shadow-xl"
            >
              Unlock VIP Vault
            </button>
          </form>
        ) : (
          <div className="space-y-4 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
              <Gift className="w-8 h-8 animate-bounce" />
            </div>

            <h3 className="font-serif-luxury text-2xl font-bold text-white">
              Voucher Unlocked! 🎉
            </h3>

            <div className="bg-black/70 p-4 rounded-2xl border border-[#d4af37] text-left space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#d4af37] tracking-widest block">Complimentary Gift Ticket</span>
              <h4 className="font-bold text-sm text-white">Glass of Dom Pérignon 2013 & White Truffle Amuse-Bouche</h4>
              <p className="text-[11px] text-zinc-400">Present code <span className="text-amber-300 font-mono font-bold">#VIP-PARIS-GOLD</span> to your sommelier upon seating.</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider"
            >
              Claim Voucher
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
