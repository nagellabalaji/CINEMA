import React, { useState } from 'react';
import { TABLES_LAYOUT } from '../data/restaurantData';
import { Calendar, Users, Clock, Crown, Sparkles, CheckCircle2, MapPin, Wine, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundscape } from '../utils/audioSynth';

export default function ReservationSection({ initialBookingData }) {
  const [step, setStep] = useState(1);
  const [guests, setGuests] = useState(initialBookingData?.guestCount || '2 Guests');
  const [date, setDate] = useState(initialBookingData?.resDate || 'Tonight');
  const [time, setTime] = useState(initialBookingData?.resTime || '8:00 PM');
  const [selectedTable, setSelectedTable] = useState(TABLES_LAYOUT[0]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [occasion, setOccasion] = useState('Anniversary Celebration');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleNextStep = () => {
    soundscape.playClickSound();
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    soundscape.playClickSound();
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleConfirmReservation = (e) => {
    e.preventDefault();
    soundscape.playSuccessChime();
    
    // Trigger celebratory gold confetti burst
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#f3e5ab', '#dc2626', '#ffffff']
    });

    setBookingConfirmed(true);
  };

  return (
    <section id="reservation" className="py-24 relative z-10 bg-[#09090b]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" /> Bespoke VIP Dining
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Reserve Your <span className="text-gold-gradient">Royal Table</span>
          </h2>
          <p className="text-sm text-zinc-400 font-light">
            Select your preferred seating zone, table arrangement, and dining preferences for an unforgettable evening.
          </p>
        </div>

        {/* Wizard Booking Container */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-10 border border-[#d4af37]/40 shadow-2xl space-y-8">
          {!bookingConfirmed ? (
            <>
              {/* Progress Steps Header */}
              <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
                {[
                  { num: 1, label: 'Date & Time' },
                  { num: 2, label: 'Table Floorplan' },
                  { num: 3, label: 'Guest Details' }
                ].map((s) => (
                  <div key={s.num} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        step === s.num
                          ? 'bg-gold-glow-button text-black shadow-lg'
                          : step > s.num
                          ? 'bg-emerald-500 text-black'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {step > s.num ? '✓' : s.num}
                    </div>
                    <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 1: Date, Time & Guest Count */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    1. Choose Seating Date & Party Size
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Guests Select */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase font-semibold text-amber-200 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> Party Size
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      >
                        <option value="1 Guest">1 Guest (Solo Gastronomy)</option>
                        <option value="2 Guests">2 Guests (Couples)</option>
                        <option value="4 Guests">4 Guests (Party)</option>
                        <option value="6 Guests">6 Guests (VIP Lounge)</option>
                        <option value="10+ Guests">10+ Guests (Royal Hall)</option>
                      </select>
                    </div>

                    {/* Date Select */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase font-semibold text-amber-200 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Date
                      </label>
                      <select
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      >
                        <option value="Tonight">Tonight (August 12)</option>
                        <option value="Tomorrow">Tomorrow (August 13)</option>
                        <option value="Friday Night">Friday Night (August 14)</option>
                        <option value="Saturday Night">Saturday Night (August 15)</option>
                      </select>
                    </div>

                    {/* Time Select */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase font-semibold text-amber-200 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Seating Time
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      >
                        <option value="6:30 PM">6:30 PM (Early Twilight)</option>
                        <option value="8:00 PM">8:00 PM (Prime Evening)</option>
                        <option value="9:30 PM">9:30 PM (Late Night Tasting)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider shadow-lg"
                    >
                      Select Table Floor Plan →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Interactive Table Floor Plan Selection */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    2. Select Interactive Dining Table Location
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TABLES_LAYOUT.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => {
                          if (t.status === 'Available') {
                            soundscape.playClickSound();
                            setSelectedTable(t);
                          }
                        }}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          t.status !== 'Available'
                            ? 'opacity-40 border-zinc-800 bg-zinc-900/40 cursor-not-allowed'
                            : selectedTable.id === t.id
                            ? 'border-[#d4af37] bg-[#d4af37]/20 shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                            : 'border-zinc-800 bg-black/60 hover:border-zinc-700'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-serif-luxury text-base font-bold text-white">{t.name}</span>
                            <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded text-amber-300 font-semibold">
                              {t.area}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400">View: {t.view}</p>
                          <span className="text-[10px] text-zinc-500">Up to {t.capacity} Guests</span>
                        </div>

                        <div className="text-right">
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              t.status === 'Available'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-red-500/20 text-red-300'
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={handlePrevStep}
                      className="px-6 py-3 rounded-xl border border-zinc-800 text-zinc-300 text-xs font-bold uppercase"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider shadow-lg"
                    >
                      Enter Guest Info →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Guest Info & Confirmation */}
              {step === 3 && (
                <form onSubmit={handleConfirmReservation} className="space-y-6 animate-fade-in">
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    3. Guest Information & Preferences
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-300">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Lord / Lady Sterling"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-300">VIP Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="sterling@luxury.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-300">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+33 1 42 68 55 00"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-300">Dining Occasion</label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                      >
                        <option value="Anniversary Celebration">Anniversary Celebration</option>
                        <option value="Birthday Dinner">Birthday Dinner</option>
                        <option value="Executive Business Meeting">Executive Business Meeting</option>
                        <option value="Casual Gastronomy">Casual Gastronomy</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-300">Dietary Preferences / Special Requests</label>
                    <textarea
                      rows="2"
                      placeholder="Specify allergies, wine preferences, or floral arrangements..."
                      value={dietaryNotes}
                      onChange={(e) => setDietaryNotes(e.target.value)}
                      className="w-full bg-black/70 border border-zinc-800 focus:border-[#d4af37] rounded-xl p-3 text-xs text-white"
                    />
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-6 py-3 rounded-xl border border-zinc-800 text-zinc-300 text-xs font-bold uppercase"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-xl bg-gold-glow-button text-black font-bold text-xs uppercase tracking-wider shadow-2xl flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Confirm & Issue VIP Pass</span>
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            /* CONFIRMED GOLD VIP RESERVATION PASS CARD */
            <div className="text-center space-y-6 py-6 animate-fade-in max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d4af37]">
                  Reservation Confirmed • Pass Issued
                </span>
                <h3 className="font-serif-luxury text-3xl font-bold text-white">
                  Welcome to L'ÉTOILE D'OR
                </h3>
                <p className="text-xs text-zinc-300">
                  An email confirmation pass has been sent to <span className="text-amber-300 font-bold">{guestEmail}</span>.
                </p>
              </div>

              {/* Virtual Gold Pass Ticket */}
              <div className="bg-gradient-to-br from-[#1a170d] via-[#2a2414] to-black p-6 rounded-2xl border-2 border-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.3)] text-left space-y-4">
                <div className="flex items-center justify-between border-b border-[#d4af37]/40 pb-3">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-[#d4af37]" />
                    <span className="font-serif-luxury text-lg font-bold text-gold-gradient">L'ÉTOILE D'OR</span>
                  </div>
                  <span className="text-[10px] bg-[#d4af37] text-black font-bold px-2.5 py-1 rounded-full uppercase">VIP PASS</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase">Guest Name</span>
                    <span className="font-bold text-white">{guestName || 'Valued VIP Guest'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase">Table Assigned</span>
                    <span className="font-bold text-amber-300">{selectedTable.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase">Date & Time</span>
                    <span className="font-bold text-white">{date} at {time}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase">Party Size</span>
                    <span className="font-bold text-white">{guests}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#d4af37]/20 flex items-center justify-between text-[10px] text-zinc-400">
                  <span>Pass Code: #LETOILE-2026-VIP</span>
                  <span>Paris, France</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setBookingConfirmed(false);
                  setStep(1);
                }}
                className="px-6 py-2.5 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs font-semibold hover:border-[#d4af37]"
              >
                Make Another Booking
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
