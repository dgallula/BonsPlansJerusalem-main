import { Restaurant } from '../types/restaurant';

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Machneyuda',
    description: 'Une expérience culinaire moderne au cœur du marché Mahane Yehuda. Connu pour ses plats innovants et son atmosphère animée.',
    longDescription: `Situé à proximité du marché animé de Mahane Yehuda, Machneyuda est devenu emblématique du mouvement culinaire moderne de Jérusalem. Le restaurant offre une symphonie d'images, de sons et de goûts avec des ingrédients frais du marché.`,
    category: 'Cuisine Moderne',
    location: 'Marché Mahane Yehuda',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80',
    rating: 4.8,
    totalRatings: 1250,
    phone: '+972 2-533-3442',
    website: 'https://www.machneyuda.co.il',
    priceRange: '₪₪₪₪',
    kosher: false,
    features: ['Cuisine du marché', 'Ambiance animée', 'Menu changeant'],
    openingHours: {
      sunday: '18:30-23:00',
      monday: '18:30-23:00',
      tuesday: '18:30-23:00',
      wednesday: '18:30-23:00',
      thursday: '18:30-23:00',
      friday: '12:00-15:00',
      saturday: 'Fermé'
    }
  },
  {
    id: '2',
    name: 'Mamilla Rooftop',
    description: 'Restaurant gastronomique avec vue panoramique sur la vieille ville de Jérusalem.',
    longDescription: `Perché au sommet de l'hôtel Mamilla, ce restaurant haut de gamme offre une vue imprenable sur les murs de la vieille ville et la tour de David. Cuisine israélienne moderne avec influences méditerranéennes.`,
    category: 'Gastronomique',
    location: 'Hôtel Mamilla',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
    rating: 4.7,
    totalRatings: 890,
    phone: '+972 2-548-2230',
    website: 'https://www.mamillahotel.com/dining',
    priceRange: '₪₪₪₪',
    kosher: true,
    certification: 'Rabbanut Jérusalem',
    features: ['Vue panoramique', 'Cuisine raffinée', 'Bar à vins']
  },
  {
    id: '3',
    name: 'Eucalyptus',
    description: 'Cuisine biblique et traditionnelle revisitée par le Chef Moshe Basson.',
    category: 'Cuisine Traditionnelle',
    location: 'Vieille Ville',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80',
    rating: 4.6,
    totalRatings: 750,
    phone: '+972 2-624-4331',
    website: 'https://www.the-eucalyptus.com',
    priceRange: '₪₪₪',
    kosher: true,
    certification: 'Rabbanut Mehadrin'
  },
  {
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
    features: ['Terrasse', 'Vue sur Ein Karem', 'Cuisine laitière raffinée']
  }
];