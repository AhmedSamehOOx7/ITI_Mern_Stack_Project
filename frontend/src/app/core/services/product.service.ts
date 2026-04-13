import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/product.model';

interface ProductListResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = `${environment.apiUrl}/products`;

  constructor(private readonly http: HttpClient) {}

  /**
   * Fetches products with optional query parameters for listing pages.
   * @param query - Optional filter/sort/pagination values.
   * @returns Observable of product list response.
   */
  getAll(query?: Record<string, string | number>): Observable<ProductListResponse> {
    let params = new HttpParams();
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        params = params.set(key, value.toString());
      });
    }
    return this.http.get<ProductListResponse>(this.apiUrl, { params });
  }

  /**
   * Fetches single product details by ID.
   * @param id - Product MongoDB ID.
   * @returns Observable containing one product.
   */
  getById(id: string): Observable<{ product: Product }> {
    return this.http.get<{ product: Product }>(`${this.apiUrl}/${id}`);
  }

  /**
   * Creates a new product record.
   * @param payload - Product create data.
   * @returns Observable containing created product.
   */
  create(payload: Partial<Product>): Observable<{ product: Product; message: string }> {
    return this.http.post<{ product: Product; message: string }>(this.apiUrl, payload);
  }

  /**
   * Updates an existing product record.
   * @param id - Product MongoDB ID.
   * @param payload - Product update data.
   * @returns Observable containing updated product.
   */
  update(id: string, payload: Partial<Product>): Observable<{ product: Product; message: string }> {
    return this.http.put<{ product: Product; message: string }>(`${this.apiUrl}/${id}`, payload);
  }

  /**
   * Deletes a product by ID.
   * @param id - Product MongoDB ID.
   * @returns Observable containing delete status.
   */
  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  /**
   * Adds or updates current user review for a product.
   * @param id - Product MongoDB ID.
   * @param payload - Review payload with rating and review text.
   * @returns Observable containing new rating summary.
   */
  addReview(id: string, payload: { rating: number; review: string }): Observable<{
    message: string;
    averageRating: number;
    totalReviews: number;
  }> {
    return this.http.post<{ message: string; averageRating: number; totalReviews: number }>(
      `${this.apiUrl}/${id}/review`,
      payload
    );
  }

  /**
   * Fetches categories via categories endpoint for product forms/filters.
   * @returns Observable containing category array.
   */
  getCategories(): Observable<{ categories: Array<{ _id: string; name: string }> }> {
    return this.http.get<{ categories: Array<{ _id: string; name: string }> }>(
      `${environment.apiUrl}/categories`
    );
  }
}
