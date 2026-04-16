import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Stats {
  totalAnnonces: number;
  annoncesEnAttente: number;
  totalUtilisateurs: number;
  revenuMensuel: string | number;
  repartitions: {
    appartements: number;
    studios: number;
    maisons?: number;
    terrains?: number;
  };
}

interface AnnonceRecente {
  id: number;
  titre: string;
  ville: string;
  prix: number;
  image: string;
  statut: 'approuvé' | 'en_attente' | 'rejeté';
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  // Données de base
  stats: Stats = {
    totalAnnonces: 0,
    annoncesEnAttente: 0,
    totalUtilisateurs: 0,
    revenuMensuel: '0',
    repartitions: { appartements: 0, studios: 0 }
  };

  recentOffers: AnnonceRecente[] = [];
  filteredOffers: AnnonceRecente[] = []; // Pour le moteur de recherche
  
  // États de l'interface
  chargement: boolean = true;
  searchTerm: string = '';
  isMenuOpen: boolean = false; // Pour le menu mobile
  isAdmin: boolean = true; // Détermine si c'est la vue Admin ou Bailleur

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chargerDonneesInitiales();
  }

  chargerDonneesInitiales(): void {
    this.chargement = true;
    
    // Simulation d'appel API
    setTimeout(() => {
      this.stats = {
        totalAnnonces: 248,
        annoncesEnAttente: 12,
        totalUtilisateurs: 1847,
        revenuMensuel: '3.25M',
        repartitions: {
          appartements: 98,
          studios: 67,
          maisons: 52,
          terrains: 31
        }
      };

      this.recentOffers = [
        { id: 101, titre: "Villa moderne - Bastos", ville: "Yaoundé", prix: 45000000, image: "https://images.unsplash.com/photo-1580587771525-78b9daa3b919?auto=format&fit=crop&w=100", statut: "approuvé" },
        { id: 102, titre: "Appartement standing", ville: "Douala", prix: 18500000, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=100", statut: "en_attente" },
        { id: 103, titre: "Terrain 800m²", ville: "Bafoussam", prix: 8500000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=100", statut: "approuvé" },
        { id: 104, titre: "Maison Bonamoussadi", ville: "Douala", prix: 1200000, image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=100", statut: "en_attente" }
      ];

      this.filteredOffers = [...this.recentOffers];
      this.chargement = false;
    }, 1000);
  }

  // --- ACTIONS ---

  approveOffer(id: number): void {
    const offer = this.recentOffers.find(o => o.id === id);
    if (offer && offer.statut === 'en_attente') {
      offer.statut = 'approuvé';
      this.stats.annoncesEnAttente = Math.max(0, this.stats.annoncesEnAttente - 1);
      console.log(`Annonce ${id} approuvée.`);
    }
  }

  rejectOffer(id: number): void {
    this.recentOffers = this.recentOffers.filter(o => o.id !== id);
    this.filterDashboard(); // Mise à jour de la vue filtrée
    console.log(`Annonce ${id} rejetée.`);
  }

  viewOffer(id: number): void {
    this.router.navigate(['/admin/ads', id]);
  }

  // --- LOGIQUE INTERFACE ---

  filterDashboard(): void {
    const search = this.searchTerm.toLowerCase().trim();
    if (!search) {
      this.filteredOffers = [...this.recentOffers];
    } else {
      this.filteredOffers = this.recentOffers.filter(offer => 
        offer.titre.toLowerCase().includes(search) || 
        offer.ville.toLowerCase().includes(search)
      );
    }
  }

  chargerStats(): void {
    this.chargerDonneesInitiales();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout(): void {
    localStorage.clear();
    // Utiliser ton AuthService si nécessaire : this.authService.logout();
    this.router.navigate(['/login']);
  }
}