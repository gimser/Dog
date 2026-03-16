export interface Product {
  id: string;
  name: string;
  name_fr: string;
  price: number;
  description: string;
  description_fr: string;
  image: string;
  category: string;
  stock: number;
  rating: number;
}

export interface Breed {
  id: string;
  name: string;
  name_fr: string;
  origin: string;
  origin_fr: string;
  size: string;
  temperament: string;
  temperament_fr: string;
  activityLevel: string;
  trainability: string;
  image: string;
}

export interface Article {
  id: string;
  title: string;
  title_fr: string;
  content: string;
  content_fr: string;
  image: string;
  category: 'care' | 'blog';
  date: string;
}

export interface Service {
  id: string;
  name: string;
  name_fr: string;
  description: string;
  description_fr: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
