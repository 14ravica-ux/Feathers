export type ServiceCategory = 'Skin' | 'Hair' | 'Laser' | 'Brows & Lashes' | 'Waxing' | 'Makeup';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  benefits?: string[];
  traditionalIngredient?: string;
  price?: string;
}

export interface RemedyItem {
  id: string;
  name: string;
  sanskritName?: string;
  description: string;
  benefits: string[];
  imageUrl: string;
}

export interface AIRecommendation {
  modernTreatment: string;
  ayurvedicRemedy: string;
  tip: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  service: string;
  quote: string;
  rating: number;
}
