import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink], // Très important pour la navigation
  templateUrl: './admin.html'
})
export class AdminComponent { }