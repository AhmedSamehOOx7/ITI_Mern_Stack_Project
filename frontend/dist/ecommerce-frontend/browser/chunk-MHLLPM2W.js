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
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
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

// src/app/features/auth/register/register.component.ts
function RegisterComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "label", 5);
    \u0275\u0275text(2, "Admin Invite Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 19);
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, " Passwords do not match. ");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_p_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, " Admin code is required for admin signup. ");
    \u0275\u0275elementEnd();
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor(formBuilder, authService, toastService, router) {
    this.formBuilder = formBuilder;
    this.authService = authService;
    this.toastService = toastService;
    this.router = router;
    this.loading = signal(false);
    this.form = this.formBuilder.group({
      name: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      confirmPassword: ["", [Validators.required]],
      role: ["user", [Validators.required]],
      adminCode: [""]
    });
  }
  /**
   * Checks if password and confirm password differ.
   * @returns True if passwords mismatch.
   */
  passwordMismatch() {
    const { password, confirmPassword } = this.form.getRawValue();
    return !!password && !!confirmPassword && password !== confirmPassword;
  }
  /**
   * Returns true when selected role is admin.
   * @returns boolean
   */
  isAdminRole() {
    return this.form.controls.role.value === "admin";
  }
  /**
   * Returns true when admin role is selected and code is missing.
   * @returns boolean
   */
  adminCodeInvalid() {
    return this.isAdminRole() && !this.form.controls.adminCode.value?.trim();
  }
  /**
   * Submits register form and redirects to login on success.
   * @returns void
   */
  onSubmit() {
    if (this.form.invalid || this.passwordMismatch() || this.adminCodeInvalid()) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    const { name, email, password, role, adminCode } = this.form.getRawValue();
    this.authService.register({
      name,
      email,
      password,
      role: role || "user",
      adminCode: this.isAdminRole() ? adminCode?.trim() || void 0 : void 0
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.toastService.show("Account created successfully. Please login.", "success");
        this.router.navigate(["/auth/login"]);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Registration failed.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 41, vars: 7, consts: [[1, "auth-fade", "flex", "min-h-screen", "items-center", "justify-center", "bg-gray-100", "p-4"], [1, "auth-card", "w-full", "max-w-md", "rounded-2xl", "bg-white", "p-8", "shadow-lg"], [1, "text-center", "text-2xl", "font-bold", "text-gray-900"], [1, "mt-2", "text-center", "text-sm", "text-gray-600"], [1, "mt-6", "space-y-4", 3, "ngSubmit", "formGroup"], [1, "mb-1", "block", "text-sm", "font-medium", "text-gray-700"], ["type", "text", "placeholder", "John Doe", "formControlName", "name", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["type", "email", "placeholder", "you@example.com", "formControlName", "email", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["type", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "formControlName", "password", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["type", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "formControlName", "confirmPassword", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["formControlName", "role", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["value", "user"], ["value", "admin"], [4, "ngIf"], ["class", "text-xs text-red-600", 4, "ngIf"], ["type", "submit", 1, "w-full", "rounded-lg", "bg-violet-600", "px-4", "py-2.5", "font-semibold", "text-white", "transition", "hover:bg-violet-700", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "disabled"], [3, "show"], [1, "mt-5", "text-center", "text-sm", "text-gray-600"], ["routerLink", "/auth/login", 1, "font-semibold", "text-violet-700", "hover:underline"], ["type", "text", "placeholder", "Enter admin code", "formControlName", "adminCode", 1, "w-full", "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], [1, "text-xs", "text-red-600"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Sign Up");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Create your account");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "div")(8, "label", 5);
        \u0275\u0275text(9, "Full Name");
        \u0275\u0275elementEnd();
        \u0275\u0275element(10, "input", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div")(12, "label", 5);
        \u0275\u0275text(13, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275element(14, "input", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div")(16, "label", 5);
        \u0275\u0275text(17, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275element(18, "input", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div")(20, "label", 5);
        \u0275\u0275text(21, "Confirm Password");
        \u0275\u0275elementEnd();
        \u0275\u0275element(22, "input", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div")(24, "label", 5);
        \u0275\u0275text(25, "Account Type");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "select", 10)(27, "option", 11);
        \u0275\u0275text(28, "User");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "option", 12);
        \u0275\u0275text(30, "Admin");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(31, RegisterComponent_div_31_Template, 4, 0, "div", 13)(32, RegisterComponent_p_32_Template, 2, 0, "p", 14)(33, RegisterComponent_p_33_Template, 2, 0, "p", 14);
        \u0275\u0275elementStart(34, "button", 15);
        \u0275\u0275text(35);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(36, "app-spinner", 16);
        \u0275\u0275elementStart(37, "p", 17);
        \u0275\u0275text(38, " Already registered? ");
        \u0275\u0275elementStart(39, "a", 18);
        \u0275\u0275text(40, "Login");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(25);
        \u0275\u0275property("ngIf", ctx.isAdminRole());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.form.controls.confirmPassword.touched && ctx.passwordMismatch());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.adminCodeInvalid());
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading() || ctx.form.invalid || ctx.passwordMismatch() || ctx.adminCodeInvalid());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading() ? "Creating Account..." : "Create Account", " ");
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, NgIf, RouterLink, SpinnerComponent], styles: ["\n\n.auth-fade[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_authFade 0.5s ease;\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cardRise 0.45s ease;\n}\n@keyframes _ngcontent-%COMP%_authFade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_cardRise {\n  from {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=register.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src\\app\\features\\auth\\register\\register.component.ts", lineNumber: 128 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-MHLLPM2W.js.map
