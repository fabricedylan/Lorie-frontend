import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // ✅ Ajout de RouterModule
import { AuthService } from '../../auth/auth';

@Component({
  selector: 'app-ads-management',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ Ajouté ici
  templateUrl: './ads-management.html',
  styleUrl: './ads-management.css'
})
export class AdsManagement implements OnInit {
  
  annonces: any[] = [];
  chargement: boolean = true;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.chargerAnnonces();
  }

  logout(): void {
    if(confirm("Voulez-vous vous déconnecter ?")) {
      localStorage.removeItem('token'); 
      this.router.navigate(['/login']);
    }
  }

  chargerAnnonces(): void {
    this.chargement = true;
    this.authService.getAnnoncesEnAttente().subscribe({
      next: (data) => {
        this.annonces = data;
        this.chargement = false;
      },
      error: (err) => {
        console.error("Erreur lors du chargement des annonces", err);
        this.chargement = false;
      }
    });
  }

  // --- ACTIONS DE MODÉRATION ---

  approuver(id: number): void {
    this.authService.validerAnnonce(id).subscribe({
      next: () => {
        // Mise à jour fluide de la liste
        this.annonces = this.annonces.filter(a => a.id !== id);
      },
      error: (err) => {
        console.error("Erreur validation", err);
        alert("Erreur lors de la validation");
      }
    });
  }

  refuser(id: number): void {
    if (confirm("Voulez-vous vraiment rejeter cette annonce ?")) {
      this.authService.rejeterAnnonce(id).subscribe({
        next: () => {
          this.annonces = this.annonces.filter(a => a.id !== id);
        },
        error: (err) => {
          console.error("Erreur rejet", err);
          alert("Erreur lors du rejet");
        }
      });
    }
  }
}