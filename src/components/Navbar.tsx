import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Menu, X, Dog, Globe } from 'lucide-react';
import { useAppContext } from '../AppContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { cart, language, setLanguage } = useAppContext();
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'fr' : 'ar';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.shop'), path: '/shop' },
    { name: t('nav.care'), path: '/care' },
    { name: t('nav.breeds'), path: '/breeds' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.services'), path: '/services' },
  ];

  const { isAdmin } = useAppContext();
  const finalLinks = isAdmin ? [...navLinks, { name: t('nav.admin'), path: '/admin' }] : navLinks;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Dog className="h-10 w-10 text-orange-600" />
              <span className="text-2xl font-bold text-orange-600 font-serif italic">
                {language === 'ar' ? 'عائلة الكلب السعيد' : 'Happy Dog Family'}
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {finalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-gray-700 hover:text-orange-600 font-medium transition-colors ${
                  location.pathname === link.path ? 'text-orange-600 border-b-2 border-orange-600' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-gray-700 hover:text-orange-600"
            >
              <Globe className="h-5 w-5" />
              <span className="uppercase text-sm font-bold">{language === 'ar' ? 'FR' : 'AR'}</span>
            </button>

            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-orange-600">
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-gray-700">
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-orange-600"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {finalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2"
              >
                <Globe className="h-5 w-5" />
                <span>{language === 'ar' ? 'Français' : 'العربية'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
