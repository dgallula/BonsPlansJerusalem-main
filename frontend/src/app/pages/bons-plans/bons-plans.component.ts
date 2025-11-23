import { Component } from '@angular/core';


@Component({
  selector: 'app-bons-plans',
  standalone: true,
  imports: [],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Bons Plans</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        @for (plan of bonsPlans; track plan) {
          <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl font-bold">{{ plan.title }}</h3>
              <span class="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">{{ plan.discount }}</span>
            </div>
            <p class="text-gray-600 mb-4">{{ plan.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">{{ plan.restaurant }}</span>
              <span class="text-sm text-blue-600 font-semibold">{{ plan.validity }}</span>
            </div>
          </div>
        }
      </div>
    </div>
    `,
  styles: []
})
export class BonsPlansComponent {
  bonsPlans = [
    {
      id: '1',
      title: 'Menu Dégustation -20%',
      description: 'Profitez d\'une réduction exceptionnelle sur notre menu dégustation',
      discount: '-20%',
      restaurant: 'Machneyuda',
      validity: 'Valide jusqu\'au 31/12/2025'
    },
    {
      id: '2',
      title: '2 pour 1 sur les plats principaux',
      description: 'Offre spéciale du soir : achetez un plat, le deuxième est offert',
      discount: '2 pour 1',
      restaurant: 'Eucalyptus',
      validity: 'Tous les mardis'
    }
  ];
}
