import { Component, OnInit } from '@angular/core';
import { Offer } from '../../model/offer.model';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-offer-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './offer-edit.html',
  styleUrls: ['./offer-edit.css'] 
})
export class OfferEdit implements OnInit {

  // ✅ 1. On précise que l'offre peut avoir une adresse
  offer: Offer & { adresse?: string } = { titre: '', description: '', prix: 0, ville: '', adresse: '' };
  id!: number;
  message: string = '';

  selectedFile?: File;
  previewUrl?: string;

  private apiUrl = 'http://localhost:8080/api/annonces';
  private uploadsUrl = 'http://localhost:8080/uploads/';

  constructor(
    public router: Router, 
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    fetch(`${this.apiUrl}/${this.id}`)
      .then(res => res.json())
      .then((data: any) => {
        this.offer = data;
        if (data.image) {
          this.previewUrl = this.uploadsUrl + data.image;
        }
      })
      .catch(err => {
        this.message = `❌ Erreur lors du chargement de l'offre : ${err.message}`;
      });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => this.previewUrl = reader.result as string;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  // ✅ CORRECTION : Redirection vers la liste des offres au lieu du dashboard
  goBack(): void {
    this.router.navigate(['/offers']);
  }

  updateOffer() {
    const formData = new FormData();
    formData.append('titre', this.offer.titre);
    formData.append('description', this.offer.description);
    formData.append('ville', this.offer.ville);
    formData.append('prix', this.offer.prix.toString());
    
    // ✅ 2. AJOUT DE L'ADRESSE (Indispensable pour le Backend)
    formData.append('adresse', this.offer.adresse || '');

    if (this.selectedFile) formData.append('image', this.selectedFile);

    const token = localStorage.getItem('accessToken');

    fetch(`${this.apiUrl}/update/${this.id}`, {
      method: 'PUT',
      body: formData,
      headers: {
        'Authorization': `Bearer ${token}` 
      }
    })
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors de la mise à jour');
        return res.json();
      })
      .then(() => {
        this.message = '✅ Offre mise à jour avec succès !';
        
        // ✅ CORRECTION : Redirection vers la liste des offres après 1.5s
        setTimeout(() => this.router.navigate(['/offers']), 1500);
      })
      .catch(err => {
        this.message = `❌ Erreur lors de la mise à jour : ${err.message}`;
      });
  }
}