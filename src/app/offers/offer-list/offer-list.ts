import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // Ajout de RouterModule
import { Offer } from '../../model/offer.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-offer-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // Import indispensable pour routerLink
  templateUrl: './offer-list.html',
  styleUrls: ['./offer-list.css'] // N'oublie pas de créer le fichier CSS
})
export class OfferList implements OnInit {
  offers: Offer[] = [];
  private baseUrl = 'http://localhost:8080/api/annonces';
  private uploadsUrl = 'http://localhost:8080/uploads/';

  constructor(
    public router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadOffers();
  }

  // ✅ Redirection vers le dashboard
  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  loadOffers(): void {
    this.http.get<Offer[]>(this.baseUrl).subscribe({
      next: (data: Offer[]) => {
        this.offers = data.map(offer => {
          if (offer.image) {
            offer.imageUrl = this.uploadsUrl + offer.image;
          }
          return offer;
        });
      },
      error: (err) => console.error('❌ Erreur :', err)
    });
  }

  deleteOffer(id: number): void {
    if (confirm('⚠️ Voulez-vous vraiment supprimer cette offre ?')) {
      this.http.delete(`${this.baseUrl}/${id}`).subscribe({
        next: () => {
          this.offers = this.offers.filter(o => o.id! !== id);
        },
        error: (err) => console.error('❌ Erreur lors de la suppression :', err)
      });
    }
  }

  goToEdit(id: number): void {
    this.router.navigate(['/offers/edit', id]);
  }

  goToDetails(id: number): void {
    this.router.navigate(['/offers', id]);
  }
}