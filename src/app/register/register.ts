import { Component } from '@angular/core';
import { AuthService } from '../auth/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  user = { name: '', email: '', password: '', role: 'USER' }; // rôle par défaut
  successMessage = '';  // message de succès
  errorMessage = '';    // message d'erreur
  showPassword = false; // option voir / cacher le mot de passe
  loading = false;      // pour désactiver le bouton pendant traitement

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    // Réinitialisation des messages et activation du loader
    this.successMessage = '';
    this.errorMessage = '';
    this.loading = true;

    this.authService.register(this.user).subscribe({
      next: (res: any) => {
        console.log("✅ Réponse du serveur:", res);

        // Récupération du message, quel que soit le format de l'objet retourné
        if (res && typeof res === 'object') {
          this.successMessage = res['message'] || Object.values(res)[0] || "Inscription réussie !";
        } else {
          this.successMessage = "Inscription réussie !";
        }

        this.errorMessage = '';
        this.loading = false;

        // Redirection vers login après 1,5 seconde
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        console.error("❌ Erreur backend:", err);

        // Affichage du message d'erreur backend ou message générique
        if (err.error && typeof err.error === 'object') {
          this.errorMessage = err.error['message'] || Object.values(err.error)[0] || "Erreur lors de l'inscription.";
        } else {
          this.errorMessage = "Erreur lors de l'inscription.";
        }

        this.successMessage = '';
        this.loading = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
