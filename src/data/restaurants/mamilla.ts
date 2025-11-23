import { Restaurant } from '../../types/restaurant';

export const mamillaRestaurant: Restaurant = {
  id: '2',
  name: 'Mamilla Rooftop',
  description: 'Restaurant gastronomique avec vue panoramique sur la vieille ville de Jérusalem.',
  longDescription: `Le restaurant Mamilla Rooftop offre une expérience culinaire exceptionnelle avec l'une des plus belles vues de Jérusalem. Perché au sommet de l'hôtel Mamilla, ce restaurant haut de gamme offre une toile de fond pittoresque avec les murs de la vieille ville, la tour de David et les anciens toits de Jérusalem. Le menu combine une cuisine israélienne moderne avec des influences méditerranéennes, ce qui en fait un endroit parfait pour ceux qui aiment les plats fusion créatifs.

Le facteur déterminant de Mamilla Rooftop est son ambiance, en particulier au coucher du soleil, lorsque la ville est baignée d'une teinte dorée. Le cadre serein et romantique attire les couples et tous ceux qui souhaitent savourer un repas dans un endroit à couper le souffle. Leur service attentionné et leur impressionnante sélection de vins, principalement composée de vins israéliens, ajoutent à leur attrait et en font l'une des expériences culinaires les plus exceptionnelles de Jérusalem.`,
  category: 'Gastronomique',
  location: 'Hôtel Mamilla, Vieille Ville',
  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
  rating: 4.7,
  totalRatings: 890,
  phone: '+972 2-548-2230',
  website: 'https://www.mamillahotel.com/dining',
  priceRange: '₪₪₪₪',
  kosher: true,
  certification: 'Rabbanut Jérusalem',
  features: [
    'Vue panoramique',
    'Cuisine fusion israélo-méditerranéenne',
    'Bar à vins israéliens',
    'Terrasse romantique',
    'Vue sur la vieille ville',
    'Coucher de soleil spectaculaire'
  ],
  openingHours: {
    sunday: '12:00-23:00',
    monday: '12:00-23:00',
    tuesday: '12:00-23:00',
    wednesday: '12:00-23:00',
    thursday: '12:00-23:00',
    friday: '12:00-22:00',
    saturday: '19:00-23:00'
  }
};