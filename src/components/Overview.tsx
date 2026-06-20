import React from 'react';
import { motion } from 'motion/react';
import { Pizza, Star, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Heart, Sparkles, Smile, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

interface OverviewProps {
  currentLanguage: Language;
  onNavigate: (section: string) => void;
}

export default function Overview({ currentLanguage, onNavigate }: OverviewProps) {
  // Translate texts
  const t = {
    heroTag: currentLanguage === 'FR' ? 'La Pâte Divine d\'Oran' : 'The Heavenly Dough of Oran',
    heroTitle: currentLanguage === 'FR' ? 'PIZZA UP! – AKID LOTFI' : 'PIZZA UP! – AKID LOTFI',
    heroDescription: currentLanguage === 'FR' 
      ? 'Une pâte pétrie au paradis, des ingrédients rigoureusement sélectionnés et un accueil chaleureux au cœur d\'Akid Lotfi. Savourez la meilleure pizza artisanale d\'Oran.'
      : 'Prepared with dough made from heaven, meticulously selected ingredients, and a warm welcome in the heart of Akid Lotfi. Taste Oran\'s finest artisanal pizza.',
    ctaMenu: currentLanguage === 'FR' ? 'Découvrir le Menu' : 'Explore the Menu',
    ctaContact: currentLanguage === 'FR' ? 'Nous Trouver' : 'Find Us',
    statusOpen: currentLanguage === 'FR' ? 'Ouvert actuellement' : 'Open now',
    statusHours: currentLanguage === 'FR' ? 'Ferme à 01h00' : 'Closes at 1:00 AM',
    ratingTitle: currentLanguage === 'FR' ? 'Note Google Maps' : 'Google Maps Rating',
    ratingReviews: currentLanguage === 'FR' ? '27 avis clients' : '27 customer reviews',
    serviceDineIn: currentLanguage === 'FR' ? 'Sur place' : 'Dine-in',
    serviceTakeaway: currentLanguage === 'FR' ? 'À emporter' : 'Takeaway',
    serviceDelivery: currentLanguage === 'FR' ? 'Livraison' : 'Delivery',
    statDoughTitle: currentLanguage === 'FR' ? 'Pâte Divine' : 'Heavenly Dough',
    statDoughDesc: currentLanguage === 'FR' ? 'Légère & croustillante' : 'Light & hyper crispy',
    statStaffTitle: currentLanguage === 'FR' ? 'Staff Sympa' : 'Friendly Staff',
    statStaffDesc: currentLanguage === 'FR' ? 'Service rapide & cool' : 'Fast & warm service',
    statCleanTitle: currentLanguage === 'FR' ? '100% Propre' : '100% Hygienic',
    statCleanDesc: currentLanguage === 'FR' ? 'Cuisine impeccable' : 'Impeccable kitchen',
    whyChooseUs: currentLanguage === 'FR' ? 'Pourquoi Pizza Up ! ?' : 'Why Pizza Up ! ?',
  };

  return (
    <div className="space-y-16 py-4" id="overview-component">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-neutral-900 text-white" id="hero-section">
        {/* Background Image with elegant dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_pizza_1781959048719.jpg"
            alt="Pizza Up Hero"
            className="w-full h-full object-cover object-center opacity-40 scale-105 hover:scale-100 transition-transform duration-10000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 md:py-28 flex flex-col md:w-3/4 lg:w-2/3 ml-0">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 bg-red-600/90 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-6 w-fit shadow-lg shadow-red-600/30"
            id="hero-tagline-badge"
          >
            <Sparkles className="h-3 w-3 text-yellow-300 animate-pulse" />
            <span>{t.heroTag}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-white uppercase"
            id="hero-restaurant-title"
          >
            {t.heroTitle}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-gray-300 mb-8 leading-relaxed max-w-xl"
            id="hero-service-description"
          >
            {t.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
            id="hero-action-buttons-container"
          >
            <button
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-red-500 transition-all cursor-pointer shadow-lg shadow-red-600/20 hover:shadow-red-600/40 transform hover:-translate-y-0.5 active:translate-y-0"
              id="cta-menu-button"
            >
              <span>{t.ctaMenu}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('directions')}
              className="inline-flex items-center justify-center gap-2 bg-neutral-800/80 backdrop-blur-xs text-white border border-neutral-700 hover:border-white px-6 py-3.5 rounded-xl font-semibold hover:bg-neutral-800 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              id="cta-find-us-button"
            >
              <MapPin className="h-4 w-4 text-red-500" />
              <span>{t.ctaContact}</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services, Hours  Quick Info Ribbon */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6" id="quick-info-ribbon">
        {/* Hours & Availability */}
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex items-start gap-4 transition-transform hover:scale-102" id="info-availability-card">
          <div className="bg-emerald-600 text-white p-3 rounded-xl">
            <Clock className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <span className="text-emerald-800 text-xs font-bold uppercase tracking-wider block">
              {t.statusOpen}
            </span>
            <h4 className="font-sans font-bold text-lg text-emerald-950 mt-1">
              {t.statusHours}
            </h4>
            <span className="text-emerald-700 text-xs mt-1 block">
              Chaque jour : 12h00 - 01h00
            </span>
          </div>
        </div>

        {/* Services Badges */}
        <div className="bg-red-50 rounded-2xl p-6 border border-red-100 flex flex-col justify-between transition-transform hover:scale-102" id="info-delivery-card2">
          <div className="flex items-start gap-4">
            <div className="bg-red-600 text-white p-3 rounded-xl">
              <Pizza className="h-6 w-6" />
            </div>
            <div>
              <span className="text-red-800 text-xs font-bold uppercase tracking-wider block">
                Modes de service
              </span>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                  ✓ {t.serviceDineIn}
                </span>
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                  ✓ {t.serviceTakeaway}
                </span>
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                  ✓ {t.serviceDelivery}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps ratings */}
        <div 
          onClick={() => onNavigate('reviews')}
          className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex items-start gap-4 transition-all hover:scale-102 cursor-pointer group"
          id="info-google-rating-card"
        >
          <div className="bg-amber-500 text-white p-3 rounded-xl group-hover:rotate-6 transition-transform">
            <Star className="h-6 w-6 fill-current" />
          </div>
          <div className="flex-1">
            <span className="text-amber-800 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
              <span>{t.ratingTitle}</span>
              <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <h4 className="font-sans font-black text-2xl text-amber-950">4.7</h4>
              <span className="text-amber-800 text-sm">/ 5</span>
              <div className="flex items-center gap-0.5 ml-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                ))}
              </div>
            </div>
            <span className="text-amber-700 text-xs mt-1 block hover:underline">
              {t.ratingReviews} • Lire les témoignages
            </span>
          </div>
        </div>
      </section>

      {/* Signature Highlight features */}
      <section className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-xs" id="signature-highlight">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-sans font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
            {t.whyChooseUs}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            La réputation de Pizza Up ! n'est pas un secret. Nos clients parlent pour nous :
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="signature-elements-list">
          {/* Dough item */}
          <div className="text-center flex flex-col items-center p-4 group" id="feat-dough">
            <div className="h-16 w-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 border border-red-100 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-md">
              <Heart className="h-7 w-7 fill-current" />
            </div>
            <h3 className="font-sans font-bold text-lg text-gray-900">{t.statDoughTitle}</h3>
            <span className="text-xs font-semibold text-red-600 mb-2 block font-mono">"Dough made from heaven"</span>
            <p className="text-sm text-gray-500 max-w-xs">
              {currentLanguage === 'FR'
                ? 'Une fermentation lente de 48h crée un empâtement d\'une légèreté incomparable. Croustillante dehors, incroyablement moelleuse dedans.'
                : 'A slow 48-hour fermentation ensures an incredibly light dough structure. Crispy outside, delightfully soft and airy inside.'}
            </p>
          </div>

          {/* Service Staff item */}
          <div className="text-center flex flex-col items-center p-4 group" id="feat-staff">
            <div className="h-16 w-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4 border border-amber-100 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shadow-md">
              <Smile className="h-7 w-7" />
            </div>
            <h3 className="font-sans font-bold text-lg text-gray-900">{t.statStaffTitle}</h3>
            <span className="text-xs font-semibold text-amber-600 mb-2 block font-mono">"Cool & friendly team"</span>
            <p className="text-sm text-gray-500 max-w-xs">
              {currentLanguage === 'FR'
                ? 'Une équipe souriante et passionnée par l\'art de la pizza. Chez nous, la qualité va de pair avec la rapidité du service.'
                : 'Our friendly team shares a deep passion for the craft of baking authentic pizzas. Prompt and warm customer care at all times.'}
            </p>
          </div>

          {/* Cleanliness feature */}
          <div className="text-center flex flex-col items-center p-4 group" id="feat-clean">
            <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-md">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h3 className="font-sans font-bold text-lg text-gray-900">{t.statCleanTitle}</h3>
            <span className="text-xs font-semibold text-emerald-600 mb-2 block font-mono">"Spotless & Lovable Vibe"</span>
            <p className="text-sm text-gray-500 max-w-xs">
              {currentLanguage === 'FR'
                ? 'Une propreté rigoureuse et une cuisine ouverte. Tout est préparé sous vos yeux selon les meilleures normes d\'hygiène.'
                : 'Rigorous cleanliness standards and a completely open chef kitchen. Everything is prepared live, ensuring ultimate hygiene.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
