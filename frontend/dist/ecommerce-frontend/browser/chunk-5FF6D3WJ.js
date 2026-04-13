import {
  environment
} from "./chunk-QVQDUOEA.js";
import {
  HttpClient
} from "./chunk-OQ22JTSM.js";
import {
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-77J3KPA2.js";

// src/app/core/services/order.service.ts
var OrderService = class _OrderService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/orders`;
  }
  /**
   * Creates order from active user cart.
   * @param payload - Shipping and payment payload.
   * @returns Observable containing created order.
   */
  createOrder(payload) {
    return this.http.post(this.apiUrl, payload);
  }
  /**
   * Returns current logged-in user's orders.
   * @returns Observable containing user order list.
   */
  getMyOrders() {
    return this.http.get(`${this.apiUrl}/my-orders`);
  }
  /**
   * Returns single order details by ID.
   * @param id - Order MongoDB ID.
   * @returns Observable containing one order.
   */
  getById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  /**
   * Cancels pending order.
   * @param id - Order MongoDB ID.
   * @returns Observable containing updated order.
   */
  cancelOrder(id) {
    return this.http.put(`${this.apiUrl}/${id}/cancel`, {});
  }
  /**
   * Returns all orders for admin management screens.
   * @param status - Optional order status filter.
   * @param userId - Optional user id filter.
   * @returns Observable containing admin order list.
   */
  getAllForAdmin(status, userId) {
    const params = new URLSearchParams();
    if (status) {
      params.set("status", status);
    }
    if (userId) {
      params.set("userId", userId);
    }
    const query = params.toString();
    return this.http.get(`${environment.apiUrl}/admin/orders${query ? `?${query}` : ""}`);
  }
  /**
   * Updates admin order status.
   * @param id - Order MongoDB ID.
   * @param status - New order status value.
   * @returns Observable containing updated order.
   */
  updateStatus(id, status) {
    return this.http.put(`${environment.apiUrl}/admin/orders/${id}`, {
      status
    });
  }
  /**
   * Creates an order for a selected user in admin flow.
   * @param payload - Target user, line items, shipping details and payment method.
   * @returns Observable containing created order.
   */
  createForUser(payload) {
    return this.http.post(`${environment.apiUrl}/admin/orders`, payload);
  }
  static {
    this.\u0275fac = function OrderService_Factory(t) {
      return new (t || _OrderService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
  }
};

export {
  OrderService
};
//# sourceMappingURL=chunk-5FF6D3WJ.js.map
