import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly apiUrl = `${environment.apiUrl}/cart`;
  private readonly cartSignal = signal<Cart>({ items: [], totalPrice: 0 });

  public readonly cart = this.cartSignal.asReadonly();

  constructor(private readonly http: HttpClient) {}

  /**
   * Fetches current user's server cart.
   * @returns Observable containing cart payload.
   */
  getCart(): Observable<{ cart: Cart }> {
    return this.http.get<{ cart: Cart }>(this.apiUrl).pipe(
      tap((response) => {
        this.cartSignal.set(response.cart);
      })
    );
  }

  /**
   * Adds item to user cart.
   * @param productId - Product MongoDB ID.
   * @param quantity - Quantity to add.
   * @returns Observable containing updated cart.
   */
  addItem(productId: string, quantity: number): Observable<{ message: string; cart: Cart }> {
    return this.http
      .post<{ message: string; cart?: Cart }>(`${this.apiUrl}/add`, { productId, quantity })
      .pipe(
        tap((response) => {
          if (response.cart) {
            this.cartSignal.set(response.cart);
          }
        }),
        switchMap((response) => {
          if (response.cart) {
            return of({
              message: response.message || 'Item added to cart.',
              cart: response.cart
            });
          }

          return this.getCart().pipe(
            map((cartResponse) => ({
              message: response.message || 'Item added to cart.',
              cart: cartResponse.cart
            }))
          );
        })
      );
  }

  /**
   * Updates quantity of a specific cart product.
   * @param productId - Product MongoDB ID.
   * @param quantity - New product quantity.
   * @returns Observable containing updated cart.
   */
  updateQty(productId: string, quantity: number): Observable<{ message: string; cart: Cart }> {
    return this.http
      .put<{ message: string; cart: Cart }>(`${this.apiUrl}/update`, { productId, quantity })
      .pipe(
        tap((response) => {
          this.cartSignal.set(response.cart);
        })
      );
  }

  /**
   * Removes one item from cart.
   * @param productId - Product MongoDB ID.
   * @returns Observable containing updated cart.
   */
  removeItem(productId: string): Observable<{ message: string; cart: Cart }> {
    return this.http.delete<{ message: string; cart: Cart }>(`${this.apiUrl}/remove/${productId}`).pipe(
      tap((response) => {
        this.cartSignal.set(response.cart);
      })
    );
  }

  /**
   * Clears all user cart items.
   * @returns Observable containing emptied cart.
   */
  clearCart(): Observable<{ message: string; cart: Cart }> {
    return this.http.delete<{ message: string; cart: Cart }>(`${this.apiUrl}/clear`).pipe(
      tap((response) => {
        this.cartSignal.set(response.cart);
      })
    );
  }

  /**
   * Syncs server cart data to local signal state.
   * @param cart - Cart payload from any source.
   * @returns void
   */
  localCartSync(cart: Cart): void {
    this.cartSignal.set(cart);
  }
}
