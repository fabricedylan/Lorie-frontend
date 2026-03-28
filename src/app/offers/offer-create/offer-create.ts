import { Component } from '@angular/core';
import { Offer } from '../../model/offer.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-offer-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './offer-create.html',
  styleUrls: ['./offer-create.css']
})
export class OfferCreate {
  // ✅ Typage flexible pour inclure l'adresse
  offer: Offer & { adresse?: string } = { titre: '', description: '', prix: 0, ville: '', adresse: '' };
  message: string = '';
  loading = false;

  selectedFile?: File;
  previewUrl?: string;

  private apiUrl = 'http://localhost:8080/api/annonces';

  // ✅ Router mis en "public" pour le (click) dans le HTML
  constructor(public router: Router, private http: HttpClient) {}

  onFileSelected(event: any) {
    const file: File | undefined = event.target.files?.[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.previewUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  createOffer() {
    this.loading = true;
    this.message = '';

    const formData = new FormData();
    formData.append('titre', this.offer.titre);
    formData.append('description', this.offer.description);
    formData.append('prix', this.offer.prix.toString());
    formData.append('ville', this.offer.ville);
    
    if (this.offer.adresse) {
      formData.append('adresse', this.offer.adresse);
    }

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    // ✅ Récupération du token si ton API est sécurisée
    const token = localStorage.getItem('accessToken');
    const headers = { 'Authorization': `Bearer ${token}` };

    this.http.post(this.apiUrl, formData, { headers }).subscribe({
      next: () => {
        this.message = '✅ Offre créée avec succès !';
        this.loading = false;

        // ✅ Reset propre
        this.offer = { titre: '', description: '', prix: 0, ville: '', adresse: '' };
        this.selectedFile = undefined;
        this.previewUrl = undefined;

        // ✅ Redirection vers le Dashboard après 1.5s
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1500);
      },
      error: (err: any) => {
        this.message = `❌ Erreur lors de la création : ${err.error?.message || err.message}`;
        this.loading = false;
      }
    });
  }
}