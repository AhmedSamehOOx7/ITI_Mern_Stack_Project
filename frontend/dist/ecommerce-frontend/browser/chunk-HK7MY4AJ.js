import {
  environment
} from "./chunk-QVQDUOEA.js";
import {
  HttpClient
} from "./chunk-OQ22JTSM.js";
import {
  computed,
  signal,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-77J3KPA2.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/auth`;
    this.userSignal = signal(null);
    this.user = this.userSignal.asReadonly();
    this.isAuthenticated = computed(() => !!this.userSignal());
    this.isAdminUser = computed(() => this.userSignal()?.role === "admin");
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      this.userSignal.set(JSON.parse(storedUser));
    }
  }
  /**
   * Logs in a user with email and password.
   * @param payload - Login data with email and password.
   * @returns Observable containing JWT token and user profile.
   */
  login(payload) {
    return this.http.post(`${this.apiUrl}/login`, payload, { withCredentials: true }).pipe(tap((response) => {
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      this.userSignal.set(response.user);
    }));
  }
  /**
   * Registers a new user account.
   * @param payload - Registration data with name, email, and password.
   * @returns Observable containing JWT token and user profile.
   */
  register(payload) {
    return this.http.post(`${this.apiUrl}/register`, payload, { withCredentials: true });
  }
  /**
   * Logs out current user and clears local session state.
   * @returns Observable from backend logout endpoint.
   */
  logout() {
    return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true }).pipe(tap(() => {
      this.clearSession();
    }));
  }
  /**
   * Clears local auth token and user state.
   * @returns void
   */
  clearSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.userSignal.set(null);
  }
  /**
   * Fetches the currently logged-in user profile.
   * @returns Observable containing profile user data.
   */
  getProfile() {
    return this.http.get(`${this.apiUrl}/me`).pipe(tap((response) => {
      this.userSignal.set(response.user);
      localStorage.setItem("user", JSON.stringify(response.user));
    }));
  }
  /**
   * Returns whether user is currently logged in.
   * @returns True when token and user state exists, false otherwise.
   */
  isLoggedIn() {
    return !!this.getToken() && !!this.userSignal();
  }
  /**
   * Returns whether current user has admin role.
   * @returns True when current user role is admin.
   */
  isAdmin() {
    return this.userSignal()?.role === "admin";
  }
  /**
   * Returns currently saved JWT token.
   * @returns Token string or null.
   */
  getToken() {
    return localStorage.getItem("token");
  }
  /**
   * Tries to refresh access token using secure cookie refresh token.
   * @returns Observable with a newly issued token.
   */
  refreshToken() {
    return this.http.post(`${this.apiUrl}/refresh`, {}, { withCredentials: true }).pipe(tap((response) => {
      localStorage.setItem("token", response.token);
    }));
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-HK7MY4AJ.js.map
