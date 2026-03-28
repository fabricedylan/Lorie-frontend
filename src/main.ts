import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AuthInterceptor } from './app/interceptors/auth-interceptor';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule),  // HTTP
    provideRouter(routes),                  // Routing
    {
      provide: HTTP_INTERCEPTORS,           // ✅ Ajout intercepteur
      useClass: AuthInterceptor,
      multi: true
    }
  ]
}).catch(err => console.error(err));
