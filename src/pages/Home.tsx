import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Dog, Bone, Heart, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, BREEDS } from '../data';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../AppContext';
import { motion } from 'motion/react';

const Home = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/doghero/1920/1080"
            alt="Hero Dog"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif italic font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-10 font-light">
              {t('hero.subtitle')}
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105"
            >
              {t('hero.cta')}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Bone, title: language === 'ar' ? 'أفضل طعام' : 'Best Food', desc: language === 'ar' ? 'منتجات صحية ومغذية' : 'Healthy products' },
            { icon: Heart, title: language === 'ar' ? 'عناية فائقة' : 'Expert Care', desc: language === 'ar' ? 'صحة كلبك أولويتنا' : 'Your dog\'s health first' },
            { icon: ShieldCheck, title: language === 'ar' ? 'جودة مضمونة' : 'Guaranteed Quality', desc: language === 'ar' ? 'منتجات مختارة بعناية' : 'Carefully selected' },
            { icon: Star, title: language === 'ar' ? 'خدمة ممتازة' : 'Premium Service', desc: language === 'ar' ? 'دعم فني على مدار الساعة' : '24/7 Support' },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-orange-50 rounded-3xl border border-orange-100">
              <feature.icon className="h-12 w-12 text-orange-600 mb-4" />
              <h3 className="text-lg font-bold text-stone-800 mb-2">{feature.title}</h3>
              <p className="text-stone-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif italic font-bold text-stone-800">{language === 'ar' ? 'وصل حديثاً' : 'New Arrivals'}</h2>
            <div className="h-1 w-20 bg-orange-600 mt-2" />
          </div>
          <Link to="/shop" className="text-orange-600 font-bold hover:underline flex items-center gap-1">
            {language === 'ar' ? 'عرض الكل' : 'View All'}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Breed Guide Preview */}
      <section className="bg-stone-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif italic font-bold text-stone-800 mb-4">{t('nav.breeds')}</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              {language === 'ar' ? 'تعرف على سلالات الكلاب المختلفة واكتشف السلالة المناسبة لنمط حياتك.' : 'Learn about different dog breeds and discover the right breed for your lifestyle.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BREEDS.slice(0, 3).map((breed) => (
              <Link to="/breeds" key={breed.id} className="group relative h-80 rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={breed.image}
                  alt={breed.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{language === 'ar' ? breed.name : breed.name_fr}</h3>
                  <p className="text-stone-300 text-sm">{language === 'ar' ? breed.origin : breed.origin_fr}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Age Calculator Tool */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-orange-600 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-serif italic font-bold mb-6">{t('tools.age_calc')}</h2>
            <p className="text-orange-100 mb-8 text-lg">
              {language === 'ar' ? 'هل تساءلت يوماً كم يبلغ عمر كلبك بسنوات البشر؟ استخدم حاسبتنا الذكية لمعرفة ذلك!' : 'Ever wondered how old your dog is in human years? Use our smart calculator to find out!'}
            </p>
            <Link to="/care" className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-orange-50 transition-colors">
              {language === 'ar' ? 'جرب الآن' : 'Try Now'}
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
              <Dog className="absolute inset-0 m-auto h-32 w-32 text-white" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
