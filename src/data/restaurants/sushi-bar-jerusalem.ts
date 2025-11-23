import { Restaurant } from '../../types/restaurant';

export const sushiBarJerusalemRestaurant: Restaurant = {
  id: '5',
  name: 'Japanika',
  description: 'Restaurant japonais casher moderne situé à Cinema City, proposant sushi frais et cuisine japonaise contemporaine.',
  longDescription: `Japanika Cinema City est une chaîne de restaurants japonais casher reconnue en Israël. Situé dans le complexe Cinema City, ce restaurant moderne propose une large gamme de sushis frais, de plats japonais traditionnels et contemporains. L'établissement combine l'authenticité de la cuisine japonaise avec les exigences de la cacherout, offrant une expérience culinaire unique dans un cadre moderne et accueillant.`,
  category: 'Cuisine Japonaise',
  location: 'Cinema City',
  image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80',
  rating: 4.6,
  totalRatings: 380,
  phone: '+972 2-548-8800',
  website: 'https://japanika.co.il',
  priceRange: '₪₪₪₪',
  kosher: true,
  certification: 'Badatz Eda Haredit',
  features: [
    'Sushi frais préparé sur commande',
    'Cuisine japonaise moderne',
    'Bar à sushi',
    'Ambiance contemporaine',
    'Menu varié'
  ],
  openingHours: {
    sunday: '12:00-23:00',
    monday: '12:00-23:00',
    tuesday: '12:00-23:00',
    wednesday: '12:00-23:00',
    thursday: '12:00-23:00',
    friday: 'Fermé',
    saturday: '20:00-23:00'
  }
};