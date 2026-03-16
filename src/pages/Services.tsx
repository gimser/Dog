import React from 'react';
import { useTranslation } from 'react-i18next';
import { SERVICES } from '../data';
import { useAppContext } from '../AppContext';
import { Calendar, CheckCircle, Clock, DollarSign } from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-serif italic font-bold text-stone-800 mb-4">{t('nav.services')}</h1>
        <p className="text-stone-500">
          {language === 'ar' 
            ? 'نقدم مجموعة متكاملة من الخدمات الاحترافية للعناية بكلبك وتدريبه على أيدي خبراء متخصصين.'
            : 'We offer a full range of professional services for your dog\'s care and training by specialized experts.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {SERVICES.map((service) => (
          <div key={service.id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-stone-100 group">
            <div className="h-64 overflow-hidden">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-10 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-stone-800">{language === 'ar' ? service.name : service.name_fr}</h2>
                <div className="flex items-center gap-1 text-orange-600 font-bold text-xl">
                  <DollarSign className="h-5 w-5" />
                  <span>{service.price} {language === 'ar' ? 'درهم' : 'DH'}</span>
                </div>
              </div>
              
              <p className="text-stone-500 leading-relaxed">
                {language === 'ar' ? service.description : service.description_fr}
              </p>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-stone-100">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Clock className="h-4 w-4 text-orange-500" />
                  <span>{language === 'ar' ? '60 دقيقة' : '60 minutes'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <CheckCircle className="h-4 w-4 text-orange-500" />
                  <span>{language === 'ar' ? 'ضمان الجودة' : 'Quality Guaranteed'}</span>
                </div>
              </div>

              <button className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors">
                <Calendar className="h-5 w-5" />
                {language === 'ar' ? 'احجز الآن' : 'Book Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <section className="mt-24 bg-orange-50 rounded-[3rem] p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif italic font-bold text-stone-800">{language === 'ar' ? 'لماذا تختار خدماتنا؟' : 'Why Choose Our Services?'}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: language === 'ar' ? 'خبراء معتمدون' : 'Certified Experts', desc: language === 'ar' ? 'فريقنا يضم مدربين وبياطرة ذوي خبرة عالية.' : 'Our team includes highly experienced trainers and vets.' },
            { title: language === 'ar' ? 'مرافق حديثة' : 'Modern Facilities', desc: language === 'ar' ? 'نستخدم أحدث الأدوات والمعدات لضمان راحة كلبك.' : 'We use the latest tools and equipment for your dog\'s comfort.' },
            { title: language === 'ar' ? 'مواعيد مرنة' : 'Flexible Schedule', desc: language === 'ar' ? 'نوفر مواعيد تناسب جدولك المزدحم.' : 'We provide appointments that fit your busy schedule.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl text-center shadow-sm">
              <h4 className="font-bold text-orange-600 mb-2">{item.title}</h4>
              <p className="text-sm text-stone-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
