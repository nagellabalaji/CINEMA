import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onProceedToCheckout }) {
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0); // 0.20 for 20%
  const [promoApplied, setPromoApplied] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * promoDiscount;
  const tax = (subtotal - discountAmount) * 0.05; // 5% GST
  const gratuity = (subtotal - discountAmount) * 0.10; // 10% Service
  const total = subtotal - discountAmount + tax + gratuity;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    soundscape.playClickSound();
    if (promoCode.trim().toUpperCase() === 'GOLD2026') {
      soundscape.playSuccessChime();
      setPromoDiscount(0.20);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try using "GOLD2026" for 20% VIP discount!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md animate-fade-in flex justify-end">
      <div className="w-full max-w-md bg-[#09090b] border-l border-[#d4af37]/30 h-full flex flex-col justify-between p-6 shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
            <h3 className="font-serif-luxury text-xl font-bold text-white">Your Balaji Order</h3>
            <span className="text-xs bg-[#d4af37]/20 text-[#d4af37] px-2 py-0.5 rounded-full font-bold">
              {cartItems.length} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <ShoppingBag className="w-12 h-12 text-zinc-600 mx-auto animate-bounce" />
              <p className="text-sm text-zinc-400">Your gastronomy order is currently empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800 justify-between"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-zinc-800"
                />

                <div className="flex-1 space-y-1">
                  <h4 className="font-bold text-xs text-white leading-tight">{item.name}</h4>
                  <span className="text-xs text-gold-gradient font-bold">₹{item.price}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center border border-zinc-800 rounded-lg bg-black/60">
                    <button
                      onClick={() => {
                        soundscape.playClickSound();
                        onUpdateQuantity(item.id, item.quantity - 1);
                      }}
                      className="px-2 py-1 text-zinc-400 hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold text-white">{item.quantity}</span>
                    <button
                      onClick={() => {
                        soundscape.playClickSound();
                        onUpdateQuantity(item.id, item.quantity + 1);
                      }}
                      className="px-2 py-1 text-zinc-400 hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      soundscape.playClickSound();
                      onRemoveItem(item.id);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo Code Input & Summary Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-zinc-800 pt-4 space-y-4">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (e.g. GOLD2026)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-black border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono focus:border-[#d4af37]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-zinc-800 hover:bg-[#d4af37] hover:text-black font-bold text-xs rounded-xl transition-all"
              >
                Apply
              </button>
            </form>

            {promoApplied && (
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
                <Tag className="w-3.5 h-3.5" /> VIP 20% Promo Discount Applied!
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1 text-xs text-zinc-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">₹{subtotal.toFixed(2)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>VIP Discount (-20%)</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Charge (10%)</span>
                <span>₹{gratuity.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-zinc-800 pt-2 text-base font-bold text-white">
                <span>Total Amount</span>
                <span className="text-gold-gradient">₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Trigger */}
            <button
              onClick={() => {
                soundscape.playSuccessChime();
                onProceedToCheckout(cartItems, total);
              }}
              className="w-full py-3.5 rounded-2xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl"
            >
              <span>Place Order & Track Live</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
