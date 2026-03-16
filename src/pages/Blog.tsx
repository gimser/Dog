import React from 'react';
import { useTranslation } from 'react-i18next';
import { ARTICLES } from '../data';
import { useAppContext } from '../AppContext';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-serif italic font-bold text-stone-800 mb-4">{t('nav.blog')}</h1>
        <p className="text-stone-500">
          {language === 'ar' 
            ? 'اكتشف أحدث المقالات والنصائح حول عالم الكلاب، من التغذية والتدريب إلى الصحة والترفيه.'
            : 'Discover the latest articles and tips about the world of dogs, from nutrition and training to health and entertainment.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {ARTICLES.map((article) => (
          <article key={article.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100 group">
            <div className="h-60 overflow-hidden relative">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-orange-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                {article.category}
              </div>
            </div>
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-4 text-xs text-stone-400">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{language === 'ar' ? 'أدمن' : 'Admin'}</span>
                </div>
              </div>
              
              <h2 className="text-xl font-bold text-stone-800 group-hover:text-orange-600 transition-colors">
                {language === 'ar' ? article.title : article.title_fr}
              </h2>
              
              <p className="text-stone-500 text-sm line-clamp-3 leading-relaxed">
                {language === 'ar' ? article.content : article.content_fr}
              </p>

              <button className="flex items-center gap-2 text-orange-600 font-bold text-sm pt-4 hover:gap-4 transition-all">
                {language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter */}
      <section className="mt-24 bg-stone-900 rounded-[3rem] p-12 text-center text-white">
        <h2 className="text-3xl font-serif italic font-bold mb-4">
          {language === 'ar' ? 'اشترك في نشرتنا الإخبارية' : 'Subscribe to our newsletter'}
        </h2>
        <p className="text-stone-400 mb-8 max-w-xl mx-auto">
          {language === 'ar' ? 'احصل على أحدث النصائح والعروض الحصرية مباشرة في بريدك الإلكتروني.' : 'Get the latest tips and exclusive offers directly in your email.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            type="email"
            placeholder={language === 'ar' ? 'بريدك الإلكتروني' : 'Your email'}
            className="flex-1 bg-stone-800 border border-stone-700 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-700 transition-colors">
            {language === 'ar' ? 'اشتراك' : 'Subscribe'}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Blog;
