import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // ✅ 1. Import indispensable pour ngModel

import { Offer } from '../model/offer.model';
import { OfferService } from '../offers/offer';

@Component({
  selector: 'app-public-offers',
  standalone: true,
  // ✅ 2. Ajout de FormsModule dans les imports
  imports: [CommonModule, CurrencyPipe, RouterModule, FormsModule], 
  templateUrl: './public-offers.html',
  styleUrls: ['./public-offers.css']
})
export class PublicOffers implements OnInit {
  offers: Offer[] = [];
  filteredOffers: Offer[] = []; // ✅ Liste pour l'affichage filtré
  searchTerm: string = '';      // ✅ Variable liée à la barre de recherche
  
  loading: boolean = true;
  error: string | null = null;

  private uploadsUrl = 'http://localhost:8080/uploads/';

  constructor(private offerService: OfferService) {}

  ngOnInit(): void {
    this.fetchOffers();
  }

  fetchOffers(): void {
    this.offerService.getAllOffers().subscribe({
      next: (data) => {
        this.offers = data.map(offer => ({
          ...offer,
          imageUrl: offer.image ? this.uploadsUrl + offer.image : undefined
        }));
        
        // Au chargement, la liste filtrée est identique à la liste complète
        this.filteredOffers = [...this.offers]; 
        this.loading = false;
      },
      error: (err) => {
        this.error = "Impossible de charger les offres.";
        this.loading = false;
        console.error(err);
      }
    });
  }

  // ✅ 3. Logique de filtrage en temps réel
  filterOffers(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredOffers = [...this.offers];
    } else {
      this.filteredOffers = this.offers.filter(offer => 
        offer.titre.toLowerCase().includes(term) || 
        offer.ville.toLowerCase().includes(term) ||
        (offer.description && offer.description.toLowerCase().includes(term))
      );
    }
  }

  // ✅ 4. Fonction pour réinitialiser la recherche
  resetSearch(): void {
    this.searchTerm = '';
    this.filteredOffers = [...this.offers];
  }
}