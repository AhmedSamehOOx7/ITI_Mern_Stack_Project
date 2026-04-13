import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

interface AuthResponse {
  token: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly userSignal = signal<User | null>(null);

  public readonly user = this.userSignal.asReadonly();
  public readonly isAuthenticated = computed(() => !!this.userSignal());
  public readonly isAdminUser = computed(() => this.userSignal()?.role === 'admin');

  constructor(private readonly http: HttpClient) {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.userSignal.set(JSON.parse(storedUser));
    }
  }

  /**
   * Logs in a user with email and password.
   * @param payload - Login data with email and password.
   * @returns Observable containing JWT token and user profile.
   */
  login(payload: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload, { withCredentials: true }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        this.userSignal.set(response.user);
      })
    );
  }

  /**
   * Registers a new user account.
   * @param payload - Registration data with name, email, and password.
   * @returns Observable containing JWT token and user profile.
   */
  register(payload: {
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    adminCode?: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, payload, { withCredentials: true });
  }

  /**
   * Logs out current user and clears local session state.
   * @returns Observable from backend logout endpoint.
   */
  logout(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.clearSession();
      })
    );
  }

  /**
   * Clears local auth token and user state.
   * @returns void
   */
  clearSession(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.userSignal.set(null);
  }

  /**
   * Fetches the currently logged-in user profile.
   * @returns Observable containing profile user data.
   */
  getProfile(): Observable<{ user: User }> {
    return this.http.get<{ user: User }>(`${this.apiUrl}/me`).pipe(
      tap((response) => {
        this.userSignal.set(response.user);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  /**
   * Returns whether user is currently logged in.
   * @returns True when token and user state exists, false otherwise.
   */
  isLoggedIn(): boolean {
    return !!this.getToken() && !!this.userSignal();
  }

  /**
   * Returns whether current user has admin role.
   * @returns True when current user role is admin.
   */
  isAdmin(): boolean {
    return this.userSignal()?.role === 'admin';
  }

  /**
   * Returns currently saved JWT token.
   * @returns Token string or null.
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Tries to refresh access token using secure cookie refresh token.
   * @returns Observable with a newly issued token.
   */
  refreshToken(): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/refresh`, {}, { withCredentials: true }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
      })
    );
  }
}
