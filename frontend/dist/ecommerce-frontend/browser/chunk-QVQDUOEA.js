import {
  signal,
  ɵɵdefineInjectable
} from "./chunk-77J3KPA2.js";

// src/environments/environment.ts
var environment = {
  production: false,
  apiUrl: "http://localhost:5000/api"
};

// src/app/core/services/toast.service.ts
var ToastService = class _ToastService {
  constructor() {
    this.messages = signal([]);
  }
  /**
   * Adds a toast message and auto-removes it after timeout.
   * @param message - Text shown in the toast.
   * @param type - Message style type.
   * @returns void
   */
  show(message, type = "success") {
    const entry = { id: Date.now(), message, type };
    this.messages.update((current) => [...current, entry]);
    setTimeout(() => {
      this.remove(entry.id);
    }, 3e3);
  }
  /**
   * Removes toast by ID.
   * @param id - Toast unique identifier.
   * @returns void
   */
  remove(id) {
    this.messages.update((current) => current.filter((msg) => msg.id !== id));
  }
  static {
    this.\u0275fac = function ToastService_Factory(t) {
      return new (t || _ToastService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
  }
};

export {
  environment,
  ToastService
};
//# sourceMappingURL=chunk-QVQDUOEA.js.map
