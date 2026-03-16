import React from 'react';
import { useTranslation } from 'react-i18next';
import { Dog, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useAppContext } from '../AppContext';

const Footer = () => {
  const { t } = useTranslation();
  const { language, isAdmin } = useAppContext();

  return (
    <footer className="bg-stone-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Dog className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-orange-500 font-serif italic">
                {language === 'ar' ? 'عائلة الكلب السعيد' : 'Happy Dog Family'}
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              {language === 'ar' 
                ? 'وجهتك الأولى لكل ما يخص الكلاب. نوفر أفضل المنتجات والخدمات لضمان سعادة وصحة صديقك الوفي.'
                : 'Your number one destination for everything related to dogs. We provide the best products and services to ensure the happiness and health of your loyal friend.'}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500 pb-2 inline-block">
              {language === 'ar' ? 'خريطة الموقع' : 'Site Map'}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-stone-400 text-sm">
              <li><a href="/" className="hover:text-orange-500 transition-colors">{t('nav.home')}</a></li>
              <li><a href="/shop" className="hover:text-orange-500 transition-colors">{t('nav.shop')}</a></li>
              <li><a href="/care" className="hover:text-orange-500 transition-colors">{t('nav.care')}</a></li>
              <li><a href="/breeds" className="hover:text-orange-500 transition-colors">{t('nav.breeds')}</a></li>
              <li><a href="/blog" className="hover:text-orange-500 transition-colors">{t('nav.blog')}</a></li>
              <li><a href="/services" className="hover:text-orange-500 transition-colors">{t('nav.services')}</a></li>
              <li><a href="/cart" className="hover:text-orange-500 transition-colors">{t('cart.title')}</a></li>
              {isAdmin && <li><a href="/admin" className="hover:text-orange-500 transition-colors">{t('nav.admin')}</a></li>}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500 pb-2 inline-block">
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </h3>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-orange-500" /> +212 600 000 000</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange-500" /> contact@dogkingdom.com</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-500" /> الدار البيضاء، المغرب</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500 pb-2 inline-block">
              {language === 'ar' ? 'تابعنا' : 'Follow Us'}
            </h3>
            <div className="flex gap-4">
              <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-orange-600 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-orange-600 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-orange-600 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-stone-800 text-center text-stone-500 text-xs">
          <p>© {new Date().getFullYear()} {language === 'ar' ? 'عائلة الكلب السعيد. جميع الحقوق محفوظة.' : 'Happy Dog Family. All rights reserved.'}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
