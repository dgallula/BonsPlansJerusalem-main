import { Restaurant } from '../../types/restaurant';

export const denayaRestaurant: Restaurant = {
  id: '1',
  name: 'Denaya',
  description: 'Restaurant halavi raffiné dans le quartier de Kanfe Nesharim, offrant une cuisine méditerranéenne moderne.',
  longDescription: `Denaya est un restaurant halavi élégant situé dans le quartier résidentiel de Kanfe Nesharim. Spécialisé dans la cuisine méditerranéenne moderne, le restaurant propose des plats créatifs à base de produits laitiers de qualité supérieure. L'ambiance chaleureuse et le service attentionné en font un lieu parfait pour les repas en famille ou entre amis.`,
  category: 'Cuisine Laitière',
  location: 'Kanfe Nesharim',
  image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80',
  rating: 4.7,
  totalRatings: 420,
  phone: '+972 2-567-8901',
  website: 'https://denaya-restaurant.co.il',
  priceRange: '₪₪₪',
  kosher: true,
  certification: 'Rabbanut Jérusalem',
  features: [
    'Cuisine laitière moderne',
    'Ambiance familiale',
    'Terrasse extérieure',
    'Produits frais locaux'
  ],
  openingHours: {
    sunday: '11:00-22:00',
    monday: '11:00-22:00',
    tuesday: '11:00-22:00',
    wednesday: '11:00-22:00',
    thursday: '11:00-22:00',
    friday: '11:00-14:30',
    saturday: '20:00-23:00'
  }
};