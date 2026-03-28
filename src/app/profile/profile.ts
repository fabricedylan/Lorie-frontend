import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Indispensable pour *ngIf
import { AuthService } from '../auth/auth'; // Ton service d'authentification

@Component({
  selector: 'app-profile',
  standalone: true, // On le rend autonome pour éviter les erreurs de modules
  imports: [CommonModule], // On injecte CommonModule ici pour activer *ngIf et les pipes
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'] // Assure-toi que le fichier existe, même vide
})
export class ProfileComponent implements OnInit {
  
  user: any;
  loading: boolean = true;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.refreshUserData();
  }

  /**
   * Récupère les informations de l'utilisateur depuis le service
   */
  refreshUserData(): void {
    this.loading = true;
    
    // On récupère les infos stockées dans le localStorage via le service
    const data = this.authService.getUserConnected();
    
    if (data) {
      this.user = data;
    } else {
      // Données par défaut pour éviter que l'UI ne casse
      this.user = { 
        name: 'Utilisateur', 
        email: 'Non renseigné', 
        role: 'Client',
        dateInscription: 'N/A'
      };
    }
    
    this.loading = false;
    console.log("Profil chargé :", this.user);
  }

  /**
   * Action déclenchée par le bouton modifier
   */
  modifierProfil(): void {
    console.log("Ouverture du formulaire de modification pour :", this.user?.name);
    // Ici, tu pourrais plus tard injecter MatDialog pour ouvrir une popup
    alert("Fonctionnalité de modification en cours de développement !");
  }

  /**
   * Permet de se déconnecter directement depuis le profil
   */
  deconnexion(): void {
    this.authService.logout();
  }
}