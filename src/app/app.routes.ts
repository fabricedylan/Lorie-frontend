import { Routes } from '@angular/router';

// Auth et Dashboard
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { AuthGuard } from './auth/auth.guard';

// CRUD des offres
import { OfferList } from './offers/offer-list/offer-list';
import { OfferCreate } from './offers/offer-create/offer-create';
import { OfferEdit } from './offers/offer-edit/offer-edit';
import { OfferDetail } from './offers/offer-detail/offer-detail';

// Page publique
import { PublicOffers } from './public-offers/public-offers'; // ⚠️ importer la classe TS, pas "PublicOffersComponent"
import { ActivateAccount } from './activate-account/activate-account';
import { ProfileComponent } from './profile/profile';

export const routes: Routes = [
  // Authentification
  { path: '', redirectTo: 'public-offers', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  

  // CRUD des offres
  { path: 'offers', component: OfferList },
  { path: 'offers/create', component: OfferCreate },
  { path: 'offers/edit/:id', component: OfferEdit },
  { path: 'offers/:id', component: OfferDetail },

  // Page publique pour les utilisateurs non connectés
  { path: 'public-offers', component: PublicOffers },

  // pour le profil utilisateur
  { path: 'profile', component: ProfileComponent },

  // Fallback pour toute route inconnue
  {path:'activate',component:ActivateAccount}
];
