import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Inscription</h2>
          <p class="mt-2 text-gray-600">Créez votre compte</p>
        </div>
        
        <div *ngIf="error" class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {{ error }}
        </div>
        
        <div *ngIf="success" class="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {{ success }}
        </div>
        
        <form (ngSubmit)="onSubmit()" class="bg-white p-8 rounded-lg shadow-lg">
          <div class="mb-6">
            <label class="block text-gray-700 font-semibold mb-2">Nom</label>
            <input 
              type="text" 
              [(ngModel)]="name" 
              name="name"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
          </div>
          <div class="mb-6">
            <label class="block text-gray-700 font-semibold mb-2">Email</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
          </div>
          <div class="mb-6">
            <label class="block text-gray-700 font-semibold mb-2">Mot de passe</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
          </div>
          <button 
            type="submit" 
            [disabled]="loading"
            class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50">
            {{ loading ? 'Inscription...' : 'S\'inscrire' }}
          </button>
          <div class="mt-4 text-center">
            <p class="text-gray-600">Déjà un compte? <a routerLink="/login" class="text-blue-600 hover:underline">Se connecter</a></p>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  loading = false;
  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.name || !this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.authService.register(this.name, this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Inscription réussie ! Redirection vers la page de connexion...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.detail || 'Erreur lors de l\'inscription. Veuillez réessayer.';
      }
    });
  }
}
