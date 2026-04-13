import {
  SpinnerComponent
} from "./chunk-ZLHFQNFJ.js";
import {
  ToastService,
  environment
} from "./chunk-QVQDUOEA.js";
import {
  Router
} from "./chunk-TGXXXPBY.js";
import {
  HttpClient
} from "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  DatePipe,
  NgForOf,
  NgIf,
  TitleCasePipe,
  __spreadProps,
  __spreadValues,
  signal,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-77J3KPA2.js";

// src/app/features/admin/users/admin-users.component.ts
function AdminUsersComponent_div_7_tr_15_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function AdminUsersComponent_div_7_tr_15_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const user_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToUserOrders(user_r2.id));
    });
    \u0275\u0275text(1, "User Orders");
    \u0275\u0275elementEnd();
  }
}
function AdminUsersComponent_div_7_tr_15_button_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function AdminUsersComponent_div_7_tr_15_button_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const user_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(user_r2.id));
    });
    \u0275\u0275text(1, "Delete");
    \u0275\u0275elementEnd();
  }
}
function AdminUsersComponent_div_7_tr_15_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Primary Admin");
    \u0275\u0275elementEnd();
  }
}
function AdminUsersComponent_div_7_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 11)(1, "td", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 14)(6, "span", 15);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td", 16);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 14)(13, "div", 17);
    \u0275\u0275template(14, AdminUsersComponent_div_7_tr_15_button_14_Template, 2, 0, "button", 18)(15, AdminUsersComponent_div_7_tr_15_button_15_Template, 2, 0, "button", 19)(16, AdminUsersComponent_div_7_tr_15_span_16_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r2.email);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-purple-100", user_r2.role === "admin")("text-purple-800", user_r2.role === "admin")("bg-slate-100", user_r2.role !== "admin")("text-slate-700", user_r2.role !== "admin");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 15, user_r2.role));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 17, user_r2.createdAt, "shortDate"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", user_r2.role !== "admin");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", user_r2.role !== "admin");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", user_r2.role === "admin");
  }
}
function AdminUsersComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "table", 7)(2, "thead")(3, "tr", 8)(4, "th", 9);
    \u0275\u0275text(5, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 9);
    \u0275\u0275text(7, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 9);
    \u0275\u0275text(9, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 9);
    \u0275\u0275text(11, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 9);
    \u0275\u0275text(13, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, AdminUsersComponent_div_7_tr_15_Template, 17, 20, "tr", 10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r2.users());
  }
}
var AdminUsersComponent = class _AdminUsersComponent {
  constructor(http, toastService, router) {
    this.http = http;
    this.toastService = toastService;
    this.router = router;
    this.loading = signal(false);
    this.users = signal([]);
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.http.get(`${environment.apiUrl}/admin/users?page=1&limit=50`).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.users.set(response.users.map((user) => __spreadProps(__spreadValues({}, user), {
          id: user._id || user.id
        })));
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load users.", "error");
      }
    });
  }
  goToUserOrders(userId) {
    this.router.navigate(["/admin/orders"], { queryParams: { userId } });
  }
  remove(id) {
    if (!confirm("Delete this user?")) {
      return;
    }
    this.http.delete(`${environment.apiUrl}/admin/users/${id}`).subscribe({
      next: () => {
        this.toastService.show("User deleted.", "success");
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Delete failed.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function AdminUsersComponent_Factory(t) {
      return new (t || _AdminUsersComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminUsersComponent, selectors: [["app-admin-users"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 2, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-sky-600", "via-cyan-600", "to-emerald-600", "p-8", "text-white", "shadow-lg"], [1, "text-3xl", "font-bold"], [1, "text-cyan-100"], [3, "show"], ["class", "overflow-x-auto rounded-xl bg-white p-5 shadow-lg", 4, "ngIf"], [1, "overflow-x-auto", "rounded-xl", "bg-white", "p-5", "shadow-lg"], [1, "w-full", "text-sm"], [1, "border-b-2", "border-gray-200", "bg-gray-50", "text-left"], [1, "px-3", "py-3", "font-semibold", "text-gray-700"], ["class", "border-b border-gray-100 hover:bg-gray-50", 4, "ngFor", "ngForOf"], [1, "border-b", "border-gray-100", "hover:bg-gray-50"], [1, "px-3", "py-3", "font-medium", "text-gray-900"], [1, "px-3", "py-3", "text-gray-700"], [1, "px-3", "py-3"], [1, "rounded-full", "px-2", "py-1", "text-xs", "font-semibold"], [1, "px-3", "py-3", "text-gray-600"], [1, "flex", "flex-wrap", "gap-2"], ["class", "rounded-lg bg-indigo-50 px-3 py-1.5 text-indigo-700 transition hover:bg-indigo-100", 3, "click", 4, "ngIf"], ["class", "rounded-lg bg-red-50 px-3 py-1.5 text-red-700 transition hover:bg-red-100", 3, "click", 4, "ngIf"], ["class", "rounded-lg bg-purple-50 px-3 py-1.5 text-purple-700", 4, "ngIf"], [1, "rounded-lg", "bg-indigo-50", "px-3", "py-1.5", "text-indigo-700", "transition", "hover:bg-indigo-100", 3, "click"], [1, "rounded-lg", "bg-red-50", "px-3", "py-1.5", "text-red-700", "transition", "hover:bg-red-100", 3, "click"], [1, "rounded-lg", "bg-purple-50", "px-3", "py-1.5", "text-purple-700"]], template: function AdminUsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Users Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Manage users with quick order access");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(6, "app-spinner", 4);
        \u0275\u0275template(7, AdminUsersComponent_div_7_Template, 16, 1, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.users().length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminUsersComponent, { className: "AdminUsersComponent", filePath: "src\\app\\features\\admin\\users\\admin-users.component.ts", lineNumber: 72 });
})();
export {
  AdminUsersComponent
};
//# sourceMappingURL=chunk-CELNZEYV.js.map
