import {
  environment
} from "./chunk-QVQDUOEA.js";
import {
  HttpClient
} from "./chunk-OQ22JTSM.js";
import {
  map,
  of,
  signal,
  switchMap,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-77J3KPA2.js";

// src/app/core/services/cart.service.ts
var CartService = class _CartService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/cart`;
    this.cartSignal = signal({ items: [], totalPrice: 0 });
    this.cart = this.cartSignal.asReadonly();
  }
  /**
   * Fetches current user's server cart.
   * @returns Observable containing cart payload.
   */
  getCart() {
    return this.http.get(this.apiUrl).pipe(tap((response) => {
      this.cartSignal.set(response.cart);
    }));
  }
  /**
   * Adds item to user cart.
   * @param productId - Product MongoDB ID.
   * @param quantity - Quantity to add.
   * @returns Observable containing updated cart.
   */
  addItem(productId, quantity) {
    return this.http.post(`${this.apiUrl}/add`, { productId, quantity }).pipe(tap((response) => {
      if (response.cart) {
        this.cartSignal.set(response.cart);
      }
    }), switchMap((response) => {
      if (response.cart) {
        return of({
          message: response.message || "Item added to cart.",
          cart: response.cart
        });
      }
      return this.getCart().pipe(map((cartResponse) => ({
        message: response.message || "Item added to cart.",
        cart: cartResponse.cart
      })));
    }));
  }
  /**
   * Updates quantity of a specific cart product.
   * @param productId - Product MongoDB ID.
   * @param quantity - New product quantity.
   * @returns Observable containing updated cart.
   */
  updateQty(productId, quantity) {
    return this.http.put(`${this.apiUrl}/update`, { productId, quantity }).pipe(tap((response) => {
      this.cartSignal.set(response.cart);
    }));
  }
  /**
   * Removes one item from cart.
   * @param productId - Product MongoDB ID.
   * @returns Observable containing updated cart.
   */
  removeItem(productId) {
    return this.http.delete(`${this.apiUrl}/remove/${productId}`).pipe(tap((response) => {
      this.cartSignal.set(response.cart);
    }));
  }
  /**
   * Clears all user cart items.
   * @returns Observable containing emptied cart.
   */
  clearCart() {
    return this.http.delete(`${this.apiUrl}/clear`).pipe(tap((response) => {
      this.cartSignal.set(response.cart);
    }));
  }
  /**
   * Syncs server cart data to local signal state.
   * @param cart - Cart payload from any source.
   * @returns void
   */
  localCartSync(cart) {
    this.cartSignal.set(cart);
  }
  static {
    this.\u0275fac = function CartService_Factory(t) {
      return new (t || _CartService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
  }
};

export {
  CartService
};
//# sourceMappingURL=chunk-D7AGTLUP.js.map
