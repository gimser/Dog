/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './AppContext';
import './i18n';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import CareGuide from './pages/CareGuide';
import BreedGuide from './pages/BreedGuide';
import Blog from './pages/Blog';
import Services from './pages/Services';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';

function AppContent() {
  const { language, isAdmin } = useAppContext();
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = language === 'ar' ? 'rtl' : 'ltr';
    i18n.changeLanguage(language);
  }, [language, i18n]);

  return (
    <Router>
      <div className={`min-h-screen bg-[#fff7ed] flex flex-col font-sans selection:bg-orange-200 selection:text-orange-900 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/care" element={<CareGuide />} />
              <Route path="/breeds" element={<BreedGuide />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/services" element={<Services />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route 
                path="/admin" 
                element={isAdmin ? <Admin /> : <Navigate to="/login" replace />} 
              />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
