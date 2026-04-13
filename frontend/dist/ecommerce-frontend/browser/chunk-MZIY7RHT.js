import {
  EventEmitter,
  NgForOf,
  NgIf,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/shared/components/pagination/pagination.component.ts
function PaginationComponent_div_0_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 3);
    \u0275\u0275listener("click", function PaginationComponent_div_0_button_1_Template_button_click_0_listener() {
      const page_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.pageChange.emit(page_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-accent", page_r2 === ctx_r2.currentPage)("text-white", page_r2 === ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r2, " ");
  }
}
function PaginationComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275template(1, PaginationComponent_div_0_button_1_Template, 2, 5, "button", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.pages);
  }
}
var PaginationComponent = class _PaginationComponent {
  constructor() {
    this.currentPage = 1;
    this.totalPages = 1;
    this.pageChange = new EventEmitter();
  }
  /**
   * Builds array of page numbers from 1 to total pages.
   * @returns List of page numbers.
   */
  get pages() {
    return Array.from({ length: this.totalPages }, (_, idx) => idx + 1);
  }
  static {
    this.\u0275fac = function PaginationComponent_Factory(t) {
      return new (t || _PaginationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaginationComponent, selectors: [["app-pagination"]], inputs: { currentPage: "currentPage", totalPages: "totalPages" }, outputs: { pageChange: "pageChange" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["class", "flex flex-wrap gap-2 justify-center mt-6", 4, "ngIf"], [1, "flex", "flex-wrap", "gap-2", "justify-center", "mt-6"], ["class", "px-3 py-1 rounded border", 3, "bg-accent", "text-white", "click", 4, "ngFor", "ngForOf"], [1, "px-3", "py-1", "rounded", "border", 3, "click"]], template: function PaginationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, PaginationComponent_div_0_Template, 2, 1, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.totalPages > 1);
      }
    }, dependencies: [NgForOf, NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaginationComponent, { className: "PaginationComponent", filePath: "src\\app\\shared\\components\\pagination\\pagination.component.ts", lineNumber: 22 });
})();

export {
  PaginationComponent
};
//# sourceMappingURL=chunk-MZIY7RHT.js.map
