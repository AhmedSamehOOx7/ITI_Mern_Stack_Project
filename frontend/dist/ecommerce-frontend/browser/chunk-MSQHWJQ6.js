import {
  RouterLink
} from "./chunk-TGXXXPBY.js";
import "./chunk-OQ22JTSM.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-77J3KPA2.js";

// src/app/features/not-found/not-found.component.ts
var NotFoundComponent = class _NotFoundComponent {
  static {
    this.\u0275fac = function NotFoundComponent_Factory(t) {
      return new (t || _NotFoundComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotFoundComponent, selectors: [["app-not-found"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 0, consts: [[1, "bg-white", "rounded-lg", "shadow", "p-8", "text-center", "max-w-xl", "mx-auto"], [1, "text-4xl", "font-bold", "text-gray-800", "mb-3"], [1, "text-gray-600", "mb-5"], ["routerLink", "/", 1, "bg-accent", "text-white", "px-4", "py-2", "rounded"]], template: function NotFoundComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "h1", 1);
        \u0275\u0275text(2, "404");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, "The page you are looking for does not exist.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "a", 3);
        \u0275\u0275text(6, "Back to Home");
        \u0275\u0275elementEnd()();
      }
    }, dependencies: [RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotFoundComponent, { className: "NotFoundComponent", filePath: "src\\app\\features\\not-found\\not-found.component.ts", lineNumber: 16 });
})();
export {
  NotFoundComponent
};
//# sourceMappingURL=chunk-MSQHWJQ6.js.map
