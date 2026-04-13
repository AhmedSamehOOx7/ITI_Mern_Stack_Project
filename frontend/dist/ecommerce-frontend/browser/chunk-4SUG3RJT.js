import {
  PaginationComponent
} from "./chunk-MZIY7RHT.js";
import {
  CategoryService
} from "./chunk-TBUDYLHP.js";
import {
  ProductService
} from "./chunk-GJK2Y7X2.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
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
  RouterLink
} from "./chunk-TGXXXPBY.js";
import "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  CurrencyPipe,
  EventEmitter,
  NgForOf,
  NgIf,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-77J3KPA2.js";

// src/app/shared/pipes/truncate.pipe.ts
var TruncatePipe = class _TruncatePipe {
  /**
   * Truncates long text and appends ellipsis.
   * @param value - Input string.
   * @param limit - Maximum string length.
   * @returns Truncated string.
   */
  transform(value, limit = 60) {
    if (!value) {
      return "";
    }
    if (value.length <= limit) {
      return value;
    }
    return `${value.slice(0, limit)}...`;
  }
  static {
    this.\u0275fac = function TruncatePipe_Factory(t) {
      return new (t || _TruncatePipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "truncate", type: _TruncatePipe, pure: true, standalone: true });
  }
};

// src/app/shared/components/product-card/product-card.component.ts
var _c0 = (a0) => ["/products", a0];
var ProductCardComponent = class _ProductCardComponent {
  constructor() {
    this.addToCart = new EventEmitter();
    this.fallbackImage = "https://placehold.co/600x400?text=Product";
  }
  static {
    this.\u0275fac = function ProductCardComponent_Factory(t) {
      return new (t || _ProductCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductCardComponent, selectors: [["app-product-card"]], inputs: { product: "product" }, outputs: { addToCart: "addToCart" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 16, consts: [[1, "bg-white", "rounded-lg", "shadow", "hover:shadow-md", "transition", "p-4", "flex", "flex-col", "gap-3"], [1, "w-full", "h-44", "object-cover", "rounded", 3, "src", "alt"], [1, "font-semibold", "text-lg", "text-gray-800"], [1, "text-gray-600", "text-sm"], [1, "flex", "justify-between", "items-center"], [1, "text-accent", "font-bold"], [1, "text-yellow-500", "text-sm"], [1, "flex", "gap-2", "mt-auto"], [1, "flex-1", "text-center", "border", "border-gray-300", "rounded", "px-3", "py-2", 3, "routerLink"], [1, "flex-1", "bg-accent", "text-white", "rounded", "px-3", "py-2", "disabled:opacity-60", 3, "click", "disabled"]], template: function ProductCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "article", 0);
        \u0275\u0275element(1, "img", 1);
        \u0275\u0275elementStart(2, "h3", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275pipe(6, "truncate");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 4)(8, "span", 5);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "currency");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span", 6);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 7)(14, "a", 8);
        \u0275\u0275text(15, " Details ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "button", 9);
        \u0275\u0275listener("click", function ProductCardComponent_Template_button_click_16_listener() {
          return ctx.addToCart.emit(ctx.product);
        });
        \u0275\u0275text(17);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("src", ctx.product.images[0] || ctx.fallbackImage, \u0275\u0275sanitizeUrl)("alt", ctx.product.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.product.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 9, ctx.product.description, 90));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 12, ctx.product.price));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("\u2605 ", ctx.product.averageRating || 0, "");
        \u0275\u0275advance(2);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(14, _c0, ctx.product._id));
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.product.stock === 0);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.product.stock === 0 ? "Out of stock" : "Add to cart", " ");
      }
    }, dependencies: [CurrencyPipe, RouterLink, TruncatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductCardComponent, { className: "ProductCardComponent", filePath: "src\\app\\shared\\components\\product-card\\product-card.component.ts", lineNumber: 39 });
})();

