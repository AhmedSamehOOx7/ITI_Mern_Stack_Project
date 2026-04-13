import {
  SpinnerComponent
} from "./chunk-ZLHFQNFJ.js";
import {
  ToastService,
  environment
} from "./chunk-QVQDUOEA.js";
import {
  RouterLink
} from "./chunk-TGXXXPBY.js";
import {
  HttpClient
} from "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  NgForOf,
  NgIf,
  TitleCasePipe,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/features/admin/dashboard/admin-dashboard.component.ts
function AdminDashboardComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "article", 9)(2, "div", 10)(3, "p", 11);
    \u0275\u0275text(4, "Total Users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 12);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(6, "svg", 13);
    \u0275\u0275element(7, "path", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "p", 15);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 16);
    \u0275\u0275text(11, "Active customers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "article", 9)(13, "div", 10)(14, "p", 11);
    \u0275\u0275text(15, "Total Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 17);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 18);
    \u0275\u0275element(18, "path", 19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(19, "p", 15);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 16);
    \u0275\u0275text(22, "In catalog");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "article", 9)(24, "div", 10)(25, "p", 11);
    \u0275\u0275text(26, "Total Orders");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 20);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(28, "svg", 21);
    \u0275\u0275element(29, "path", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(30, "p", 15);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 16);
    \u0275\u0275text(33, "Completed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "article", 9)(35, "div", 10)(36, "p", 11);
    \u0275\u0275text(37, "Total Revenue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 23);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(39, "svg", 24);
    \u0275\u0275element(40, "path", 25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(41, "p", 15);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "p", 16);
    \u0275\u0275text(45, "All time");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.data().stats.totalUsers);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.data().stats.totalProducts);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.data().stats.totalOrders);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 4, ctx_r0.data().stats.totalRevenue));
  }
}
function AdminDashboardComponent_div_8_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 34)(1, "td", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 36);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 37);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 38)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 39);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const order_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", order_r2._id.slice(0, 8), "...");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((order_r2.user == null ? null : order_r2.user.name) || "N/A");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 7, order_r2.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275classMap("px-3 py-1 rounded-full text-xs font-semibold " + (order_r2.status === "pending" ? "bg-yellow-100 text-yellow-800" : order_r2.status === "processing" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, order_r2.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 12, order_r2.totalPrice));
  }
}
function AdminDashboardComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "h2", 27);
    \u0275\u0275text(2, "Recent Orders");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28)(4, "table", 29)(5, "thead")(6, "tr", 30)(7, "th", 31);
    \u0275\u0275text(8, "Order ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 31);
    \u0275\u0275text(10, "Customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 31);
    \u0275\u0275text(12, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 31);
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 32);
    \u0275\u0275text(16, "Total");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275template(18, AdminDashboardComponent_div_8_tr_18_Template, 15, 14, "tr", 33);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r0.data().recentOrders);
  }
}
function AdminDashboardComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "a", 41);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 42);
    \u0275\u0275element(3, "path", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Manage Products ");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "a", 43);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(6, "svg", 42);
    \u0275\u0275element(7, "path", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " Manage Categories ");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(9, "a", 45);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(10, "svg", 42);
    \u0275\u0275element(11, "path", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " Manage Orders ");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(13, "a", 46);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(14, "svg", 42);
    \u0275\u0275element(15, "path", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Manage Users ");
    \u0275\u0275elementEnd()();
  }
}
var AdminDashboardComponent = class _AdminDashboardComponent {
  constructor(http, toastService) {
    this.http = http;
    this.toastService = toastService;
    this.loading = signal(false);
    this.data = signal(null);
  }
  /**
   * Loads admin dashboard metrics.
   * @returns void
   */
  ngOnInit() {
    this.loading.set(true);
    this.http.get(`${environment.apiUrl}/admin/dashboard`).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.data.set(response);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load dashboard.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function AdminDashboardComponent_Factory(t) {
      return new (t || _AdminDashboardComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 4, consts: [[1, "space-y-6"], [1, "bg-gradient-to-r", "from-blue-600", "via-purple-600", "to-pink-600", "rounded-xl", "shadow-lg", "p-8", "text-white"], [1, "text-4xl", "font-bold"], [1, "text-blue-100"], [3, "show"], ["class", "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", 4, "ngIf"], ["class", "bg-white rounded-xl shadow-lg p-6", 4, "ngIf"], ["class", "grid sm:grid-cols-2 lg:grid-cols-4 gap-4", 4, "ngIf"], [1, "grid", "sm:grid-cols-2", "lg:grid-cols-4", "gap-6"], [1, "bg-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "p-6"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-gray-600", "font-semibold"], [1, "bg-blue-100", "p-3", "rounded-lg"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-6", "w-6", "text-blue-600"], ["d", "M9 6a3 3 0 11-6 0 3 3 0 016 0zM9 12a6 6 0 1112 0v.006H9V12zm0 0h.01M3 20a6 6 0 0112 0v.006H3V20zm0 0h.01"], [1, "text-4xl", "font-bold", "text-gray-900"], [1, "text-sm", "text-gray-600", "mt-2"], [1, "bg-purple-100", "p-3", "rounded-lg"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-6", "w-6", "text-purple-600"], ["d", "M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 6H6.28l-.31-1.243A1 1 0 005 4H3z"], [1, "bg-green-100", "p-3", "rounded-lg"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-6", "w-6", "text-green-600"], ["fill-rule", "evenodd", "d", "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", "clip-rule", "evenodd"], [1, "bg-pink-100", "p-3", "rounded-lg"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-6", "w-6", "text-pink-600"], ["d", "M8.16 2.75a.75.75 0 00-.75.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5a.75.75 0 001.5 0v-.75h2.5v.75a.75.75 0 001.5 0v-.75h2.5v.75a.75.75 0 001.5 0v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5a.75.75 0 00-1.5 0v.75h-2.5v-.75a.75.75 0 00-1.5 0v.75h-2.5v-.75a.75.75 0 00-.75-.75zM7.5 7.25h5v5h-5v-5z"], [1, "bg-white", "rounded-xl", "shadow-lg", "p-6"], [1, "text-2xl", "font-bold", "text-gray-900", "mb-6"], [1, "overflow-x-auto"], [1, "w-full"], [1, "border-b-2", "border-gray-200", "bg-gray-50"], [1, "text-left", "py-4", "px-4", "font-semibold", "text-gray-700"], [1, "text-right", "py-4", "px-4", "font-semibold", "text-gray-700"], ["class", "border-b border-gray-200 hover:bg-gray-50 transition", 4, "ngFor", "ngForOf"], [1, "border-b", "border-gray-200", "hover:bg-gray-50", "transition"], [1, "py-4", "px-4", "text-sm", "font-mono", "text-gray-900"], [1, "py-4", "px-4", "text-gray-900", "font-medium"], [1, "py-4", "px-4", "text-gray-600", "text-sm"], [1, "py-4", "px-4"], [1, "py-4", "px-4", "text-right", "text-gray-900", "font-bold"], [1, "grid", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4"], ["routerLink", "/admin/products", 1, "bg-gradient-to-br", "from-blue-600", "to-blue-700", "text-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "px-6", "py-4", "font-bold", "text-center", "flex", "items-center", "justify-center", "gap-2"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-5", "w-5"], ["routerLink", "/admin/categories", 1, "bg-gradient-to-br", "from-purple-600", "to-purple-700", "text-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "px-6", "py-4", "font-bold", "text-center", "flex", "items-center", "justify-center", "gap-2"], ["d", "M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM15 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM5 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM15 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2z"], ["routerLink", "/admin/orders", 1, "bg-gradient-to-br", "from-green-600", "to-green-700", "text-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "px-6", "py-4", "font-bold", "text-center", "flex", "items-center", "justify-center", "gap-2"], ["routerLink", "/admin/users", 1, "bg-gradient-to-br", "from-pink-600", "to-pink-700", "text-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "px-6", "py-4", "font-bold", "text-center", "flex", "items-center", "justify-center", "gap-2"]], template: function AdminDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Admin Dashboard");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Welcome back! Here's your store overview");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(6, "app-spinner", 4);
        \u0275\u0275template(7, AdminDashboardComponent_div_7_Template, 46, 6, "div", 5)(8, AdminDashboardComponent_div_8_Template, 19, 1, "div", 6)(9, AdminDashboardComponent_div_9_Template, 17, 0, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.data());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.data());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.data());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, CurrencyPipe, DatePipe, SpinnerComponent, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src\\app\\features\\admin\\dashboard\\admin-dashboard.component.ts", lineNumber: 163 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-64Q4XKJ3.js.map
