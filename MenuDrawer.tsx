import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Instagram, MessageCircle } from 'lucide-react';
import { Language } from '../types';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

import { Link } from 'react-router-dom';
import { logout } from '../firebase';
import { LogOut } from 'lucide-react';

export default function MenuDrawer({ isOpen, onClose, lang, setLang }: MenuDrawerProps) {
  const t = {
    new: lang === 'ar' ? 'وصلنا حديثاً' : 'New Arrivals',
    women: lang === 'ar' ? 'حريمي' : 'Women',
    accessories: lang === 'ar' ? 'إكسسوارات' : 'Accessories',
    journal: lang === 'ar' ? 'المجلة' : 'Journal',
    careGuide: lang === 'ar' ? 'دليل العناية' : 'Care Guide',
    sizeGuide: lang === 'ar' ? 'دليل المقاسات' : 'Size Guide',
    contact: lang === 'ar' ? 'اتصل بنا' : 'Contact Us',
    followUs: lang === 'ar' ? 'تابعونا' : 'Follow Us',
    paymentMethods: lang === 'ar' ? 'وسائل الدفع' : 'Payment Methods',
    logout: lang === 'ar' ? 'تسجيل الخروج' : 'Log Out'
  };

  const menuLinks = [
    { title: t.new, href: '/shop' },
    { title: t.women, href: '/shop' },
    { title: t.accessories, href: '/shop' },
    { title: t.journal, href: '#' },
    { title: t.sizeGuide, href: '#' },
    { title: t.careGuide, href: '#' },
    { title: t.contact, href: '#' }
  ];

  const PaymentLogos = () => (
    <div className="flex items-center gap-4 mt-8 pt-8 border-t border-pink-50">
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-[#FF0000] flex items-center justify-center text-white font-black text-[8px]">V.Cash</div>
        <span className="text-[8px] font-bold opacity-50">Vodafone</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-[#6C2BD9] flex items-center justify-center text-white font-black text-[8px]">INSTA</div>
        <span className="text-[8px] font-bold opacity-50">InstaPay</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center text-[#ff69b4] font-black text-[8px]">TELDA</div>
        <span className="text-[8px] font-bold opacity-50">Telda</span>
      </div>
    </div>
  );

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
            initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-[111] flex flex-col text-ink ${lang === 'ar' ? 'right-0 border-l border-pink-100' : 'left-0 border-r border-pink-100'}`}
          >
            <div className="p-8 flex items-center justify-between border-b border-pink-50">
              <h1 className="font-logo text-xl tracking-widest uppercase italic font-black text-ink">eleven</h1>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-pink-50 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
              <nav className="space-y-6">
                {menuLinks.map((link) => (
                  <Link 
                    key={link.title}
                    to={link.href}
                    onClick={onClose}
                    className="block font-serif text-3xl hover:text-accent transition-colors border-b border-pink-50 pb-4"
                  >
                    <motion.span whileHover={{ x: lang === 'ar' ? -5 : 5 }} className="block">
                      {link.title}
                    </motion.span>
                  </Link>
                ))}
              </nav>

              <div className="mt-12">
                <p className="text-[10px] uppercase tracking-widest font-black text-accent mb-6">{t.followUs}</p>
                <div className="flex gap-4">
                  <a href="https://instagram.com/eleven._eleven11" target="_blank" className="w-12 h-12 glass flex items-center justify-center hover:bg-pink-50 transition-colors rounded-full">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://wa.me/201226256002" target="_blank" className="w-12 h-12 glass flex items-center justify-center hover:bg-pink-50 transition-colors rounded-full">
                    <MessageCircle className="w-6 h-6" />
                  </a>
                </div>

                <PaymentLogos />
              </div>
            </div>

            <div className="p-8 border-t border-pink-50 space-y-4">
              <button 
                onClick={() => {
                  setLang(lang === 'ar' ? 'en' : 'ar');
                  onClose();
                }}
                className="w-full bg-pink-50 text-ink py-4 rounded-full text-[12px] uppercase tracking-[0.3em] font-black hover:bg-pink-100 transition-all"
              >
                {lang === 'ar' ? 'Show in English' : 'العرض باللغة العربية'}
              </button>

              <button 
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="w-full border border-red-100 text-red-400 py-4 rounded-full text-[12px] uppercase tracking-[0.3em] font-black hover:bg-red-50 transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t.logout}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