// src/app/shared/components/product-slider/product-slider.component.ts
var _c02 = ["track"];
var _c1 = (a0) => ["/products", a0];
function ProductSliderComponent_section_0_article_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 10)(1, "a", 11);
    \u0275\u0275element(2, "img", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "a", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 15)(7, "span", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 17);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 18);
    \u0275\u0275listener("click", function ProductSliderComponent_section_0_article_14_Template_button_click_12_listener() {
      const product_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addToCart.emit(product_r4));
    });
    \u0275\u0275text(13, " Add To Cart ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c1, product_r4._id));
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r4.images[0] || "https://placehold.co/600x400?text=No+Image", \u0275\u0275sanitizeUrl)("alt", product_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c1, product_r4._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", product_r4.title, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, product_r4.price));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" \u2605 ", product_r4.averageRating || 0, " ");
  }
}
function ProductSliderComponent_section_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 3)(2, "div")(3, "h2", 4);
    \u0275\u0275text(4, "Featured Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 5);
    \u0275\u0275text(6, "Swipe or use arrows to explore products");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6)(8, "button", 7);
    \u0275\u0275listener("click", function ProductSliderComponent_section_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.slideLeft());
    });
    \u0275\u0275text(9, " \u25C0 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 7);
    \u0275\u0275listener("click", function ProductSliderComponent_section_0_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.slideRight());
    });
    \u0275\u0275text(11, " \u25B6 ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 8, 0);
    \u0275\u0275listener("mouseenter", function ProductSliderComponent_section_0_Template_div_mouseenter_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pauseAutoSlide());
    })("mouseleave", function ProductSliderComponent_section_0_Template_div_mouseleave_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resumeAutoSlide());
    });
    \u0275\u0275template(14, ProductSliderComponent_section_0_article_14_Template, 14, 13, "article", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275property("ngForOf", ctx_r1.products);
  }
}
var ProductSliderComponent = class _ProductSliderComponent {
  constructor() {
    this.products = [];
    this.addToCart = new EventEmitter();
    this.autoSlideTimer = null;
  }
  ngAfterViewInit() {
    this.startAutoSlide();
  }
  ngOnDestroy() {
    this.stopAutoSlide();
  }
  pauseAutoSlide() {
    this.stopAutoSlide();
  }
  resumeAutoSlide() {
    this.startAutoSlide();
  }
  slideLeft() {
    this.trackRef?.nativeElement.scrollBy({ left: -320, behavior: "smooth" });
  }
  slideRight() {
    this.trackRef?.nativeElement.scrollBy({ left: 320, behavior: "smooth" });
  }
  startAutoSlide() {
    if (this.autoSlideTimer || !this.trackRef?.nativeElement) {
      return;
    }
    this.autoSlideTimer = setInterval(() => {
      const track = this.trackRef?.nativeElement;
      if (!track) {
        return;
      }
      const nextLeft = track.scrollLeft + 320;
      const maxLeft = track.scrollWidth - track.clientWidth;
      if (nextLeft >= maxLeft) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      track.scrollTo({ left: nextLeft, behavior: "smooth" });
    }, 2800);
  }
  stopAutoSlide() {
    if (!this.autoSlideTimer) {
      return;
    }
    clearInterval(this.autoSlideTimer);
    this.autoSlideTimer = null;
  }
  static {
    this.\u0275fac = function ProductSliderComponent_Factory(t) {
      return new (t || _ProductSliderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductSliderComponent, selectors: [["app-product-slider"]], viewQuery: function ProductSliderComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.trackRef = _t.first);
      }
    }, inputs: { products: "products" }, outputs: { addToCart: "addToCart" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["track", ""], ["class", "slider-enter rounded-2xl bg-white p-5 shadow-lg", 4, "ngIf"], [1, "slider-enter", "rounded-2xl", "bg-white", "p-5", "shadow-lg"], [1, "mb-4", "flex", "items-center", "justify-between"], [1, "text-2xl", "font-black", "text-slate-900"], [1, "text-sm", "text-slate-600"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "rounded-xl", "border", "border-slate-300", "px-3", "py-2", "text-slate-700", "transition-all", "duration-200", "hover:-translate-y-0.5", "hover:bg-slate-100", 3, "click"], [1, "flex", "snap-x", "snap-mandatory", "gap-4", "overflow-x-auto", "scroll-smooth", "pb-2", "transition-all", "duration-300", 2, "scrollbar-width", "thin", 3, "mouseenter", "mouseleave"], ["class", "w-[260px] min-w-[260px] snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg", 4, "ngFor", "ngForOf"], [1, "w-[260px]", "min-w-[260px]", "snap-start", "overflow-hidden", "rounded-2xl", "border", "border-slate-200", "bg-slate-50", "transition-all", "duration-300", "hover:-translate-y-1", "hover:shadow-lg"], [1, "block", 3, "routerLink"], [1, "h-40", "w-full", "object-cover", 3, "src", "alt"], [1, "space-y-3", "p-4"], [1, "line-clamp-1", "text-base", "font-bold", "text-slate-900", "hover:text-violet-700", 3, "routerLink"], [1, "flex", "items-center", "justify-between"], [1, "text-lg", "font-black", "text-violet-700"], [1, "rounded-full", "bg-amber-100", "px-2", "py-1", "text-xs", "font-semibold", "text-amber-800"], ["type", "button", 1, "w-full", "rounded-xl", "bg-gradient-to-r", "from-fuchsia-600", "via-violet-600", "to-cyan-600", "px-3", "py-2", "text-sm", "font-semibold", "text-white", "transition", "hover:shadow-md", 3, "click"]], template: function ProductSliderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProductSliderComponent_section_0_Template, 15, 1, "section", 1);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.products.length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, RouterLink], styles: ["\n\n.slider-enter[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_sliderEnter 0.5s ease;\n}\n@keyframes _ngcontent-%COMP%_sliderEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=product-slider.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductSliderComponent, { className: "ProductSliderComponent", filePath: "src\\app\\shared\\components\\product-slider\\product-slider.component.ts", lineNumber: 92 });
})();

