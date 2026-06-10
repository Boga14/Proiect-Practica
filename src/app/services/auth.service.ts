import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, tap } from 'rxjs';

export interface User { id: number; email: string; name?: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private userSubject = new BehaviorSubject<User | null>(this.loadUser());
  user$ = this.userSubject.asObservable();

  private api = '/api';

  private loadUser(): User | null {
    try {
      const raw = localStorage.getItem('auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private save(user: User | null) {
    if (user) localStorage.setItem('auth_user', JSON.stringify(user));
    else localStorage.removeItem('auth_user');
    this.userSubject.next(user);
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.api}/login`, { email, password }).pipe(
      tap((res) => {
        if (res?.token) localStorage.setItem('auth_token', res.token);
        this.save(res.user || null);
      }),
    );
  }

  register(email: string, password: string, name?: string) {
    return this.http.post<any>(`${this.api}/register`, { email, password, name }).pipe(
      tap((res) => {
        if (res?.token) localStorage.setItem('auth_token', res.token);
        this.save(res.user || null);
      }),
    );
  }

  logout() {
    localStorage.removeItem('auth_token');
    this.save(null);
    this.router.navigate(['/']);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}
