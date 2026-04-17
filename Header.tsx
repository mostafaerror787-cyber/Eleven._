import React from 'react';
import { ShoppingBag, User, Search, Menu, Instagram, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  onCartClick: () => void;
  onMenuClick: () => void;
  onAdminClick: () => void;
  cartCount: number;
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
}

import { Link } from 'react-router-dom';

export default function Header({ onCartClick, onMenuClick, onAdminClick, cartCount, lang, setLang }: HeaderProps) {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto glass flex items-center justify-between px-8 h-20 shadow-lg border-pink-100 bg-white/70">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 lg:gap-4">
            <button 
              onClick={onMenuClick}
              className="p-2 -ms-2 text-ink hover:text-accent transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button 
              onClick={onAdminClick}
              className="p-2 text-ink/40 hover:text-accent transition-colors"
              title="Admin"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-logo text-2xl lg:text-4xl tracking-[0.1em] uppercase italic font-black text-ink hover:text-accent transition-colors cursor-pointer"
            >
              eleven._eleven11
            </motion.h1>
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:gap-8 text-ink">
          <div className="hidden lg:flex items-center gap-4 border-r border-pink-50 pr-8 mr-2">
            <a href="https://instagram.com/eleven._eleven11" target="_blank" className="hover:text-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://wa.me/201226256002" target="_blank" className="hover:text-accent transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>

          <button 
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="text-[10px] font-black uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full hover:bg-pink-100 transition-colors"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          <button 
            onClick={onCartClick}
            className="flex items-center gap-2 hover:text-accent transition-colors relative"
          >
            <ShoppingBag className="w-5 h-5" />
            <motion.div 
              key={cartCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full absolute -top-2 -right-3"
            >
              {cartCount}
            </motion.div>
          </button>
        </div>
      </div>
    </nav>
  );
}
