import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, Users, ShoppingBag } from 'lucide-react';
import { Language } from '../types';
import { fetchDailyStats } from '../services/adminService';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function AdminModal({ isOpen, onClose, lang }: AdminModalProps) {
  const [stats, setStats] = useState<any>(null);
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('admin_auth') === 'true');
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    if (isLoggedIn && isOpen) {
      fetchDailyStats().then(setStats);
    }
  }, [isLoggedIn, isOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.user === 'momagdy' && loginForm.pass === '12345') {
      setIsLoggedIn(true);
      localStorage.setItem('admin_auth', 'true');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('admin_auth');
  };

  const t = {
    adminTitle: lang === 'ar' ? 'لوحة التحكم' : 'Admin Dashboard',
    todayStats: lang === 'ar' ? 'إحصائيات اليوم' : "Today's Stats",
    visits: lang === 'ar' ? 'الزيارات' : 'Visits',
    orders: lang === 'ar' ? 'الطلبات' : 'Orders',
    revenue: lang === 'ar' ? 'المبيعات' : 'Revenue',
    egp: lang === 'ar' ? 'ج.م' : 'EGP',
    adminLogin: lang === 'ar' ? 'دخول المشرف' : 'Admin Login',
    username: lang === 'ar' ? 'اسم المستخدم' : 'Username',
    password: lang === 'ar' ? 'كلمة المرور' : 'Password',
    login: lang === 'ar' ? 'دخول' : 'Login',
    logout: lang === 'ar' ? 'خروج' : 'Logout',
    error: lang === 'ar' ? 'بيانات خاطئة' : 'Invalid Credentials'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-pink-100/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-md relative z-10 border border-pink-100"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-pink-50 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {isLoggedIn ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-serif text-2xl">{t.adminTitle}</h2>
                  <button 
                    onClick={handleLogout}
                    className="text-[10px] uppercase font-bold text-accent border-b border-accent"
                  >
                    {t.logout}
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-4 border-pink-100">
                    <Users className="w-4 h-4 text-accent mb-2" />
                    <p className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-1">{t.visits}</p>
                    <p className="text-xl font-black">{stats?.visitCount || 0}</p>
                  </div>
                  <div className="glass p-4 border-pink-100">
                    <ShoppingBag className="w-4 h-4 text-accent mb-2" />
                    <p className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-1">{t.orders}</p>
                    <p className="text-xl font-black">{stats?.orderCount || 0}</p>
                  </div>
                  <div className="glass p-6 border-pink-100 col-span-2 text-center">
                    <TrendingUp className="mx-auto w-5 h-5 text-accent mb-2" />
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-1">{t.todayStats}</p>
                    <p className="text-3xl font-black italic">{stats?.totalRevenue || 0} <span className="text-[12px] font-bold not-italic font-sans opacity-50">{t.egp}</span></p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4 pt-4">
                <p className="text-[10px] uppercase tracking-widest font-black text-accent mb-2 italic text-center">{t.adminLogin}</p>
                <input 
                  type="text" 
                  placeholder={t.username}
                  className="w-full bg-pink-50/30 border border-pink-50 p-4 rounded-2xl text-xs outline-none focus:border-accent transition-all"
                  value={loginForm.user}
                  onChange={e => setLoginForm({...loginForm, user: e.target.value})}
                />
                <input 
                  type="password" 
                  placeholder={t.password}
                  className="w-full bg-pink-50/30 border border-pink-50 p-4 rounded-2xl text-xs outline-none focus:border-accent transition-all"
                  value={loginForm.pass}
                  onChange={e => setLoginForm({...loginForm, pass: e.target.value})}
                />
                {loginError && <p className="text-[10px] text-red-500 font-bold text-center">{t.error}</p>}
                <button 
                  type="submit"
                  className="w-full bg-accent text-white py-4 rounded-2xl text-[10px] uppercase tracking-widest font-black hover:opacity-90 transition-all shadow-lg shadow-accent/20"
                >
                  {t.login}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
