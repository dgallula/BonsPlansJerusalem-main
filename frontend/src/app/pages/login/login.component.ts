import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Connexion</h2>
          <p class="mt-2 text-gray-600">Accédez à votre compte</p>
        </div>
        
        <div *ngIf="error" class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {{ error }}
        </div>
        
        <form (ngSubmit)="onSubmit()" class="bg-white p-8 rounded-lg shadow-lg">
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
            {{ loading ? 'Connexion...' : 'Se connecter' }}
          </button>
          <div class="mt-4 text-center">
            <p class="text-gray-600">Pas encore de compte? <a routerLink="/register" class="text-blue-600 hover:underline">S'inscrire</a></p>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.detail || 'Erreur de connexion. Vérifiez vos identifiants.';
      }
    });
  }
}
