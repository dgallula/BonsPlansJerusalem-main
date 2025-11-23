import { Restaurant } from '../../types/restaurant';

export const halaviHatzarRestaurant: Restaurant = {
  id: '4',
  name: 'Halavi Hatzar Ein Karem',
  description: 'Restaurant laitier enchanteur dans le quartier pittoresque d\'Ein Karem.',
  longDescription: `Une expérience culinaire unique dans un cadre historique, offrant une cuisine méditerranéenne raffinée et des produits laitiers de qualité.`,
  category: 'Cuisine Laitière',
  location: 'Ein Karem',
  image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80',
  rating: 4.9,
  totalRatings: 620,
  phone: '+972 2-643-2596',
  website: 'https://hatzareinkarem.co.il/',
  priceRange: '₪₪₪',
  kosher: true,
  certification: 'Rabbanut Mehadrin',
  features: [
    'Terrasse',
    'Vue sur Ein Karem',
    'Cuisine laitière raffinée'
  ],
  openingHours: {
    sunday: '09:00-22:00',
    monday: '09:00-22:00',
    tuesday: '09:00-22:00',
    wednesday: '09:00-22:00',
    thursday: '09:00-22:00',
    friday: '09:00-14:00',
    saturday: 'Fermé'
  }
};