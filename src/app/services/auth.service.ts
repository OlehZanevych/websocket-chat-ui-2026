import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserCredentials } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  signIn(credentials: UserCredentials): Observable<any> {
    return this.http.post(`${this.url}/sign-in`, credentials, { observe: 'response' });
  }

  register(credentials: UserCredentials): Observable<any> {
    return this.http.post(`${this.url}/register`, credentials);
  }
}
