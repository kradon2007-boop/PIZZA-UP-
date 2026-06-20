import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, ShieldCheck, Heart, User, Sparkles, Plus, Send } from 'lucide-react';
import { Review, Language } from '../types';

interface ReviewsSectionProps {
  currentLanguage: Language;
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsSection({ currentLanguage, reviews, onAddReview }: ReviewsSectionProps) {
  // State for Review Form
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState('');
  const [formOrderType, setFormOrderType] = useState<'Dine-in' | 'Takeaway' | 'Delivery'>('Dine-in');
  const [showForm, setShowForm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Stats computation
  const stats = useMemo(() => {
    const total = reviews.length;
    let sum = 0;
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    
    reviews.forEach(r => {
      sum += r.rating;
      const key = Math.min(5, Math.max(1, Math.round(r.rating))) as 5 | 4 | 3 | 2 | 1;
      distribution[key]++;
    });

    const average = total > 0 ? (sum / total).toFixed(1) : '4.7';

    return {
      total,
      average,
      distribution
    };
  }, [reviews]);

  // Translations
  const t = {
    title: currentLanguage === 'FR' ? 'Avis de la Communauté' : 'Community Reviews',
    subtitle: currentLanguage === 'FR' 
      ? 'La satisfaction de nos clients d\'Akid Lotfi et d\'Oran est notre plus grande fierté.'
      : 'The satisfaction of our customers in Akid Lotfi and Oran is our greatest source of pride.',
    averageRating: currentLanguage === 'FR' ? 'Note moyenne' : 'Average rating',
    basedOn: currentLanguage === 'FR' ? 'sur {n} avis clients' : 'based on {n} customer reviews',
    writeReview: currentLanguage === 'FR' ? 'Laisser un avis' : 'Write a review',
    writeReviewDesc: currentLanguage === 'FR' ? 'Partagez votre expérience chez Pizza Up !' : 'Share your experience at Pizza Up!',
    nameLabel: currentLanguage === 'FR' ? 'Votre Nom' : 'Your Name',
    namePlaceholder: currentLanguage === 'FR' ? 'Ex: Mohamed Oranais' : 'E.g. John Doe',
    ratingLabel: currentLanguage === 'FR' ? 'Votre Note générale' : 'Your Overall Rating',
    textLabel: currentLanguage === 'FR' ? 'Votre Témoignage' : 'Your Review Message',
    textPlaceholder: currentLanguage === 'FR' ? 'Qu\'avez-vous pensé de la pâte divine ? Du personnel ? Du service ?' : 'What did you think of our heavenly dough? The staff? The clean vibe?',
    orderTypeLabel: currentLanguage === 'FR' ? 'Type d\'expérience' : 'Experience type',
    dineIn: currentLanguage === 'FR' ? 'Sur Place' : 'Dine-in',
    takeaway: currentLanguage === 'FR' ? 'À Emporter' : 'Takeaway',
    delivery: currentLanguage === 'FR' ? 'Livraison' : 'Delivery',
    submitReview: currentLanguage === 'FR' ? 'Publier mon avis' : 'Publish Review',
    successTitle: currentLanguage === 'FR' ? 'Avis enregistré ! Merci !' : 'Review posted! Thank you!',
    successDesc: currentLanguage === 'FR' ? 'Votre témoignage a bien été ajouté et la note moyenne mise à jour.' : 'Your message has been successfully added to our community wall.',
    localGuide: currentLanguage === 'FR' ? 'Local Guide' : 'Local Guide',
    verifiedOrder: currentLanguage === 'FR' ? 'Expérience vérifiée' : 'Verified experience',
    starsCount: currentLanguage === 'FR' ? '{n} étoiles' : '{n} stars',
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formText.trim()) return;

    const newReview: Review = {
      id: `rev-custom-${Date.now()}`,
      author: formName.trim(),
      rating: formRating,
      date: currentLanguage === 'FR' ? "À l'instant" : 'Just now',
      textFR: formText.trim(),
      textEN: formText.trim(),
      orderType: formOrderType,
      isLocalGuide: false,
      reviewsCount: 1,
      photosCount: 0
    };

    onAddReview(newReview);
    
    // Clear and show success
    setIsSuccess(true);
    setFormName('');
    setFormText('');
    setFormRating(5);
    
    setTimeout(() => {
      setIsSuccess(false);
      setShowForm(false);
    }, 4000);
  };

  return (
    <div className="space-y-12 py-4" id="reviews-section-container">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto" id="reviews-header">
        <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
          {t.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          {t.subtitle}
        </p>
      </div>

      {/* Summary Stats Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-neutral-900 text-white p-8 sm:p-12 rounded-3xl" id="ratings-dashboard">
        {/* Left column: Star count large block */}
        <div className="flex flex-col items-center justify-center text-center p-4 border-b md:border-b-0 md:border-r border-white/15" id="rating-summary-col">
          <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">
            {t.averageRating}
          </span>
          <h3 className="font-sans font-black text-6xl text-red-500 mt-2 block font-mono">
            {stats.average}
          </h3>
          <div className="flex items-center gap-1 mt-3">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-5 w-5 ${
                  i < Math.round(Number(stats.average)) ? 'text-amber-400 fill-amber-400' : 'text-gray-600'
                }`} 
              />
            ))}
          </div>
          <span className="text-gray-400 text-xs mt-3 block font-sans">
            {t.basedOn.replace('{n}', stats.total.toString())}
          </span>
        </div>

        {/* Center column: Progress bars distributions */}
        <div className="space-y-3 flex flex-col justify-center px-0 md:px-6 py-4 md:py-0" id="distribution-progress-col">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = stats.distribution[stars as 5 | 4 | 3 | 2 | 1] || 0;
            const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs" id={`progress-row-${stars}`}>
                <span className="w-4 font-bold text-gray-400 font-mono text-right">{stars}</span>
                <Star className="h-3 w-3 text-amber-400 fill-amber-400 shrink-0" />
                <div className="flex-1 h-2 bg-neutral-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-600 transition-all rounded-full" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-6 text-gray-400 font-mono text-left">{count}</span>
              </div>
            );
          })}
        </div>

        {/* Right column: CTA section for review */}
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left md:pl-6 space-y-4" id="review-cta-col">
          <div>
            <h4 className="font-sans font-bold text-lg text-white">
              {t.writeReviewDesc}
            </h4>
            <p className="text-xs text-gray-400 mt-1 max-w-xs">
              Votre recommandation aide les autres gourmets d'Oran à faire le bon choix !
            </p>
          </div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setIsSuccess(false);
            }}
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-red-500/10"
            id="toggle-review-form-btn"
          >
            <Plus className="h-4 w-4" />
            <span>{t.writeReview}</span>
          </button>
        </div>
      </div>

      {/* Review Submission Form Drawer panel */}
      {showForm && (
        <form 
          onSubmit={handleFormSubmit} 
          className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-5 shadow-lg max-w-lg mx-auto"
          id="review-submission-form"
        >
          {isSuccess ? (
            <div className="text-center py-6 space-y-3" id="form-success-banner">
              <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h4 className="font-sans font-bold text-lg text-gray-900">{t.successTitle}</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">{t.successDesc}</p>
            </div>
          ) : (
            <>
              {/* Star Rating Picker */}
              <div className="space-y-1.5" id="form-star-picker">
                <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                  {t.ratingLabel}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setFormRating(stars)}
                      className="p-1 cursor-pointer hover:scale-110 transition-transform"
                      id={`star-btn-${stars}`}
                    >
                      <Star 
                        className={`h-7 w-7 ${
                          stars <= formRating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                        }`} 
                      />
                    </button>
                  ))}
                  <span className="text-amber-600 text-sm font-bold ml-2 font-mono">({formRating}/5)</span>
                </div>
              </div>

              {/* Name Block */}
              <div className="space-y-1.5" id="form-name-field">
                <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-100 focus:border-red-500 text-sm transition-all outline-hidden"
                  id="review-input-name"
                />
              </div>

              {/* Experience Format Type selection */}
              <div className="space-y-1.5" id="form-experience-selection">
                <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                  {t.orderTypeLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'Dine-in', label: t.dineIn },
                    { key: 'Takeaway', label: t.takeaway },
                    { key: 'Delivery', label: t.delivery }
                  ].map((exp) => (
                    <button
                      key={exp.key}
                      type="button"
                      onClick={() => setFormOrderType(exp.key as 'Dine-in' | 'Takeaway' | 'Delivery')}
                      className={`py-2 px-3 rounded-xl border text-center text-xs font-bold cursor-pointer transition-all ${
                        formOrderType === exp.key
                          ? 'border-red-600 bg-red-50 text-red-700'
                          : 'border-gray-100 text-gray-500 hover:border-gray-200'
                      }`}
                      id={`form-exp-${exp.key}`}
                    >
                      {exp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Paragraph input */}
              <div className="space-y-1.5" id="form-message-field">
                <label className="text-xs font-bold text-gray-700 block uppercase tracking-wide">
                  {t.textLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formText}
                  onChange={(e) => setFormText(e.target.value)}
                  placeholder={t.textPlaceholder}
                  className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-100 focus:bg-white focus:ring-2 focus:ring-red-100 focus:border-red-500 text-sm transition-all outline-hidden resize-none"
                  id="review-input-message"
                />
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white p-3.5 rounded-xl font-bold transition-colors cursor-pointer text-sm shadow-md"
                id="submit-review-form-btn"
              >
                <Send className="h-4 w-4" />
                <span>{t.submitReview}</span>
              </button>
            </>
          )}
        </form>
      )}

      {/* Reviews feed list */}
      <div className="space-y-6 max-w-4xl mx-auto" id="reviews-feed-wrapper">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stats.total} Témoignages</span>
          <span className="text-xs text-gray-400">Trier par : Plus récents</span>
        </div>

        <div className="space-y-4" id="reviews-feed-list">
          <AnimatePresence mode="popLayout">
            {reviews.map((rev) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                key={rev.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-gray-200 transition-colors"
                id={`customer-testimonial-${rev.id}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  {/* Left block: Author details */}
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center shrink-0" id={`rev-avatar-${rev.id}`}>
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-sans font-bold text-gray-900 leading-tight">
                          {rev.author}
                        </h4>
                        {rev.isLocalGuide && (
                          <span className="bg-amber-100 text-amber-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Sparkles className="h-2 w-2 fill-current" />
                            <span>{t.localGuide}</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400">
                        {rev.reviewsCount && (
                          <span>{rev.reviewsCount} avis</span>
                        )}
                        {rev.photosCount && rev.photosCount > 0 && (
                          <span>• {rev.photosCount} photos</span>
                        )}
                        <span>• {rev.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right block: rating / experience tag */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 border-t sm:border-t-0 p-3 sm:p-0 border-gray-50" id={`rev-rating-col-${rev.id}`}>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${
                            i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                          }`} 
                        />
                      ))}
                    </div>
                    {rev.orderType && (
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-100">
                        ✓ {rev.orderType === 'Dine-in' ? t.dineIn : rev.orderType === 'Takeaway' ? t.takeaway : t.delivery}
                      </span>
                    )}
                  </div>
                </div>

                {/* Testimonial message body */}
                <p className="text-gray-600 text-sm mt-4 leading-relaxed font-sans italic">
                  "{currentLanguage === 'FR' ? rev.textFR : rev.textEN}"
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
