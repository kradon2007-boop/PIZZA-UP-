import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Leaf, Flame, Plus, Minus, Check, X, ShoppingBag, Info } from 'lucide-react';
import { MenuItem, Language, CustomizationOptions } from '../types';
import { menuItems } from '../data/menu';

interface MenuSectionProps {
  currentLanguage: Language;
  onAddToCart: (item: MenuItem, quantity: number, customization: CustomizationOptions) => void;
}

type CategoryType = 'all' | 'pizza-sauce-tomate' | 'pizza-sauce-blanche' | 'burgers' | 'salades' | 'desserts-sides';

export default function MenuSection({ currentLanguage, onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  // Customization Form Local State
  const [customSize, setCustomSize] = useState<'Medium' | 'Large' | 'Mega'>('Medium');
  const [customCrust, setCustomCrust] = useState<'Classique' | 'Fine' | 'Épaisse' | 'Fromage Coulant'>('Classique');
  const [extraCheese, setExtraCheese] = useState(false);
  const [extraOlives, setExtraOlives] = useState(false);
  const [extraMushrooms, setExtraMushrooms] = useState(false);
  const [extraOnion, setExtraOnion] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Translations
  const t = {
    title: currentLanguage === 'FR' ? 'Notre Carte' : 'Our Menu',
    subtitle: currentLanguage === 'FR' 
      ? 'Des ingrédients frais de qualité supérieure pour un goût inégalé.'
      : 'Fresh premium ingredients for an unmatched golden taste.',
    all: currentLanguage === 'FR' ? 'Tout le Menu' : 'All Items',
    sauceTomate: currentLanguage === 'FR' ? 'Pizzas Sauce Tomate' : 'Tomato Base Pizzas',
    sauceBlanche: currentLanguage === 'FR' ? 'Pizzas Sauce Blanche' : 'White Base Pizzas',
    burgers: currentLanguage === 'FR' ? 'Nos Burgers' : 'Our Burgers',
    salades: currentLanguage === 'FR' ? 'Fraîcheur Salades' : 'Fresh Salads',
    dessertsSides: currentLanguage === 'FR' ? 'Desserts & Accompagnements' : 'Desserts & Sides',
    addCart: currentLanguage === 'FR' ? 'Ajouter' : 'Add',
    customizeTitle: currentLanguage === 'FR' ? 'Personnaliser votre choix' : 'Customize your choice',
    chooseSize: currentLanguage === 'FR' ? '1. Choisissez la taille' : '1. Choose Size',
    chooseCrust: currentLanguage === 'FR' ? '2. Choisissez la pâte' : '2. Choose Crust',
    addExtras: currentLanguage === 'FR' ? '3. Suppléments Gourmands (en option)' : '3. Extra Toppings (optional)',
    sizeM: currentLanguage === 'FR' ? 'Medium' : 'Medium',
    sizeL: currentLanguage === 'FR' ? 'Large' : 'Large',
    sizeMega: currentLanguage === 'FR' ? 'Mega' : 'Mega',
    crustClassic: currentLanguage === 'FR' ? 'Classique' : 'Classic',
    crustThin: currentLanguage === 'FR' ? 'Fine' : 'Thin',
    crustThick: currentLanguage === 'FR' ? 'Épaisse' : 'Thick',
    crustStuffed: currentLanguage === 'FR' ? 'Stuffed Fromage Coulant (+200 DA)' : 'Stuffed Melted Cheese (+200 DA)',
    extraCheeseText: currentLanguage === 'FR' ? 'Double Fromage (+150 DA)' : 'Extra Cheese (+150 DA)',
    extraOlivesText: currentLanguage === 'FR' ? 'Olives Noires (+80 DA)' : 'Extra Olives (+80 DA)',
    extraMushroomsText: currentLanguage === 'FR' ? 'Champignons Frais (+100 DA)' : 'Extra Mushrooms (+100 DA)',
    extraOnionText: currentLanguage === 'FR' ? 'Oignons Caramélisés (+70 DA)' : 'Caramelized Onions (+70 DA)',
    qty: currentLanguage === 'FR' ? 'Quantité' : 'Quantity',
    addToCartBtn: currentLanguage === 'FR' ? 'Ajouter au Panier • ' : 'Add to Cart • ',
    vegetarian: currentLanguage === 'FR' ? 'Végétarien' : 'Vegetarian',
    spicy: currentLanguage === 'FR' ? 'Épicé' : 'Spicy',
    popular: currentLanguage === 'FR' ? 'Populaire' : 'Bestseller',
  };

  const categories = [
    { id: 'all', label: t.all },
    { id: 'pizza-sauce-tomate', label: t.sauceTomate },
    { id: 'pizza-sauce-blanche', label: t.sauceBlanche },
    { id: 'burgers', label: t.burgers },
    { id: 'salades', label: t.salades },
    { id: 'desserts-sides', label: t.dessertsSides },
  ];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return menuItems;
    return menuItems.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const openCustomizer = (item: MenuItem) => {
    // Reset customizing form for the item
    setCustomizingItem(item);
    setCustomSize('Medium');
    setCustomCrust('Classique');
    setExtraCheese(false);
    setExtraOlives(false);
    setExtraMushrooms(false);
    setExtraOnion(false);
    setQuantity(1);
  };

  // Live total price computations based on customizations
  const calculatedSinglePrice = useMemo(() => {
    if (!customizingItem) return 0;
    
    // Base pizza price based on chosen size
    let base = customizingItem.priceMedium;
    if (customSize === 'Large' && customizingItem.priceLarge !== undefined) base = customizingItem.priceLarge;
    if (customSize === 'Mega' && customizingItem.priceMega !== undefined) base = customizingItem.priceMega;

    // Is it a pizza category or side/burger? 
    // Extra additions and crust only apply for pizza categories
    const isPizza = customizingItem.category === 'pizza-sauce-tomate' || customizingItem.category === 'pizza-sauce-blanche';
    if (isPizza) {
      if (customCrust === 'Fromage Coulant') base += 200;
      if (extraCheese) base += 150;
      if (extraOlives) base += 80;
      if (extraMushrooms) base += 100;
      if (extraOnion) base += 70;
    }

    return base;
  }, [customizingItem, customSize, customCrust, extraCheese, extraOlives, extraMushrooms, extraOnion]);

  const totalPrice = calculatedSinglePrice * quantity;

  const handleAddSubmit = () => {
    if (!customizingItem) return;
    
    const customConfig: CustomizationOptions = {
      size: customSize,
      crust: customCrust,
      extraCheese,
      extraOlives,
      extraMushrooms,
      extraOnion
    };

    onAddToCart(customizingItem, quantity, customConfig);
    setCustomizingItem(null); // close customization modal
  };

  return (
    <div className="space-y-10 py-4" id="menu-section-container">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto" id="menu-header">
        <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight flex items-center justify-center gap-2">
          <span>{t.title}</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          {t.subtitle}
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 max-w-3xl mx-auto" id="menu-category-tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id as CategoryType)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-white hover:text-gray-900'
            }`}
            id={`tab-cat-${cat.id}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-items-grid">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col justify-between hover:shadow-xl hover:shadow-red-500/5 transition-all group"
              id={`food-card-${item.id}`}
            >
              {/* Image Section */}
              <div className="relative aspect-video w-full bg-gray-100 overflow-hidden" id={`food-img-container-${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 to-transparent" />
                
                {/* Accent Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5" id={`badges-group-${item.id}`}>
                  {item.isBestSeller && (
                    <span className="bg-amber-500 text-neutral-950 text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Sparkles className="h-2.5 w-2.5 fill-current" />
                      <span>{t.popular}</span>
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span className="bg-emerald-600 text-white text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Leaf className="h-2.5 w-2.5" />
                      <span>{t.vegetarian}</span>
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="bg-red-600/90 text-white text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm animate-pulse">
                      <Flame className="h-2.5 w-2.5 fill-current" />
                      <span>{t.spicy}</span>
                    </span>
                  )}
                </div>

                {/* Pricing Tag Overlay */}
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-gray-100" id={`price-overlay-${item.id}`}>
                  <span className="text-gray-500 text-[10px] block leading-none font-sans font-medium uppercase tracking-wide">
                    {item.priceLarge ? 'Taille M' : 'Prix'}
                  </span>
                  <span className="text-red-600 font-extrabold text-base leading-none block mt-1 font-mono">
                    {item.priceMedium.toLocaleString()} DA
                  </span>
                </div>
              </div>

              {/* Item Details */}
              <div className="p-6 flex-1 flex flex-col justify-between" id={`food-details-${item.id}`}>
                <div className="space-y-2">
                  <h3 className="font-sans font-black text-xl text-gray-900 group-hover:text-red-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                    {currentLanguage === 'FR' ? item.descriptionFR : item.descriptionEN}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 space-y-3" id={`food-actions-${item.id}`}>
                  {item.priceLarge !== undefined && (
                    <div className="flex flex-wrap gap-2 text-xs font-semibold text-gray-600 bg-gray-50/50 border border-gray-100 p-2 rounded-xl">
                      <div className="flex-1 text-center border-r border-gray-200/60 last:border-0 px-1 py-0.5">
                        <span className="block text-[9px] text-gray-400 font-sans leading-none uppercase tracking-wider mb-1">M</span>
                        <span className="block font-sans font-black text-xs text-neutral-800 font-mono">{item.priceMedium} DA</span>
                      </div>
                      <div className="flex-1 text-center border-r border-gray-200/60 last:border-0 px-1 py-0.5">
                        <span className="block text-[9px] text-gray-400 font-sans leading-none uppercase tracking-wider mb-1">Large</span>
                        <span className="block font-sans font-black text-xs text-neutral-800 font-mono">{item.priceLarge} DA</span>
                      </div>
                      <div className="flex-1 text-center last:border-0 px-1 py-0.5">
                        <span className="block text-[9px] text-gray-400 font-sans leading-none uppercase tracking-wider mb-1">Mega</span>
                        <span className="block font-sans font-black text-xs text-neutral-800 font-mono">{item.priceMega} DA</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 capitalize font-medium">
                      {item.category.replace('-', ' ')}
                    </span>
                    
                    {/* Non-pizza price display */}
                    {item.priceLarge === undefined && (
                      <span className="text-xs text-red-600 font-extrabold font-mono">
                        {item.priceMedium} DA
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pizza Customization Drawer Backdrop / Modal */}
      <AnimatePresence>
        {customizingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="customizer-modal-overlay">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-gray-100"
              id="customizer-modal-content"
            >
              {/* Header */}
              <div className="bg-neutral-950 text-white p-6 relative flex items-center justify-between" id="customizer-header">
                <div>
                  <h3 className="font-sans font-black text-xl text-white">
                    {customizingItem.name}
                  </h3>
                  <p className="text-xs text-gray-300 mt-1">
                    {t.customizeTitle}
                  </p>
                </div>
                <button
                  onClick={() => setCustomizingItem(null)}
                  className="p-1 px-2 text-white bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer transition-colors"
                  id="close-customizer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Form Customization elements */}
              <div className="p-6 space-y-6 overflow-y-auto flex-1 text-sm text-gray-700" id="customizer-options-scroll">
                
                 {/* SIZE CHOICES */}
                {customizingItem.priceLarge !== undefined && (
                  <div className="space-y-2" id="custom-size-group">
                    <h4 className="font-sans font-bold text-gray-900">{t.chooseSize}</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'Medium', label: t.sizeM, price: customizingItem.priceMedium },
                        { key: 'Large', label: t.sizeL, price: customizingItem.priceLarge },
                        { key: 'Mega', label: t.sizeMega, price: customizingItem.priceMega }
                      ].map((sz) => (
                        <button
                          key={sz.key}
                          type="button"
                          onClick={() => setCustomSize(sz.key as 'Medium' | 'Large' | 'Mega')}
                          className={`p-3 rounded-xl border text-center flex flex-col gap-1 items-center justify-center cursor-pointer transition-all ${
                            customSize === sz.key
                              ? 'border-red-600 bg-red-50/75 text-red-700 font-bold'
                              : 'border-gray-200 hover:border-gray-300 text-gray-600'
                          }`}
                          id={`size-choice-${sz.key}`}
                        >
                          <span className="text-xs block leading-none">{sz.key}</span>
                          <span className="text-[10px] text-gray-400 block font-normal leading-none mt-1">{sz.label}</span>
                          <span className="text-xs font-mono font-bold block mt-1.5">{sz.price} DA</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* CRUST SELECTION (only for pizzas) */}
                {(customizingItem.category === 'pizza-sauce-tomate' || customizingItem.category === 'pizza-sauce-blanche') && (
                  <div className="space-y-2" id="custom-crust-group">
                    <h4 className="font-sans font-bold text-gray-900">{t.chooseCrust}</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { key: 'Classique', label: t.crustClassic },
                        { key: 'Fine', label: t.crustThin },
                        { key: 'Épaisse', label: t.crustThick },
                        { key: 'Fromage Coulant', label: t.crustStuffed }
                      ].map((cr) => (
                        <button
                          key={cr.key}
                          type="button"
                          onClick={() => setCustomCrust(cr.key as 'Classique' | 'Fine' | 'Épaisse' | 'Fromage Coulant')}
                          className={`p-2.5 rounded-xl border text-center flex flex-col justify-center items-center cursor-pointer text-xs transition-all ${
                            customCrust === cr.key
                              ? 'border-red-600 bg-red-50/75 text-red-700 font-bold'
                              : 'border-gray-200 hover:border-gray-300 text-gray-600'
                          }`}
                          id={`crust-choice-${cr.key.replace(' ', '-')}`}
                        >
                          <span className="leading-tight text-center">{cr.label.split(' ')[0]}</span>
                          {cr.key === 'Fromage Coulant' && (
                            <span className="text-[9px] text-red-500 font-extrabold mt-0.5 animate-pulse">+200DA</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* EXTRA TOPPINGS (only for pizzas) */}
                {(customizingItem.category === 'pizza-sauce-tomate' || customizingItem.category === 'pizza-sauce-blanche') && (
                  <div className="space-y-3" id="custom-toppings-group">
                    <h4 className="font-sans font-bold text-gray-900">{t.addExtras}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {/* Cheese */}
                      <button
                        type="button"
                        onClick={() => setExtraCheese(!extraCheese)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          extraCheese 
                            ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                        id="topping-cheese"
                      >
                        <span className="text-xs">{t.extraCheeseText}</span>
                        {extraCheese ? <Check className="h-4 w-4 text-amber-500" /> : <Plus className="h-3.5 w-3.5 text-gray-300" />}
                      </button>

                      {/* Olives */}
                      <button
                        type="button"
                        onClick={() => setExtraOlives(!extraOlives)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          extraOlives 
                            ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                        id="topping-olives"
                      >
                        <span className="text-xs">{t.extraOlivesText}</span>
                        {extraOlives ? <Check className="h-4 w-4 text-amber-500" /> : <Plus className="h-3.5 w-3.5 text-gray-300" />}
                      </button>

                      {/* Mushrooms */}
                      <button
                        type="button"
                        onClick={() => setExtraMushrooms(!extraMushrooms)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          extraMushrooms 
                            ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                        id="topping-mushrooms"
                      >
                        <span className="text-xs">{t.extraMushroomsText}</span>
                        {extraMushrooms ? <Check className="h-4 w-4 text-amber-500" /> : <Plus className="h-3.5 w-3.5 text-gray-300" />}
                      </button>

                      {/* Onion */}
                      <button
                        type="button"
                        onClick={() => setExtraOnion(!extraOnion)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          extraOnion 
                            ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                        id="topping-onion"
                      >
                        <span className="text-xs">{t.extraOnionText}</span>
                        {extraOnion ? <Check className="h-4 w-4 text-amber-500" /> : <Plus className="h-3.5 w-3.5 text-gray-300" />}
                      </button>
                    </div>
                  </div>
                )}

                {/* QUANTITY CONTROL & SUBTOTAL BANNER */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between" id="quantity-control-panel">
                  <span className="font-sans font-bold text-gray-900 text-sm">{t.qty}</span>
                  <div className="flex items-center gap-4 bg-gray-100 px-3 py-1.5 rounded-xl">
                    <button
                      type="button"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity(quantity - 1)}
                      className={`h-7 w-7 rounded-lg flex items-center justify-center cursor-pointer bg-white shadow-xs ${
                        quantity <= 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50'
                      }`}
                      id="qty-minus"
                    >
                      <Minus className="h-3.5 w-3.5 text-gray-700" />
                    </button>
                    <span className="font-sans font-bold text-gray-950 w-6 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="h-7 w-7 rounded-lg flex items-center justify-center cursor-pointer bg-white hover:bg-red-50 shadow-xs"
                      id="qty-plus"
                    >
                      <Plus className="h-3.5 w-3.5 text-gray-700" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer pricing and trigger cart submission */}
              <div className="bg-gray-50 p-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between" id="customizer-footer">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-medium">Prix total</span>
                  <span className="text-xl font-sans font-black text-red-600 block font-mono">
                    {totalPrice.toLocaleString()} DA
                  </span>
                </div>
                <button
                  onClick={handleAddSubmit}
                  className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-red-500/10 hover:shadow-red-500/30"
                  id="add-customized-pizza-btn"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.addToCartBtn}{totalPrice.toLocaleString()} DA</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
