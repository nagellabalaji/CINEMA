import React, { useState, useEffect } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import RecipeFinderSection from './components/RecipeFinderSection';
import SommelierGuide from './components/SommelierGuide';
import MenuSection from './components/MenuSection';
import DishDetailModal from './components/DishDetailModal';
import FeaturedCarousel from './components/FeaturedCarousel';
import Dish3DShowcase from './components/Dish3DShowcase';
import AboutTimeline from './components/AboutTimeline';
import ChefSection from './components/ChefSection';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import ReservationSection from './components/ReservationSection';
import CartDrawer from './components/CartDrawer';
import OrderTrackerModal from './components/OrderTrackerModal';
import SearchModal from './components/SearchModal';
import EasterEggModal from './components/EasterEggModal';
import Footer from './components/Footer';
import { Sparkles, PhoneCall } from 'lucide-react';
import { soundscape } from './utils/audioSynth';

export default function App() {
  // Cart state
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('balaji_favorites');
      return saved ? JSON.parse(saved) : ['dish-1', 'dish-6'];
    } catch {
      return ['dish-1', 'dish-6'];
    }
  });

  // Modal Visibility States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSommelierGuideOpen, setIsSommelierGuideOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [selectedDishModal, setSelectedDishModal] = useState(null);
  const [heroBookingData, setHeroBookingData] = useState(null);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState(null);
  const [completedOrderTotal, setCompletedOrderTotal] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('balaji_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.warn(e);
    }
  }, [favorites]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (dish) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
    showToast(`Added "${dish.name}" to Balaji Order!`);
  };

  const handleAddMultipleToCart = (dishes) => {
    dishes.forEach((d) => {
      handleAddToCart({
        id: `dish-custom-${Math.random()}`,
        name: d.name,
        price: d.price,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85',
        quantity: 1
      });
    });
    showToast('Full Balaji Family Tasting Experience added to cart!');
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        showToast('Removed from your favorites');
        return prev.filter((f) => f !== id);
      } else {
        showToast('Saved to your favorites ❤️');
        return [...prev, id];
      }
    });
  };

  const handleProceedToCheckout = (items, total) => {
    setIsCartOpen(false);
    setCompletedOrderTotal(total);
    setIsOrderTrackerOpen(true);
    setCartItems([]);
  };

  const handleHeroExplore = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroReservation = (data) => {
    setHeroBookingData(data);
    const el = document.getElementById('reservation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#e4e4e7] selection:bg-[#d4af37] selection:text-black font-sans">
      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* Floating Canvas Particles */}
      <ParticleCanvas />

      {/* Navigation Header */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenReservation={() => {
          const el = document.getElementById('reservation');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenSommelierGuide={() => setIsSommelierGuideOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenReservation={handleHeroReservation}
        onExploreMenu={handleHeroExplore}
        onOpenSommelierGuide={() => setIsSommelierGuideOpen(true)}
      />

      {/* Dedicated DummyJSON Live Recipe Finder Highlight Section */}
      <RecipeFinderSection
        onAddToCart={handleAddToCart}
        onSelectDish={(dish) => setSelectedDishModal(dish)}
      />

      {/* Featured 3D Coverflow Carousel */}
      <FeaturedCarousel
        onAddToCart={handleAddToCart}
        onSelectDish={(dish) => setSelectedDishModal(dish)}
      />

      {/* Interactive Menu Section */}
      <MenuSection
        onAddToCart={handleAddToCart}
        onSelectDish={(dish) => setSelectedDishModal(dish)}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Anatomical 3D Dish Showcase */}
      <Dish3DShowcase onAddToCart={handleAddToCart} />

      {/* Heritage & Timeline Section */}
      <AboutTimeline />

      {/* Master Chefs Profiles */}
      <ChefSection />

      {/* Customer Reviews & Testimonials */}
      <TestimonialsSection />

      {/* Pinterest Masonry Gallery */}
      <GallerySection />

      {/* Interactive Table Reservation Section */}
      <ReservationSection initialBookingData={heroBookingData} />

      {/* Luxury Footer */}
      <Footer onOpenEasterEgg={() => setIsEasterEggOpen(true)} />

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <DishDetailModal
        dish={selectedDishModal}
        onClose={() => setSelectedDishModal(null)}
        onAddToCart={handleAddToCart}
        isFavorite={selectedDishModal ? favorites.includes(selectedDishModal.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      <SommelierGuide
        isOpen={isSommelierGuideOpen}
        onClose={() => setIsSommelierGuideOpen(false)}
        onAddMultipleToCart={handleAddMultipleToCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDish={(dish) => setSelectedDishModal(dish)}
        onAddToCart={handleAddToCart}
      />

      <OrderTrackerModal
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
        orderItems={cartItems}
        orderTotal={completedOrderTotal}
      />

      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
      />

      {/* Toast Notification Floating Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 glass-panel-gold px-5 py-3 rounded-2xl border border-[#d4af37] shadow-2xl text-xs font-bold text-white flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating VIP Concierge WhatsApp Button */}
      <a
        href="https://wa.me/?text=Hello%20BALAJI%20RESTAURANT%205%20STAR%20HOTEL%20Concierge"
        target="_blank"
        rel="noopener noreferrer"
        title="Contact VIP Concierge on WhatsApp"
        className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:scale-110 transition-all flex items-center gap-2 border border-emerald-400"
      >
        <PhoneCall className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Balaji Concierge</span>
      </a>
    </div>
  );
}
