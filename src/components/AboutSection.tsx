import React from 'react';
import { Pizza, Heart, Star, User, Sparkles, Smile, ShieldCheck, Soup } from 'lucide-react';
import { Language } from '../types';

interface AboutSectionProps {
  currentLanguage: Language;
}

export default function AboutSection({ currentLanguage }: AboutSectionProps) {
  // Translations
  const t = {
    title: currentLanguage === 'FR' ? 'Notre Histoire : Pizza UP!' : 'Our Story: Pizza UP!',
    subtitle: currentLanguage === 'FR'
      ? 'De l\'amour de l\'Italie aux quartiers animés d\'El Bahia.'
      : 'From the love of Italy to the vibrant streets of El Bahia.',
    ourPhilosophy: currentLanguage === 'FR' ? 'Notre Philosophie' : 'Our Philosophy',
    doughTitle: currentLanguage === 'FR' ? 'La Pâte du Paradis (Fermentation 48h)' : 'Heavenly Dough (48h Fermentation)',
    doughDesc: currentLanguage === 'FR'
      ? 'Notre secret est simple mais exigeant. Nous laissons mûrir notre pâte pendant 48 heures complètes à température contrôlée. Cela permet aux arômes de se développer intensément tout en décomposant les amidons, rendant la croûte incroyablement légère, alvéolée, croustillante et digeste.'
      : 'Our secret is simple yet rigorous. We let our dough mature for a full 48 hours under controlled temperatures. This allows the gourmet aromas to fully develop while breaking down complex starches, rendering the final crust incredibly light, bubbly, crispy, and exceptionally easy to digest.',
    ingredientsTitle: currentLanguage === 'FR' ? 'Fournisseurs d\'Exception' : 'Exceptional Sourcing',
    ingredientsDesc: currentLanguage === 'FR'
      ? 'De la mozzarella Fior di Latte de première qualité, une sauce élaborée avec des tomates gorgées de soleil, et bien sûr, de savoureuses spécialités locales d\'Oran. Nos merguez sont fabriquées de manière artisanale chez l\'un des meilleurs maîtres bouchers de la ville.'
      : 'Top-tier Fior di Latte mozzarella, custom-simmered rich sun-drenched tomato sauce, and local Algerian gourmet specialities. Our merguez sausage is crafted by one of the finest butchers in Oran, ensuring impeccable taste and freshness.',
    teamTitle: currentLanguage === 'FR' ? 'Un Service Cool & Propre' : 'Friendly & Clean Vibe',
    teamDesc: currentLanguage === 'FR'
      ? 'Une cuisine entièrement ouverte où règne la transparence. Des pizzaïolos souriants qui travaillent à la vue de tous, combinant le respect strict des mesures d\'hygiène les plus pointues et une rapidité d\'exécution remarquable. L\'ambiance conviviale d\'Akid Lotfi à chaque coin de table !'
      : 'A completely open kitchen layout where transparency is king. Smiling skilled chefs prepare pizzas live under rigorous hygienic standards with impressive speed. Experience the warm community spirit and friendly vibe of Akid Lotfi at every table!',
    visitUs: currentLanguage === 'FR' ? 'Venez nous voir à Akid Lotfi Oran' : 'Visit Us at Akid Lotfi Oran',
  };

  return (
    <div className="space-y-16 py-4" id="about-section-container">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto" id="about-header">
        <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
          {t.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          {t.subtitle}
        </p>
      </div>

      {/* Editorial Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" id="about-editorial-grid">
        {/* Left column: Narrative Text cards */}
        <div className="space-y-8" id="about-text-blocks">
          {/* Philosophy Card block */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all shadow-xs" id="philosophy-block">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-50 text-red-600 p-2.5 rounded-xl">
                <Soup className="h-5 w-5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-gray-900">
                {t.doughTitle}
              </h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t.doughDesc}
            </p>
          </div>

          {/* Sourcing Card block */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all shadow-xs" id="sourcing-block">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-amber-50 text-amber-600 p-2.5 rounded-xl">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-gray-900">
                {t.ingredientsTitle}
              </h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t.ingredientsDesc}
            </p>
          </div>

          {/* Cooking team and clean layout Card block */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all shadow-xs" id="clean-team-block">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-gray-900">
                {t.teamTitle}
              </h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t.teamDesc}
            </p>
          </div>
        </div>

        {/* Right column: Image-rich side grid featuring dough & visual setup */}
        <div className="relative" id="about-visuals-col">
          <div className="grid grid-cols-2 gap-4">
            {/* Image 1: Making Pizza Dough close-up */}
            <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md hover:scale-102 transition-transform duration-300" id="visual-dough-making">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&auto=format&fit=crop&q=60"
                alt="Pizza dough making"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold font-sans">
                Pétrissage à la main
              </span>
            </div>

            {/* Image 2: Wood-fired oven baking with glowing embers */}
            <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md hover:scale-102 transition-transform duration-300 mt-6" id="visual-oven-firing">
              <img
                src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=60"
                alt="Wood fire oven baking"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold font-sans">
                Four à Bois & Braises
              </span>
            </div>

            {/* Image 3: Cozy visual space with friendly team vibes */}
            <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md hover:scale-102 transition-transform duration-300 -mt-6" id="visual-interior-dinein">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60"
                alt="Restaurant interior cozy space"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold font-sans">
                Ambiance Akid Lotfi
              </span>
            </div>

            {/* Image 4: Beautiful plated Margherita close-up with bubbling cheese */}
            <div className="rounded-2xl overflow-hidden aspect-square relative shadow-md hover:scale-102 transition-transform duration-300" id="visual-pizza-plating">
              <img
                src="/src/assets/images/margherita_pizza_1781959063776.jpg"
                alt="Plated Neapolitan pizza"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold font-sans">
                Pizza Margherita fraîche
              </span>
            </div>
          </div>

          {/* Centered glowing bubble */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-4 rounded-2xl shadow-xl border-4 border-white flex flex-col items-center justify-center text-center w-24 h-24 rotate-3" id="glowing-bubble-badge">
            <Pizza className="h-6 w-6 shrink-0 text-white animate-spin-slow" />
            <span className="font-sans font-black text-[10px] uppercase tracking-wider block mt-1">48H DOUGH</span>
          </div>
        </div>
      </div>
    </div>
  );
}
