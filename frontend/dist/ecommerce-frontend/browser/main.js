import {
  require_sweetalert2_all
} from "./chunk-HEOYI2BO.js";
import {
  AuthService
} from "./chunk-HK7MY4AJ.js";
import {
  CartService
} from "./chunk-D7AGTLUP.js";
import {
  ToastService
} from "./chunk-QVQDUOEA.js";
import {
  Router,
  RouterLink,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withInMemoryScrolling
} from "./chunk-TGXXXPBY.js";
import {
  provideHttpClient,
  withInterceptors
} from "./chunk-OQ22JTSM.js";
import {
  NgForOf,
  NgIf,
  __toESM,
  catchError,
  computed,
  effect,
  inject,
  switchMap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/shared/components/navbar/navbar.component.ts
function NavbarComponent_a_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275text(1, "My Orders");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_a_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275text(1, " Admin Dashboard ");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_a_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 17);
    \u0275\u0275text(1, " Manage Users ");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_a_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275text(1, "Login");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_a_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 19);
    \u0275\u0275text(1, " Register ");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_button_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function NavbarComponent_button_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLogout());
    });
    \u0275\u0275text(1, " Logout ");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_a_20_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.cartCount(), " ");
  }
}
function NavbarComponent_a_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 21);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 22);
    \u0275\u0275element(2, "circle", 23)(3, "circle", 24)(4, "path", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, NavbarComponent_a_20_span_5_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.cartCount() > 0);
  }
}
var NavbarComponent = class _NavbarComponent {
  constructor(authService, cartService, toastService, router) {
    this.authService = authService;
    this.cartService = cartService;
    this.toastService = toastService;
    this.router = router;
    this.cartCount = computed(() => this.cartService.cart().items.reduce((sum, item) => sum + Number(item.quantity || 0), 0));
    effect(() => {
      if (this.authService.isAuthenticated()) {
        this.cartService.getCart().subscribe({
          error: () => {
            this.cartService.localCartSync({ items: [], totalPrice: 0 });
          }
        });
        return;
      }
      this.cartService.localCartSync({ items: [], totalPrice: 0 });
    });
  }
  /**
   * Logs out active user and navigates to login page.
   * @returns void
   */
  onLogout() {
    const isAdmin = this.authService.isAdmin();
    this.authService.logout().subscribe({
      next: () => {
        this.toastService.show("Logged out successfully.", "success");
        this.router.navigate(["/auth/login"]);
      },
      error: () => {
        if (isAdmin) {
          this.authService.clearSession();
          this.toastService.show("Admin logged out locally.", "success");
          this.router.navigate(["/auth/login"]);
          return;
        }
        this.toastService.show("Logout failed. Please try again to remove your account.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function NavbarComponent_Factory(t) {
      return new (t || _NavbarComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 21, vars: 7, consts: [[1, "sticky", "top-0", "z-50", "border-b", "border-fuchsia-300/25", "bg-gradient-to-r", "from-violet-950", "via-fuchsia-900", "to-cyan-900", "text-white", "shadow-2xl", "backdrop-blur-md"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-wrap", "items-center", "justify-between", "gap-3", "px-4", "py-3", "md:px-6"], ["routerLink", "/", 1, "group", "flex", "items-center", "gap-2", "text-2xl", "font-black", "tracking-tight"], [1, "inline-flex", "h-9", "w-9", "items-center", "justify-center", "rounded-xl", "bg-gradient-to-br", "from-fuchsia-400", "to-cyan-400", "text-sm", "text-slate-900", "shadow-lg", "transition", "group-hover:scale-105"], [1, "text-cyan-300"], [1, "flex", "flex-wrap", "items-center", "gap-2", "text-sm", "md:gap-3", "md:text-base"], ["routerLink", "/", 1, "rounded-xl", "px-3", "py-2", "text-fuchsia-100", "transition", "hover:bg-white/15", "hover:text-white"], ["routerLink", "/contact", 1, "rounded-xl", "px-3", "py-2", "text-fuchsia-100", "transition", "hover:bg-white/15", "hover:text-white"], ["routerLink", "/my-orders", "class", "rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white", 4, "ngIf"], ["routerLink", "/admin/dashboard", "class", "rounded-xl bg-violet-300/20 px-3 py-2 text-violet-100 transition hover:bg-violet-300/35", 4, "ngIf"], ["routerLink", "/admin/users", "class", "rounded-xl bg-cyan-300/20 px-3 py-2 text-cyan-100 transition hover:bg-cyan-300/35", 4, "ngIf"], ["routerLink", "/auth/login", "class", "rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white", 4, "ngIf"], ["routerLink", "/auth/register", "class", "rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-4 py-2 font-semibold text-slate-900 shadow-md transition hover:brightness-110", 4, "ngIf"], ["class", "rounded-xl bg-rose-500/90 px-4 py-2 font-semibold text-white shadow-md transition hover:bg-rose-500", 3, "click", 4, "ngIf"], ["routerLink", "/cart", "aria-label", "Open cart", "class", "relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-300/15 text-cyan-100 shadow-md transition hover:scale-105 hover:bg-cyan-300/30 hover:text-white", 4, "ngIf"], ["routerLink", "/my-orders", 1, "rounded-xl", "px-3", "py-2", "text-fuchsia-100", "transition", "hover:bg-white/15", "hover:text-white"], ["routerLink", "/admin/dashboard", 1, "rounded-xl", "bg-violet-300/20", "px-3", "py-2", "text-violet-100", "transition", "hover:bg-violet-300/35"], ["routerLink", "/admin/users", 1, "rounded-xl", "bg-cyan-300/20", "px-3", "py-2", "text-cyan-100", "transition", "hover:bg-cyan-300/35"], ["routerLink", "/auth/login", 1, "rounded-xl", "px-3", "py-2", "text-fuchsia-100", "transition", "hover:bg-white/15", "hover:text-white"], ["routerLink", "/auth/register", 1, "rounded-xl", "bg-gradient-to-r", "from-fuchsia-500", "to-cyan-500", "px-4", "py-2", "font-semibold", "text-slate-900", "shadow-md", "transition", "hover:brightness-110"], [1, "rounded-xl", "bg-rose-500/90", "px-4", "py-2", "font-semibold", "text-white", "shadow-md", "transition", "hover:bg-rose-500", 3, "click"], ["routerLink", "/cart", "aria-label", "Open cart", 1, "relative", "inline-flex", "h-11", "w-11", "items-center", "justify-center", "rounded-xl", "border", "border-cyan-300/40", "bg-cyan-300/15", "text-cyan-100", "shadow-md", "transition", "hover:scale-105", "hover:bg-cyan-300/30", "hover:text-white"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "h-5", "w-5"], ["cx", "9", "cy", "20", "r", "1"], ["cx", "18", "cy", "20", "r", "1"], ["d", "M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H7"], ["class", "absolute -right-1.5 -top-1.5 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300 px-1.5 text-[11px] font-black text-slate-900", 4, "ngIf"], [1, "absolute", "-right-1.5", "-top-1.5", "inline-flex", "min-h-5", "min-w-5", "items-center", "justify-center", "rounded-full", "bg-gradient-to-r", "from-fuchsia-400", "to-cyan-300", "px-1.5", "text-[11px]", "font-black", "text-slate-900"]], template: function NavbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275text(4, "S");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span");
        \u0275\u0275text(6, "Shop");
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "Hub");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "nav", 5)(10, "a", 6);
        \u0275\u0275text(11, "Products");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "a", 7);
        \u0275\u0275text(13, "Contact Us");
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, NavbarComponent_a_14_Template, 2, 0, "a", 8)(15, NavbarComponent_a_15_Template, 2, 0, "a", 9)(16, NavbarComponent_a_16_Template, 2, 0, "a", 10)(17, NavbarComponent_a_17_Template, 2, 0, "a", 11)(18, NavbarComponent_a_18_Template, 2, 0, "a", 12)(19, NavbarComponent_button_19_Template, 2, 0, "button", 13)(20, NavbarComponent_a_20_Template, 6, 1, "a", 14);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(14);
        \u0275\u0275property("ngIf", ctx.authService.isLoggedIn());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.authService.isAdmin());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.authService.isAdmin());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.authService.isLoggedIn());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.authService.isLoggedIn());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.authService.isLoggedIn());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.authService.isLoggedIn());
      }
    }, dependencies: [RouterLink, NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src\\app\\shared\\components\\navbar\\navbar.component.ts", lineNumber: 69 });
})();

