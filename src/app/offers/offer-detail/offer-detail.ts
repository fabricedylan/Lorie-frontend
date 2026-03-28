import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; 
import { OfferService } from '../offer';

import { Offer } from '../../model/offer.model';
import { DecimalPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { AuthService } from '../../auth/auth';

@Component({
  selector: 'app-offer-detail',
  standalone: true,
  imports: [CommonModule, DecimalPipe, FormsModule], 
  templateUrl: './offer-detail.html',
  styleUrls: ['./offer-detail.css']
})
export class OfferDetail implements OnInit {
  offer: Offer = { titre: '', description: '', prix: 0, ville: '', adresse: '', imageUrl: '' };
  message: string = '';
  id!: number;
  uploadsUrl: string = 'http://localhost:8080/uploads/';

  // Propriétés pour la gestion du contact et de l'affichage
  showContactForm: boolean = false;
  contactMessage: string = '';
  userConnected: boolean = false; // ✅ Variable de contrôle

  constructor(
    private offerService: OfferService,
    private authService: AuthService, // ✅ On injecte l'AuthService
    private route: ActivatedRoute,
    public router: Router 
  ) {}

  ngOnInit(): void {
    // ✅ ÉTAPE 1 : On vérifie si l'utilisateur est connecté via le service
    this.userConnected = this.authService.isLoggedIn();

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.offerService.getOfferById(this.id).subscribe({
      next: (data: Offer) => {
        this.offer = data;
        if (this.offer.imageUrl && !this.offer.imageUrl.startsWith('http')) {
          this.offer.imageUrl = this.uploadsUrl + this.offer.imageUrl;
        }
      },
      error: (err: any) => {
        this.message = `❌ Erreur : ${err.message}`;
      }
    });
  }

  // ✅ ÉTAPE 2 : On bloque l'ouverture du formulaire si pas connecté
  toggleContactForm(): void {
    if (!this.userConnected) {
      this.router.navigate(['/login']); // Redirection vers login
    } else {
      this.showContactForm = !this.showContactForm;
    }
  }

  // ✅ ÉTAPE 3 : Fonction de retour dynamique
  goBack(): void {
    if (this.userConnected) {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/public-offers']); // Route pour les visiteurs
    }
  }

  sendSimulation(): void {
    if (this.contactMessage.trim().length > 0) {
      alert(`Simulation : Votre message pour "${this.offer.titre}" a été envoyé !`);
      this.contactMessage = '';
      this.showContactForm = false;
    } else {
      alert("Veuillez écrire un petit message.");
    }
  }
}