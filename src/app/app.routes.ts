import { Routes } from '@angular/router';

// --- AUTH ET DASHBOARD UTILISATEUR ---
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { AuthGuard } from './auth/auth.guard';

// --- CRUD DES OFFRES (PROPRIÉTAIRES) ---
import { OfferList } from './offers/offer-list/offer-list';
import { OfferCreate } from './offers/offer-create/offer-create';
import { OfferEdit } from './offers/offer-edit/offer-edit';
import { OfferDetail } from './offers/offer-detail/offer-detail';

// --- PAGES PUBLIQUES ET PROFIL ---
import { PublicOffers } from './public-offers/public-offers'; 
import { ActivateAccount } from './activate-account/activate-account';
import { ProfileComponent } from './profile/profile';

// --- ESPACE ADMINISTRATION ---
import { AdminComponent } from './admin/admin';
import { AdsManagement } from './admin/ads-management/ads-management';
import { UsersManagement } from './admin/users-management/users-management';
import { DashboardComponent as AdminDashboard } from './admin/dashboard/dashboard';

export const routes: Routes = [
  // Redirection par défaut
  { path: '', redirectTo: 'public-offers', pathMatch: 'full' },

  // Authentification et Activation
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'activate', component: ActivateAccount },

  // Pages Publiques
  { path: 'public-offers', component: PublicOffers },

  // Espace Utilisateur Connecté (Dashboard & Profil)
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },

  // CRUD des offres immobilières
  { path: 'offers', component: OfferList, canActivate: [AuthGuard] },
  { path: 'offers/create', component: OfferCreate, canActivate: [AuthGuard] },
  { path: 'offers/edit/:id', component: OfferEdit, canActivate: [AuthGuard] },
  { path: 'offers/:id', component: OfferDetail, canActivate: [AuthGuard] },

  // 🛡️ ESPACE ADMINISTRATION (Routes imbriquées)
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard], // On protège tout le bloc admin
    children: [
      { path: 'dashboard', component: AdminDashboard }, // <-- Route ajoutée ici
      { path: 'ads', component: AdsManagement },
      { path: 'users', component: UsersManagement },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Fallback : Rediriger vers l'accueil si la route n'existe pas
  { path: '**', redirectTo: 'public-offers' }
];