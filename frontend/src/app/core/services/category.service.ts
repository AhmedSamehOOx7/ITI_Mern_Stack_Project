import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Category {
  _id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly apiUrl = `${environment.apiUrl}/categories`;

  constructor(private readonly http: HttpClient) {}

  /**
   * Returns all active categories.
   * @returns Observable containing category list.
   */
  getAll(): Observable<{ categories: Category[] }> {
    return this.http.get<{ categories: Category[] }>(this.apiUrl);
  }

  /**
   * Creates a category.
   * @param payload - Category form values.
   * @returns Observable containing created category.
   */
  create(payload: Partial<Category>): Observable<{ message: string; category: Category }> {
    return this.http.post<{ message: string; category: Category }>(this.apiUrl, payload);
  }

  /**
   * Updates an existing category.
   * @param id - Category MongoDB ID.
   * @param payload - Category update values.
   * @returns Observable containing updated category.
   */
  update(id: string, payload: Partial<Category>): Observable<{ message: string; category: Category }> {
    return this.http.put<{ message: string; category: Category }>(`${this.apiUrl}/${id}`, payload);
  }

  /**
   * Deletes category by ID.
   * @param id - Category MongoDB ID.
   * @returns Observable containing deletion status.
   */
  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
