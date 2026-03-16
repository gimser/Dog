import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useAppContext } from '../AppContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const { addToCart, language } = useAppContext();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden group"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={language === 'ar' ? product.name : product.name_fr}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.stock < 5 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full">
            {language === 'ar' ? 'كمية محدودة' : 'Low Stock'}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-stone-800 line-clamp-1">
            {language === 'ar' ? product.name : product.name_fr}
          </h3>
          <div className="flex items-center gap-1 text-orange-500">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-stone-500 text-xs line-clamp-2 mb-4 h-8">
          {language === 'ar' ? product.description : product.description_fr}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-orange-600">
            {product.price} {language === 'ar' ? 'درهم' : 'DH'}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 transition-colors"
            title={t('cart.add')}
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
