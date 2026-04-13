import {
  environment
} from "./chunk-QVQDUOEA.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-OQ22JTSM.js";
import {
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-77J3KPA2.js";

// src/app/core/services/product.service.ts
var ProductService = class _ProductService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/products`;
  }
  /**
   * Fetches products with optional query parameters for listing pages.
   * @param query - Optional filter/sort/pagination values.
   * @returns Observable of product list response.
   */
  getAll(query) {
    let params = new HttpParams();
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        params = params.set(key, value.toString());
      });
    }
    return this.http.get(this.apiUrl, { params });
  }
  /**
   * Fetches single product details by ID.
   * @param id - Product MongoDB ID.
   * @returns Observable containing one product.
   */
  getById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  /**
   * Creates a new product record.
   * @param payload - Product create data.
   * @returns Observable containing created product.
   */
  create(payload) {
    return this.http.post(this.apiUrl, payload);
  }
  /**
   * Updates an existing product record.
   * @param id - Product MongoDB ID.
   * @param payload - Product update data.
   * @returns Observable containing updated product.
   */
  update(id, payload) {
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }
  /**
   * Deletes a product by ID.
   * @param id - Product MongoDB ID.
   * @returns Observable containing delete status.
   */
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  /**
   * Adds or updates current user review for a product.
   * @param id - Product MongoDB ID.
   * @param payload - Review payload with rating and review text.
   * @returns Observable containing new rating summary.
   */
  addReview(id, payload) {
    return this.http.post(`${this.apiUrl}/${id}/review`, payload);
  }
  /**
   * Fetches categories via categories endpoint for product forms/filters.
   * @returns Observable containing category array.
   */
  getCategories() {
    return this.http.get(`${environment.apiUrl}/categories`);
  }
  static {
    this.\u0275fac = function ProductService_Factory(t) {
      return new (t || _ProductService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductService, factory: _ProductService.\u0275fac, providedIn: "root" });
  }
};

export {
  ProductService
};
//# sourceMappingURL=chunk-GJK2Y7X2.js.map
