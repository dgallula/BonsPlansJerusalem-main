import { Restaurant } from '../../types/restaurant';

export const eucalyptusRestaurant: Restaurant = {
  id: '3',
  name: 'Eucalyptus',
  description: 'Cuisine biblique et traditionnelle revisitée par le Chef Moshe Basson.',
  longDescription: `Le restaurant Eucalyptus du célèbre chef Moshe Basson est ancré dans les traditions et le patrimoine du territoire, avec un fort accent sur la cuisine biblique. Situé à quelques pas des murs entourant la vieille ville, les plats du restaurant s'inspirent des herbes indigènes et des recettes des écritures anciennes.`,
  category: 'Cuisine Traditionnelle',
  location: 'Vieille Ville',
  image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80',
  rating: 4.6,
  totalRatings: 750,
  phone: '+972 2-624-4331',
  website: 'https://www.the-eucalyptus.com',
  priceRange: '₪₪₪',
  kosher: true,
  certification: 'Rabbanut Mehadrin',
  features: [
    'Cuisine biblique',
    'Herbes locales',
    'Cuisine traditionnelle'
  ],
  openingHours: {
    sunday: '18:00-23:00',
    monday: '18:00-23:00',
    tuesday: '18:00-23:00',
    wednesday: '18:00-23:00',
    thursday: '18:00-23:00',
    friday: '12:00-15:00',
    saturday: 'Fermé'
  }
};