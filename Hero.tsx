import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  lang: 'ar' | 'en';
}

export default function Hero({ lang }: HeroProps) {
  const navigate = useNavigate();
  const t = {
    badge: lang === 'ar' ? 'مجموعة 2026 الحصرية' : 'Exclusive 2026 Collection',
    headline: lang === 'ar' ? 'عالم من الجمال والوردي' : 'A World of Beauty & Pink',
    desc: lang === 'ar' 
      ? 'اكتشفي تشكيلتنا الجديدة التي تجمع بين النعومة والأناقة. تألقي بإطلالة تعكس شخصيتك الفريدة.'
      : 'Discover our new collection blending softness and elegance. Shine with a look that reflects your unique personality.',
    shop: lang === 'ar' ? 'تسوق التشكيلة' : 'Shop Collection',
    watch: lang === 'ar' ? 'شاهد المجموعة' : 'View Group'
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-32 pb-20 px-6 bg-paper">
      <div className="max-w-7xl mx-auto glass w-full p-12 lg:p-20 relative overflow-hidden bg-pink-50/30">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2" 
        />

        <div className="relative z-10 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block bg-pink-100 border border-pink-200 text-ink px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-black mb-8"
          >
            {t.badge}
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ink font-serif text-5xl lg:text-7xl leading-tight mb-8"
          >
            {lang === 'ar' ? (
              <>عالم من <br /><span className="italic text-accent">الجمال والوردي</span></>
            ) : (
              <>A World of <br /><span className="italic text-accent">Beauty & Pink</span></>
            )}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-ink/70 text-lg mb-12 max-w-lg leading-relaxed"
          >
            {t.desc}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center gap-6"
          >
            <button 
              onClick={() => navigate('/shop')}
              className="bg-ink text-white px-10 py-4 rounded-full text-[12px] uppercase tracking-[0.2em] font-black hover:bg-accent transition-all shadow-lg shadow-pink-200 hover:scale-105 active:scale-95"
            >
              {t.shop}
            </button>
            <button className="text-ink group flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] font-black opacity-70 hover:opacity-100 transition-opacity">
              {t.watch}
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
