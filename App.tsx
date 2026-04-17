/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import MenuDrawer from './components/MenuDrawer';
import AdminModal from './components/AdminModal';
import AuthScreen from './components/AuthScreen';
import { PRODUCTS } from './constants';
import { CartItem, Product, Language } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, MessageCircle, CheckCircle2, MapPin, ArrowLeft } from 'lucide-react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { trackVisit } from './services/adminService';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Women' | 'Accessories'>('All');
  const [activeTag, setActiveTag] = useState<'All' | 'New' | 'Sale' | 'Best Sellers'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const scrollToProducts = () => {
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsAuthReady(true);
      if (u) {
        trackVisit(u.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const t = {
    successTitle: lang === 'ar' ? 'تم إرسال طلبك!' : 'Order Sent!',
    successDesc: lang === 'ar' ? 'لقد تم تحويلك لواتساب لتأكيد الطلب. شكراً لك!' : 'You have been redirected to WhatsApp to confirm your order. Thank you!',
    essentials: lang === 'ar' ? 'الأساسيـات' : 'The Essentials',
    curated: lang === 'ar' ? 'تشكيلة مختارة' : 'Curated selection',
    viewAll: lang === 'ar' ? 'عرض المجموعة كاملة' : 'View All Collection',
    discover: lang === 'ar' ? 'اكتشف قصتنا' : 'Discover Our Story',
    importantTitle: lang === 'ar' ? 'الجودة والإتقان' : 'Quality & Craft',
    importantHeadline: lang === 'ar' ? 'جودة وخامة لا يُعلى عليها.' : 'Superior Quality & Material.',
    importantPoint1: lang === 'ar' ? 'أفضل أنواع الأقمشة المريحة' : 'The finest comfortable fabrics',
    importantPoint2: lang === 'ar' ? 'فحص دقيق لكل قطعة قبل الشحن' : 'Rigorous quality check per piece',
    importantPoint3: lang === 'ar' ? 'تصاميم تدوم طويلاً' : 'Longevity in every design',
    contactTitle: lang === 'ar' ? 'تواصل معنا' : 'Contact Us',
    locationTitle: lang === 'ar' ? 'عنواننـا' : 'Our Location',
    locationDesc: lang === 'ar' ? 'القاهرة، مصر (أونلاين ستور)' : 'Cairo, Egypt (Online Store)',
    rights: lang === 'ar' ? 'كل الحقوق محفوظة © 2026' : '© 2026 eleven._eleven11. All rights reserved.',
    shipping: lang === 'ar' ? 'شحن سريع خلال 48 ساعة' : 'Fast shipping within 48h',
    exchange: lang === 'ar' ? 'استبدال مجاني' : 'Free exchange',
    payment: lang === 'ar' ? 'دفع آمن' : 'Secure payment',
    paymentMethods: lang === 'ar' ? 'نقبل الدفع عبر: تيلدا، انستاباي، وفودافون كاش' : 'We accept: Telda, InstaPay, and Vodafone Cash',
    explore: lang === 'ar' ? 'استكشف' : 'Explore',
    support: lang === 'ar' ? 'الدعم' : 'Support',
    cats: {
      All: lang === 'ar' ? 'الكل' : 'All',
      Women: lang === 'ar' ? 'حريمي' : 'Women',
      Accessories: lang === 'ar' ? 'إكسسوارات' : 'Accessories'
    },
    tags: {
      All: lang === 'ar' ? 'الكل' : 'All',
      New: lang === 'ar' ? 'وصلنا حديثاً' : 'New Arrivals',
      Sale: lang === 'ar' ? 'تخفيضات' : 'Sale',
      BestSellers: lang === 'ar' ? 'الأكثر مبيعاً' : 'Best Sellers'
    }
  };

  const addToCart = (product: Product, size?: string) => {
    setCartItems(prev => {
      const cartItemId = `${product.id}-${size || 'no-size'}`;
      const existing = prev.find(item => `${item.id}-${item.selectedSize || 'no-size'}` === cartItemId);
      if (existing) {
        return prev.map(item => 
          (`${item.id}-${item.selectedSize || 'no-size'}` === cartItemId)
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      const currentId = `${item.id}-${item.selectedSize || 'no-size'}`;
      return currentId === cartItemId 
        ? { ...item, quantity: Math.max(1, item.quantity + delta) } 
        : item;
    }));
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems(prev => prev.filter(item => `${item.id}-${item.selectedSize || 'no-size'}` !== cartItemId));
  };

  const handleCheckoutSuccess = () => {
    setCartItems([]);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const categoryMatch = activeCategory === 'All' || p.category === activeCategory;
    const tagMatch = activeTag === 'All' || 
      (activeTag === 'New' && p.isNew) || 
      (activeTag === 'Sale' && p.originalPrice) || 
      (activeTag === 'Best Sellers' && p.isBestSeller);
    return categoryMatch && tagMatch;
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen lang={lang} />;
  }

  return (
    <div 
      dir={lang === 'ar' ? 'rtl' : 'ltr'} 
      className={`min-h-screen bg-paper text-ink selection:bg-ink/10 ${lang === 'ar' ? 'font-serif' : 'font-sans'}`}
    >
      <Header 
        onCartClick={() => setIsCartOpen(true)} 
        onMenuClick={() => setIsMenuOpen(true)}
        onAdminClick={() => setIsAdminOpen(true)}
        cartCount={cartCount} 
        lang={lang} 
        setLang={setLang} 
      />
      
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero 
                lang={lang} 
              />

        <section id="products-section" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
              <div className="glass p-12 lg:p-16 flex-1 shadow-xl bg-pink-50/20">
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-accent text-[10px] uppercase tracking-[0.4em] font-black mb-4"
                >
                  {t.curated}
                </motion.p>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="font-serif text-4xl lg:text-6xl mb-12 text-ink"
                >
                  {t.essentials}
                </motion.h2>

                      <div className="flex items-center justify-between border-t border-pink-100 pt-12">
                        <button 
                          onClick={() => navigate('/shop')}
                          className="text-[12px] uppercase tracking-[0.2em] font-black transition-all hover:text-accent flex items-center gap-2 group"
                        >
                          {t.viewAll}
                          <ArrowLeft className={`w-4 h-4 transition-transform group-hover:-translate-x-2 ${lang === 'en' ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                    {PRODUCTS.slice(0, 4).map((product) => (
                      <ProductCard 
                        key={product.id}
                        product={product} 
                        onQuickView={(p) => setSelectedProduct(p)} 
                        lang={lang}
                      />
                    ))}
                  </div>
                </div>
              </section>

        {/* Contact & Quality Information Section */}
        <section className="py-32 px-6 bg-pink-50/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[120px] rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-100/10 blur-[120px] rounded-full -ml-32 -mb-32" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-stretch">
              {/* Quality Side */}
              <div className="flex flex-col justify-center">
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-accent text-[10px] uppercase tracking-[0.4em] font-black block mb-6 italic"
                >
                  {t.importantTitle}
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="font-serif text-4xl lg:text-7xl mb-12 leading-[1.1] text-ink"
                >
                  {t.importantHeadline}
                </motion.h2>
                
                <div className="space-y-8">
                  {[t.importantPoint1, t.importantPoint2, t.importantPoint3].map((point, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-6 group"
                    >
                      <div className="w-12 h-12 rounded-full border border-pink-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="text-xl lg:text-2xl font-light text-ink/80">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Contact Information Card */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="glass p-12 lg:p-16 border-2 border-white shadow-2xl rounded-[40px] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-3xl mb-12 text-ink">{t.contactTitle}</h3>
                  
                  <div className="space-y-12">
                     <div className="flex items-start gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                           <MessageCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest font-black text-accent mb-3">{lang === 'ar' ? 'اتصل أو واتساب' : 'Call or WhatsApp'}</p>
                          <div className="space-y-2">
                             <a href="tel:01226256002" className="block text-xl lg:text-2xl font-black hover:text-accent transition-colors tracking-tight">01226 256 002</a>
                             <a href="tel:01004347917" className="block text-xl lg:text-2xl font-black hover:text-accent transition-colors tracking-tight">01004 347 917</a>
                          </div>
                        </div>
                     </div>

                     <div className="flex items-start gap-6 pt-12 border-t border-pink-50">
                        <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center text-ink shrink-0">
                           <Instagram className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest font-black text-ink/40 mb-3">{lang === 'ar' ? 'تابعنا' : 'Follow Us'}</p>
                          <a href="https://instagram.com/eleven._eleven11" target="_blank" className="block text-2xl font-bold italic tracking-wider hover:text-accent transition-colors">@eleven._eleven11</a>
                        </div>
                     </div>
                  </div>
                </div>

                <div className="mt-16 pt-12 border-t border-pink-50">
                   <p className="text-[10px] uppercase tracking-widest font-black text-accent mb-4">{t.locationTitle}</p>
                   <a 
                     href="https://maps.app.goo.gl/8GFQM1XhM25qBzUY8" 
                     target="_blank" 
                     className="flex items-center gap-3 text-xl font-light text-ink/60 hover:text-accent transition-colors group"
                   >
                     <MapPin className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                     {t.locationDesc}
                   </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
            </>
          } />

          <Route path="/shop" element={
            <div className="pt-40 pb-32 px-6">
              <div className="max-w-7xl mx-auto">
                <header className="mb-20">
                  <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-ink/40 hover:text-accent transition-colors mb-8 group"
                  >
                    <ArrowLeft className={`w-4 h-4 transition-transform group-hover:-translate-x-1 ${lang === 'en' ? 'rotate-180' : ''}`} />
                    {lang === 'ar' ? 'الرجوع' : 'Back'}
                  </button>
                  <h1 className="font-serif text-4xl lg:text-6xl mb-8">{t.curated}</h1>
                  
                  <div className="flex flex-wrap gap-x-8 gap-y-4 items-center border-b border-pink-100 pb-8">
                    <div className="flex flex-wrap gap-6 items-center border-e border-pink-100 pe-8 me-2">
                      {['All', 'Women', 'Accessories'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat as any)}
                          className={`text-[12px] uppercase tracking-[0.2em] font-black transition-all pb-2 border-b-2 ${
                            activeCategory === cat ? 'border-accent text-accent' : 'border-transparent text-pink-200 hover:text-ink'
                          }`}
                        >
                          {t.cats[cat as keyof typeof t.cats]}
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap gap-6 items-center">
                      {['All', 'New', 'Sale', 'Best Sellers'].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setActiveTag(tag as any)}
                          className={`text-[11px] uppercase tracking-[0.15em] font-bold px-4 py-1.5 rounded-full transition-all border ${
                            activeTag === tag ? 'bg-accent text-white border-accent' : 'bg-white text-pink-300 border-pink-100 hover:border-accent hover:text-accent'
                          }`}
                        >
                          {tag === 'Best Sellers' ? t.tags.BestSellers : t.tags[tag as keyof typeof t.tags]}
                        </button>
                      ))}
                    </div>
                  </div>
                </header>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id}
                      product={product} 
                      onQuickView={(p) => setSelectedProduct(p)} 
                      lang={lang}
                    />
                  ))}
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>

      <footer className="py-24 px-6 border-t border-pink-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            <div className="lg:col-span-2">
              <h1 className="font-logo text-4xl tracking-widest uppercase italic font-black text-ink mb-8">eleven._eleven11</h1>
              <p className="text-pink-300 text-sm font-light max-w-sm mb-8">
                Elevating the everyday through intentional design and uncompromising quality.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/eleven._eleven11" target="_blank" className="w-10 h-10 glass flex items-center justify-center hover:bg-pink-50 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://wa.me/201226256002" target="_blank" className="w-10 h-10 glass flex items-center justify-center hover:bg-pink-50 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-accent mb-8">{t.explore}</h4>
              <ul className="space-y-4 text-pink-300 text-[10px] uppercase tracking-widest font-bold">
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'مجموعة النساء' : "Women's Collection"}</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">{t.cats.Accessories}</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'المجلة' : 'Journal'}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-accent mb-8">{t.support}</h4>
              <ul className="space-y-4 text-pink-300 text-[10px] uppercase tracking-widest font-bold">
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'الشحن والاسترجاع' : 'Shipping & Returns'}</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'دليل العناية' : 'Care Guide'}</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'دليل المقاسات' : 'Size Guide'}</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">{lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-pink-50 flex flex-col md:flex-row justify-between gap-8 items-center text-pink-200 text-[9px] uppercase tracking-[0.2em] font-bold text-center md:text-start">
            <div>
              <p className="mb-2">{t.rights}</p>
              <p className="text-accent mb-4">{t.paymentMethods}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF0000] flex items-center justify-center text-white font-black text-[6px] shadow-sm">V.Cash</div>
                <div className="w-8 h-8 rounded-lg bg-[#6C2BD9] flex items-center justify-center text-white font-black text-[6px] shadow-sm">INSTA</div>
                <div className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-[#ff69b4] font-black text-[6px] shadow-sm">TELDA</div>
              </div>
            </div>
            <div className="flex gap-8">
              <span>{t.shipping}</span>
              <span>{t.exchange}</span>
              <span>{t.payment}</span>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckoutSuccess={handleCheckoutSuccess}
        lang={lang}
      />

      <MenuDrawer 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        lang={lang} 
        setLang={setLang} 
      />

      <AdminModal 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        lang={lang} 
      />

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart}
        lang={lang}
      />

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm"
          >
            <div className="glass bg-white/90 p-6 shadow-2xl border-2 border-green-500/20 flex items-center gap-4">
              <div className="bg-green-500 text-white p-2 rounded-full">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg leading-none mb-1">{t.successTitle}</h3>
                <p className="text-[10px] text-pink-300 uppercase tracking-widest font-bold">{t.successDesc}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/201226256002" 
        target="_blank"
        className="fixed bottom-8 left-8 z-[90] w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
}

