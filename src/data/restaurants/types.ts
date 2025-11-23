export type RestaurantFeature = 
  | 'Vue panoramique'
  | 'Cuisine fusion israélo-méditerranéenne'
  | 'Bar à vins israéliens'
  | 'Terrasse romantique'
  | 'Vue sur la vieille ville'
  | 'Coucher de soleil spectaculaire'
  | 'Cuisine du marché'
  | 'Ambiance animée'
  | 'Menu changeant'
  | 'Cuisine raffinée'
  | 'Cuisine laitière raffinée';

export type PriceRange = '₪' | '₪₪' | '₪₪₪' | '₪₪₪₪';

export interface OpeningHours {
  sunday: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
}