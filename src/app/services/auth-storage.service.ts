import { Injectable } from '@angular/core';

const TOKEN_KEY = 'jwt_token';
const TOKEN_TIME_KEY = 'jwt_token_time';

@Injectable({ providedIn: 'root' })
export class AuthStorageService {

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(TOKEN_TIME_KEY, Date.now().toString());
  }

  getTokenTime(): number {
    const time = localStorage.getItem(TOKEN_TIME_KEY);
    return time ? parseInt(time, 10) : 0;
  }

  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_TIME_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUsername(): string | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.userData?.username || null;
    } catch { return null; }
  }
}
