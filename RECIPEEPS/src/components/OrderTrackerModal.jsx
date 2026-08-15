import React, { useState, useEffect } from 'react';
import { X, UtensilsCrossed, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundscape } from '../utils/audioSynth';

export default function OrderTrackerModal({ isOpen, onClose, orderItems, orderTotal }) {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentStep(1);

    const t1 = setTimeout(() => setCurrentStep(2), 3000); // Master Chef preparing
    const t2 = setTimeout(() => setCurrentStep(3), 7000); // Plating & Garnishing
    const t3 = setTimeout(() => {
      setCurrentStep(4); // Plated & Ready for Table
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      soundscape.playSuccessChime();
    }, 11000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = [
    { num: 1, title: 'Order Received', desc: 'Sent to Master Kitchen' },
    { num: 2, title: 'Tandoori Charcoal Cooking', desc: 'Executive Chef Balaji preparing' },
    { num: 3, title: 'Royal Plating', desc: 'Garnishing with Saffron & Silver Leaf' },
    { num: 4, title: 'Ready for Table', desc: 'Service team presenting to your seating' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-xl glass-panel-gold rounded-3xl p-6 sm:p-8 border border-[#d4af37]/50 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-4">
          <div className="flex items-center gap-3">
            <UtensilsCrossed className="w-5 h-5 text-[#d4af37]" />
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">Live Kitchen Tracker</h3>
              <p className="text-xs text-amber-300">Order ID: #BALAJI-5STAR-772</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Step Progress Bar */}
        <div className="space-y-4">
          {steps.map((st) => {
            const isCompleted = currentStep > st.num;
            const isCurrent = currentStep === st.num;
            return (
              <div
                key={st.num}
                className={`p-4 rounded-2xl border flex items-center gap-4 transition-all ${
                  isCurrent
                    ? 'border-[#d4af37] bg-[#d4af37]/20 shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-102'
                    : isCompleted
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-zinc-800 bg-zinc-900/40 opacity-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-500 text-black'
                      : isCurrent
                      ? 'bg-gold-glow-button text-black animate-pulse'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {isCompleted ? '✓' : st.num}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-white">{st.title}</h4>
                  <p className="text-xs text-zinc-300 font-light">{st.desc}</p>
                </div>
                {isCurrent && <Flame className="w-5 h-5 text-amber-400 animate-bounce" />}
              </div>
            );
          })}
        </div>

        {/* Live Order Items Summary */}
        <div className="bg-black/60 p-4 rounded-2xl border border-zinc-800 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-zinc-400 block">Ordered Gastronomy:</span>
          <div className="space-y-1">
            {orderItems.map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs text-zinc-300">
                <span>{item.quantity}x {item.name}</span>
                <span className="font-bold text-gold-gradient">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 pt-2 flex justify-between text-sm font-bold text-white">
            <span>Total Paid</span>
            <span className="text-gold-gradient">₹{orderTotal ? orderTotal.toFixed(2) : '0.00'}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs font-bold uppercase tracking-wider hover:border-[#d4af37]"
        >
          Close & Enjoy 5-Star Ambiance
        </button>
      </div>
    </div>
  );
}
