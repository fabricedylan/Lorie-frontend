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
  
  // ✅ Correction de la casse : 'errorMessage' au lieu de 'errormessage'
  errorMessage = ''; 
  
  showPassword = false;
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.errorMessage = ''; // Réinitialisation
    this.loading = true;

    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        if (res && res.accessToken) {
          this.authService.saveToken(res.accessToken);
          this.errorMessage = 'Connexion réussie ✅';
          
          setTimeout(() => {
            this.loading = false;
            this.router.navigate(['/dashboard']);
          }, 800);
        } else {
          this.errorMessage = 'Erreur: aucun token reçu ❌';
          this.loading = false;
        }
      },
      error: (err) => {
        // Récupération sécurisée du message d'erreur
        this.errorMessage = err.error?.message || 'Email ou mot de passe incorrect ❌';
        this.loading = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}