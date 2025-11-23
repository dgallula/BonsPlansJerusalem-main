import { Restaurant } from '../../types/restaurant';

export const haiPizzaRestaurant: Restaurant = {
  id: '6',
  name: 'Hai Pizza',
  description: 'L\'authentique pizza napolitaine chez vous, partout en Israël ! Pizzas préparées sur place pour une expérience unique.',
  longDescription: `Hai Pizza vous propose l'authentique expérience de la pizza napolitaine directement chez vous. Nos pizzaïolos expérimentés préparent sur place de véritables pizzas napolitaines avec des ingrédients de qualité premium. Service de livraison dans tout Israël pour offrir à vos invités une expérience culinaire unique et savoureuse.`,
  category: 'Cuisine Italienne',
  location: 'Service à domicile - Tout Israël',
  image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&q=80',
  rating: 4.8,
  totalRatings: 520,
  phone: '+972 58-582-6181',
  website: 'https://www.instagram.com/hai_pizza',
  priceRange: '₪₪₪',
  kosher: true,
  certification: 'Rabbanut Jérusalem',
  features: [
    'Pizza napolitaine authentique',
    'Préparation sur place',
    'Service à domicile',
    'Livraison dans tout Israël',
    'Ingrédients premium'
  ],
  openingHours: {
    sunday: '11:00-23:00',
    monday: '11:00-23:00',
    tuesday: '11:00-23:00',
    wednesday: '11:00-23:00',
    thursday: '11:00-23:00',
    friday: '11:00-14:00',
    saturday: '20:00-23:00'
  }
};