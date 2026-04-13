import {
  OrderService
} from "./chunk-5FF6D3WJ.js";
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
  CartService
} from "./chunk-D7AGTLUP.js";
import {
  SpinnerComponent
} from "./chunk-ZLHFQNFJ.js";
import {
  ToastService
} from "./chunk-QVQDUOEA.js";
import {
  Router
} from "./chunk-TGXXXPBY.js";
import "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  CurrencyPipe,
  NgForOf,
  NgIf,
  computed,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-77J3KPA2.js";

// src/app/features/orders/checkout/checkout.component.ts
function CheckoutComponent_div_7_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 33);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r3.product.title, " \xD7 ", item_r3.quantity, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, item_r3.product.price * item_r3.quantity));
  }
}
function CheckoutComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "form", 7);
    \u0275\u0275listener("ngSubmit", function CheckoutComponent_div_7_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.placeOrder());
    });
    \u0275\u0275elementStart(2, "h2", 8);
    \u0275\u0275text(3, "Shipping Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9);
    \u0275\u0275element(5, "input", 10)(6, "input", 11)(7, "input", 12)(8, "input", 13)(9, "input", 14)(10, "input", 15)(11, "input", 16)(12, "input", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div")(14, "label", 18);
    \u0275\u0275text(15, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 19)(17, "option", 20);
    \u0275\u0275text(18, "Cash on Delivery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 21);
    \u0275\u0275text(20, "Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 22);
    \u0275\u0275text(22, "UPI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 23);
    \u0275\u0275text(24, "Net Banking");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "button", 24);
    \u0275\u0275text(26, " Place Order ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "aside", 25)(28, "h2", 26);
    \u0275\u0275text(29, "Order Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 27);
    \u0275\u0275template(31, CheckoutComponent_div_7_div_31_Template, 6, 5, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 29)(33, "span");
    \u0275\u0275text(34, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 30);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "currency");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(24);
    \u0275\u0275property("disabled", ctx_r1.form.invalid || ctx_r1.cartService.cart().items.length === 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.cartService.cart().items);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 4, ctx_r1.total()));
  }
}
var CheckoutComponent = class _CheckoutComponent {
  constructor(formBuilder, cartService, orderService, toastService, router) {
    this.formBuilder = formBuilder;
    this.cartService = cartService;
    this.orderService = orderService;
    this.toastService = toastService;
    this.router = router;
    this.loading = signal(false);
    this.total = computed(() => this.cartService.cart().totalPrice || 0);
    this.form = this.formBuilder.group({
      fullName: ["", [Validators.required]],
      addressLine1: ["", [Validators.required]],
      addressLine2: [""],
      city: ["", [Validators.required]],
      state: ["", [Validators.required]],
      postalCode: ["", [Validators.required]],
      country: ["", [Validators.required]],
      phone: ["", [Validators.required]],
      paymentMethod: ["cod", [Validators.required]]
    });
  }
  /**
   * Loads cart before checkout screen renders.
   * @returns void
   */
  ngOnInit() {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load checkout cart.", "error");
      }
    });
  }
  /**
   * Creates order from form and cart then redirects to my orders.
   * @returns void
   */
  placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.getRawValue();
    this.loading.set(true);
    this.orderService.createOrder({
      shippingAddress: {
        fullName: values.fullName,
        addressLine1: values.addressLine1,
        addressLine2: values.addressLine2 || "",
        city: values.city,
        state: values.state,
        postalCode: values.postalCode,
        country: values.country,
        phone: values.phone
      },
      paymentMethod: values.paymentMethod
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.toastService.show("Order placed successfully.", "success");
        this.router.navigate(["/my-orders"]);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Unable to place order.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function CheckoutComponent_Factory(t) {
      return new (t || _CheckoutComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckoutComponent, selectors: [["app-checkout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 2, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-blue-600", "via-purple-600", "to-pink-600", "p-8", "text-white", "shadow-lg"], [1, "text-4xl", "font-bold"], [1, "text-blue-100"], [3, "show"], ["class", "grid gap-8 lg:grid-cols-3", 4, "ngIf"], [1, "grid", "gap-8", "lg:grid-cols-3"], [1, "lg:col-span-2", "space-y-5", "rounded-xl", "bg-white", "p-6", "shadow-lg", 3, "ngSubmit", "formGroup"], [1, "text-xl", "font-bold", "text-gray-900"], [1, "grid", "gap-4", "md:grid-cols-2"], ["placeholder", "Full Name", "formControlName", "fullName", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["placeholder", "Phone", "formControlName", "phone", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["placeholder", "Address Line 1", "formControlName", "addressLine1", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none", "md:col-span-2"], ["placeholder", "Address Line 2", "formControlName", "addressLine2", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none", "md:col-span-2"], ["placeholder", "City", "formControlName", "city", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["placeholder", "State", "formControlName", "state", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["placeholder", "Postal Code", "formControlName", "postalCode", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["placeholder", "Country", "formControlName", "country", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], [1, "mb-2", "block", "text-sm", "font-semibold", "text-gray-700"], ["formControlName", "paymentMethod", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none"], ["value", "cod"], ["value", "card"], ["value", "upi"], ["value", "netbanking"], [1, "w-full", "rounded-lg", "bg-gradient-to-r", "from-blue-600", "to-purple-600", "px-5", "py-3", "font-bold", "text-white", "shadow-md", "transition", "hover:scale-[1.01]", "hover:shadow-lg", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "disabled"], [1, "h-fit", "rounded-xl", "bg-white", "p-6", "shadow-lg"], [1, "mb-4", "text-xl", "font-bold", "text-gray-900"], [1, "space-y-3", "text-sm"], ["class", "flex justify-between gap-3 border-b border-gray-100 pb-2", 4, "ngFor", "ngForOf"], [1, "mt-4", "flex", "justify-between", "border-t", "pt-3", "text-lg", "font-bold"], [1, "text-blue-600"], [1, "flex", "justify-between", "gap-3", "border-b", "border-gray-100", "pb-2"], [1, "text-gray-700"], [1, "font-semibold", "text-gray-900"]], template: function CheckoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Checkout");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Complete your order securely");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(6, "app-spinner", 4);
        \u0275\u0275template(7, CheckoutComponent_div_7_Template, 38, 6, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckoutComponent, { className: "CheckoutComponent", filePath: "src\\app\\features\\orders\\checkout\\checkout.component.ts", lineNumber: 70 });
})();
export {
  CheckoutComponent
};
//# sourceMappingURL=chunk-MLXDJBCV.js.map
