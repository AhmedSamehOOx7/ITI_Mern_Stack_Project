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
  RouterLink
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
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-77J3KPA2.js";

// src/app/features/cart/cart.component.ts
function CartComponent_div_7_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 23);
    \u0275\u0275element(2, "path", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "p", 25);
    \u0275\u0275text(4, "Your cart is empty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 26);
    \u0275\u0275text(6, " Continue Shopping ");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_div_7_article_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 27)(1, "div", 28)(2, "div", 29);
    \u0275\u0275element(3, "img", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "div", 32)(6, "div")(7, "h3", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 34);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 35);
    \u0275\u0275listener("click", function CartComponent_div_7_article_4_Template_button_click_11_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(item_r2.product._id));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(12, "svg", 36);
    \u0275\u0275element(13, "path", 37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(14, "div", 38)(15, "div", 39)(16, "button", 40);
    \u0275\u0275listener("click", function CartComponent_div_7_article_4_Template_button_click_16_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeQty(item_r2.product._id, item_r2.quantity - 1));
    });
    \u0275\u0275text(17, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 41);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 42);
    \u0275\u0275listener("click", function CartComponent_div_7_article_4_Template_button_click_20_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changeQty(item_r2.product._id, item_r2.quantity + 1));
    });
    \u0275\u0275text(21, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 43)(23, "p", 34);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 44);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "currency");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", item_r2.product.images[0] || ctx_r2.fallbackImage, \u0275\u0275sanitizeUrl)("alt", item_r2.product.title);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r2.product.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("SKU: ", item_r2.product._id.slice(0, 8), "");
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", item_r2.quantity <= 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r2.quantity);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 8, item_r2.product.price));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 10, item_r2.product.price * item_r2.quantity));
  }
}
function CartComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275template(3, CartComponent_div_7_div_3_Template, 7, 0, "div", 9)(4, CartComponent_div_7_article_4_Template, 29, 12, "article", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "aside", 11)(6, "div", 12)(7, "h2", 13);
    \u0275\u0275text(8, "Order Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 14)(10, "div", 15)(11, "span");
    \u0275\u0275text(12, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 15)(17, "span");
    \u0275\u0275text(18, "Shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 16);
    \u0275\u0275text(20, "Free");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 15)(22, "span");
    \u0275\u0275text(23, "Tax (10%)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 17)(28, "span", 18);
    \u0275\u0275text(29, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 19);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "a", 20);
    \u0275\u0275text(34, " Proceed to Checkout ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "a", 21);
    \u0275\u0275text(36, " Continue Shopping ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.cartService.cart().items.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.cartService.cart().items);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 9, ctx_r2.subtotal()));
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 11, ctx_r2.subtotal() * 0.1));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 13, ctx_r2.subtotal() * 1.1));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pointer-events-none", ctx_r2.cartService.cart().items.length === 0)("opacity-50", ctx_r2.cartService.cart().items.length === 0);
  }
}
var CartComponent = class _CartComponent {
  constructor(cartService, toastService) {
    this.cartService = cartService;
    this.toastService = toastService;
    this.loading = signal(false);
    this.fallbackImage = "https://placehold.co/300x300?text=Product";
    this.subtotal = computed(() => this.cartService.cart().totalPrice || 0);
  }
  /**
   * Loads cart data on component init.
   * @returns void
   */
  ngOnInit() {
    this.fetchCart();
  }
  /**
   * Requests latest cart from backend.
   * @returns void
   */
  fetchCart() {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load cart.", "error");
      }
    });
  }
  /**
   * Updates quantity for selected cart product.
   * @param productId - Product MongoDB ID.
   * @param quantity - New quantity value.
   * @returns void
   */
  changeQty(productId, quantity) {
    if (quantity < 1) {
      return;
    }
    this.cartService.updateQty(productId, quantity).subscribe({
      error: (error) => {
        this.toastService.show(error?.error?.message || "Unable to update quantity.", "error");
      }
    });
  }
  /**
   * Removes cart item by product ID.
   * @param productId - Product MongoDB ID.
   * @returns void
   */
  remove(productId) {
    this.cartService.removeItem(productId).subscribe({
      next: () => {
        this.toastService.show("Item removed from cart.", "success");
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Unable to remove item.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function CartComponent_Factory(t) {
      return new (t || _CartComponent)(\u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 4, consts: [[1, "space-y-6"], [1, "bg-gradient-to-r", "from-blue-600", "via-purple-600", "to-pink-600", "rounded-xl", "shadow-lg", "p-8", "text-white"], [1, "text-4xl", "font-bold"], [1, "text-blue-100"], [3, "show"], ["class", "grid lg:grid-cols-3 gap-8", 4, "ngIf"], [1, "grid", "lg:grid-cols-3", "gap-8"], [1, "lg:col-span-2"], [1, "space-y-4"], ["class", "bg-white rounded-xl shadow-lg p-12 text-center", 4, "ngIf"], ["class", "bg-white rounded-xl shadow-md hover:shadow-lg transition p-6", 4, "ngFor", "ngForOf"], [1, "lg:col-span-1"], [1, "bg-white", "rounded-xl", "shadow-lg", "p-6", "sticky", "top-20", "space-y-6"], [1, "text-2xl", "font-bold", "text-gray-900"], [1, "space-y-3", "border-b", "pb-4"], [1, "flex", "justify-between", "text-gray-700"], [1, "text-green-600", "font-semibold"], [1, "flex", "justify-between", "items-center", "text-2xl", "font-bold", "pt-4"], [1, "text-gray-900"], [1, "text-blue-600"], ["routerLink", "/checkout", 1, "block", "w-full", "text-center", "bg-gradient-to-r", "from-blue-600", "to-purple-600", "text-white", "font-bold", "py-3", "rounded-lg", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "disabled:opacity-50"], ["routerLink", "/", 1, "block", "w-full", "text-center", "border-2", "border-blue-600", "text-blue-600", "font-bold", "py-3", "rounded-lg", "hover:bg-blue-50", "transition"], [1, "bg-white", "rounded-xl", "shadow-lg", "p-12", "text-center"], ["fill", "none", "stroke", "currentColor", "viewBox", "0 0 24 24", 1, "mx-auto", "h-16", "w-16", "text-gray-400", "mb-4"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"], [1, "text-gray-600", "text-lg"], ["routerLink", "/", 1, "mt-4", "inline-block", "bg-blue-600", "text-white", "px-6", "py-2", "rounded-lg", "hover:bg-blue-700", "transition"], [1, "bg-white", "rounded-xl", "shadow-md", "hover:shadow-lg", "transition", "p-6"], [1, "flex", "gap-6"], [1, "hidden", "sm:block", "flex-shrink-0"], [1, "h-32", "w-32", "object-cover", "rounded-lg", 3, "src", "alt"], [1, "flex-1"], [1, "flex", "justify-between", "items-start", "mb-2"], [1, "text-lg", "font-bold", "text-gray-900"], [1, "text-gray-600", "text-sm"], [1, "text-red-600", "hover:text-red-800", "hover:bg-red-50", "p-2", "rounded", "transition", 3, "click"], ["fill", "currentColor", "viewBox", "0 0 20 20", 1, "h-5", "w-5"], ["fill-rule", "evenodd", "d", "M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z", "clip-rule", "evenodd"], [1, "grid", "sm:grid-cols-2", "gap-4", "items-end", "mt-4"], [1, "flex", "items-center", "border-2", "border-gray-200", "rounded-lg", "w-fit"], [1, "px-3", "py-2", "text-gray-600", "hover:bg-gray-100", "transition", 3, "click", "disabled"], [1, "px-4", "py-2", "font-semibold"], [1, "px-3", "py-2", "text-gray-600", "hover:bg-gray-100", "transition", 3, "click"], [1, "text-right"], [1, "text-xl", "font-bold", "text-blue-600"]], template: function CartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Shopping Cart");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(6, "app-spinner", 4);
        \u0275\u0275template(7, CartComponent_div_7_Template, 37, 15, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate2("", ctx.cartService.cart().items.length, " item", ctx.cartService.cart().items.length !== 1 ? "s" : "", " in your cart");
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, RouterLink, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src\\app\\features\\cart\\cart.component.ts", lineNumber: 126 });
})();
export {
  CartComponent
};
//# sourceMappingURL=chunk-CDXMBVOB.js.map