// src/app/shared/components/footer/footer.component.ts
var FooterComponent = class _FooterComponent {
  constructor() {
    this.year = (/* @__PURE__ */ new Date()).getFullYear();
  }
  static {
    this.\u0275fac = function FooterComponent_Factory(t) {
      return new (t || _FooterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 1, consts: [[1, "bg-white", "border-t", "border-gray-200"], [1, "max-w-7xl", "mx-auto", "px-4", "py-4", "text-sm", "text-gray-600", "text-center"]], template: function FooterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" \xA9 ", ctx.year, " ShopHub. Built with Angular, Express, and MongoDB. ");
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src\\app\\shared\\components\\footer\\footer.component.ts", lineNumber: 14 });
})();

// src/app/shared/components/toast/toast.component.ts
function ToastComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r1 = ctx.$implicit;
    \u0275\u0275classProp("bg-green-600", msg_r1.type === "success")("bg-red-600", msg_r1.type === "error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", msg_r1.message, " ");
  }
}
var ToastComponent = class _ToastComponent {
  constructor(toastService) {
    this.toastService = toastService;
  }
  static {
    this.\u0275fac = function ToastComponent_Factory(t) {
      return new (t || _ToastComponent)(\u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastComponent, selectors: [["app-toast"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 1, consts: [[1, "fixed", "top-4", "right-4", "z-50", "flex", "flex-col", "gap-2"], ["class", "px-4 py-3 rounded shadow text-white min-w-[220px]", 3, "bg-green-600", "bg-red-600", 4, "ngFor", "ngForOf"], [1, "px-4", "py-3", "rounded", "shadow", "text-white", "min-w-[220px]"]], template: function ToastComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, ToastComponent_div_1_Template, 2, 5, "div", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.toastService.messages());
      }
    }, dependencies: [NgForOf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastComponent, { className: "ToastComponent", filePath: "src\\app\\shared\\components\\toast\\toast.component.ts", lineNumber: 22 });
})();

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static {
    this.\u0275fac = function AppComponent_Factory(t) {
      return new (t || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 0, consts: [[1, "min-h-screen", "flex", "flex-col", "bg-gray-100"], [1, "flex-1", "w-full", "p-4", "md:p-6"]], template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-navbar");
        \u0275\u0275elementStart(2, "main", 1);
        \u0275\u0275element(3, "router-outlet");
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-footer")(5, "app-toast");
        \u0275\u0275elementEnd();
      }
    }, dependencies: [RouterOutlet, NavbarComponent, FooterComponent, ToastComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 22 });
})();

