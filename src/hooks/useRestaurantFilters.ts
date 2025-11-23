import { useState } from 'react';

interface Filters {
  search: string;
  category: string;
  priceRange: string;
  certification: string;
}

export function useRestaurantFilters() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: '',
    priceRange: '',
    certification: ''
  });

  const categories = [
    'Cuisine Israélienne',
    'Cuisine Méditerranéenne',
    'Cuisine Italienne',
    'Cuisine Asiatique',
    'Cafés & Pâtisseries'
  ];

  const priceRanges = [
    { value: '₪', label: 'Économique' },
    { value: '₪₪', label: 'Modéré' },
    { value: '₪₪₪', label: 'Cher' },
    { value: '₪₪₪₪', label: 'Luxe' }
  ];

  const certifications = [
    'Rabbanut Jerusalem',
    'Badatz Eda Haredit',
    'Rabbanut Mehadrin',
    'Badatz Beit Yosef'
  ];

  return {
    filters,
    setFilters,
    categories,
    priceRanges,
    certifications
  };
}