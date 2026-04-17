import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  auth,
  loginWithGoogle, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from '../firebase';
import { LogIn, UserPlus, Mail, Lock, User as UserIcon, ArrowRight, Loader2, Sparkles } from 'lucide-react';

interface AuthScreenProps {
  lang: 'ar' | 'en';
}

export default function AuthScreen({ lang }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const t = {
    title: lang === 'ar' ? 'مرحباً بكم في Eleven Eleven' : 'Welcome to Eleven Eleven',
    subtitle: lang === 'ar' ? 'عالم النعومة والأناقة ينتظرك' : 'A world of softness and elegance awaits',
    login: lang === 'ar' ? 'تسجيل الدخول' : 'Login',
    register: lang === 'ar' ? 'حساب جديد' : 'Create Account',
    google: lang === 'ar' ? 'استخدام جوجل' : 'Continue with Google',
    email: lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address',
    password: lang === 'ar' ? 'كلمة مورور' : 'Password',
    name: lang === 'ar' ? 'الاسم بالكامل' : 'Full Name',
    noAccount: lang === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?",
    hasAccount: lang === 'ar' ? 'لديك حساب بالفعل؟' : "Already have an account?",
    error: lang === 'ar' ? 'حدث خطأ ما، يرجى المحاولة مرة أخرى' : 'Something went wrong, please try again'
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: name });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-paper relative overflow-hidden">
      {/* Decorative side (Desktop) */}
      <div className="hidden lg:flex flex-col justify-center p-24 bg-pink-50/30 relative overflow-hidden border-e border-pink-100">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -start-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -end-20 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl"
        />

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 rounded-3xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-12"
          >
            <Sparkles className="w-8 h-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl font-serif text-ink mb-8 leading-tight"
          >
            Eleven <br />
            <span className="italic text-accent">Eleven</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-ink/60 font-light max-w-sm leading-relaxed"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </div>

      {/* Auth Content */}
      <div className="flex items-center justify-center p-6 lg:p-24 relative">
        <div className="w-full max-w-md">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-ink mb-4">{isLogin ? t.login : t.register}</h2>
            <p className="text-ink/60 text-sm">{t.subtitle}</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 lg:p-10 shadow-2xl border-pink-100/50 bg-white/70"
          >
            <form onSubmit={handleAuth} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-black text-ink/40 ms-2">{t.name}</label>
                  <div className="relative">
                    <UserIcon className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-pink-50/30 border-none rounded-2xl py-4 ps-12 pe-4 focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                      placeholder="Jane Doe"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-ink/40 ms-2">{t.email}</label>
                <div className="relative">
                  <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-pink-50/30 border-none rounded-2xl py-4 ps-12 pe-4 focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-ink/40 ms-2">{t.password}</label>
                <div className="relative">
                  <Lock className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-pink-50/30 border-none rounded-2xl py-4 ps-12 pe-4 focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-400 text-[10px] font-black uppercase tracking-widest ms-2">
                  {error.includes('auth/') ? t.error : error}
                </p>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-ink text-white py-4 rounded-2xl font-black text-[12px] uppercase tracking-[0.2em] shadow-xl shadow-pink-100 hover:bg-accent hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />)}
                {isLogin ? t.login : t.register}
              </button>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-pink-100"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-black">
                <span className="bg-white px-4 text-ink/30">{lang === 'ar' ? 'أو' : 'OR'}</span>
              </div>
            </div>

            <button 
              onClick={handleGoogle}
              disabled={loading}
              className="w-full bg-white border border-pink-100 text-ink py-4 rounded-2xl font-black text-[12px] uppercase tracking-[0.2em] hover:bg-pink-50 transition-all flex items-center justify-center gap-3 group"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              {t.google}
            </button>
          </motion.div>

          <p className="text-center mt-8 text-sm text-ink/60">
            {isLogin ? t.noAccount : t.hasAccount}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-accent font-black hover:underline underline-offset-4"
            >
              {isLogin ? t.register : t.login}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
