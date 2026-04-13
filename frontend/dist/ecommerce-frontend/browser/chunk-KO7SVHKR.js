import {
  ProductService
} from "./chunk-GJK2Y7X2.js";
import {
  OrderService
} from "./chunk-5FF6D3WJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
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
  ToastService,
  environment
} from "./chunk-QVQDUOEA.js";
import {
  ActivatedRoute,
  Router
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-77J3KPA2.js";

// src/app/features/admin/orders/admin-orders.component.ts
var _c0 = () => ({ standalone: true });
function AdminOrdersComponent_option_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r1 = ctx.$implicit;
    \u0275\u0275property("value", user_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", user_r1.name, " (", user_r1.email, ")");
  }
}
function AdminOrdersComponent_div_36_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r4 = ctx.$implicit;
    \u0275\u0275property("value", product_r4._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", product_r4.title, " (Stock: ", product_r4.stock, ")");
  }
}
function AdminOrdersComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "select", 45);
    \u0275\u0275twoWayListener("ngModelChange", function AdminOrdersComponent_div_36_Template_select_ngModelChange_1_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(item_r3.productId, $event) || (item_r3.productId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "option", 12);
    \u0275\u0275text(3, "Select product");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AdminOrdersComponent_div_36_option_4_Template, 2, 3, "option", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function AdminOrdersComponent_div_36_Template_input_ngModelChange_5_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(item_r3.quantity, $event) || (item_r3.quantity = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 47);
    \u0275\u0275listener("click", function AdminOrdersComponent_div_36_Template_button_click_6_listener() {
      const index_r5 = \u0275\u0275restoreView(_r2).index;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.removeItemRow(index_r5));
    });
    \u0275\u0275text(7, " Remove ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r3.productId);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r5.products());
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r3.quantity);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(7, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r5.createItems.length === 1);
  }
}
function AdminOrdersComponent_span_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1, " Filtered by selected user ");
    \u0275\u0275elementEnd();
  }
}
function AdminOrdersComponent_button_89_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function AdminOrdersComponent_button_89_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.clearUserFilter());
    });
    \u0275\u0275text(1, " Clear User Filter ");
    \u0275\u0275elementEnd();
  }
}
function AdminOrdersComponent_div_91_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 55)(1, "td", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 57);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 58)(7, "span", 59);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 60);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 58)(14, "select", 61);
    \u0275\u0275listener("ngModelChange", function AdminOrdersComponent_div_91_tr_15_Template_select_ngModelChange_14_listener($event) {
      const order_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.updateStatus(order_r9._id, $event));
    });
    \u0275\u0275elementStart(15, "option", 34);
    \u0275\u0275text(16, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 35);
    \u0275\u0275text(18, "Processing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 36);
    \u0275\u0275text(20, "Shipped");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 37);
    \u0275\u0275text(22, "Delivered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 38);
    \u0275\u0275text(24, "Cancelled");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const order_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r9._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 25, order_r9.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-yellow-100", order_r9.status === "pending")("text-yellow-800", order_r9.status === "pending")("bg-blue-100", order_r9.status === "processing")("text-blue-800", order_r9.status === "processing")("bg-purple-100", order_r9.status === "shipped")("text-purple-800", order_r9.status === "shipped")("bg-green-100", order_r9.status === "delivered")("text-green-800", order_r9.status === "delivered")("bg-red-100", order_r9.status === "cancelled")("text-red-800", order_r9.status === "cancelled");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 28, order_r9.status));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 30, order_r9.totalPrice));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", order_r9.status);
  }
}
function AdminOrdersComponent_div_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "table", 51)(2, "thead")(3, "tr", 52)(4, "th", 53);
    \u0275\u0275text(5, "Order ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 53);
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 53);
    \u0275\u0275text(9, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 53);
    \u0275\u0275text(11, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 53);
    \u0275\u0275text(13, "Update");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, AdminOrdersComponent_div_91_tr_15_Template, 25, 32, "tr", 54);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r5.orders());
  }
}
var AdminOrdersComponent = class _AdminOrdersComponent {
  constructor(http, formBuilder, orderService, productService, toastService, route, router) {
    this.http = http;
    this.formBuilder = formBuilder;
    this.orderService = orderService;
    this.productService = productService;
    this.toastService = toastService;
    this.route = route;
    this.router = router;
    this.loading = signal(false);
    this.createLoading = signal(false);
    this.orders = signal([]);
    this.users = signal([]);
    this.products = signal([]);
    this.statusFilter = "";
    this.userIdFilter = "";
    this.createItems = [{ productId: "", quantity: 1 }];
    this.createOrderForm = this.formBuilder.group({
      userId: ["", [Validators.required]],
      paymentMethod: ["cod", [Validators.required]],
      fullName: ["", [Validators.required]],
      addressLine1: ["", [Validators.required]],
      addressLine2: [""],
      city: ["", [Validators.required]],
      state: ["", [Validators.required]],
      postalCode: ["", [Validators.required]],
      country: ["", [Validators.required]],
      phone: ["", [Validators.required]]
    });
  }
  /**
   * Loads orders list for admin panel.
   * @returns void
   */
  ngOnInit() {
    this.userIdFilter = this.route.snapshot.queryParamMap.get("userId") || "";
    this.loadUsers();
    this.loadProducts();
    this.load();
    if (this.userIdFilter) {
      this.createOrderForm.patchValue({ userId: this.userIdFilter });
    }
    this.createOrderForm.controls.userId.valueChanges.subscribe((selectedUserId) => {
      if (!selectedUserId) {
        return;
      }
      const selectedUser = this.users().find((user) => user.id === selectedUserId);
      if (selectedUser) {
        this.createOrderForm.patchValue({ fullName: selectedUser.name });
      }
    });
  }
  loadUsers() {
    this.http.get(`${environment.apiUrl}/admin/users?page=1&limit=200`).subscribe({
      next: (response) => {
        this.users.set(response.users.filter((user) => user.role !== "admin").map((user) => __spreadProps(__spreadValues({}, user), {
          id: user._id || user.id
        })));
      },
      error: () => {
        this.toastService.show("Failed to load users list.", "error");
      }
    });
  }
  loadProducts() {
    this.productService.getAll({ page: 1, limit: 200 }).subscribe({
      next: (response) => {
        this.products.set(response.products);
      },
      error: () => {
        this.toastService.show("Failed to load products list.", "error");
      }
    });
  }
  /**
   * Fetches admin orders using current status filter.
   * @returns void
   */
  load() {
    this.loading.set(true);
    this.orderService.getAllForAdmin(this.statusFilter || void 0, this.userIdFilter || void 0).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.orders.set(response.orders);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load orders.", "error");
      }
    });
  }
  clearUserFilter() {
    this.userIdFilter = "";
    this.router.navigate([], { queryParams: { userId: null }, queryParamsHandling: "merge" });
    this.load();
  }
  addItemRow() {
    this.createItems = [...this.createItems, { productId: "", quantity: 1 }];
  }
  removeItemRow(index) {
    if (this.createItems.length === 1) {
      return;
    }
    this.createItems = this.createItems.filter((_, itemIndex) => itemIndex !== index);
  }
  createOrder() {
    if (this.createOrderForm.invalid) {
      this.createOrderForm.markAllAsTouched();
      this.toastService.show("Please complete required order fields.", "error");
      return;
    }
    const items = this.createItems.map((item) => ({
      productId: item.productId,
      quantity: Number(item.quantity)
    })).filter((item) => item.productId && Number.isInteger(item.quantity) && item.quantity > 0);
    if (items.length === 0 || items.length !== this.createItems.length) {
      this.toastService.show("Please select valid products and quantities.", "error");
      return;
    }
    const payload = this.createOrderForm.getRawValue();
    this.createLoading.set(true);
    this.orderService.createForUser({
      userId: payload.userId,
      items,
      shippingAddress: {
        fullName: payload.fullName,
        addressLine1: payload.addressLine1,
        addressLine2: payload.addressLine2 || "",
        city: payload.city,
        state: payload.state,
        postalCode: payload.postalCode,
        country: payload.country,
        phone: payload.phone
      },
      paymentMethod: payload.paymentMethod
    }).subscribe({
      next: () => {
        this.createLoading.set(false);
        this.toastService.show("Order created successfully.", "success");
        this.createItems = [{ productId: "", quantity: 1 }];
        this.createOrderForm.patchValue({ addressLine2: "" });
        this.load();
      },
      error: (error) => {
        this.createLoading.set(false);
        this.toastService.show(error?.error?.message || "Failed to create order.", "error");
      }
    });
  }
  /**
   * Updates status for selected order.
   * @param orderId - Order MongoDB ID.
   * @param status - New order status.
   * @returns void
   */
  updateStatus(orderId, status) {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: () => {
        this.toastService.show("Order status updated.", "success");
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Status update failed.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function AdminOrdersComponent_Factory(t) {
      return new (t || _AdminOrdersComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminOrdersComponent, selectors: [["app-admin-orders"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 92, vars: 10, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-orange-600", "via-amber-600", "to-yellow-500", "p-8", "text-white", "shadow-lg"], [1, "text-3xl", "font-bold"], [1, "text-amber-100"], [1, "rounded-xl", "bg-white", "p-6", "shadow-lg"], [1, "mb-5", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "text-xl", "font-bold", "text-gray-900"], [1, "rounded-lg", "bg-amber-100", "px-3", "py-2", "text-sm", "font-semibold", "text-amber-800", "transition", "hover:bg-amber-200", 3, "click"], [1, "space-y-4", 3, "ngSubmit", "formGroup"], [1, "grid", "gap-4", "md:grid-cols-2"], [1, "mb-1", "block", "text-sm", "font-semibold", "text-gray-700"], ["formControlName", "userId", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "paymentMethod", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["value", "cod"], ["value", "card"], ["value", "upi"], ["value", "netbanking"], [1, "space-y-2", "rounded-lg", "border", "border-gray-200", "p-4"], [1, "text-sm", "font-bold", "text-gray-800"], ["class", "grid gap-3 md:grid-cols-[1fr_120px_auto]", 4, "ngFor", "ngForOf"], ["formControlName", "fullName", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "phone", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "addressLine1", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "addressLine2", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "city", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "state", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "postalCode", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["formControlName", "country", 1, "w-full", "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none"], ["type", "submit", 1, "rounded-lg", "bg-emerald-600", "px-4", "py-2", "font-semibold", "text-white", "transition", "hover:bg-emerald-700", "disabled:cursor-not-allowed", "disabled:opacity-60", 3, "disabled"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-xl", "bg-white", "p-4", "shadow"], [1, "text-sm", "font-semibold", "text-gray-700"], [1, "rounded-lg", "border-2", "border-gray-200", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none", 3, "ngModelChange", "change", "ngModel"], ["value", "pending"], ["value", "processing"], ["value", "shipped"], ["value", "delivered"], ["value", "cancelled"], ["class", "rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700", 4, "ngIf"], ["class", "rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-200", 3, "click", 4, "ngIf"], [3, "show"], ["class", "overflow-x-auto rounded-xl bg-white p-5 shadow-lg", 4, "ngIf"], [3, "value"], [1, "grid", "gap-3", "md:grid-cols-[1fr_120px_auto]"], [1, "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["type", "number", "min", "1", 1, "rounded-lg", "border", "border-gray-300", "px-3", "py-2", "focus:border-amber-500", "focus:outline-none", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["type", "button", 1, "rounded-lg", "bg-red-50", "px-3", "py-2", "text-red-700", "transition", "hover:bg-red-100", 3, "click", "disabled"], [1, "rounded-full", "bg-indigo-100", "px-3", "py-1", "text-xs", "font-semibold", "text-indigo-700"], [1, "rounded-lg", "bg-gray-100", "px-3", "py-2", "text-sm", "text-gray-700", "transition", "hover:bg-gray-200", 3, "click"], [1, "overflow-x-auto", "rounded-xl", "bg-white", "p-5", "shadow-lg"], [1, "w-full", "text-sm"], [1, "border-b-2", "border-gray-200", "bg-gray-50", "text-left"], [1, "px-3", "py-3", "font-semibold", "text-gray-700"], ["class", "border-b border-gray-100 hover:bg-gray-50", 4, "ngFor", "ngForOf"], [1, "border-b", "border-gray-100", "hover:bg-gray-50"], [1, "px-3", "py-3", "font-mono", "text-xs", "text-gray-900"], [1, "px-3", "py-3", "text-gray-600"], [1, "px-3", "py-3"], [1, "rounded-full", "px-2", "py-1", "text-xs", "font-semibold"], [1, "px-3", "py-3", "font-semibold", "text-gray-900"], [1, "rounded-lg", "border", "border-gray-300", "px-2", "py-1.5", "focus:border-amber-500", "focus:outline-none", 3, "ngModelChange", "ngModel"]], template: function AdminOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Orders Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Track and update all customer orders");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "h2", 6);
        \u0275\u0275text(9, "Create Order For User");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "button", 7);
        \u0275\u0275listener("click", function AdminOrdersComponent_Template_button_click_10_listener() {
          return ctx.addItemRow();
        });
        \u0275\u0275text(11, " + Add Item ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "form", 8);
        \u0275\u0275listener("ngSubmit", function AdminOrdersComponent_Template_form_ngSubmit_12_listener() {
          return ctx.createOrder();
        });
        \u0275\u0275elementStart(13, "div", 9)(14, "div")(15, "label", 10);
        \u0275\u0275text(16, "User");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "select", 11)(18, "option", 12);
        \u0275\u0275text(19, "Select user");
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, AdminOrdersComponent_option_20_Template, 2, 3, "option", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "div")(22, "label", 10);
        \u0275\u0275text(23, "Payment Method");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "select", 14)(25, "option", 15);
        \u0275\u0275text(26, "Cash on Delivery");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "option", 16);
        \u0275\u0275text(28, "Card");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "option", 17);
        \u0275\u0275text(30, "UPI");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "option", 18);
        \u0275\u0275text(32, "Net Banking");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(33, "div", 19)(34, "h3", 20);
        \u0275\u0275text(35, "Order Items");
        \u0275\u0275elementEnd();
        \u0275\u0275template(36, AdminOrdersComponent_div_36_Template, 8, 8, "div", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 9)(38, "div")(39, "label", 10);
        \u0275\u0275text(40, "Full Name");
        \u0275\u0275elementEnd();
        \u0275\u0275element(41, "input", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "div")(43, "label", 10);
        \u0275\u0275text(44, "Phone");
        \u0275\u0275elementEnd();
        \u0275\u0275element(45, "input", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "div")(47, "label", 10);
        \u0275\u0275text(48, "Address Line 1");
        \u0275\u0275elementEnd();
        \u0275\u0275element(49, "input", 24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div")(51, "label", 10);
        \u0275\u0275text(52, "Address Line 2");
        \u0275\u0275elementEnd();
        \u0275\u0275element(53, "input", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div")(55, "label", 10);
        \u0275\u0275text(56, "City");
        \u0275\u0275elementEnd();
        \u0275\u0275element(57, "input", 26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "div")(59, "label", 10);
        \u0275\u0275text(60, "State");
        \u0275\u0275elementEnd();
        \u0275\u0275element(61, "input", 27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(62, "div")(63, "label", 10);
        \u0275\u0275text(64, "Postal Code");
        \u0275\u0275elementEnd();
        \u0275\u0275element(65, "input", 28);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "div")(67, "label", 10);
        \u0275\u0275text(68, "Country");
        \u0275\u0275elementEnd();
        \u0275\u0275element(69, "input", 29);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(70, "button", 30);
        \u0275\u0275text(71);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(72, "div", 31)(73, "label", 32);
        \u0275\u0275text(74, "Status Filter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(75, "select", 33);
        \u0275\u0275twoWayListener("ngModelChange", function AdminOrdersComponent_Template_select_ngModelChange_75_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
          return $event;
        });
        \u0275\u0275listener("change", function AdminOrdersComponent_Template_select_change_75_listener() {
          return ctx.load();
        });
        \u0275\u0275elementStart(76, "option", 12);
        \u0275\u0275text(77, "All");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(78, "option", 34);
        \u0275\u0275text(79, "Pending");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(80, "option", 35);
        \u0275\u0275text(81, "Processing");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(82, "option", 36);
        \u0275\u0275text(83, "Shipped");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(84, "option", 37);
        \u0275\u0275text(85, "Delivered");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(86, "option", 38);
        \u0275\u0275text(87, "Cancelled");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(88, AdminOrdersComponent_span_88_Template, 2, 0, "span", 39)(89, AdminOrdersComponent_button_89_Template, 2, 0, "button", 40);
        \u0275\u0275elementEnd();
        \u0275\u0275element(90, "app-spinner", 41);
        \u0275\u0275template(91, AdminOrdersComponent_div_91_Template, 16, 1, "div", 42);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275property("formGroup", ctx.createOrderForm);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngForOf", ctx.users());
        \u0275\u0275advance(16);
        \u0275\u0275property("ngForOf", ctx.createItems);
        \u0275\u0275advance(34);
        \u0275\u0275property("disabled", ctx.createLoading());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.createLoading() ? "Creating..." : "Create Order", " ");
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
        \u0275\u0275advance(13);
        \u0275\u0275property("ngIf", ctx.userIdFilter);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.userIdFilter);
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, CurrencyPipe, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, NgModel, ReactiveFormsModule, FormGroupDirective, FormControlName, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminOrdersComponent, { className: "AdminOrdersComponent", filePath: "src\\app\\features\\admin\\orders\\admin-orders.component.ts", lineNumber: 208 });
})();
export {
  AdminOrdersComponent
};
//# sourceMappingURL=chunk-KO7SVHKR.js.map
