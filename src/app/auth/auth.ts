import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

import { LoginPayload } from '../model/LoginPayload';
import { RegisterPayload } from '../model/RegisterPayload';
import { AuthResponse } from '../model/interface AuthResponse '; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // URLs de ton Backend Spring Boot
  private authUrl = 'http://localhost:8080/api/auth';
  private adminUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient, private router: Router) {}

  // ─── 🔑 SECTION AUTHENTIFICATION ───

  register(userData: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/register`, userData, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true 
    }).pipe(
      tap(res => { if (res?.accessToken) this.saveToken(res.accessToken); })
    );
  }

  login(credentials: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/login`, credentials, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true
    }).pipe(
      tap(res => { if (res?.accessToken) this.saveToken(res.accessToken); })
    );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    this.router.navigate(['/login']);
  }

  // ─── 🛡️ SECTION ADMINISTRATION ───

  getAnnoncesEnAttente(): Observable<any[]> {
    return this.http.get<any[]>(`${this.adminUrl}/annonces/en-attente`);
  }

  validerAnnonce(id: number): Observable<any> {
    // On envoie null si le backend n'attend pas de corps de texte (Body)
    return this.http.put(`${this.adminUrl}/annonces/${id}/valider`, null);
  }

  rejeterAnnonce(id: number): Observable<any> {
    return this.http.put(`${this.adminUrl}/annonces/${id}/rejeter`, null);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.adminUrl}/users`);
  }

  // ─── ⚙️ GESTION DU TOKEN & UTILISATEUR ───

  saveToken(accessToken: string): void {
    localStorage.setItem('accessToken', accessToken);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  /** * Récupère l'utilisateur et décode son rôle.
   * Ajout d'un console.log pour voir la structure exacte du Token.
   */
  getUserConnected(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      
      // 💡 Regarde cette ligne dans ta console F12 pour debugger
      console.log("Token JWT décodé :", decoded); 

      return {
        name: decoded.sub || 'Utilisateur',
        email: decoded.email || decoded.sub || 'Non renseigné',
        // On vérifie tous les noms de champs possibles (roles, role, authorities)
        role: decoded.roles || decoded.role || decoded.authorities || 'Client',
      };
    } catch (error) {
      console.error("Erreur décodage JWT :", error);
      return null;
    }
  }

  /**
   * Vérifie si l'utilisateur est un administrateur.
   * Version sécurisée qui gère les tableaux de rôles et la casse.
   */
  isAdmin(): boolean {
    const user = this.getUserConnected();
    if (!user || !user.role) return false;

    // On transforme tout en texte JSON pour chercher "ADMIN" à l'intérieur
    const rolesJson = JSON.stringify(user.role).toUpperCase();
    return rolesJson.includes('ADMIN');
  }
  /** * Active ou désactive un utilisateur au backend
 * @param id l'identifiant de l'utilisateur
 */
toggleUserStatus(id: number): Observable<any> {
  // Remplace l'URL par ton point d'accès réel (ex: /api/users/1/toggle)
  return this.http.put(`http://localhost:8080/api/users/${id}/toggle-status`, {});
}
}