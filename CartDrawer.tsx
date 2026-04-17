import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, CheckCircle2, MessageSquare, Loader2 } from 'lucide-react';
import { CartItem } from '../types';

import { recordOrder } from '../services/adminService';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckoutSuccess: () => void;
  lang: 'ar' | 'en';
}

type CheckoutStep = 'cart' | 'confirm' | 'processing';

export default function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckoutSuccess, lang }: CartDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Reset step when drawer opens/closes
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setStep('cart'), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const t = {
    bag: lang === 'ar' ? 'سلة التسوق' : 'Bag',
    empty: lang === 'ar' ? 'السلة فارغة' : 'Your bag is empty',
    total: lang === 'ar' ? 'إجمالي المبلغ' : 'Total Amount',
    checkout: lang === 'ar' ? 'إتمام الشراء' : 'Next Step',
    confirm: lang === 'ar' ? 'تأكيد الطلب عبر واتساب' : 'Confirm via WhatsApp',
    egp: lang === 'ar' ? 'ج.م' : 'EGP',
    stepCart: lang === 'ar' ? 'السلة' : 'Cart',
    stepConfirm: lang === 'ar' ? 'التأكيد' : 'Confirm',
    reviewOrder: lang === 'ar' ? 'مراجعة الطلب' : 'Review Order',
    redirecting: lang === 'ar' ? 'جاري تحويلك لواتساب...' : 'Redirecting to WhatsApp...',
    back: lang === 'ar' ? 'رجوع' : 'Back'
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    if (step === 'cart') {
      setStep('confirm');
      return;
    }

    if (step === 'confirm') {
      setStep('processing');
      
      const phone = '201226256002';
      const messageHeader = lang === 'ar' 
        ? 'مرحباً eleven._eleven11، أود طلب المنتجات التالية:\n\n'
        : 'Hello eleven._eleven11, I would like to order the following products:\n\n';
      
      const itemsList = items.map((item, index) => {
        const sizeStr = item.selectedSize ? ` (${lang === 'ar' ? 'مقاس' : 'Size'}: ${item.selectedSize})` : '';
        return `${index + 1}. ${item.name}${sizeStr} - ${lang === 'ar' ? 'كمية' : 'Qty'}: ${item.quantity} - ${item.price} ${t.egp}`;
      }).join('\n');

      const messageFooter = `\n\n${t.total}: ${subtotal.toFixed(2)} ${t.egp}`;
      
      const fullMessage = encodeURIComponent(messageHeader + itemsList + messageFooter);
      
      setTimeout(() => {
        window.open(`https://wa.me/${phone}?text=${fullMessage}`, '_blank');
        recordOrder(subtotal, items.reduce((s, i) => s + i.quantity, 0));
        onCheckoutSuccess();
        onClose();
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-pink-100/40 backdrop-blur-sm z-[110]"
          />
          <motion.div 
            initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-[111] flex flex-col text-ink ${lang === 'ar' ? 'left-0 border-r border-pink-100' : 'right-0 border-l border-pink-100'}`}
          >
            {/* Header with Progress */}
            <div className="p-8 border-b border-pink-50">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-accent" />
                  <h2 className="font-serif text-2xl uppercase tracking-widest">{t.bag}</h2>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-pink-50 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center gap-4 px-4">
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${step === 'cart' ? 'bg-ink text-white ring-4 ring-pink-50' : 'bg-green-500 text-white'}`}>
                    {step === 'cart' ? '01' : <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <span className={`text-[8px] uppercase tracking-widest font-black ${step === 'cart' ? 'text-ink' : 'text-green-500'}`}>{t.stepCart}</span>
                </div>
                <div className={`h-[1px] flex-1 mb-6 ${step !== 'cart' ? 'bg-green-500' : 'bg-pink-100'}`} />
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${step === 'confirm' ? 'bg-ink text-white ring-4 ring-pink-50' : step === 'processing' ? 'bg-green-500 text-white' : 'bg-pink-50 text-pink-200'}`}>
                    {step === 'processing' ? <CheckCircle2 className="w-4 h-4" /> : '02'}
                  </div>
                  <span className={`text-[8px] uppercase tracking-widest font-black ${step === 'confirm' ? 'text-ink' : step === 'processing' ? 'text-green-500' : 'text-pink-200'}`}>{t.stepConfirm}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
              <AnimatePresence mode="wait">
                {step === 'cart' && (
                  <motion.div 
                    key="cart"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="h-full"
                  >
                    {items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-pink-200">
                        <ShoppingBag className="w-12 h-12 mb-4 opacity-50" />
                        <p className="text-[10px] uppercase tracking-widest">{t.empty}</p>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        {items.map((item) => {
                          const cartItemId = `${item.id}-${item.selectedSize || 'no-size'}`;
                          return (
                            <div key={cartItemId} className="flex gap-4 p-3 bg-pink-50/30 border border-pink-100 rounded-xl">
                              <div className="w-16 aspect-[3/4] overflow-hidden rounded-lg bg-white shrink-0">
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-full h-full object-cover" 
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="flex-1 py-0.5 flex flex-col justify-between">
                                <div>
                                  <div className="flex justify-between items-start mb-0.5">
                                    <div>
                                      <h3 className="font-serif text-md leading-none mb-1">{item.name}</h3>
                                      {item.selectedSize && (
                                        <span className="text-[8px] font-bold text-accent px-1.5 py-0.5 bg-white rounded uppercase border border-pink-50">
                                          Size: {item.selectedSize}
                                        </span>
                                      )}
                                    </div>
                                    <button 
                                      onClick={() => onRemove(cartItemId)}
                                      className="text-pink-300 hover:text-red-400 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                  <p className="text-[10px] font-mono font-bold text-accent">
                                    {item.price} {t.egp}
                                  </p>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center bg-white border border-pink-100 rounded-full px-1.5 py-0.5">
                                    <button 
                                      onClick={() => onUpdateQuantity(cartItemId, -1)}
                                      className="p-0.5 hover:text-accent transition-colors disabled:opacity-30"
                                      disabled={item.quantity <= 1}
                                    >
                                      <Minus className="w-2.5 h-2.5" />
                                    </button>
                                    <span className="w-6 text-center text-[10px] font-bold">{item.quantity}</span>
                                    <button 
                                      onClick={() => onUpdateQuantity(cartItemId, 1)}
                                      className="p-0.5 hover:text-accent transition-colors"
                                    >
                                      <Plus className="w-2.5 h-2.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 'confirm' && (
                  <motion.div 
                    key="confirm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="bg-pink-50/50 p-6 rounded-2xl border border-pink-100">
                      <h3 className="text-[10px] uppercase tracking-widest font-black mb-6 text-accent">{t.reviewOrder}</h3>
                      <div className="space-y-4">
                        {items.map((item) => (
                          <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-xs">
                            <span className="text-ink/60">{item.quantity}x {item.name} {item.selectedSize && `(${item.selectedSize})`}</span>
                            <span className="font-mono font-bold">{item.price * item.quantity} {t.egp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 p-4 border border-pink-100 rounded-xl bg-white italic text-xs text-ink/60">
                      <MessageSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <p>{lang === 'ar' ? 'سوف يتم إرسال تفاصيل طلبك تلقائياً عبر واتساب ليتم تأكيده. نقبل الدفع عبر تيلدا، انستاباي، وفودافون كاش.' : 'Your order details will be automatically sent via WhatsApp for confirmation. We accept Telda, InstaPay, and Vodafone Cash.'}</p>
                    </div>

                    <button 
                      onClick={() => setStep('cart')}
                      className="text-[10px] uppercase tracking-widest font-black text-pink-300 hover:text-accent transition-colors underline underline-offset-4"
                    >
                      {t.back}
                    </button>
                  </motion.div>
                )}

                {step === 'processing' && (
                  <motion.div 
                    key="processing"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center px-8"
                  >
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
                      <div className="relative bg-white p-6 rounded-full shadow-2xl">
                        <Loader2 className="w-12 h-12 text-accent animate-spin" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl mb-4 italic">{t.redirecting}</h3>
                    <p className="text-xs text-pink-300 leading-relaxed uppercase tracking-widest font-medium">Sutra Eleven._Eleven11</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {step !== 'processing' && (
              <div className="p-8 border-t border-pink-50">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-pink-300 mb-1">{t.total}</p>
                    <p className="font-serif text-4xl text-ink">{subtotal.toFixed(2)} {t.egp}</p>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={items.length === 0}
                  className="w-full bg-ink text-white py-5 rounded-full text-[12px] uppercase tracking-[0.3em] font-black hover:bg-accent transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-lg shadow-pink-100 flex items-center justify-center gap-3"
                >
                  {step === 'confirm' && <MessageSquare className="w-4 h-4" />}
                  {step === 'confirm' ? t.confirm : t.checkout}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
