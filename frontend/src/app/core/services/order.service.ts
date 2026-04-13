import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, ShippingAddress } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly apiUrl = `${environment.apiUrl}/orders`;

  constructor(private readonly http: HttpClient) {}

  /**
   * Creates order from active user cart.
   * @param payload - Shipping and payment payload.
   * @returns Observable containing created order.
   */
  createOrder(payload: {
    shippingAddress: ShippingAddress;
    paymentMethod: 'cod' | 'card' | 'upi' | 'netbanking';
  }): Observable<{ message: string; order: Order }> {
    return this.http.post<{ message: string; order: Order }>(this.apiUrl, payload);
  }

  /**
   * Returns current logged-in user's orders.
   * @returns Observable containing user order list.
   */
  getMyOrders(): Observable<{ orders: Order[] }> {
    return this.http.get<{ orders: Order[] }>(`${this.apiUrl}/my-orders`);
  }

  /**
   * Returns single order details by ID.
   * @param id - Order MongoDB ID.
   * @returns Observable containing one order.
   */
  getById(id: string): Observable<{ order: Order }> {
    return this.http.get<{ order: Order }>(`${this.apiUrl}/${id}`);
  }

  /**
   * Cancels pending order.
   * @param id - Order MongoDB ID.
   * @returns Observable containing updated order.
   */
  cancelOrder(id: string): Observable<{ message: string; order: Order }> {
    return this.http.put<{ message: string; order: Order }>(`${this.apiUrl}/${id}/cancel`, {});
  }

  /**
   * Returns all orders for admin management screens.
   * @param status - Optional order status filter.
   * @param userId - Optional user id filter.
   * @returns Observable containing admin order list.
   */
  getAllForAdmin(status?: string, userId?: string): Observable<{ orders: Order[] }> {
    const params = new URLSearchParams();

    if (status) {
      params.set('status', status);
    }

    if (userId) {
      params.set('userId', userId);
    }

    const query = params.toString();
    return this.http.get<{ orders: Order[] }>(`${environment.apiUrl}/admin/orders${query ? `?${query}` : ''}`);
  }

  /**
   * Updates admin order status.
   * @param id - Order MongoDB ID.
   * @param status - New order status value.
   * @returns Observable containing updated order.
   */
  updateStatus(id: string, status: Order['status']): Observable<{ message: string; order: Order }> {
    return this.http.put<{ message: string; order: Order }>(`${environment.apiUrl}/admin/orders/${id}`, {
      status
    });
  }

  /**
   * Creates an order for a selected user in admin flow.
   * @param payload - Target user, line items, shipping details and payment method.
   * @returns Observable containing created order.
   */
  createForUser(payload: {
    userId: string;
    items: Array<{ productId: string; quantity: number }>;
    shippingAddress: ShippingAddress;
    paymentMethod: 'cod' | 'card' | 'upi' | 'netbanking';
  }): Observable<{ message: string; order: Order }> {
    return this.http.post<{ message: string; order: Order }>(`${environment.apiUrl}/admin/orders`, payload);
  }
}
