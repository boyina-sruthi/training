import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

const BASE_URL = 'http://localhost:4000/api';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<{token: string, user: any}>(`${BASE_URL}/auth/login`, { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }

  register(name: string, email: string, password: string) {
    return this.http.post(`${BASE_URL}/auth/register`, { name, email, password });
  }

  logout() { localStorage.removeItem('token'); }
  isLoggedIn() { return !!localStorage.getItem('token'); }
  get token() { return localStorage.getItem('token'); }
}
