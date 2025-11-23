import { useState, useEffect } from 'react';
import { Restaurant } from '../types/restaurant';

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        // Simuler un appel API
        const mockRestaurants: Restaurant[] = [
          {
            id: '1',
            name: 'Machneyuda',
            description: 'Une expérience culinaire unique au cœur du marché',
            category: 'Cuisine Israélienne',
            location: 'Mahane Yehuda',
            image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80',
            rating: 4.8,
            totalRatings: 256,
            phone: '+972 2-533-3442',
            priceRange: '₪₪₪₪',
            kosher: true,
            certification: 'Rabbanut Jerusalem'
          },
          // Ajoutez d'autres restaurants ici
        ];

        setRestaurants(mockRestaurants);
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des restaurants');
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return { restaurants, loading, error };
}