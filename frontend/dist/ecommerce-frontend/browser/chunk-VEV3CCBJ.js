import {
  OrderService
} from "./chunk-5FF6D3WJ.js";
import {
  SpinnerComponent
} from "./chunk-ZLHFQNFJ.js";
import {
  ToastService
} from "./chunk-QVQDUOEA.js";
import "./chunk-OQ22JTSM.js";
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
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-77J3KPA2.js";

// src/app/features/orders/my-orders/my-orders.component.ts
function MyOrdersComponent_div_7_article_1_li_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r1.product.title, " \xD7 ", item_r1.quantity, "");
  }
}
function MyOrdersComponent_div_7_article_1_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function MyOrdersComponent_div_7_article_1_button_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const order_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.cancel(order_r3._id));
    });
    \u0275\u0275text(1, " Cancel Order ");
    \u0275\u0275elementEnd();
  }
}
function MyOrdersComponent_div_7_article_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 9)(1, "div", 10)(2, "p", 11)(3, "span", 12);
    \u0275\u0275text(4, "Order ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 11)(7, "span", 12);
    \u0275\u0275text(8, "Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 13)(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 15);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "ul", 16);
    \u0275\u0275template(19, MyOrdersComponent_div_7_article_1_li_19_Template, 2, 2, "li", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, MyOrdersComponent_div_7_article_1_button_20_Template, 2, 0, "button", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r3 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", order_r3._id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 26, order_r3.createdAt, "medium"), "");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-yellow-100", order_r3.status === "pending")("text-yellow-800", order_r3.status === "pending")("bg-blue-100", order_r3.status === "processing")("text-blue-800", order_r3.status === "processing")("bg-purple-100", order_r3.status === "shipped")("text-purple-800", order_r3.status === "shipped")("bg-green-100", order_r3.status === "delivered")("text-green-800", order_r3.status === "delivered")("bg-red-100", order_r3.status === "cancelled")("text-red-800", order_r3.status === "cancelled");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 29, order_r3.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 31, order_r3.totalPrice));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", order_r3.items);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", order_r3.status === "pending");
  }
}
function MyOrdersComponent_div_7_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "p", 21);
    \u0275\u0275text(2, "You have no orders yet.");
    \u0275\u0275elementEnd()();
  }
}
function MyOrdersComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, MyOrdersComponent_div_7_article_1_Template, 21, 33, "article", 7)(2, MyOrdersComponent_div_7_div_2_Template, 3, 0, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.orders());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.orders().length === 0);
  }
}
var MyOrdersComponent = class _MyOrdersComponent {
  constructor(orderService, toastService) {
    this.orderService = orderService;
    this.toastService = toastService;
    this.loading = signal(false);
    this.orders = signal([]);
  }
  /**
   * Loads current user's orders.
   * @returns void
   */
  ngOnInit() {
    this.fetchOrders();
  }
  /**
   * Calls API to fetch all user orders.
   * @returns void
   */
  fetchOrders() {
    this.loading.set(true);
    this.orderService.getMyOrders().subscribe({
      next: (response) => {
        this.loading.set(false);
        this.orders.set(response.orders);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Unable to load orders.", "error");
      }
    });
  }
  /**
   * Cancels pending order and refreshes order list.
   * @param orderId - Order MongoDB ID.
   * @returns void
   */
  cancel(orderId) {
    this.orderService.cancelOrder(orderId).subscribe({
      next: () => {
        this.toastService.show("Order cancelled.", "success");
        this.fetchOrders();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Unable to cancel order.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function MyOrdersComponent_Factory(t) {
      return new (t || _MyOrdersComponent)(\u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MyOrdersComponent, selectors: [["app-my-orders"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 2, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-indigo-600", "via-violet-600", "to-fuchsia-600", "p-8", "text-white", "shadow-lg"], [1, "text-4xl", "font-bold"], [1, "text-indigo-100"], [3, "show"], ["class", "space-y-4", 4, "ngIf"], [1, "space-y-4"], ["class", "rounded-xl bg-white p-6 shadow-md transition hover:shadow-lg", 4, "ngFor", "ngForOf"], ["class", "rounded-xl bg-white p-10 text-center shadow", 4, "ngIf"], [1, "rounded-xl", "bg-white", "p-6", "shadow-md", "transition", "hover:shadow-lg"], [1, "mb-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-sm", "text-gray-600"], [1, "font-semibold", "text-gray-900"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-semibold"], [1, "text-xl", "font-bold", "text-blue-600"], [1, "list-inside", "list-disc", "space-y-1", "text-sm", "text-gray-700"], [4, "ngFor", "ngForOf"], ["class", "mt-4 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-100", 3, "click", 4, "ngIf"], [1, "mt-4", "rounded-lg", "bg-red-50", "px-4", "py-2", "font-semibold", "text-red-700", "transition", "hover:bg-red-100", 3, "click"], [1, "rounded-xl", "bg-white", "p-10", "text-center", "shadow"], [1, "text-lg", "text-gray-600"]], template: function MyOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "My Orders");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Track your purchases and order status");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(6, "app-spinner", 4);
        \u0275\u0275template(7, MyOrdersComponent_div_7_Template, 3, 2, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, CurrencyPipe, DatePipe, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MyOrdersComponent, { className: "MyOrdersComponent", filePath: "src\\app\\features\\orders\\my-orders\\my-orders.component.ts", lineNumber: 66 });
})();
export {
  MyOrdersComponent
};
//# sourceMappingURL=chunk-VEV3CCBJ.js.map
