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

// src/app/core/services/category.service.ts
var CategoryService = class _CategoryService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/categories`;
  }
  /**
   * Returns all active categories.
   * @returns Observable containing category list.
   */
  getAll() {
    return this.http.get(this.apiUrl);
  }
  /**
   * Creates a category.
   * @param payload - Category form values.
   * @returns Observable containing created category.
   */
  create(payload) {
    return this.http.post(this.apiUrl, payload);
  }
  /**
   * Updates an existing category.
   * @param id - Category MongoDB ID.
   * @param payload - Category update values.
   * @returns Observable containing updated category.
   */
  update(id, payload) {
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }
  /**
   * Deletes category by ID.
   * @param id - Category MongoDB ID.
   * @returns Observable containing deletion status.
   */
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.\u0275fac = function CategoryService_Factory(t) {
      return new (t || _CategoryService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryService, factory: _CategoryService.\u0275fac, providedIn: "root" });
  }
};

export {
  CategoryService
};
//# sourceMappingURL=chunk-TBUDYLHP.js.map
