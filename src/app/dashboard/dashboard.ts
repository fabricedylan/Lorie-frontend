import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth';
import { Offer } from '../model/offer.model';
import { OfferService } from '../offers/offer';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  // --- États de l'interface ---
  userName: string = '';
  searchTerm: string = '';
  isMenuOpen: boolean = false; // Pour le menu mobile
  chargement: boolean = true;

  // --- Données ---
  offers: Offer[] = [];         // Toutes les offres du serveur
  filteredOffers: Offer[] = []; // Offres après filtrage
  recentOffers: Offer[] = [];   // Offres visibles sur la page actuelle
  
  // --- Pagination ---
  totalOffers: number = 0;
  currentPage: number = 0;
  totalPages: number = 1;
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

  /**
   * Charge les données depuis le backend Spring Boot
   */
  loadDashboardData() {
    this.chargement = true;
    this.offerService.getAllOffers().subscribe({
      next: (data) => {
        this.offers = data.map((offer: any) => {
          if (offer.image) {
            offer.imageUrl = this.uploadsUrl + offer.image;
          }
          // On s'assure que le statut existe pour l'affichage des badges
          if (!offer.statut) offer.statut = 'en_attente'; 
          return offer;
        });
        
        this.applyFilterAndPagination();
        this.chargement = false;
      },
      error: (err) => {
        console.error("❌ Erreur de chargement :", err);
        this.chargement = false;
      }
    });
  }

  /**
   * Logique combinée de filtrage et de pagination
   */
  applyFilterAndPagination() {
    const term = this.searchTerm.toLowerCase().trim();
    
    // 1. Filtrage
    this.filteredOffers = this.offers.filter(offer => 
      offer.titre?.toLowerCase().includes(term) || 
      offer.ville?.toLowerCase().includes(term)
    );

    // 2. Mise à jour des compteurs
    this.totalOffers = this.filteredOffers.length;
    this.totalPages = Math.ceil(this.totalOffers / this.pageSize) || 1;

    // 3. Découpage pour la page actuelle (Slice)
    const startIndex = this.currentPage * this.pageSize;
    this.recentOffers = this.filteredOffers.slice(startIndex, startIndex + this.pageSize);
  }

  /**
   * Déclanché à chaque saisie dans la barre de recherche
   */
  filterDashboard() {
    this.currentPage = 0; // Réinitialise à la première page lors d'une recherche
    this.applyFilterAndPagination();
  }

  /**
   * Gestion du changement de page
   */
  onPageChange(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.applyFilterAndPagination();
      // Optionnel : Scroll vers le haut de la liste
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Ouvre/Ferme la sidebar sur mobile
   */
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  viewOffer(id: number | undefined) {
    if (id) {
      this.router.navigate(['/offers', id]);
    }
  }

  logout() {
    this.auth.logout();
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  // Helper pour générer le tableau des numéros de page dans le HTML
  getPagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }
}