import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Copy, Check, Send, Smartphone, Compass, Landmark, RefreshCw, ZoomIn, ZoomOut } from 'lucide-react';
import { Language } from '../types';

interface DirectionsSectionProps {
  currentLanguage: Language;
}

export default function DirectionsSection({ currentLanguage }: DirectionsSectionProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [sentSMS, setSentSMS] = useState(false);
  const [activeLandmark, setActiveLandmark] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState(1);

  // Coordinates
  const gpsCode = 'PCG6+8P Oran';
  const realPhone = '0560 46 43 10';

  // Translations
  const t = {
    title: currentLanguage === 'FR' ? 'Accès & Contact' : 'Location & Contact',
    subtitle: currentLanguage === 'FR'
      ? 'Retrouvez-nous facilement dans le quartier branché d\'Akid Lotfi ou contactez notre staff pour vos commandes.'
      : 'Easily find us in the trendy Akid Lotfi neighborhood, or reach out to our team for your orders.',
    contactCardTitle: currentLanguage === 'FR' ? 'Informations Directes' : 'Direct Information',
    officeAddress: currentLanguage === 'FR' ? 'Quartier Akid Lotfi, Oran 31000, Algérie' : 'Akid Lotfi District, Oran 31000, Algeria',
    workingHours: currentLanguage === 'FR' ? 'Tous les jours : 12h00 – 01h00' : 'Daily: 12:00 PM – 1:00 AM',
    gpsLabel: currentLanguage === 'FR' ? 'Code Plus de Google Maps' : 'Google Maps Plus Code',
    copySuccess: currentLanguage === 'FR' ? 'Copié !' : 'Copied!',
    callButton: currentLanguage === 'FR' ? 'Appeler le Restaurant' : 'Call Restaurant',
    sendPhoneTitle: currentLanguage === 'FR' ? 'Envoyer l\'adresse par SMS' : 'Send Address to Phone via SMS',
    sendPhoneDesc: currentLanguage === 'FR' ? 'Entrez votre numéro pour recevoir l\'itinéraire exact directement sur votre mobile :' : 'Enter your phone number to receive the exact itinerary direct to your mobile:',
    phonePlaceholder: currentLanguage === 'FR' ? 'Ex: 0550 12 34 56' : 'E.g. +213 550 12 34 56',
    sendBtn: currentLanguage === 'FR' ? 'Recevoir le SMS' : 'Receive SMS Text',
    sendsmsSuccess: currentLanguage === 'FR' ? 'SMS Simulé Envoyé !' : 'Simulated SMS Sent!',
    sendsmsSuccessDesc: currentLanguage === 'FR' ? 'Un message contenant les coordonnées GPS de Pizza Up ! d\'Oran a été simulé sur votre numéro.' : 'An SMS containing Pizza Up! Oran GPS coordinates and interactive maps link has been simulated to your mobile number.',
    mapTitle: currentLanguage === 'FR' ? 'Carte Interactive - Akid Lotfi' : 'Interactive Map - Akid Lotfi',
    mapHint: currentLanguage === 'FR' ? 'Cliquez sur les repères ou monuments pour obtenir votre itinéraire' : 'Click on landmards or path markers to obtain custom transit itinerary',
    transitByCar: currentLanguage === 'FR' ? '🚗 Établir l\'Itinéraire (Google Maps)' : '🚗 Launch Real Google Maps Navigation',
    landmarkTipDefault: currentLanguage === 'FR' ? 'Sélectionnez un point d\'intérêt sur la carte à gauche pour afficher l\'itinéraire vers Pizza Up!' : 'Select a point of interest on the left map canvas to view personalized walking route instructions.',
  };

  const landmarks = [
    {
      id: 'pizzaup',
      name: 'PIZZA UP ! 🍕',
      x: 180,
      y: 140,
      descFR: 'Le paradis de la pâte ! Situé dans une ruelle clame et propre perpendiculaire au grand Boulevard d\'Akid Lotfi.',
      descEN: 'The pizza hotspot! Located on a clean, peaceful street perpendicular to the main Akid Lotfi Commercial Boulevard.'
    },
    {
      id: 'boulevard',
      name: 'Boulevard Commercial 🚗',
      x: 80,
      y: 220,
      descFR: 'L\'artère principale d\'Akid Lotfi. Tournez à droite au niveau du rond-point après le centre commercial.',
      descEN: 'The main commercial artery of Akid Lotfi. Turn right at the traffic circle following the main shopping mall.'
    },
    {
      id: 'garden',
      name: 'Jardin Public Akid Lotfi 🌳',
      x: 280,
      y: 70,
      descFR: 'Parfait pour s’arrêter manger une pizza en plein air ! Seulement 3 minutes de marche vers le nord.',
      descEN: 'Perfect for sitting and enjoying a hot pizza in nature! Only a scenic 3-minute walk north from our door.'
    },
    {
      id: 'canastel',
      name: 'Entrée Canastel 🌲',
      x: 320,
      y: 180,
      descFR: 'Accès rapide par la route nationale. Idéal pour emporter nos pizzas avant votre pique-nique en forêt.',
      descEN: 'Fast access via the national orbital bypass. Perfect to grab a takeaway pizza box before your forest picnic.'
    }
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(gpsCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSendSMS = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setSentSMS(true);
    setTimeout(() => {
      setPhoneNumber('');
    }, 4000);
  };

  return (
    <div className="space-y-12 py-4" id="directions-section">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto" id="directions-header">
        <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
          {t.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" id="directions-contact-grid">
        {/* Contact Info & Details Left Pane */}
        <div className="space-y-8" id="directions-info-pane">
          
          {/* Main info card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xs space-y-6" id="address-contact-card">
            <h3 className="font-sans font-bold text-xl text-gray-900 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-red-600" />
              <span>{t.contactCardTitle}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="address-grid-details">
              {/* Address */}
              <div className="space-y-1.5" id="address-det-1">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wide block">Adresse Physique</span>
                <p className="text-sm text-gray-700 font-semibold">{t.officeAddress}</p>
                <span className="text-xs text-gray-400 block">Akid Lotfi (Près du Boulevard principal), Oran, Algérie</span>
              </div>

              {/* Business hours */}
              <div className="space-y-1.5" id="address-det-2">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wide block">Horaires de service</span>
                <p className="text-sm text-gray-700 font-semibold">{t.workingHours}</p>
                <span className="text-xs text-emerald-600 font-semibold block">✓ Service continu non-stop</span>
              </div>

              {/* Telephone */}
              <div className="space-y-1.5" id="address-det-3">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wide block">Téléphone direct</span>
                <a href={`tel:${realPhone}`} className="text-sm text-red-600 font-black hover:underline block font-mono">
                  {realPhone}
                </a>
                <span className="text-xs text-gray-400 block">Commandes, réservations & réclamations</span>
              </div>

              {/* Plus codes */}
              <div className="space-y-1.5" id="address-det-4">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wide block">{t.gpsLabel}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-gray-100 text-gray-800 font-mono text-xs font-bold px-3 py-1.5 rounded-lg border border-gray-200">
                    {gpsCode}
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1 px-2.5 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors text-xs font-bold text-gray-700 flex items-center gap-1 cursor-pointer"
                    id="copy-gps-code-btn"
                  >
                    {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedCode ? t.copySuccess : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Call action link */}
            <div className="pt-4 border-t border-gray-50" id="call-direct-panel">
              <a
                href={`tel:${realPhone}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-extrabold py-3.5 px-6 rounded-xl transition-all font-sans text-sm shadow-md cursor-pointer"
                id="call-action-link"
              >
                <Phone className="h-4 w-4" />
                <span>{t.callButton} (0560 46 43 10)</span>
              </a>
            </div>
          </div>

          {/* Send SMS simulation Form panel */}
          <div className="bg-neutral-900 text-white rounded-3xl p-8 border border-neutral-800 space-y-4" id="sms-navigation-card">
            <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-red-500" />
              <span>{t.sendPhoneTitle}</span>
            </h3>
            <p className="text-xs text-gray-400 tracking-wide leading-relaxed">
              {t.sendPhoneDesc}
            </p>

            {sentSMS ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800 text-xs text-emerald-200"
                id="sms-simulated-success-banner"
              >
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white">{t.sendsmsSuccess}</h5>
                    <p className="mt-1 text-emerald-300/95 leading-relaxed">{t.sendsmsSuccessDesc}</p>
                    <button
                      onClick={() => setSentSMS(false)}
                      className="text-white hover:underline mt-2 font-black uppercase text-[10px] tracking-wider block"
                      id="reset-sms-sim"
                    >
                      Restaurer le formulaire
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSendSMS} className="flex gap-2" id="sms-phone-form">
                <input
                  type="text"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="flex-1 bg-neutral-800 text-white border border-neutral-700 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-red-500 font-mono"
                  id="sms-input-phone"
                />
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-3 rounded-xl transition-all cursor-pointer shadow-sm flex items-center gap-1 whitespace-nowrap"
                  id="submit-sms-btn"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{t.sendBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Customized interactive vector map on SVG Right Pane */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 flex flex-col justify-between space-y-6" id="interactive-maps-pane">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-sans font-bold text-lg text-gray-900 flex items-center gap-2">
                <Compass className="h-5 w-5 text-red-600" />
                <span>{t.mapTitle}</span>
              </h3>
              {/* Zoom buttons */}
              <div className="flex gap-1 items-center bg-gray-50 p-1 rounded-lg border border-gray-100">
                <button
                  onClick={() => setMapZoom(Math.max(0.8, mapZoom - 0.1))}
                  className="p-1 hover:bg-white rounded text-gray-500 cursor-pointer"
                  title="Zoom Out"
                  id="map-zoom-out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="text-[10px] text-gray-400 font-mono w-8 text-center">{Math.round(mapZoom * 100)}%</span>
                <button
                  onClick={() => setMapZoom(Math.min(1.4, mapZoom + 0.1))}
                  className="p-1 hover:bg-white rounded text-gray-500 cursor-pointer"
                  title="Zoom In"
                  id="map-zoom-in"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {t.mapHint}
            </p>
          </div>

          {/* Interactive SVG Street grid Canvas */}
          <div className="relative aspect-square w-full rounded-2xl bg-neutral-950 border border-neutral-900 overflow-hidden select-none" id="vector-map-frame">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
            
            {/* Styled Roadmap under zoom */}
            <div 
              className="absolute inset-0 transition-transform duration-300 origin-center"
              style={{ transform: `scale(${mapZoom})` }}
              id="vector-map-elements"
            >
              {/* Main Streets Streets line-renders */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Roads lines */}
                <path d="M 0,220 L 400,220" stroke="#262626" strokeWidth="20" strokeLinecap="round" /> {/* Main Boulevard Akid Lotfi */}
                <path d="M 0,220 L 400,220" stroke="#404040" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" /> {/* Boulevard Lane Divider */}

                <path d="M 80,0 L 80,400" stroke="#262626" strokeWidth="16" strokeLinecap="round" /> {/* Secondary Cross road */}
                <path d="M 180,0 L 180,220" stroke="#262626" strokeWidth="12" strokeLinecap="round" /> {/* Pizza Up safe quiet alley */}
                <path d="M 180,220 L 180,400" stroke="#1c1c1c" strokeWidth="8" strokeDasharray="4 4" strokeLinecap="round" />

                <path d="M 180,140 L 400,140" stroke="#262626" strokeWidth="10" strokeLinecap="round" /> {/* Side Lane east */}
                <path d="M 0,70 L 400,70" stroke="#262626" strokeWidth="10" strokeLinecap="round" /> {/* Parallel road North */}

                {/* Simulated Path Indicator from Boulevard to Pizza Up */}
                {activeLandmark && (
                  <path 
                    d="M 80,220 L 180,220 L 180,140" 
                    stroke="#dc2626" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeDasharray="5 3" 
                    className="animate-pulse"
                  />
                )}
              </svg>

              {/* Graphical landmark pin markers */}
              {landmarks.map((mark) => (
                <button
                  key={mark.id}
                  onClick={() => setActiveLandmark(mark.id)}
                  style={{ left: `${mark.x}px`, top: `${mark.y}px` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-1 rounded-full cursor-pointer flex flex-col items-center group transition-transform ${
                    activeLandmark === mark.id || mark.id === 'pizzaup' ? 'z-20 scale-110' : 'z-10 text-gray-500 hover:scale-105'
                  }`}
                  id={`map-interactive-pin-${mark.id}`}
                >
                  <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center shadow-lg transition-colors ${
                    mark.id === 'pizzaup' 
                      ? 'bg-red-600 text-white border-white' 
                      : activeLandmark === mark.id
                        ? 'bg-amber-500 text-white border-white'
                        : 'bg-neutral-800 text-gray-300 border-neutral-700'
                  }`}>
                    {mark.id === 'pizzaup' ? (
                      <Compass className="h-4 w-4 animate-spin-slow text-white" />
                    ) : mark.id === 'garden' ? (
                      <Landmark className="h-4 w-4" />
                    ) : (
                      <MapPin className="h-4 w-4" />
                    )}
                  </div>
                  <span className="text-[9px] font-sans font-bold text-white bg-neutral-900 border border-neutral-800 px-1.5 py-0.5 rounded-md mt-1 block tracking-tight shadow-md whitespace-nowrap">
                    {mark.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Compass rose symbol Overlay */}
            <div className="absolute bottom-3 left-3 bg-neutral-900/80 backdrop-blur-xs border border-neutral-800 p-2 rounded-xl text-white flex items-center gap-2 text-[10px]">
              <span className="font-extrabold uppercase text-gray-400">Canastel Hills North Norte ↑</span>
            </div>
          </div>

          {/* Dynamic Map directions readout text based on currently clicked pin */}
          <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex-1 flex flex-col justify-between" id="dynamic-itinerary-readout">
            <div>
              <span className="text-[10px] text-gray-400 font-extrabold pb-2 border-b border-gray-100 uppercase tracking-widest block">
                {activeLandmark 
                  ? `Itinéraire depuis : ${landmarks.find(l => l.id === activeLandmark)?.name}` 
                  : 'Guide de Navigation Akid Lotfi'}
              </span>
              
              <div className="mt-3 text-xs text-gray-600 leading-relaxed font-sans" id="itinerary-text">
                {activeLandmark ? (
                  <p className="font-semibold text-gray-800">
                    {currentLanguage === 'FR' 
                      ? landmarks.find(l => l.id === activeLandmark)?.descFR 
                      : landmarks.find(l => l.id === activeLandmark)?.descEN}
                  </p>
                ) : (
                  <p>{t.landmarkTipDefault}</p>
                )}
              </div>
            </div>

            {/* Maps Launch Button */}
            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[10px] text-gray-400">GPS Code: PCG6+8P Oran</span>
              <a
                href="https://maps.google.com/?q=Pizza+Up+Akid+Lotfi+Oran"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-black text-red-600 hover:underline flex items-center gap-1 border border-red-100 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg"
                id="maps-itinerary-launcher"
              >
                <span>{t.transitByCar}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
