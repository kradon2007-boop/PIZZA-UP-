/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pizza, Phone, MapPin, Star, Clock, Globe, ArrowUp, Heart, Smile, Sparkles } from 'lucide-react';

import Navbar from './components/Navbar';
import Overview from './components/Overview';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import DirectionsSection from './components/DirectionsSection';
import CartDrawer from './components/CartDrawer';

import { Language, CartItem, Review, MenuItem, CustomizationOptions } from './types';
import { initialReviews } from './data/menu';

export default function App() {
  const [currentLanguage, setLanguage] = useState<Language>('FR');
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Toggle back to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync state values with local storage if desired to keep safe during manual refreshes
  useEffect(() => {
    const savedCart = localStorage.getItem('pizzaup_cart');
    if (savedCart) {
      try {
        const parsed: CartItem[] = JSON.parse(savedCart);
        // Exclude mousse and tiramisu to ensure the user does not see them
        const cleaned = parsed.filter(item => item.menuItemId !== 'moussechocolat' && item.menuItemId !== 'tiramisurevisite');
        setCartItems(cleaned);
        localStorage.setItem('pizzaup_cart', JSON.stringify(cleaned));
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    } else {
      setCartItems([]);
    }

    const savedReviews = localStorage.getItem('pizzaup_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        console.error('Failed to parse reviews', e);
      }
    }
  }, []);

  const handleSaveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('pizzaup_cart', JSON.stringify(items));
  };

  // Cart Handlers
  const handleAddToCart = (item: MenuItem, qty: number, customization: CustomizationOptions) => {
    // Generate a configuration hash key to match identical configurations
    const configHash = `${item.id}-${customization.size}-${customization.crust}-${customization.extraCheese ? 'y' : 'n'}-${customization.extraOlives ? 'y' : 'n'}-${customization.extraMushrooms ? 'y' : 'n'}-${customization.extraOnion ? 'y' : 'n'}`;
    
    const existingIndex = cartItems.findIndex(i => {
      const sameItem = i.menuItemId === item.id;
      const sameSize = i.customization.size === customization.size;
      const sameCrust = i.customization.crust === customization.crust;
      const sameCheese = i.customization.extraCheese === customization.extraCheese;
      const sameOlives = i.customization.extraOlives === customization.extraOlives;
      const sameMushrooms = i.customization.extraMushrooms === customization.extraMushrooms;
      const sameOnion = i.customization.extraOnion === customization.extraOnion;
      return sameItem && sameSize && sameCrust && sameCheese && sameOlives && sameMushrooms && sameOnion;
    });

    let updatedCart = [...cartItems];

    if (existingIndex > -1) {
      // Exist identical Choice configurations, increment counts
      updatedCart[existingIndex].quantity += qty;
    } else {
      // Calculate unit customized price
      let unitPrice = item.priceMedium;
      if (customization.size === 'Large' && item.priceLarge !== undefined) {
        unitPrice = item.priceLarge;
      } else if (customization.size === 'Mega' && item.priceMega !== undefined) {
        unitPrice = item.priceMega;
      }

      // Pizza customizations additions
      const isPizza = item.category === 'pizza-sauce-tomate' || item.category === 'pizza-sauce-blanche';
      if (isPizza) {
        if (customization.crust === 'Fromage Coulant') unitPrice += 200;
        if (customization.extraCheese) unitPrice += 150;
        if (customization.extraOlives) unitPrice += 80;
        if (customization.extraMushrooms) unitPrice += 100;
        if (customization.extraOnion) unitPrice += 70;
      }

      const newCartItem: CartItem = {
        id: `cart-instance-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        menuItemId: item.id,
        name: item.priceLarge !== undefined 
          ? `${item.name} (${customization.size === 'Medium' ? 'Medium' : customization.size === 'Large' ? 'Large' : 'Mega'})`
          : item.name,
        price: unitPrice,
        quantity: qty,
        customization
      };

      updatedCart.push(newCartItem);
    }

    handleSaveCart(updatedCart);
    setIsCartOpen(true); // show cart slide immediately for prompt response feedback!
  };

  const handleRemoveItem = (cartInstanceId: string) => {
    const updatedCart = cartItems.filter(i => i.id !== cartInstanceId);
    handleSaveCart(updatedCart);
  };

  const handleUpdateQuantity = (cartInstanceId: string, quantity: number) => {
    const updatedCart = cartItems.map(i => {
      if (i.id === cartInstanceId) {
        return { ...i, quantity };
      }
      return i;
    });
    handleSaveCart(updatedCart);
  };

  // Review Handlers
  const handleAddReview = (newReview: Review) => {
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('pizzaup_reviews', JSON.stringify(updatedReviews));
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll to designated section anchor
  const scrollTabToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col pt-16 relative overflow-hidden" id="app-viewport">
      {/* Background Decorative Shapes */}
      <div className="absolute top-[-100px] right-[-100px] w-80 h-80 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[10%] w-60 h-60 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar Container */}
      <Navbar
        currentLanguage={currentLanguage}
        setLanguage={setLanguage}
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Container Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="primary-app-workspace">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            id={`content-viewport-${activeSection}`}
          >
            {activeSection === 'overview' && (
              <Overview
                currentLanguage={currentLanguage}
                onNavigate={scrollTabToSection}
              />
            )}
            {activeSection === 'menu' && (
              <MenuSection
                currentLanguage={currentLanguage}
                onAddToCart={handleAddToCart}
              />
            )}
            {activeSection === 'reviews' && (
              <ReviewsSection
                currentLanguage={currentLanguage}
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            )}
            {activeSection === 'about' && (
              <AboutSection
                currentLanguage={currentLanguage}
              />
            )}
            {activeSection === 'directions' && (
              <DirectionsSection
                currentLanguage={currentLanguage}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer detailing maps, contacts, phone and business hours */}
      <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800" id="primary-restaurant-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8" id="footer-columns-feed">
            {/* Logo/Info Col */}
            <div className="space-y-4" id="footer-logo-col">
              <div className="flex items-center gap-2 text-white">
                <div className="bg-red-600 text-white p-2 rounded-xl">
                  <Pizza className="h-5 w-5" />
                </div>
                <span className="font-sans font-black text-lg tracking-tight">PIZZA UP!</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans mt-2">
                {currentLanguage === 'FR'
                  ? 'Une expérience culinaire unique au pôle gastronomique d\'Oran. Une pâte légère pétrie avec passion.'
                  : 'An unparalleled taste in Oran\'s top culinary hub. Fresh, light-aerated dough kneaded with passion each day.'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                <span className="font-bold">4.7 / 5</span>
                <span>• 27 avis Google Maps</span>
              </div>
            </div>

            {/* Links Columns */}
            <div className="space-y-3" id="footer-navigation-col">
              <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Navigation</h4>
              <ul className="text-xs space-y-2" id="footer-nav-list">
                <li>
                  <button onClick={() => scrollTabToSection('overview')} className="hover:text-red-500 cursor-pointer text-left">
                    {currentLanguage === 'FR' ? 'Accueil' : 'Home'}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTabToSection('menu')} className="hover:text-red-500 cursor-pointer text-left">
                    {currentLanguage === 'FR' ? 'La Carte & Pizzas' : 'Our Menu Card'}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTabToSection('reviews')} className="hover:text-red-500 cursor-pointer text-left">
                    {currentLanguage === 'FR' ? 'Avis de la Communauté' : 'Customer Reviews'}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTabToSection('about')} className="hover:text-red-500 cursor-pointer text-left">
                    {currentLanguage === 'FR' ? 'Notre Histoire' : 'Our Story'}
                  </button>
                </li>
              </ul>
            </div>

            {/* Quick Contact Columns */}
            <div className="space-y-3" id="footer-contact-col">
              <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Contact Direct</h4>
              <ul className="text-xs space-y-2 text-neutral-400" id="footer-contact-list">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-red-500 shrink-0" />
                  <a href="tel:0560464310" className="hover:text-white font-mono shrink-0 font-semibold text-neutral-200">
                    0560 46 43 10
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-500 shrink-0" />
                  <span>Akid Lotfi, Oran 31000</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-red-500 shrink-0" />
                  <span>12h00 – 01h00 Non-Stop</span>
                </li>
              </ul>
            </div>

            {/* Service Formats */}
            <div className="space-y-3" id="footer-services-col">
              <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Formules</h4>
              <div className="flex flex-col gap-2" id="footer-services-boxes">
                <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-xs flex justify-between items-center text-neutral-300">
                  <span>🍔 Dine-in (Sur place)</span>
                  <span className="text-emerald-500 font-extrabold text-[10px] uppercase">✓ OK</span>
                </div>
                <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-xs flex justify-between items-center text-neutral-300">
                  <span>🛍️ Takeaway (À emporter)</span>
                  <span className="text-emerald-500 font-extrabold text-[10px] uppercase">✓ OK</span>
                </div>
                <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl text-xs flex justify-between items-center text-neutral-300">
                  <span>🛵 Delivery (Livraison Oran)</span>
                  <span className="text-emerald-500 font-extrabold text-[10px] uppercase">✓ OK</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright segment */}
          <div className="border-t border-neutral-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" id="footer-copyright-panel">
            <p className="text-neutral-500">
              © {new Date().getFullYear()} Pizza Up! - Akid Lotfi Oran. Tous droits réservés.
            </p>
            <p className="text-neutral-500 font-sans italic flex items-center gap-1">
              <span>Fait à Oran avec amour</span>
              <Heart className="h-3.5 w-3.5 text-red-600 fill-red-600" />
            </p>
          </div>
        </div>
      </footer>



      {/* Floating back to top button anchor */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-30 bg-red-600 text-white p-3 rounded-full hover:bg-neutral-900 hover:shadow-lg hover:shadow-red-600/10 cursor-pointer transition-all border border-white/20 shadow-md transform hover:-translate-y-1"
          title="Back to top"
          id="scroll-to-top-button"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

