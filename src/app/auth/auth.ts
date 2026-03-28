import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode'; // Importation de la bibliothèque installée

import { LoginPayload } from '../model/LoginPayload';
import { RegisterPayload } from '../model/RegisterPayload';
import { AuthResponse } from '../model/interface AuthResponse '; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  // ── Inscription
  register(userData: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userData, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true 
    }).pipe(
      tap(res => {
        if (res?.accessToken) {
          this.saveToken(res.accessToken);
        }
      })
    );
  }

  // ── Connexion
  login(credentials: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true
    }).pipe(
      tap(res => {
        if (res?.accessToken) {
          this.saveToken(res.accessToken);
        }
      })
    );
  }

  // ── Déconnexion
  logout(): void {
    localStorage.removeItem('accessToken');
    this.router.navigate(['/login']);
  }

  // ── Gestion du Token
  saveToken(accessToken: string) {
    localStorage.setItem('accessToken', accessToken);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  /**
   * RÉCUPÉRATION DES INFOS UTILISATEUR (AMÉLIORÉ)
   * Cette méthode décode le JWT pour extraire les données réelles.
   */
  getUserConnected(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      
      // On retourne un objet structuré à partir des claims du JWT
      // sub = username/email (standard JWT)
      return {
        name: decoded.sub || 'Utilisateur',
        email: decoded.email || decoded.sub || 'Non renseigné',
        role: decoded.roles || decoded.role || 'Client',
        // Tu peux ajouter d'autres champs si ton backend les met dans le JWT
      };
    } catch (error) {
      console.error("Erreur lors du décodage du token :", error);
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}