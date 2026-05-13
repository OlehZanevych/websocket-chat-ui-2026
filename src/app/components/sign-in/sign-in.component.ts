import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './sign-in.component.html'
})
export class SignInComponent {
  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = '';
    this.authService.signIn({ username: this.username, password: this.password }).subscribe({
      next: () => this.router.navigate(['/chats']),
      error: () => this.error = 'Invalid username or password'
    });
  }
}
