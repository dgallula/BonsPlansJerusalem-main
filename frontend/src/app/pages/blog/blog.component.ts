import { Component } from '@angular/core';


@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Blog</h1>
      <div class="space-y-8">
        @for (post of posts; track post) {
          <article class="bg-white rounded-lg shadow-lg overflow-hidden">
            <img [src]="post.image" [alt]="post.title" class="w-full h-64 object-cover">
            <div class="p-6">
              <h2 class="text-2xl font-bold mb-2">{{ post.title }}</h2>
              <p class="text-sm text-gray-500 mb-4">{{ post.date }}</p>
              <p class="text-gray-700 mb-4">{{ post.excerpt }}</p>
              <button class="text-blue-600 font-semibold hover:underline">Lire la suite →</button>
            </div>
          </article>
        }
      </div>
    </div>
    `,
  styles: []
})
export class BlogComponent {
  posts = [
    {
      id: '1',
      title: 'Les meilleurs restaurants de Jérusalem en 2025',
      excerpt: 'Découvrez notre sélection des restaurants incontournables de la ville sainte...',
      date: '15 Novembre 2025',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80'
    }
  ];
}
