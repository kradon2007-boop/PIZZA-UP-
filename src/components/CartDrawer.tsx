import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Send, Phone, Bike, ShoppingCart, UserCheck, MapPin } from 'lucide-react';
import { CartItem, Language } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (cartInstanceId: string) => void;
  onUpdateQuantity: (cartInstanceId: string, quantity: number) => void;
  currentLanguage: Language;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  currentLanguage,
}: CartDrawerProps) {
  // Checkout Details local state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryOption, setDeliveryOption] = useState<'dine-in' | 'takeaway' | 'delivery'>('delivery');
  const [customerAddress, setCustomerAddress] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [isCheckoutModel, setIsCheckoutModel] = useState(false);

  // Translations
  const t = {
    cartTitle: currentLanguage === 'FR' ? 'Votre Panier' : 'Your Shopping Cart',
    emptyCart: currentLanguage === 'FR' ? 'Votre panier est encore vide.' : 'Your cart is empty.',
    emptyCartHelper: currentLanguage === 'FR' ? 'Parcourez la carte pour ajouter de délicieuses pizzas artisanales.' : 'Browse our menu to add mouth-watering Neapolitan pizzas.',
    subtotal: currentLanguage === 'FR' ? 'Sous-total' : 'Subtotal',
    deliveryFee: currentLanguage === 'FR' ? 'Frais de livraison' : 'Delivery fee',
    deliveryFree: currentLanguage === 'FR' ? 'Gratuit' : 'Free',
    totalPrice: currentLanguage === 'FR' ? 'Total à payer' : 'Total pricing',
    deliveryMode: currentLanguage === 'FR' ? 'Mode de service' : 'Order Type',
    dineIn: currentLanguage === 'FR' ? 'Sur place' : 'Dine-in',
    takeaway: currentLanguage === 'FR' ? 'À emporter' : 'Takeaway',
    delivery: currentLanguage === 'FR' ? 'Livraison' : 'Delivery',
    btnCheckout: currentLanguage === 'FR' ? 'Passer la commande' : 'Proceed to Checkout',
    checkoutTitle: currentLanguage === 'FR' ? 'Finaliser votre commande' : 'Checkout Order Details',
    inputName: currentLanguage === 'FR' ? 'Votre Nom & Prénom' : 'Your Full Name',
    inputNamePlaceholder: currentLanguage === 'FR' ? 'Ex: Amine Ben Slimane' : 'E.g. Arthur Pendragon',
    inputPhone: currentLanguage === 'FR' ? 'Numéro de Mobile' : 'Mobile Phone Number',
    inputPhonePlaceholder: currentLanguage === 'FR' ? 'Ex: 0550 12 34 56' : 'E.g. +213 550 12 34 56',
    inputAddress: currentLanguage === 'FR' ? 'Adresse complète de Livraison à Oran' : 'Complete Delivery Address in Oran',
    inputAddressPlaceholder: currentLanguage === 'FR' ? 'Ex: Cité 400 Logements, Bâtiment B, Akid Lotfi' : 'E.g. 12 Rue des Lions, Akid Lotfi',
    inputPickup: currentLanguage === 'FR' ? 'Heure de Retrait souhaitée' : 'Requested Pickup Time',
    inputPickupPlaceholder: currentLanguage === 'FR' ? 'Ex: Dans 30 minutes / 20h30' : 'E.g. In 20 minutes',
    btnSubmitWhatsApp: currentLanguage === 'FR' ? 'Envoyer sur WhatsApp d\'Oran' : 'Send Order to Oran WhatsApp',
    waHeader: currentLanguage === 'FR' ? '💬 Ouvrir la discussion WhatsApp' : '💬 Open Chat on WhatsApp',
    custLabel: currentLanguage === 'FR' ? 'Taille : ' : 'Size: ',
    crustLabel: currentLanguage === 'FR' ? 'Pâte : ' : 'Crust: ',
    extLabel: currentLanguage === 'FR' ? 'Suppléments : ' : 'Extra toppings: ',
    itemDelete: currentLanguage === 'FR' ? 'Supprimer' : 'Remove'
  };

  // Computations
  const subtotalPrice = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [cartItems]);

  const deliveryCost = useMemo(() => {
    if (deliveryOption === 'delivery' && cartItems.length > 0) {
      return 250; // flat 250 DZD for delivery in Oran
    }
    return 0;
  }, [deliveryOption, cartItems]);

  const totalPrice = subtotalPrice + deliveryCost;

  // Compile formatting the order layout textual message to open on WhatsApp chat directly for 0560 46 43 10
  const whatsAppURL = useMemo(() => {
    if (cartItems.length === 0) return '';

    let textMessage = `🍕 *NOUVELLE COMMANDE - PIZZA UP! AKID LOTFI* 🍕\n\n`;
    textMessage += `👤 *Client :* ${customerName || 'Non spécifié'}\n`;
    textMessage += `📞 *Téléphone :* ${customerPhone || 'Non spécifié'}\n`;
    textMessage += `🚚 *Formule :* ${deliveryOption.toUpperCase()}\n`;

    if (deliveryOption === 'delivery') {
      textMessage += `📍 *Adresse de livraison :* ${customerAddress || 'Non spécifiée'}\n`;
    } else if (deliveryOption === 'takeaway') {
      textMessage += `⏰ *Heure de retrait :* ${pickupTime || 'Dés que possible'}\n`;
    }

    textMessage += `\n📋 *DÉTAIL DE LA COMMANDE :*\n`;
    textMessage += `------------------------------------\n`;

    cartItems.forEach((item, index) => {
      textMessage += `*${index + 1}. ${item.name}* (x${item.quantity})\n`;
      textMessage += `   • Taille : ${item.customization.size}\n`;
      textMessage += `   • Pâte : ${item.customization.crust}\n`;
      
      const extras: string[] = [];
      if (item.customization.extraCheese) extras.push('Double fromage');
      if (item.customization.extraOlives) extras.push('Olives supplémentaires');
      if (item.customization.extraMushrooms) extras.push('Champignons supplémentaires');
      if (item.customization.extraOnion) extras.push('Oignons supplémentaires');

      if (extras.length > 0) {
        textMessage += `   • Suppléments : ${extras.join(', ')}\n`;
      }
      textMessage += `   • Prix unitaire : ${item.price.toLocaleString()} DA\n`;
      textMessage += `   • Sous-total : ${(item.price * item.quantity).toLocaleString()} DA\n\n`;
    });

    textMessage += `------------------------------------\n`;
    textMessage += `💰 *Sous-total :* ${subtotalPrice.toLocaleString()} DA\n`;
    if (deliveryOption === 'delivery') {
      textMessage += `🛵 *Livraison Oran :* ${deliveryCost.toLocaleString()} DA\n`;
    }
    textMessage += `🔥 *TOTAL À PAYER :* *${totalPrice.toLocaleString()} DA*\n\n`;
    textMessage += `_Commande effectuée depuis le Site Officiel de Pizza Up!_ 🚀`;

    const encodedMessage = encodeURIComponent(textMessage);
    // Real Algerian Phone of the restaurant is 0560 46 43 10 -> country code +213, number 560464310
    return `https://wa.me/213560464310?text=${encodedMessage}`;
  }, [cartItems, customerName, customerPhone, deliveryOption, customerAddress, pickupTime, subtotalPrice, deliveryCost, totalPrice]);

  const handleWhatsAppTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    
    // Open formatted WhatsApp window
    window.open(whatsAppURL, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-root">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity cursor-pointer" 
            onClick={onClose}
            id="cart-drawer-overlay"
          />

          {/* Slider Container */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" id="cart-drawer-slider-align">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-gray-100"
              id="cart-drawer-content"
            >
              {/* Header */}
              <div className="p-6 bg-neutral-950 text-white flex items-center justify-between border-b border-neutral-800" id="cart-header-panel">
                <div className="flex items-center gap-2">
                  <div className="bg-red-600 p-2 rounded-lg text-white">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <h3 className="font-sans font-black text-lg text-white">
                    {t.cartTitle}
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white bg-white/5 hover:bg-white/15 cursor-pointer transition-colors"
                  id="cart-close-trigger"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable list of items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6" id="cart-items-scroller">
                {cartItems.length === 0 ? (
                  <div className="text-center py-20 px-4 space-y-3" id="blank-cart-banner">
                    <div className="h-16 w-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto border border-gray-100">
                      <ShoppingBag className="h-8 w-8" />
                    </div>
                    <h4 className="font-sans font-bold text-gray-900 text-sm">{t.emptyCart}</h4>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">{t.emptyCartHelper}</p>
                  </div>
                ) : (
                  <>
                    {/* Delivery Switcher Option */}
                    <div className="bg-gray-50 p-1.5 rounded-2xl border border-gray-100 flex gap-1.5" id="delivery-option-switcher">
                      {[
                        { key: 'delivery', label: t.delivery, icon: Bike },
                        { key: 'takeaway', label: t.takeaway, icon: ShoppingBag },
                        { key: 'dine-in', label: t.dineIn, icon: UserCheck }
                      ].map((opt) => {
                        const IconComponent = opt.icon;
                        return (
                          <button
                            key={opt.key}
                            onClick={() => setDeliveryOption(opt.key as 'dine-in' | 'takeaway' | 'delivery')}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                              deliveryOption === opt.key
                                ? 'bg-red-600 text-white shadow-md'
                                : 'text-gray-500 hover:bg-white hover:text-gray-900 border border-transparent'
                            }`}
                            id={`option-form-${opt.key}`}
                          >
                            <IconComponent className="h-4 w-4 shrink-0" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Check out state or item list state */}
                    {!isCheckoutModel ? (
                      /* Items array mapping list */
                      <div className="space-y-4" id="cart-items-feed">
                        {cartItems.map((item) => (
                          <div 
                            key={item.id} 
                            className="bg-white border border-gray-100 rounded-2xl p-4 space-y-3 shadow-xs hover:border-gray-200"
                            id={`cart-instance-card-${item.id}`}
                          >
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h4 className="font-sans font-bold text-sm text-gray-900">
                                  {item.name}
                                </h4>
                                <div className="text-[11px] text-gray-400 space-y-0.5 mt-1 font-sans">
                                  <p>
                                    <span className="font-semibold text-gray-500">{t.custLabel}</span>
                                    {item.customization.size}
                                  </p>
                                  <p>
                                    <span className="font-semibold text-gray-500">{t.crustLabel}</span>
                                    {item.customization.crust}
                                  </p>
                                  {/* Extra toppings list representation */}
                                  {(item.customization.extraCheese || item.customization.extraOlives || item.customization.extraMushrooms || item.customization.extraOnion) && (
                                    <p className="text-amber-600 font-medium">
                                      <span className="font-semibold text-gray-500">{t.extLabel}</span>
                                      {[
                                        item.customization.extraCheese && 'Double Fromage',
                                        item.customization.extraOlives && 'Extra Olives',
                                        item.customization.extraMushrooms && 'Extra Champignons',
                                        item.customization.extraOnion && 'Extra Oignons'
                                      ].filter(Boolean).join(', ')}
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* Remove trash icon */}
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="text-gray-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50 cursor-pointer transition-colors shrink-0"
                                title={t.itemDelete}
                                id={`delete-cart-item-${item.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="flex justify-between items-center pt-2.5 border-t border-gray-50">
                              {/* Quantity selection buttons */}
                              <div className="flex items-center gap-3 bg-gray-50 px-2 py-1 rounded-lg">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                  className="h-5 w-5 bg-white border border-gray-100 text-gray-600 rounded flex items-center justify-center cursor-pointer hover:bg-red-50"
                                  id={`decrement-qty-${item.id}`}
                                >
                                  -
                                </button>
                                <span className="text-xs font-bold font-mono text-gray-800 w-4 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="h-5 w-5 bg-white border border-gray-100 text-gray-600 rounded flex items-center justify-center cursor-pointer hover:bg-red-50"
                                  id={`increment-qty-${item.id}`}
                                >
                                  +
                                </button>
                              </div>

                              {/* Price summary DZD */}
                              <span className="font-mono text-sm font-bold text-red-600">
                                {(item.price * item.quantity).toLocaleString()} DA
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Order checkout delivery details form input fields */
                      <form onSubmit={handleWhatsAppTrigger} className="space-y-4" id="checkout-form-panel">
                        <h4 className="font-sans font-bold text-gray-900 border-b border-gray-50 pb-2 flex items-center gap-2">
                          <UserCheck className="h-4 w-4 text-red-600" />
                          <span>{t.checkoutTitle}</span>
                        </h4>

                        {/* Full Name field */}
                        <div className="space-y-1.5" id="chk-name-field">
                          <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                            {t.inputName}
                          </label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder={t.inputNamePlaceholder}
                            className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm outline-hidden transition-all"
                            id="checkout-name"
                          />
                        </div>

                        {/* Telephone field */}
                        <div className="space-y-1.5" id="chk-phone-field">
                          <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                            {t.inputPhone}
                          </label>
                          <input
                            type="tel"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder={t.inputPhonePlaceholder}
                            className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm outline-hidden font-mono transition-all"
                            id="checkout-phone"
                          />
                        </div>

                        {/* Conditional delivery details form input fields */}
                        {deliveryOption === 'delivery' ? (
                          <div className="space-y-1.5" id="chk-address-field">
                            <label className="text-xs font-bold text-gray-700 block uppercase text-red-600 tracking-wide flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>{t.inputAddress}</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={customerAddress}
                              onChange={(e) => setCustomerAddress(e.target.value)}
                              placeholder={t.inputAddressPlaceholder}
                              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm outline-hidden transition-all"
                              id="checkout-address"
                            />
                          </div>
                        ) : deliveryOption === 'takeaway' ? (
                          <div className="space-y-1.5" id="chk-pickup-field">
                            <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                              {t.inputPickup}
                            </label>
                            <input
                              type="text"
                              required
                              value={pickupTime}
                              onChange={(e) => setPickupTime(e.target.value)}
                              placeholder={t.inputPickupPlaceholder}
                              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm outline-hidden transition-all"
                              id="checkout-pickup"
                            />
                          </div>
                        ) : null}

                        {/* Back block link */}
                        <button
                          type="button"
                          onClick={() => setIsCheckoutModel(false)}
                          className="text-gray-400 hover:text-red-600 block text-xs underline font-bold cursor-pointer transition-colors"
                          id="back-to-items-btn"
                        >
                          ← Retour aux articles du panier
                        </button>
                      </form>
                    )}
                  </>
                )}
              </div>

              {/* Footer Checkout action items panel */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4" id="cart-footer-panel">
                  {/* Financial calculation numbers */}
                  <div className="space-y-2 text-xs text-gray-600 font-sans" id="financial-math-breakdown">
                    <div className="flex justify-between items-center">
                      <span>{t.subtotal}</span>
                      <span className="font-mono font-bold text-gray-900">{subtotalPrice.toLocaleString()} DA</span>
                    </div>
                    {deliveryOption === 'delivery' && (
                      <div className="flex justify-between items-center text-red-600 font-semibold">
                        <span>{t.deliveryFee}</span>
                        <span className="font-mono">{deliveryCost === 0 ? t.deliveryFree : `${deliveryCost.toLocaleString()} DA`}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-sm font-black pt-2 border-t border-gray-200 text-gray-900">
                      <span>{t.totalPrice}</span>
                      <span className="font-mono text-lg text-red-600">{totalPrice.toLocaleString()} DA</span>
                    </div>
                  </div>

                  {/* Operational checkout triggers */}
                  {!isCheckoutModel ? (
                    <button
                      onClick={() => setIsCheckoutModel(true)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-extrabold py-3.5 rounded-xl transition-all font-sans text-sm shadow-md cursor-pointer"
                      id="proceed-checkout-trigger"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>{t.btnCheckout}</span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      onClick={handleWhatsAppTrigger}
                      disabled={!customerName.trim() || !customerPhone.trim() || (deliveryOption === 'delivery' && !customerAddress.trim())}
                      className={`w-full inline-flex items-center justify-center gap-2 text-white font-black py-4 rounded-xl transition-all text-sm shadow-md cursor-pointer ${
                        !customerName.trim() || !customerPhone.trim() || (deliveryOption === 'delivery' && !customerAddress.trim())
                          ? 'bg-gray-400 cursor-not-allowed shadow-none'
                          : 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-500/20'
                      }`}
                      id="whatsapp-message-submit-btn"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.btnSubmitWhatsApp} (0560 46 43 10)</span>
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
