import { Component } from '@angular/core';


@Component({
  selector: 'app-restaurants',
  standalone: true,
  imports: [],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Nos Restaurants</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (restaurant of restaurants; track restaurant) {
          <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <img [src]="restaurant.image" [alt]="restaurant.name" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold mb-2">{{ restaurant.name }}</h3>
              <p class="text-gray-600 mb-2">{{ restaurant.category }}</p>
              <p class="text-sm text-gray-500 mb-4">{{ restaurant.location }}</p>
              <div class="flex items-center justify-between">
                <span class="text-yellow-500">★ {{ restaurant.rating }}</span>
                <span class="text-gray-600">{{ restaurant.priceRange }}</span>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
    `,
  styles: []
})
export class RestaurantsComponent {
  restaurants = [
    {
      id: '1',
      name: 'Machneyuda',
      category: 'Cuisine Israélienne',
      location: 'Mahane Yehuda',
      image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80',
      rating: 4.8,
      priceRange: '₪₪₪₪'
    },
    {
      id: '2',
      name: 'Eucalyptus',
      category: 'Cuisine Traditionnelle',
      location: 'Vieille Ville',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80',
      rating: 4.6,
      priceRange: '₪₪₪'
    },
    {
      id: '3',
      name: 'Rooftop',
      category: 'Cuisine Moderne',
      location: 'Mamilla',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
      rating: 4.9,
      priceRange: '₪₪₪₪'
    }
  ];
}
