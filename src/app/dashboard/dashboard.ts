import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ⬅️ Ajout indispensable pour le ngModel
import { AuthService } from '../auth/auth';
import { Offer } from '../model/offer.model';
import { OfferService } from '../offers/offer';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], // ⬅️ Ajout de FormsModule ici
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  userName: string = '';
  searchTerm: string = ''; // ⬅️ Variable pour la barre de recherche

  offers: Offer[] = [];
  recentOffers: Offer[] = [];
  totalOffers: number = 0;
  currentPage: number = 0;
  totalPages: number = 1;
  pages: number[] = [];
  pageSize: number = 6;

  private uploadsUrl: string = 'http://localhost:8080/uploads/';

  constructor(
    private auth: AuthService,
    public router: Router,
    private offerService: OfferService
  ) {}

  ngOnInit() {
    this.userName = localStorage.getItem('userName') || 'Utilisateur';
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.offerService.getAllOffers().subscribe({
      next: (data) => {
        this.offers = data.map((offer: any) => {
          if (offer.image) {
            offer.imageUrl = this.uploadsUrl + offer.image;
          }
          return offer;
        });
        this.totalOffers = this.offers.length;
        this.totalPages = Math.ceil(this.totalOffers / this.pageSize);
        this.pages = Array.from(Array(this.totalPages).keys());
        this.updateVisibleOffers();
      },
      error: (err) => console.error("❌ Erreur :", err)
    });
  }

  // ✅ Nouvelle méthode pour filtrer les annonces en temps réel
  filterDashboard() {
    const term = this.searchTerm.toLowerCase().trim();
    
    // On filtre à partir du tableau complet 'offers'
    const filtered = this.offers.filter(offer => 
      offer.titre?.toLowerCase().includes(term) || 
      offer.ville?.toLowerCase().includes(term)
    );

    // On met à jour la pagination en fonction des résultats trouvés
    this.totalOffers = filtered.length;
    this.totalPages = Math.ceil(this.totalOffers / this.pageSize) || 1;
    this.currentPage = 0; // On revient à la première page pour voir les résultats
    
    const startIndex = this.currentPage * this.pageSize;
    this.recentOffers = filtered.slice(startIndex, startIndex + this.pageSize);
  }

  updateVisibleOffers() {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    // On utilise 'offers' par défaut, ou on pourrait intégrer la logique de filtre ici
    this.recentOffers = this.offers.slice(startIndex, endIndex);
  }

  onPageChange(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      // Si une recherche est en cours, on applique le changement de page sur les résultats filtrés
      if (this.searchTerm) {
        this.filterDashboard();
      } else {
        this.updateVisibleOffers();
      }
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}