import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { Plus, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onQuickView: (product: Product) => void;
  lang: 'ar' | 'en';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView, lang }) => {
  const t = {
    egp: lang === 'ar' ? 'ج.م' : 'EGP',
    edition: lang === 'ar' ? 'إصدار وردي' : 'Pink Edition',
    quickView: lang === 'ar' ? 'عرض سريع' : 'Quick View'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onQuickView(product)}
      className="group glass p-2 lg:p-3 hover:bg-pink-50 transition-colors shadow-sm border-pink-100 relative cursor-pointer"
    >
      <div className="w-full aspect-[3/4] overflow-hidden rounded-lg bg-pink-50/50 mb-3 relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute top-2 start-2 flex flex-col gap-1">
          <span className="text-[8px] uppercase tracking-widest font-bold bg-white/90 border border-pink-100 text-ink px-2 py-0.5 rounded-full backdrop-blur-sm">
            {lang === 'ar' ? (product.category === 'Women' ? 'حريمي' : 'إكسسوارات') : product.category}
          </span>
          {product.isNew && (
            <span className="text-[8px] uppercase tracking-widest font-bold bg-accent text-white px-2 py-0.5 rounded-full shadow-sm w-fit">
              {lang === 'ar' ? 'جديد' : 'New'}
            </span>
          )}
          {product.originalPrice && (
            <span className="text-[8px] uppercase tracking-widest font-bold bg-red-500 text-white px-2 py-0.5 rounded-full shadow-sm w-fit">
              {lang === 'ar' ? 'خصم' : 'Sale'}
            </span>
          )}
          {product.isBestSeller && (
            <span className="text-[8px] uppercase tracking-widest font-bold bg-amber-400 text-white px-2 py-0.5 rounded-full shadow-sm w-fit">
              {lang === 'ar' ? 'الأكثر مبيعاً' : 'Best Seller'}
            </span>
          )}
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white/95 text-ink px-4 py-2 rounded-full text-[9px] uppercase tracking-widest font-black flex items-center gap-2 shadow-xl backdrop-blur-md hover:bg-accent hover:text-white transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            {t.quickView}
          </motion.button>
        </div>
      </div>

      <div className="px-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-[14px] lg:text-[16px] text-ink truncate flex-1">{product.name}</h3>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[12px] font-mono font-bold text-accent">
              {product.price} {t.egp}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-pink-300 line-through">
                {product.originalPrice} {t.egp}
              </span>
            )}
          </div>
          <p className="text-[8px] uppercase tracking-widest text-ink/40">
            {t.edition}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
