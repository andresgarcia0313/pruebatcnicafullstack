import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, LoginResponse } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);
  private tokenSignal = signal<string | null>(null);

  user = this.currentUser.asReadonly();
  isLoggedIn = computed(() => !!this.currentUser());

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
    this.loadFromStorage();
  }

  login(email: string, password: string): Observable<LoginResponse> {
    const params = { email, password };
    return this.http
      .get<LoginResponse>(`${this.apiUrl}/login`, { params })
      .pipe(tap((res) => this.setSession(res)));
  }

  register(
    email: string,
    password: string,
    nombre: string,
  ): Observable<User> {
    const params = { email, password, nombre };
    return this.http.get<User>(`${this.apiUrl}/register`, { params });
  }

  logout(): void {
    this.currentUser.set(null);
    this.tokenSignal.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  private setSession(response: LoginResponse): void {
    this.currentUser.set(response.user);
    this.tokenSignal.set(response.token);
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  private loadFromStorage(): void {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');
    if (token && userJson) {
      this.tokenSignal.set(token);
      this.currentUser.set(JSON.parse(userJson));
    }
  }
}