// src/app/features/products/list/products-list.component.ts
function ProductsListComponent_app_product_slider_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-product-slider", 22);
    \u0275\u0275listener("addToCart", function ProductsListComponent_app_product_slider_6_Template_app_product_slider_addToCart_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAddToCart($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("products", ctx_r1.products());
  }
}
function ProductsListComponent_option_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("value", item_r3._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.name);
  }
}
function ProductsListComponent_div_36_app_product_card_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-product-card", 26);
    \u0275\u0275listener("addToCart", function ProductsListComponent_div_36_app_product_card_1_Template_app_product_card_addToCart_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onAddToCart($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r5 = ctx.$implicit;
    \u0275\u0275property("product", product_r5);
  }
}
function ProductsListComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275template(1, ProductsListComponent_div_36_app_product_card_1_Template, 1, 1, "app-product-card", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.products());
  }
}
function ProductsListComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 28);
    \u0275\u0275element(2, "path", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "p", 30);
    \u0275\u0275text(4, "No products found. Try adjusting your filters.");
    \u0275\u0275elementEnd()();
  }
}
var ProductsListComponent = class _ProductsListComponent {
  constructor(productService, categoryService, cartService, toastService) {
    this.productService = productService;
    this.categoryService = categoryService;
    this.cartService = cartService;
    this.toastService = toastService;
    this.loading = signal(false);
    this.products = signal([]);
    this.categories = signal([]);
    this.page = signal(1);
    this.totalPages = signal(1);
    this.search = "";
    this.category = "";
    this.sort = "newest";
  }
  /**
   * Loads categories and initial product page.
   * @returns void
   */
  ngOnInit() {
    this.loadCategories();
    this.loadProducts(1);
  }
  /**
   * Fetches category options for filter dropdown.
   * @returns void
   */
  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories.set(response.categories);
      }
    });
  }
  /**
   * Fetches product list with current filter state.
   * @param page - Pagination page number.
   * @returns void
   */
  loadProducts(page) {
    this.loading.set(true);
    this.productService.getAll({
      page,
      limit: 8,
      search: this.search,
      category: this.category,
      sort: this.sort
    }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.products.set(response.products);
        this.page.set(response.pagination.page);
        this.totalPages.set(response.pagination.totalPages || 1);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load products.", "error");
      }
    });
  }
  /**
   * Adds selected product to cart.
   * @param product - Product card payload.
   * @returns void
   */
  onAddToCart(product) {
    this.cartService.addItem(product._id, 1).subscribe({
      next: () => {
        this.toastService.show("Added to cart.", "success");
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Failed to add to cart.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function ProductsListComponent_Factory(t) {
      return new (t || _ProductsListComponent)(\u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CategoryService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductsListComponent, selectors: [["app-products-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 39, vars: 10, consts: [[1, "page-enter", "space-y-6"], [1, "bg-gradient-to-r", "from-blue-600", "via-purple-600", "to-pink-600", "rounded-xl", "shadow-lg", "p-8", "text-white"], [1, "text-4xl", "font-bold", "mb-2"], [1, "text-blue-100"], [3, "products", "addToCart", 4, "ngIf"], [1, "bg-white", "rounded-xl", "shadow-md", "p-6", "backdrop-blur-md"], [1, "grid", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4"], [1, "block", "text-sm", "font-semibold", "text-gray-700", "mb-2"], ["type", "text", "placeholder", "Search products...", 1, "w-full", "border-2", "border-gray-200", "rounded-lg", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none", "transition", 3, "ngModelChange", "keyup.enter", "ngModel"], [1, "w-full", "border-2", "border-gray-200", "rounded-lg", "px-4", "py-3", "focus:border-blue-500", "focus:outline-none", "transition", 3, "ngModelChange", "change", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["value", "newest"], ["value", "price_asc"], ["value", "price_desc"], ["value", "top_rated"], [1, "flex", "items-end"], [1, "w-full", "bg-gradient-to-r", "from-blue-600", "to-purple-600", "text-white", "font-semibold", "rounded-lg", "px-6", "py-3", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", 3, "click"], [3, "show"], ["class", "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", 4, "ngIf"], ["class", "text-center py-12", 4, "ngIf"], [3, "pageChange", "currentPage", "totalPages"], [3, "addToCart", "products"], [3, "value"], [1, "grid", "sm:grid-cols-2", "lg:grid-cols-4", "gap-6"], [3, "product", "addToCart", 4, "ngFor", "ngForOf"], [3, "addToCart", "product"], [1, "text-center", "py-12"], ["fill", "none", "stroke", "currentColor", "viewBox", "0 0 24 24", 1, "mx-auto", "h-16", "w-16", "text-gray-400", "mb-4"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"], [1, "text-lg", "text-gray-600"]], template: function ProductsListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Our Products");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Discover our premium collection of curated items");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, ProductsListComponent_app_product_slider_6_Template, 1, 1, "app-product-slider", 4);
        \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div")(10, "label", 7);
        \u0275\u0275text(11, "Search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function ProductsListComponent_Template_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275listener("keyup.enter", function ProductsListComponent_Template_input_keyup_enter_12_listener() {
          return ctx.loadProducts(1);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div")(14, "label", 7);
        \u0275\u0275text(15, "Category");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "select", 9);
        \u0275\u0275twoWayListener("ngModelChange", function ProductsListComponent_Template_select_ngModelChange_16_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.category, $event) || (ctx.category = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductsListComponent_Template_select_change_16_listener() {
          return ctx.loadProducts(1);
        });
        \u0275\u0275elementStart(17, "option", 10);
        \u0275\u0275text(18, "All Categories");
        \u0275\u0275elementEnd();
        \u0275\u0275template(19, ProductsListComponent_option_19_Template, 2, 2, "option", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div")(21, "label", 7);
        \u0275\u0275text(22, "Sort By");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "select", 9);
        \u0275\u0275twoWayListener("ngModelChange", function ProductsListComponent_Template_select_ngModelChange_23_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sort, $event) || (ctx.sort = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductsListComponent_Template_select_change_23_listener() {
          return ctx.loadProducts(1);
        });
        \u0275\u0275elementStart(24, "option", 12);
        \u0275\u0275text(25, "Newest");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "option", 13);
        \u0275\u0275text(27, "Price: Low to High");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "option", 14);
        \u0275\u0275text(29, "Price: High to Low");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "option", 15);
        \u0275\u0275text(31, "Top Rated");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "div", 16)(33, "button", 17);
        \u0275\u0275listener("click", function ProductsListComponent_Template_button_click_33_listener() {
          return ctx.loadProducts(1);
        });
        \u0275\u0275text(34, " Apply Filters ");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275element(35, "app-spinner", 18);
        \u0275\u0275template(36, ProductsListComponent_div_36_Template, 2, 1, "div", 19)(37, ProductsListComponent_div_37_Template, 5, 0, "div", 20);
        \u0275\u0275elementStart(38, "app-pagination", 21);
        \u0275\u0275listener("pageChange", function ProductsListComponent_Template_app_pagination_pageChange_38_listener($event) {
          return ctx.loadProducts($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.products().length > 0);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.category);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.categories());
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.sort);
        \u0275\u0275advance(12);
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.products().length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.products().length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("currentPage", ctx.page())("totalPages", ctx.totalPages());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, ProductCardComponent, ProductSliderComponent, SpinnerComponent, PaginationComponent], styles: ["\n\n.page-enter[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pageEnter 0.5s ease;\n}\n@keyframes _ngcontent-%COMP%_pageEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=products-list.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductsListComponent, { className: "ProductsListComponent", filePath: "src\\app\\features\\products\\list\\products-list.component.ts", lineNumber: 112 });
})();
export {
  ProductsListComponent
};
//# sourceMappingURL=chunk-4SUG3RJT.js.map
