import {
  require_sweetalert2_all
} from "./chunk-HEOYI2BO.js";
import {
  AuthService
} from "./chunk-HK7MY4AJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-UOOKYV7O.js";
import {
  SpinnerComponent
} from "./chunk-ZLHFQNFJ.js";
import {
  ToastService
} from "./chunk-QVQDUOEA.js";
import {
  Router,
  RouterLink
} from "./chunk-TGXXXPBY.js";
import "./chunk-OQ22JTSM.js";
import {
  NgIf,
  __toESM,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/features/auth/login/login.component.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
function LoginComponent_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, " Please enter a valid email. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_p_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
var LoginComponent = class _LoginComponent {
  constructor(formBuilder, authService, toastService, router) {
    this.formBuilder = formBuilder;
    this.authService = authService;
    this.toastService = toastService;
    this.router = router;
    this.loading = signal(false);
    this.form = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required]]
    });
  }
  /**
   * Submits login form and routes based on user role.
   * @returns void
   */
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.authService.login(this.form.getRawValue()).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastService.show("Welcome back!", "success");
        this.router.navigate([response.user.role === "admin" ? "/admin/dashboard" : "/"]);
      },
      error: (error) => {
        this.loading.set(false);
        const message = error?.error?.message || "Login failed.";
        if (String(message).toLowerCase().includes("incorrect email or password")) {
          void import_sweetalert2.default.fire({
            icon: "error",
            title: "Incorrect Email or Password",
            text: "Please check your credentials and try again.",
            confirmButtonText: "Try Again",
            confirmButtonColor: "#7c3aed"
          });
          return;
        }
        void import_sweetalert2.default.fire({
          icon: "error",
          title: "Login failed",
          text: message,
          confirmButtonColor: "#7c3aed"
        });
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 24, vars: 6, consts: [[1, "auth-fade", "flex", "min-h-screen", "items-center", "justify-center", "bg-gray-100", "p-4"], [1, "auth-card", "w-full", "max-w-md", "rounded-2xl", "bg-white", "p-8", "shadow-lg"], [1, "text-center", "text-2xl", "font-bold", "text-gray-900"], [1, "mt-2", "text-center", "text-sm", "text-gray-600"], [1, "mt-6", "space-y-4", 3, "ngSubmit", "formGroup"], [1, "mb-1", "block", "text-sm", "font-medium", "text-gray-700"], ["type", "email", "formControlName", "email", "placeholder", "you@example.com", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["class", "mt-1 text-xs text-red-600", 4, "ngIf"], ["type", "password", "formControlName", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["type", "submit", 1, "w-full", "rounded-lg", "bg-violet-600", "px-4", "py-2.5", "font-semibold", "text-white", "transition", "hover:bg-violet-700", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "disabled"], [3, "show"], [1, "mt-5", "text-center", "text-sm", "text-gray-600"], ["routerLink", "/auth/register", 1, "font-semibold", "text-violet-700", "hover:underline"], [1, "mt-1", "text-xs", "text-red-600"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Sign In");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Enter your account details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "div")(8, "label", 5);
        \u0275\u0275text(9, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "input", 6);
        \u0275\u0275template(11, LoginComponent_p_11_Template, 2, 0, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div")(13, "label", 5);
        \u0275\u0275text(14, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275element(15, "input", 8);
        \u0275\u0275template(16, LoginComponent_p_16_Template, 2, 0, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "button", 9);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(19, "app-spinner", 10);
        \u0275\u0275elementStart(20, "p", 11);
        \u0275\u0275text(21, " Don\u2019t have an account? ");
        \u0275\u0275elementStart(22, "a", 12);
        \u0275\u0275text(23, "Sign up");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.form.controls.email.touched && ctx.form.controls.email.invalid);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.form.controls.password.touched && ctx.form.controls.password.invalid);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading() || ctx.form.invalid);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading() ? "Signing in..." : "Sign In", " ");
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, NgIf, RouterLink, SpinnerComponent], styles: ["\n\n.auth-fade[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_authFade 0.5s ease;\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cardRise 0.45s ease;\n}\n@keyframes _ngcontent-%COMP%_authFade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_cardRise {\n  from {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\features\\auth\\login\\login.component.ts", lineNumber: 87 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-I3FWEXIC.js.map
