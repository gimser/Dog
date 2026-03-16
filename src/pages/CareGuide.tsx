import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calculator, Dog, Info, Lightbulb, Utensils } from 'lucide-react';
import { ARTICLES } from '../data';
import { useAppContext } from '../AppContext';
import { motion } from 'motion/react';

const CareGuide = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();
  const [dogAge, setDogAge] = useState<number | ''>('');
  const [humanAge, setHumanAge] = useState<number | null>(null);

  const calculateAge = () => {
    if (typeof dogAge === 'number') {
      // Simplified formula: 1st year = 15, 2nd year = 9, each year after = 5
      let age = 0;
      if (dogAge >= 1) age += 15;
      if (dogAge >= 2) age += 9;
      if (dogAge > 2) age += (dogAge - 2) * 5;
      setHumanAge(age);
    }
  };

  const nameSuggestions = {
    ar: ['صخر', 'بطل', 'رعد', 'لوزة', 'سكر', 'نمر', 'فهد', 'زينة'],
    fr: ['Max', 'Bella', 'Rocky', 'Luna', 'Charlie', 'Daisy', 'Cooper', 'Lola']
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-serif italic font-bold text-stone-800 mb-4">{t('nav.care')}</h1>
        <p className="text-stone-500">
          {language === 'ar' 
            ? 'دليلك الشامل لتربية كلب سعيد وبصحة جيدة. نقدم لك نصائح الخبراء وأدوات ذكية لمساعدتك.'
            : 'Your comprehensive guide to raising a happy and healthy dog. We offer expert tips and smart tools to help you.'}
        </p>
      </header>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Age Calculator */}
        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-orange-100">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="h-8 w-8 text-orange-600" />
            <h2 className="text-2xl font-bold text-stone-800">{t('tools.age_calc')}</h2>
          </div>
          <div className="space-y-4">
            <p className="text-stone-500 text-sm">
              {language === 'ar' ? 'أدخل عمر كلبك بالسنوات:' : 'Enter your dog\'s age in years:'}
            </p>
            <div className="flex gap-4">
              <input
                type="number"
                className="flex-1 px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 outline-none"
                value={dogAge}
                onChange={(e) => setDogAge(e.target.value ? parseInt(e.target.value) : '')}
              />
              <button
                onClick={calculateAge}
                className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
              >
                {language === 'ar' ? 'احسب' : 'Calculate'}
              </button>
            </div>
            {humanAge !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-4 bg-orange-50 rounded-2xl text-center"
              >
                <p className="text-stone-600 text-sm mb-1">{language === 'ar' ? 'عمر كلبك بسنوات البشر هو تقريباً:' : 'Your dog\'s age in human years is approximately:'}</p>
                <span className="text-4xl font-bold text-orange-600">{humanAge} {language === 'ar' ? 'سنة' : 'years'}</span>
              </motion.div>
            )}
          </div>
        </section>

        {/* Name Suggester */}
        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-orange-100">
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="h-8 w-8 text-orange-600" />
            <h2 className="text-2xl font-bold text-stone-800">{t('tools.name_suggest')}</h2>
          </div>
          <p className="text-stone-500 text-sm mb-6">
            {language === 'ar' ? 'بعض الأسماء المقترحة لصديقك الجديد:' : 'Some suggested names for your new friend:'}
          </p>
          <div className="flex flex-wrap gap-3">
            {nameSuggestions[language].map((name, i) => (
              <span key={i} className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium hover:bg-orange-100 hover:text-orange-600 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Feeding Guide */}
      <section className="bg-stone-900 text-white p-12 rounded-[3rem] overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-3">
              <Utensils className="h-8 w-8 text-orange-500" />
              <h2 className="text-3xl font-serif italic font-bold">{t('tools.feeding_guide')}</h2>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4 py-2">
                <h4 className="font-bold text-orange-500">{language === 'ar' ? 'الجرو (0-1 سنة)' : 'Puppy (0-1 year)'}</h4>
                <p className="text-sm text-stone-400">{language === 'ar' ? '3-4 وجبات يومياً، طعام غني بالكالسيوم والبروتين.' : '3-4 meals daily, food rich in calcium and protein.'}</p>
              </div>
              <div className="border-l-4 border-stone-600 pl-4 py-2">
                <h4 className="font-bold text-stone-200">{language === 'ar' ? 'البالغ (1-7 سنوات)' : 'Adult (1-7 years)'}</h4>
                <p className="text-sm text-stone-400">{language === 'ar' ? 'وجبتان يومياً، توازن بين البروتين والدهون والكربوهيدرات.' : '2 meals daily, balance of protein, fat and carbs.'}</p>
              </div>
              <div className="border-l-4 border-stone-600 pl-4 py-2">
                <h4 className="font-bold text-stone-200">{language === 'ar' ? 'كبير السن (+7 سنوات)' : 'Senior (+7 years)'}</h4>
                <p className="text-sm text-stone-400">{language === 'ar' ? 'وجبتان خفيفتان، طعام سهل الهضم وقليل السعرات.' : '2 light meals, easy to digest and low calorie food.'}</p>
              </div>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            <img
              src="https://picsum.photos/seed/feeding/600/400"
              alt="Feeding"
              className="rounded-3xl shadow-2xl rotate-3"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Educational Articles */}
      <section>
        <div className="flex items-center gap-3 mb-10">
          <Info className="h-8 w-8 text-orange-600" />
          <h2 className="text-3xl font-serif italic font-bold text-stone-800">{language === 'ar' ? 'مقالات تعليمية' : 'Educational Articles'}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ARTICLES.filter(a => a.category === 'care').map(article => (
            <div key={article.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 flex flex-col md:flex-row">
              <img
                src={article.image}
                alt={article.title}
                className="w-full md:w-48 h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-2">{language === 'ar' ? article.title : article.title_fr}</h3>
                  <p className="text-stone-500 text-sm line-clamp-2">{language === 'ar' ? article.content : article.content_fr}</p>
                </div>
                <button className="text-orange-600 font-bold text-sm mt-4 hover:underline">
                  {language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CareGuide;
