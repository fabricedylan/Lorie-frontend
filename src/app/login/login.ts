import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  
  errorMessage = ''; 
  showPassword = false;
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.errorMessage = ''; 
    this.loading = true;

    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        // Le service sauvegarde déjà le token via le 'tap' dans auth.service.ts
        if (res && res.accessToken) {
          this.errorMessage = 'Connexion réussie ✅';
          
          setTimeout(() => {
            this.loading = false;

            // --- LOGIQUE DE REDIRECTION CORRIGÉE ---
            // On vérifie le rôle de l'utilisateur décodé depuis le token
            if (this.authService.isAdmin()) {
              // Si c'est un admin, on l'envoie vers l'espace administration
              this.router.navigate(['/admin/dashboard']);
            } else {
              // Sinon, redirection classique vers le dashboard utilisateur
              this.router.navigate(['/dashboard']);
            }
          }, 800);

        } else {
          this.errorMessage = 'Erreur: aucun token reçu ❌';
          this.loading = false;
        }
      },
      error: (err) => {
        // Récupération du message d'erreur du backend Spring Boot
        this.errorMessage = err.error?.message || 'Email ou mot de passe incorrect ❌';
        this.loading = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}