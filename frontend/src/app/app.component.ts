import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService, User } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <!-- Splash Screen -->
    @if (showSplash) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 animate-gradient">
        <div class="text-center">
          <h1 class="text-6xl font-bold text-white mb-4 animate-fade-in">BonsPlansJerusalem</h1>
          <p class="text-xl text-white/90 animate-fade-in-delay">Découvrez les meilleurs restaurants de Jérusalem</p>
        </div>
      </div>
    }
    
    <!-- Main App -->
    @if (!showSplash) {
      <div class="flex flex-col min-h-screen">
        <!-- Navbar -->
        <nav class="bg-white shadow-sm sticky top-0 z-40">
          <div class="container mx-auto px-4">
            <div class="flex items-center justify-between h-16">
              <a routerLink="/" class="text-2xl font-bold text-blue-600">BonsPlansJerusalem</a>
              <div class="flex space-x-6 items-center">
                <a routerLink="/" class="text-gray-700 hover:text-blue-600 transition">Accueil</a>
                <a routerLink="/restaurants" class="text-gray-700 hover:text-blue-600 transition">Restaurants</a>
                <a routerLink="/bons-plans" class="text-gray-700 hover:text-blue-600 transition">Bons Plans</a>
                <a routerLink="/blog" class="text-gray-700 hover:text-blue-600 transition">Blog</a>
                <a routerLink="/contact" class="text-gray-700 hover:text-blue-600 transition">Contact</a>
                @if (currentUser$ | async; as user) {
                  <span class="text-gray-700">Bonjour, {{ user.name }}</span>
                  @if (user.is_admin) {
                    <a routerLink="/admin" class="text-gray-700 hover:text-blue-600 transition">Admin</a>
                  }
                  <button (click)="logout()" class="text-red-600 hover:text-red-700 transition">Déconnexion</button>
                } @else {
                  <a routerLink="/login" class="text-gray-700 hover:text-blue-600 transition">Connexion</a>
                  <a routerLink="/register" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Inscription</a>
                }
              </div>
            </div>
          </div>
        </nav>
        <!-- Main Content -->
        <main class="flex-grow">
          <router-outlet />
        </main>
        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-8 mt-12">
          <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 class="text-xl font-bold mb-4">BonsPlansJerusalem</h3>
                <p class="text-gray-400">Votre guide des meilleurs restaurants et bons plans à Jérusalem</p>
              </div>
              <div>
                <h4 class="font-semibold mb-4">Liens Rapides</h4>
                <ul class="space-y-2 text-gray-400">
                  <li><a routerLink="/restaurants" class="hover:text-white transition">Restaurants</a></li>
                  <li><a routerLink="/bons-plans" class="hover:text-white transition">Bons Plans</a></li>
                  <li><a routerLink="/blog" class="hover:text-white transition">Blog</a></li>
                </ul>
              </div>
              <div>
                <h4 class="font-semibold mb-4">Contact</h4>
                <p class="text-gray-400">Email: contact&#64;bonsplansjerusalem.com</p>
              </div>
            </div>
            <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 BonsPlansJerusalem. Tous droits réservés.</p>
            </div>
          </div>
        </footer>
      </div>
    }
    `,
  styles: [`
    @keyframes gradient {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    
    .animate-gradient {
      background-size: 200% 200%;
      animation: gradient 3s ease infinite;
    }
    
    .animate-fade-in {
      animation: fadeIn 1s ease-in;
    }
    
    .animate-fade-in-delay {
      animation: fadeIn 1s ease-in 0.3s both;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'BonsPlansJerusalem';
  showSplash = true;
  currentUser$;

  constructor(private authService: AuthService) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit() {
    // Hide splash screen after 3 seconds
    setTimeout(() => {
      this.showSplash = false;
    }, 3000);
  }

  logout(): void {
    this.authService.logout();
  }
}