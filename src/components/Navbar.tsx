import React from 'react';
import { Pizza, Phone, Menu, X, ShoppingBag, Globe } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  cartCount: number;
  onCartClick: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({
  currentLanguage,
  setLanguage,
  cartCount,
  onCartClick,
  activeSection,
  setActiveSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'overview', labelFR: 'Accueil', labelEN: 'Home' },
    { id: 'menu', labelFR: 'Carte & Menu', labelEN: 'Menu' },
    { id: 'reviews', labelFR: 'Avis Clients', labelEN: 'Reviews' },
    { id: 'about', labelFR: 'À Propos', labelEN: 'About' },
    { id: 'directions', labelFR: 'Accès & Contact', labelEN: 'Visit' },
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    // Smooth scroll to top of viewport or content
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs" id="main-navigation-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Brand */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('overview')}
            id="navbar-brand-logo"
          >
            <div className="bg-red-600 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Pizza className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg tracking-tight text-gray-900 leading-none">
                PIZZA UP!
              </span>
              <span className="font-sans font-medium text-[10px] tracking-wide text-red-600 font-extrabold uppercase leading-none mt-1">
                Akid Lotfi • Oran
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8" id="desktop-nav-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                  activeSection === item.id 
                    ? 'text-red-600 font-semibold' 
                    : 'text-gray-600 hover:text-red-500'
                }`}
                id={`nav-${item.id}`}
              >
                {currentLanguage === 'FR' ? item.labelFR : item.labelEN}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4" id="desktop-nav-actions">
            {/* Language Selector */}
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
              <button
                onClick={() => setLanguage('FR')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                  currentLanguage === 'FR'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
                id="lang-fr-btn"
              >
                FR
              </button>
              <button
                onClick={() => setLanguage('EN')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                  currentLanguage === 'EN'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
                id="lang-en-btn"
              >
                EN
              </button>
            </div>

            {/* Telephone Call shortcut */}
            <a
              href="tel:0560464310"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-700 bg-gray-50 hover:bg-red-50 hover:text-red-600 transition-colors border border-gray-100"
              id="call-us-navbar"
            >
              <Phone className="h-4 w-4 text-red-500" />
              <span>0560 46 43 10</span>
            </a>
          </div>

          {/* Mobile Right Controls (Hamburger) */}
          <div className="flex md:hidden items-center gap-3" id="mobile-nav-actions">
            {/* Language Switch Quick Action */}
            <button
              onClick={() => setLanguage(currentLanguage === 'FR' ? 'EN' : 'FR')}
              className="flex items-center gap-1 p-2 rounded-lg bg-gray-50 text-gray-700 border border-gray-100 text-xs font-bold"
              title="Toggle Language"
              id="mobile-lang-toggle"
            >
              <Globe className="h-4 w-4 text-red-500" />
              <span>{currentLanguage}</span>
            </button>

            {/* Menu Open/Close Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-gray-50 border border-gray-100 text-gray-700"
              id="hamburger-navigation-button"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation List */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 shadow-lg" id="mobile-menu-drawer">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`py-3 px-4 rounded-lg font-sans text-left text-sm font-semibold transition-colors ${
                  activeSection === item.id 
                    ? 'bg-red-50 text-red-600' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {currentLanguage === 'FR' ? item.labelFR : item.labelEN}
              </button>
            ))}

            <div className="border-t border-gray-100 my-2 pt-3 flex flex-col gap-3">
              <a
                href="tel:0560464310"
                className="flex items-center justify-center gap-2 py-3 bg-red-600 text-white rounded-lg text-sm font-bold shadow-sm"
                id="mobile-call-us"
              >
                <Phone className="h-4 w-4" />
                <span>Appeler : 0560 46 43 10</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
