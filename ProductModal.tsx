import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Star, Send, Ruler } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size?: string) => void;
  lang: 'ar' | 'en';
}

export default function ProductModal({ product, onClose, onAddToCart, lang }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', userName: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);

  if (!product) return null;

  const allReviews = [...(product.reviews || []), ...localReviews];

  const t = {
    size: lang === 'ar' ? 'اختر المقاس' : 'Select Size',
    sizeGuide: lang === 'ar' ? 'دليل المقاسات' : 'Size Guide',
    addToCart: lang === 'ar' ? 'إضافة إلى السلة' : 'Add to Bag',
    egp: lang === 'ar' ? 'ج.م' : 'EGP',
    selectRequired: lang === 'ar' ? 'يرجى اختيار المقاس أولاً' : 'Please select a size first',
    reviews: lang === 'ar' ? 'آراء العملاء' : 'Customer Reviews',
    noReviews: lang === 'ar' ? 'لا توجد آراء بعد.' : 'No reviews yet.',
    addReview: lang === 'ar' ? 'أضف رأيك' : 'Add a Review',
    name: lang === 'ar' ? 'الاسم' : 'Name',
    commentPlaceholder: lang === 'ar' ? 'اكتب رأيك هنا...' : 'Write your review here...',
    submit: lang === 'ar' ? 'إرسال' : 'Submit',
    rating: lang === 'ar' ? 'التقييم' : 'Rating',
    chest: lang === 'ar' ? 'الصدر' : 'Chest',
    length: lang === 'ar' ? 'الطول' : 'Length',
    shoulders: lang === 'ar' ? 'الأكتاف' : 'Shoulders',
    cm: lang === 'ar' ? 'سم' : 'cm'
  };

  const sizeMeasurements = [
    { size: 'XS', chest: 96, length: 68, shoulders: 42 },
    { size: 'S', chest: 100, length: 70, shoulders: 44 },
    { size: 'M', chest: 104, length: 72, shoulders: 46 },
    { size: 'L', chest: 108, length: 74, shoulders: 48 },
    { size: 'XL', chest: 112, length: 76, shoulders: 50 },
  ];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) return;

    const review: Review = {
      id: Date.now().toString(),
      userName: newReview.userName,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
    };

    setLocalReviews(prev => [review, ...prev]);
    setNewReview({ rating: 5, comment: '', userName: '' });
    setShowReviewForm(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10 bg-pink-100/40 backdrop-blur-sm overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white max-w-2xl w-full max-h-[85vh] rounded-[20px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
        >
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 z-50 p-1.5 bg-white/90 backdrop-blur-md rounded-full text-ink shadow-md hover:text-accent transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Section - Reduced size and fixed aspect on desktop */}
          <div className="md:w-5/12 h-64 md:h-auto overflow-hidden bg-pink-50 shrink-0">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Info Section - Scrollable content */}
          <div className="md:w-7/12 p-5 lg:p-8 flex flex-col overflow-y-auto no-scrollbar text-ink">
            <div className="mb-6">
              <span className="text-accent text-[8px] uppercase tracking-[0.4em] font-black mb-1 block">
                {product.category}
              </span>
              <h2 className="font-serif text-xl lg:text-2xl mb-2">{product.name}</h2>
              <div className="flex items-baseline gap-4 mb-4">
                <p className="text-lg lg:text-xl font-mono font-bold text-accent">
                  {product.price} {t.egp}
                </p>
                {product.originalPrice && (
                  <p className="text-sm lg:text-md text-pink-300 line-through">
                    {product.originalPrice} {t.egp}
                  </p>
                )}
              </div>
              <p className="text-ink/60 text-xs mb-6 overflow-hidden line-clamp-3 md:line-clamp-none">
                {product.description}
              </p>

              {product.sizes && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-[8px] uppercase tracking-[0.2em] font-black opacity-40">{t.size}</p>
                    <button 
                      onClick={() => setShowSizeChart(!showSizeChart)}
                      className="flex items-center gap-1.5 text-[8px] uppercase tracking-widest font-black text-accent hover:opacity-70 transition-opacity"
                    >
                      <Ruler className="w-3 h-3" />
                      {t.sizeGuide}
                    </button>
                  </div>

                  {showSizeChart && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mb-4 overflow-x-auto"
                    >
                      <table className="w-full text-left border-collapse bg-pink-50/30 rounded-lg overflow-hidden">
                        <thead>
                          <tr className="bg-pink-100/50 text-[8px] uppercase tracking-[0.1em] font-black">
                            <th className="p-2 border-b border-pink-100">{t.size}</th>
                            <th className="p-2 border-b border-pink-100">{t.chest}</th>
                            <th className="p-2 border-b border-pink-100">{t.length}</th>
                            <th className="p-2 border-b border-pink-100">{t.shoulders}</th>
                          </tr>
                        </thead>
                        <tbody className="text-[10px] font-mono">
                          {sizeMeasurements.map((m) => (
                            <tr key={m.size} className="hover:bg-white/50 transition-colors">
                              <td className="p-2 border-b border-pink-50 font-bold">{m.size}</td>
                              <td className="p-2 border-b border-pink-50">{m.chest}{t.cm}</td>
                              <td className="p-2 border-b border-pink-50">{m.length}{t.cm}</td>
                              <td className="p-2 border-b border-pink-50">{m.shoulders}{t.cm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-[10px] font-bold border transition-all ${
                          selectedSize === size 
                            ? 'border-accent bg-accent text-white shadow-md' 
                            : 'border-pink-50 text-ink hover:border-accent/30'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button 
                onClick={() => {
                  if (product.sizes && !selectedSize) {
                    alert(t.selectRequired);
                    return;
                  }
                  onAddToCart(product, selectedSize);
                  onClose();
                }}
                className="w-full bg-ink text-white py-3.5 rounded-full flex items-center justify-center gap-2.5 text-[10px] uppercase tracking-[0.2em] font-black hover:bg-accent transition-all shadow-md shadow-pink-100 mb-8"
              >
                <ShoppingBag className="w-4 h-4" />
                {t.addToCart}
              </button>

              {/* Reviews Section */}
              <div className="border-t border-pink-50 pt-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-serif text-lg">{t.reviews}</h3>
                  <button 
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent pb-0.5"
                  >
                    {t.addReview}
                  </button>
                </div>

                {showReviewForm && (
                  <motion.form 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-8 p-4 bg-pink-50/50 rounded-xl"
                    onSubmit={handleAddReview}
                  >
                    <div className="mb-4">
                      <label className="text-[8px] uppercase tracking-widest block mb-2 opacity-40">{t.name}</label>
                      <input 
                        type="text" 
                        required
                        value={newReview.userName}
                        onChange={e => setNewReview(prev => ({ ...prev, userName: e.target.value }))}
                        className="w-full bg-white border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-accent"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="text-[8px] uppercase tracking-widest block mb-2 opacity-40">{t.rating}</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button 
                            key={star}
                            type="button"
                            onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                            className={`${newReview.rating >= star ? 'text-accent' : 'text-pink-200'}`}
                          >
                            <Star className="w-4 h-4 fill-current" />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="text-[8px] uppercase tracking-widest block mb-2 opacity-40">{t.commentPlaceholder}</label>
                      <textarea 
                        required
                        value={newReview.comment}
                        onChange={e => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                        className="w-full bg-white border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-accent min-h-[80px]"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="bg-accent text-white px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-black flex items-center gap-2 ml-auto"
                    >
                      <Send className="w-3 h-3" />
                      {t.submit}
                    </button>
                  </motion.form>
                )}

                <div className="space-y-6">
                  {allReviews.length > 0 ? (
                    allReviews.map(review => (
                      <div key={review.id} className="border-b border-pink-50 pb-4 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-sm">{review.userName}</span>
                          <span className="text-[10px] opacity-40">{review.date}</span>
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${i < review.rating ? 'text-accent fill-current' : 'text-pink-100'}`} 
                            />
                          ))}
                        </div>
                        <p className="text-xs text-ink/70 leading-relaxed italic">"{review.comment}"</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-pink-300 italic">{t.noReviews}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
