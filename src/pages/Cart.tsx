import React from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { motion, AnimatePresence } from 'motion/react';

const Cart = () => {
  const { t } = useTranslation();
  const { cart, removeFromCart, updateQuantity, language } = useAppContext();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-12">
        <Link to="/shop" className="p-2 hover:bg-orange-50 rounded-full transition-colors">
          <ArrowLeft className="h-6 w-6 text-orange-600 rtl:rotate-180" />
        </Link>
        <h1 className="text-4xl font-serif italic font-bold text-stone-800">{t('cart.title')}</h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-stone-50 rounded-[3rem]">
          <ShoppingBag className="h-20 w-20 text-stone-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-stone-800 mb-4">{t('cart.empty')}</h2>
          <Link
            to="/shop"
            className="inline-block bg-orange-600 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-700 transition-colors"
          >
            {language === 'ar' ? 'اذهب للمتجر' : 'Go to Shop'}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 flex items-center gap-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-stone-800 mb-1">
                      {language === 'ar' ? item.name : item.name_fr}
                    </h3>
                    <p className="text-orange-600 font-bold mb-4">
                      {item.price} {language === 'ar' ? 'درهم' : 'DH'}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-stone-200 rounded-xl px-2 py-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-orange-600 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-orange-600 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-lg font-bold text-stone-800">
                      {item.price * item.quantity} {language === 'ar' ? 'درهم' : 'DH'}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-stone-900 text-white p-8 rounded-[2rem] sticky top-24">
              <h3 className="text-xl font-bold mb-8 border-b border-stone-800 pb-4">
                {language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
              </h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-stone-400">
                  <span>{language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                  <span>{total} {language === 'ar' ? 'درهم' : 'DH'}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>{language === 'ar' ? 'التوصيل' : 'Shipping'}</span>
                  <span>{language === 'ar' ? 'مجاني' : 'Free'}</span>
                </div>
                <div className="pt-4 border-t border-stone-800 flex justify-between text-xl font-bold">
                  <span>{t('cart.total')}</span>
                  <span className="text-orange-500">{total} {language === 'ar' ? 'درهم' : 'DH'}</span>
                </div>
              </div>
              <button className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all transform active:scale-95">
                {language === 'ar' ? 'إتمام الشراء' : 'Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