// src/app/core/guards/auth.guard.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    return true;
  }
  if (!import_sweetalert2.default.isVisible()) {
    void import_sweetalert2.default.fire({
      icon: "warning",
      title: "Authentication Required",
      text: "Please login first.",
      confirmButtonText: "Go to Login",
      confirmButtonColor: "#7c3aed"
    });
  }
  router.navigate(["/auth/login"]);
  return false;
};

// src/app/core/guards/admin.guard.ts
var adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAdmin()) {
    return true;
  }
  router.navigate(["/"]);
  return false;
};

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    loadComponent: () => import("./chunk-4SUG3RJT.js").then((m) => m.ProductsListComponent)
  },
  {
    path: "products/:id",
    loadComponent: () => import("./chunk-GHJLC6VD.js").then((m) => m.ProductDetailComponent)
  },
  {
    path: "auth/login",
    loadComponent: () => import("./chunk-I3FWEXIC.js").then((m) => m.LoginComponent)
  },
  {
    path: "auth/register",
    loadComponent: () => import("./chunk-MHLLPM2W.js").then((m) => m.RegisterComponent)
  },
  {
    path: "contact",
    loadComponent: () => import("./chunk-KLFTK75Y.js").then((m) => m.ContactComponent)
  },
  {
    path: "cart",
    loadComponent: () => import("./chunk-CDXMBVOB.js").then((m) => m.CartComponent)
  },
  {
    path: "checkout",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-MLXDJBCV.js").then((m) => m.CheckoutComponent)
  },
  {
    path: "my-orders",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-VEV3CCBJ.js").then((m) => m.MyOrdersComponent)
  },
  {
    path: "admin/dashboard",
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import("./chunk-64Q4XKJ3.js").then((m) => m.AdminDashboardComponent)
  },
  {
    path: "admin/products",
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import("./chunk-VPOD34L2.js").then((m) => m.AdminProductsComponent)
  },
  {
    path: "admin/categories",
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import("./chunk-7ZISI5MO.js").then((m) => m.AdminCategoriesComponent)
  },
  {
    path: "admin/orders",
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import("./chunk-KO7SVHKR.js").then((m) => m.AdminOrdersComponent)
  },
  {
    path: "admin/users",
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import("./chunk-CELNZEYV.js").then((m) => m.AdminUsersComponent)
  },
  {
    path: "not-found",
    loadComponent: () => import("./chunk-MSQHWJQ6.js").then((m) => m.NotFoundComponent)
  },
  {
    path: "**",
    redirectTo: ""
  }
];

// src/app/core/interceptors/auth.interceptor.ts
var import_sweetalert22 = __toESM(require_sweetalert2_all());
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();
  const isRefreshEndpoint = req.url.includes("/auth/refresh");
  if (isRefreshEndpoint) {
    return next(req);
  }
  const authorizedRequest = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(authorizedRequest).pipe(catchError((error) => {
    if (error.status !== 401) {
      return throwError(() => error);
    }
    const isRetry = req.headers.has("X-Retry-Auth");
    if (isRetry) {
      authService.clearSession();
      if (!import_sweetalert22.default.isVisible()) {
        void import_sweetalert22.default.fire({
          icon: "warning",
          title: "Authentication Required",
          text: "Please login first.",
          confirmButtonText: "Go to Login",
          confirmButtonColor: "#7c3aed"
        });
      }
      router.navigate(["/auth/login"]);
      return throwError(() => error);
    }
    return authService.refreshToken().pipe(switchMap((response) => {
      const retryRequest = req.clone({
        setHeaders: { Authorization: `Bearer ${response.token}`, "X-Retry-Auth": "true" }
      });
      return next(retryRequest);
    }), catchError((refreshError) => {
      authService.clearSession();
      if (!import_sweetalert22.default.isVisible()) {
        void import_sweetalert22.default.fire({
          icon: "warning",
          title: "Authentication Required",
          text: "Please login first.",
          confirmButtonText: "Go to Login",
          confirmButtonColor: "#7c3aed"
        });
      }
      router.navigate(["/auth/login"]);
      return throwError(() => refreshError);
    }));
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withInMemoryScrolling({
      scrollPositionRestoration: "top",
      anchorScrolling: "enabled"
    })),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((error) => {
  console.error(error);
});
//# sourceMappingURL=main.js.map
