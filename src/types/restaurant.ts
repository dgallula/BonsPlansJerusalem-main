export interface Restaurant {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  category: string;
  location: string;
  image: string;
  rating: number;
  totalRatings: number;
  phone: string;
  website?: string;
  priceRange: string;
  kosher: boolean;
  certification?: string;
  features?: string[];
  openingHours?: {
    sunday: string;
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
  };
}

export type RestaurantCategory = 
  | 'Cuisine Moderne'
  | 'Gastronomique'
  | 'Cuisine Traditionnelle'
  | 'Cuisine Laitière'
  | 'Cuisine Italienne'
  | 'Cuisine Japonaise'
  | 'Cuisine du Marché'
  | 'Café & Pâtisserie';

export type KosherCertification =
  | 'Rabbanut Jérusalem'
  | 'Rabbanut Mehadrin'
  | 'Badatz Eda Haredit'
  | 'Badatz Beit Yosef';