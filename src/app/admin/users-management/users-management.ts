import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../auth/auth';

@Component({
  selector: 'app-users-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './users-management.html',
  styleUrl: './users-management.css'
})
export class UsersManagement implements OnInit {

  users: any[] = [];
  chargement: boolean = false;
  
  // ✅ AJOUTE CETTE LIGNE ICI
  isMenuOpen: boolean = false; 

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chargerUtilisateurs();
    
    // Optionnel : Fermer le menu lors d'un changement de route (navigation mobile)
    this.router.events.subscribe(() => {
      this.isMenuOpen = false;
    });
  }

  // ✅ AJOUTE CETTE MÉTHODE POUR LE BOUTON BURGER
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  chargerUtilisateurs(): void {
    this.chargement = true;
    this.authService.getUsers().subscribe({
      next: (data: any) => {
        this.users = data;
        this.chargement = false;
      },
      error: (err: any) => {
        console.error("Erreur chargement utilisateurs", err);
        this.chargement = false;
      }
    });
  }

  logout(): void {
    if (confirm("Voulez-vous vous déconnecter ?")) {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }
  }

  toggleStatus(id: number): void {
    const user = this.users.find(u => u.id === id);
    if (!user) return;

    const action = user.actif ? 'suspendre' : 'réactiver';

    if (confirm(`Voulez-vous vraiment ${action} ce compte ?`)) {
      this.authService.toggleUserStatus(id).subscribe({
        next: () => {
          user.actif = !user.actif;
        },
        error: (err: any) => {
          console.error("Erreur lors du changement de statut", err);
          alert("Erreur lors de la mise à jour du statut.");
        }
      });
    }
  }

  voirDetails(id: number): void {
    this.router.navigate(['/admin/users', id]);
  }
}