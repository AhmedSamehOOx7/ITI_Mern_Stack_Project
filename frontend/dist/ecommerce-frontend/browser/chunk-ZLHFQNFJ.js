import {
  NgIf,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate
} from "./chunk-77J3KPA2.js";

// src/app/shared/components/spinner/spinner.component.ts
function SpinnerComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "div", 2);
    \u0275\u0275elementEnd();
  }
}
var SpinnerComponent = class _SpinnerComponent {
  constructor() {
    this.show = false;
  }
  static {
    this.\u0275fac = function SpinnerComponent_Factory(t) {
      return new (t || _SpinnerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpinnerComponent, selectors: [["app-spinner"]], inputs: { show: "show" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["class", "flex justify-center items-center py-8", 4, "ngIf"], [1, "flex", "justify-center", "items-center", "py-8"], [1, "h-10", "w-10", "border-4", "border-gray-300", "border-t-accent", "rounded-full", "animate-spin"]], template: function SpinnerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SpinnerComponent_div_0_Template, 2, 0, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.show);
      }
    }, dependencies: [NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpinnerComponent, { className: "SpinnerComponent", filePath: "src\\app\\shared\\components\\spinner\\spinner.component.ts", lineNumber: 14 });
})();

export {
  SpinnerComponent
};
//# sourceMappingURL=chunk-ZLHFQNFJ.js.map
