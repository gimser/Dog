import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "shop": "المتجر",
        "care": "العناية والتربية",
        "breeds": "سلالات الكلاب",
        "blog": "المدونة",
        "services": "الخدمات",
        "admin": "الإدارة"
      },
      "hero": {
        "title": "مرحباً بكم في Happy Dog Family",
        "subtitle": "كل ما يحتاجه صديقك الوفي في مكان واحد",
        "cta": "تسوق الآن"
      },
      "categories": {
        "title": "أقسام المتجر",
        "food": "الطعام",
        "toys": "الألعاب",
        "accessories": "الإكسسوارات",
        "training": "التدريب",
        "health": "الصحة والعناية",
        "sleep": "النوم والراحة"
      },
      "cart": {
        "title": "سلة التسوق",
        "empty": "السلة فارغة",
        "add": "إضافة للسلة",
        "total": "المجموع"
      },
      "tools": {
        "age_calc": "حاسبة عمر الكلب",
        "name_suggest": "اقتراح أسماء",
        "feeding_guide": "دليل التغذية"
      }
    }
  },
  fr: {
    translation: {
      "nav": {
        "home": "Accueil",
        "shop": "Boutique",
        "care": "Soin & Éducation",
        "breeds": "Races de Chiens",
        "blog": "Blog",
        "services": "Services",
        "admin": "Admin"
      },
      "hero": {
        "title": "Bienvenue à Happy Dog Family",
        "subtitle": "Tout ce dont votre fidèle ami a besoin en un seul endroit",
        "cta": "Acheter maintenant"
      },
      "categories": {
        "title": "Catégories",
        "food": "Nourriture",
        "toys": "Jouets",
        "accessories": "Accessoires",
        "training": "Entraînement",
        "health": "Santé & Soin",
        "sleep": "Sommeil & Confort"
      },
      "cart": {
        "title": "Panier",
        "empty": "Le panier est vide",
        "add": "Ajouter au panier",
        "total": "Total"
      },
      "tools": {
        "age_calc": "Calculateur d'âge",
        "name_suggest": "Suggestions de noms",
        "feeding_guide": "Guide alimentaire"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
