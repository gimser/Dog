import { Product, Breed, Article, Service } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'طعام كلاب جاف ممتاز',
    name_fr: 'Croquettes Premium pour Chiens',
    price: 150,
    description: 'طعام متوازن غني بالبروتينات لجميع السلالات.',
    description_fr: 'Alimentation équilibrée riche en protéines pour toutes les races.',
    image: 'https://picsum.photos/seed/dogfood/400/400',
    category: 'food',
    stock: 20,
    rating: 4.5
  },
  {
    id: '2',
    name: 'لعبة حبل متينة',
    name_fr: 'Jouet Corde Résistant',
    price: 45,
    description: 'لعبة مثالية للمضغ وتنظيف الأسنان.',
    description_fr: 'Jouet idéal pour mâcher et nettoyer les dents.',
    image: 'https://picsum.photos/seed/dogtoy/400/400',
    category: 'toys',
    stock: 50,
    rating: 4.8
  },
  {
    id: '3',
    name: 'طوق جلدي فاخر',
    name_fr: 'Collier en Cuir de Luxe',
    price: 85,
    description: 'طوق مصنوع يدويًا من الجلد الطبيعي.',
    description_fr: 'Collier fait main en cuir véritable.',
    image: 'https://picsum.photos/seed/dogcollar/400/400',
    category: 'accessories',
    stock: 15,
    rating: 4.7
  }
];

export const BREEDS: Breed[] = [
  {
    id: '1',
    name: 'جيرمن شيبرد',
    name_fr: 'Berger Allemand',
    origin: 'ألمانيا',
    origin_fr: 'Allemagne',
    size: 'كبير',
    temperament: 'ذكي، واثق، شجاع',
    temperament_fr: 'Intelligent, confiant, courageux',
    activityLevel: 'مرتفع',
    trainability: 'سهل جداً',
    image: 'https://picsum.photos/seed/gsd/400/400'
  },
  {
    id: '2',
    name: 'جولدن ريتريفر',
    name_fr: 'Golden Retriever',
    origin: 'اسكتلندا',
    origin_fr: 'Écosse',
    size: 'كبير',
    temperament: 'ودود، ذكي، مخلص',
    temperament_fr: 'Amical, intelligent, dévoué',
    activityLevel: 'متوسط',
    trainability: 'سهل',
    image: 'https://picsum.photos/seed/golden/400/400'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'تدريب احترافي',
    name_fr: 'Dressage Professionnel',
    description: 'تدريب على الطاعة وتعديل السلوك.',
    description_fr: 'Entraînement à l\'obéissance et modification du comportement.',
    price: 300,
    image: 'https://picsum.photos/seed/training/400/400'
  },
  {
    id: '2',
    name: 'تنظيف وعناية',
    name_fr: 'Toilettage et Soin',
    description: 'استحمام، قص شعر، وتقليم أظافر.',
    description_fr: 'Bain, coupe de poils et coupe de griffes.',
    price: 150,
    image: 'https://picsum.photos/seed/grooming/400/400'
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'كيفية تدريب جروك الجديد',
    title_fr: 'Comment dresser votre nouveau chiot',
    content: 'التدريب يبدأ من اليوم الأول...',
    content_fr: 'Le dressage commence dès le premier jour...',
    image: 'https://picsum.photos/seed/puppy/800/400',
    category: 'care',
    date: '2024-03-15'
  }
];
