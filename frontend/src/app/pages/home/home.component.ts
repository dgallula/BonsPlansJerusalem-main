import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div class="container mx-auto px-4 text-center">
          <h1 class="text-5xl font-bold mb-6">Bienvenue à BonsPlansJerusalem</h1>
          <p class="text-xl mb-8">Découvrez les meilleurs restaurants et bons plans de Jérusalem</p>
          <a routerLink="/restaurants" class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Voir les Restaurants
          </a>
        </div>
      </section>

      <!-- Featured Section -->
      <section class="py-16">
        <div class="container mx-auto px-4">
          <h2 class="text-3xl font-bold mb-8 text-center">Restaurants en vedette</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80" alt="Restaurant" class="w-full h-48 object-cover">
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Restaurant Premium</h3>
                <p class="text-gray-600 mb-4">Cuisine gastronomique au cœur de Jérusalem</p>
                <a routerLink="/restaurants" class="text-blue-600 font-semibold hover:underline">En savoir plus →</a>
              </div>
            </div>
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80" alt="Restaurant" class="w-full h-48 object-cover">
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Cuisine Locale</h3>
                <p class="text-gray-600 mb-4">Saveurs authentiques de la ville sainte</p>
                <a routerLink="/restaurants" class="text-blue-600 font-semibold hover:underline">En savoir plus →</a>
              </div>
            </div>
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80" alt="Restaurant" class="w-full h-48 object-cover">
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Ambiance Unique</h3>
                <p class="text-gray-600 mb-4">Expérience culinaire inoubliable</p>
                <a routerLink="/restaurants" class="text-blue-600 font-semibold hover:underline">En savoir plus →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="bg-gray-100 py-16">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl font-bold mb-4">Prêt à découvrir Jérusalem?</h2>
          <p class="text-xl text-gray-600 mb-8">Inscrivez-vous pour recevoir nos dernières offres</p>
          <a routerLink="/register" class="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            S'inscrire maintenant
          </a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-page {
      min-height: 100vh;
    }
  `]
})
export class HomeComponent {
}
