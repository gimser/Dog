import React from 'react';
import { useTranslation } from 'react-i18next';
import { BREEDS } from '../data';
import { useAppContext } from '../AppContext';
import { Info, Activity, Brain, Maximize } from 'lucide-react';

const BreedGuide = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-serif italic font-bold text-stone-800 mb-4">{t('nav.breeds')}</h1>
        <p className="text-stone-500">
          {language === 'ar' 
            ? 'استكشف عالم سلالات الكلاب الرائع. تعرف على خصائص كل سلالة لتجد الرفيق المثالي لك.'
            : 'Explore the wonderful world of dog breeds. Learn about the characteristics of each breed to find your perfect companion.'}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12">
        {BREEDS.map((breed) => (
          <div key={breed.id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-stone-100 flex flex-col lg:flex-row">
            <div className="lg:w-1/3 h-80 lg:h-auto">
              <img
                src={breed.image}
                alt={breed.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-2/3 p-8 lg:p-12 space-y-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-stone-800 mb-1">{language === 'ar' ? breed.name : breed.name_fr}</h2>
                  <p className="text-orange-600 font-medium">{language === 'ar' ? breed.origin : breed.origin_fr}</p>
                </div>
                <span className="bg-orange-50 text-orange-600 px-4 py-1 rounded-full text-sm font-bold">
                  {language === 'ar' ? breed.size : breed.size}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="bg-stone-100 p-2 rounded-xl">
                    <Activity className="h-5 w-5 text-stone-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">{language === 'ar' ? 'مستوى النشاط' : 'Activity Level'}</h4>
                    <p className="text-stone-700 font-medium">{language === 'ar' ? breed.activityLevel : breed.activityLevel}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-stone-100 p-2 rounded-xl">
                    <Brain className="h-5 w-5 text-stone-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">{language === 'ar' ? 'سهولة التدريب' : 'Trainability'}</h4>
                    <p className="text-stone-700 font-medium">{language === 'ar' ? breed.trainability : breed.trainability}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-stone-100 p-2 rounded-xl">
                    <Info className="h-5 w-5 text-stone-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">{language === 'ar' ? 'الطباع' : 'Temperament'}</h4>
                    <p className="text-stone-700 font-medium">{language === 'ar' ? breed.temperament : breed.temperament_fr}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100">
                <p className="text-stone-500 leading-relaxed">
                  {language === 'ar' 
                    ? `${breed.name} هي سلالة معروفة بكونها ${breed.temperament}. تتطلب مستوى نشاط ${breed.activityLevel} وهي ${breed.trainability} في التدريب. موطنها الأصلي هو ${breed.origin}.`
                    : `${breed.name_fr} est une race connue pour être ${breed.temperament_fr}. Elle nécessite un niveau d'activité ${breed.activityLevel} et est ${breed.trainability} à dresser. Son origine est ${breed.origin_fr}.`}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BreedGuide;
