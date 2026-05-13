import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthStorageService } from './services/auth-storage.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgIf],
  templateUrl: './app.component.html'
})
export class AppComponent {
  constructor(public authStorage: AuthStorageService, private router: Router) {}

  logout(): void {
    this.authStorage.clear();
    this.router.navigate(['/sign-in']);
  }
}
