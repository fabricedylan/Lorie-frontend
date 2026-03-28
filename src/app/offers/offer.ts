import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Offer } from '../model/offer.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OfferService {
  private baseUrl = environment.apiAnnonceUrl; // URL de l'API backend pour les annonces

  constructor(private http: HttpClient) {}

  // Créer une annonce (login requis)
  createOffer(offer: Offer): Observable<Offer> {
    return this.http.post<Offer>(`${this.baseUrl}`, offer);
  }

  // Récupérer toutes les annonces (accessible à tous)
  getAllOffers(): Observable<Offer[]> {
    return this.http.get<Offer[]>(`${this.baseUrl}`);
  }

  // Récupérer une annonce par ID (accessible à tous)
  getOfferById(id: number): Observable<Offer> {
    return this.http.get<Offer>(`${this.baseUrl}/${id}`);
  }

  // Mettre à jour une annonce (login requis)
  updateOffer(id: number, offer: Offer): Observable<Offer> {
    return this.http.put<Offer>(`${this.baseUrl}/update/${id}`, offer);
  }

  // Supprimer une annonce (login requis)
  deleteOffer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
