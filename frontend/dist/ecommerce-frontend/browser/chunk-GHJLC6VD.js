import {
  ProductService
} from "./chunk-GJK2Y7X2.js";
import {
  AuthService
} from "./chunk-HK7MY4AJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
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
  ActivatedRoute,
  RouterLink
} from "./chunk-TGXXXPBY.js";
import "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  CurrencyPipe,
  DecimalPipe,
  NgForOf,
  NgIf,
  finalize,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-77J3KPA2.js";

// src/app/features/products/detail/product-detail.component.ts
var _c0 = () => [1, 2, 3, 4, 5];
function ProductDetailComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "app-spinner", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("show", true);
  }
}
function ProductDetailComponent_section_1_img_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 38);
  }
  if (rf & 2) {
    const img_r2 = ctx.$implicit;
    const item_r3 = \u0275\u0275nextContext().ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("src", img_r2 || ctx_r3.fallbackImage, \u0275\u0275sanitizeUrl)("alt", item_r3.title);
  }
}
function ProductDetailComponent_section_1_div_55_article_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 41)(1, "div", 42)(2, "div")(3, "p", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 6);
    \u0275\u0275text(6, "Verified Purchase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 44);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 45);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.getReviewerName(entry_r5.user));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u2605 ", entry_r5.rating, "/5");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r5.review);
  }
}
function ProductDetailComponent_section_1_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ProductDetailComponent_section_1_div_55_article_1_Template, 11, 3, "article", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", item_r3.ratings);
  }
}
function ProductDetailComponent_section_1_ng_template_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275text(1, "No reviews yet. Be the first to review this product!");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailComponent_section_1_form_58_option_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const star_r7 = ctx.$implicit;
    \u0275\u0275property("ngValue", star_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("\u2605 ", star_r7, " Star", star_r7 > 1 ? "s" : "", "");
  }
}
function ProductDetailComponent_section_1_form_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 47);
    \u0275\u0275listener("ngSubmit", function ProductDetailComponent_section_1_form_58_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.submitReview());
    });
    \u0275\u0275elementStart(1, "h3", 48);
    \u0275\u0275text(2, "Write a Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "label", 49);
    \u0275\u0275text(5, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "select", 50)(7, "option", 51);
    \u0275\u0275text(8, "Select rating");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ProductDetailComponent_section_1_form_58_option_9_Template, 2, 3, "option", 52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "label", 49);
    \u0275\u0275text(12, "Your Review");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "textarea", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 54);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r3.reviewForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(5, _c0));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r3.reviewForm.invalid || ctx_r3.submittingReview());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.submittingReview() ? "Submitting..." : "Submit Review", " ");
  }
}
function ProductDetailComponent_section_1_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "p", 45)(2, "a", 56);
    \u0275\u0275text(3, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to write a review ");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailComponent_section_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "div", 6)(2, "a", 7);
    \u0275\u0275text(3, "Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 8);
    \u0275\u0275text(5, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 9)(9, "div", 10)(10, "div", 11);
    \u0275\u0275element(11, "img", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 13);
    \u0275\u0275template(13, ProductDetailComponent_section_1_img_13_Template, 1, 2, "img", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 15)(15, "div")(16, "h1", 16);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 17)(19, "span", 18);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 19);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "p", 20);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 21)(27, "div", 22)(28, "span", 23);
    \u0275\u0275text(29, "Price:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 24);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 22)(34, "span", 23);
    \u0275\u0275text(35, "Stock:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 25)(39, "div", 26)(40, "button", 27);
    \u0275\u0275listener("click", function ProductDetailComponent_section_1_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.decrementQuantity());
    });
    \u0275\u0275text(41, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "input", 28);
    \u0275\u0275listener("input", function ProductDetailComponent_section_1_Template_input_input_42_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r1).ngIf;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onQuantityInput($event, item_r3.stock));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 27);
    \u0275\u0275listener("click", function ProductDetailComponent_section_1_Template_button_click_43_listener() {
      const item_r3 = \u0275\u0275restoreView(_r1).ngIf;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.incrementQuantity(item_r3.stock));
    });
    \u0275\u0275text(44, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "button", 29);
    \u0275\u0275listener("click", function ProductDetailComponent_section_1_Template_button_click_45_listener() {
      const item_r3 = \u0275\u0275restoreView(_r1).ngIf;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addToCart(item_r3));
    });
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 30)(48, "span", 31);
    \u0275\u0275text(49, "Category:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 32);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "div", 33)(53, "h2", 34);
    \u0275\u0275text(54, "Customer Reviews");
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, ProductDetailComponent_section_1_div_55_Template, 2, 1, "div", 35)(56, ProductDetailComponent_section_1_ng_template_56_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(58, ProductDetailComponent_section_1_form_58_Template, 16, 6, "form", 36)(59, ProductDetailComponent_section_1_div_59_Template, 5, 0, "div", 37);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.ngIf;
    const noReviews_r8 = \u0275\u0275reference(57);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(item_r3.title);
    \u0275\u0275advance(4);
    \u0275\u0275property("src", item_r3.images[0] || ctx_r3.fallbackImage, \u0275\u0275sanitizeUrl)("alt", item_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", item_r3.images.slice(0, 3));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r3.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u2605 ", \u0275\u0275pipeBind2(21, 22, item_r3.averageRating, "1.1-1"), " / 5");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("(", item_r3.ratings.length, " reviews)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.description);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 25, item_r3.price));
    \u0275\u0275advance(5);
    \u0275\u0275classMap("text-lg font-semibold " + (item_r3.stock > 0 ? "text-green-600" : "text-red-600"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.stock > 0 ? item_r3.stock + " Available" : "Out of Stock", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r3.quantity <= 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r3.quantity);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.quantity >= item_r3.stock);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", item_r3.stock === 0 || ctx_r3.addingToCart());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.addingToCart() ? "Adding..." : item_r3.stock === 0 ? "Out of Stock" : "Add to Cart", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.getCategoryName(item_r3.category), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", item_r3.ratings.length > 0)("ngIfElse", noReviews_r8);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r3.authService.isLoggedIn());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.authService.isLoggedIn());
  }
}
var ProductDetailComponent = class _ProductDetailComponent {
  constructor(route, productService, cartService, authService, toastService, formBuilder) {
    this.route = route;
    this.productService = productService;
    this.cartService = cartService;
    this.authService = authService;
    this.toastService = toastService;
    this.formBuilder = formBuilder;
    this.loading = signal(false);
    this.addingToCart = signal(false);
    this.submittingReview = signal(false);
    this.product = signal(null);
    this.quantity = 1;
    this.fallbackImage = "https://placehold.co/600x400?text=Product";
    this.reviewForm = this.formBuilder.group({
      rating: [null, [Validators.required]],
      review: ["", [Validators.required, Validators.minLength(3)]]
    });
  }
  /**
   * Loads product details from route ID.
   * @returns void
   */
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const productId = params.get("id");
      if (!productId) {
        return;
      }
      this.quantity = 1;
      this.loadProduct(productId);
    });
  }
  /**
   * Fetches one product by ID and stores it in component state.
   * @param id - Product MongoDB ID.
   * @returns void
   */
  loadProduct(id) {
    this.loading.set(true);
    this.productService.getById(id).pipe(finalize(() => {
      this.loading.set(false);
    })).subscribe({
      next: (response) => {
        this.product.set(response.product);
        this.quantity = response.product.stock > 0 ? 1 : 0;
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Unable to load product.", "error");
      }
    });
  }
  /**
   * Adds current product with selected quantity to cart.
   * @param product - Product object currently viewed.
   * @returns void
   */
  addToCart(product) {
    if (this.addingToCart()) {
      return;
    }
    const safeQuantity = Math.max(1, Math.min(this.quantity, product.stock));
    this.addingToCart.set(true);
    this.cartService.addItem(product._id, safeQuantity).pipe(finalize(() => {
      this.addingToCart.set(false);
    })).subscribe({
      next: () => {
        this.toastService.show("Item added to cart.", "success");
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Failed to add product.", "error");
      }
    });
  }
  /**
   * Submits product review from logged-in user.
   * @returns void
   */
  submitReview() {
    if (!this.product() || this.submittingReview()) {
      return;
    }
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      this.toastService.show("Please select rating and write a review.", "error");
      return;
    }
    const payload = this.reviewForm.getRawValue();
    const rating = Number(payload.rating);
    const reviewText = payload.review?.trim() ?? "";
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || reviewText.length < 3) {
      this.toastService.show("Please provide a valid rating and review.", "error");
      return;
    }
    this.submittingReview.set(true);
    this.productService.addReview(this.product()._id, { rating, review: reviewText }).pipe(finalize(() => {
      this.submittingReview.set(false);
    })).subscribe({
      next: () => {
        this.toastService.show("Review submitted.", "success");
        this.reviewForm.reset({ rating: null, review: "" });
        this.loadProduct(this.product()._id);
      },
      error: (error) => {
        const validationError = error?.error?.errors?.[0]?.message;
        this.toastService.show(validationError || error?.error?.message || "Failed to submit review.", "error");
      }
    });
  }
  /**
   * Maps review user object/string to visible reviewer name.
   * @param user - Review user field from API.
   * @returns Reviewer display name.
   */
  getReviewerName(user) {
    if (!user) {
      return "Customer";
    }
    return typeof user === "string" ? "Customer" : user.name;
  }
  /**
   * Decreases quantity by one and keeps minimum at 1.
   * @returns void
   */
  decrementQuantity() {
    this.quantity = Math.max(1, this.quantity - 1);
  }
  /**
   * Increases quantity by one and keeps it under stock limit.
   * @param stock - Maximum stock available for selected product.
   * @returns void
   */
  incrementQuantity(stock) {
    this.quantity = Math.min(stock, this.quantity + 1);
  }
  /**
   * Updates quantity from input change with safe bounds.
   * @param event - Input change event from quantity field.
   * @param stock - Maximum stock available for selected product.
   * @returns void
   */
  onQuantityInput(event, stock) {
    const target = event.target;
    const parsedValue = Number(target.value);
    const safeValue = Number.isFinite(parsedValue) ? parsedValue : 1;
    this.quantity = Math.max(1, Math.min(safeValue, stock));
  }
  /**
   * Maps category field to display name for string/object payloads.
   * @param category - Category value from product payload.
   * @returns Human-readable category name.
   */
  getCategoryName(category) {
    if (!category) {
      return "Uncategorized";
    }
    return typeof category === "string" ? category : category.name;
  }
  static {
    this.\u0275fac = function ProductDetailComponent_Factory(t) {
      return new (t || _ProductDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(FormBuilder));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDetailComponent, selectors: [["app-product-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 2, consts: [["noReviews", ""], ["class", "flex min-h-[45vh] items-center justify-center", 4, "ngIf"], ["class", "space-y-8", 4, "ngIf"], [1, "flex", "min-h-[45vh]", "items-center", "justify-center"], [3, "show"], [1, "space-y-8"], [1, "text-sm", "text-gray-600"], ["routerLink", "/", 1, "text-blue-600", "hover:underline"], [1, "mx-2"], [1, "grid", "md:grid-cols-2", "gap-8", "bg-white", "rounded-xl", "shadow-lg", "p-8"], [1, "flex", "flex-col", "gap-4"], [1, "bg-gray-100", "rounded-lg", "overflow-hidden", "h-96", "flex", "items-center", "justify-center"], [1, "w-full", "h-full", "object-cover", "hover:scale-105", "transition-transform", "duration-300", 3, "src", "alt"], [1, "flex", "gap-2"], ["class", "h-20 w-20 object-cover rounded-lg cursor-pointer hover:opacity-70 border-2 border-gray-200", 3, "src", "alt", 4, "ngFor", "ngForOf"], [1, "space-y-6"], [1, "text-4xl", "font-bold", "text-gray-900", "mb-2"], [1, "flex", "items-center", "gap-2"], [1, "text-yellow-500", "text-lg", "font-semibold"], [1, "text-gray-600", "text-sm"], [1, "text-gray-600", "text-lg", "leading-relaxed"], [1, "border-t-2", "border-b-2", "border-gray-200", "py-4", "space-y-3"], [1, "flex", "justify-between", "items-center"], [1, "text-gray-700", "font-semibold"], [1, "text-4xl", "font-bold", "text-blue-600"], [1, "flex", "gap-4", "items-center", "bg-gradient-to-r", "from-blue-50", "to-purple-50", "p-4", "rounded-lg"], [1, "flex", "items-center", "border-2", "border-gray-300", "rounded-lg"], [1, "px-4", "py-2", "text-gray-600", "hover:bg-gray-100", "transition", 3, "click", "disabled"], ["type", "number", 1, "w-16", "text-center", "py-2", "border-l-2", "border-r-2", "border-gray-300", "focus:outline-none", 3, "input", "value"], [1, "flex-1", "bg-gradient-to-r", "from-blue-600", "to-purple-600", "text-white", "font-bold", "py-3", "rounded-lg", "hover:shadow-lg", "hover:scale-105", "transition-all", "duration-200", "disabled:opacity-50", "disabled:cursor-not-allowed", 3, "click", "disabled"], [1, "space-y-2"], [1, "text-sm", "font-semibold", "text-gray-700"], [1, "inline-block", "bg-blue-100", "text-blue-800", "px-4", "py-2", "rounded-full", "text-sm", "font-semibold"], [1, "bg-white", "rounded-xl", "shadow-lg", "p-8", "space-y-6"], [1, "text-3xl", "font-bold", "text-gray-900"], ["class", "space-y-4", 4, "ngIf", "ngIfElse"], ["class", "border-t pt-6 space-y-4", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["class", "bg-blue-50 border-l-4 border-blue-600 p-4 rounded", 4, "ngIf"], [1, "h-20", "w-20", "object-cover", "rounded-lg", "cursor-pointer", "hover:opacity-70", "border-2", "border-gray-200", 3, "src", "alt"], [1, "space-y-4"], ["class", "border border-gray-200 rounded-lg p-6 hover:shadow-md transition", 4, "ngFor", "ngForOf"], [1, "border", "border-gray-200", "rounded-lg", "p-6", "hover:shadow-md", "transition"], [1, "flex", "justify-between", "items-start", "mb-2"], [1, "font-semibold", "text-gray-900"], [1, "text-yellow-500", "font-semibold"], [1, "text-gray-700"], [1, "text-center", "text-gray-600", "py-8"], [1, "border-t", "pt-6", "space-y-4", 3, "ngSubmit", "formGroup"], [1, "font-bold", "text-lg", "text-gray-900"], [1, "block", "text-sm", "font-semibold", "text-gray-700", "mb-2"], ["formControlName", "rating", 1, "w-full", "border-2", "border-gray-200", "rounded-lg", "px-4", "py-2", "focus:border-blue-500", "focus:outline-none"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["formControlName", "review", "rows", "4", "placeholder", "Share your experience with this product...", 1, "w-full", "border-2", "border-gray-200", "rounded-lg", "px-4", "py-2", "focus:border-blue-500", "focus:outline-none"], ["type", "submit", 1, "w-full", "bg-gradient-to-r", "from-blue-600", "to-purple-600", "text-white", "font-semibold", "py-3", "rounded-lg", "hover:shadow-lg", "transition-all", "duration-200", "disabled:opacity-50", "disabled:cursor-not-allowed", 3, "disabled"], [1, "bg-blue-50", "border-l-4", "border-blue-600", "p-4", "rounded"], ["routerLink", "/auth/login", 1, "text-blue-600", "font-semibold", "hover:underline"]], template: function ProductDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProductDetailComponent_div_0_Template, 2, 1, "div", 1)(1, ProductDetailComponent_section_1_Template, 60, 27, "section", 2);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading() && ctx.product());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, CurrencyPipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormsModule, SpinnerComponent, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDetailComponent, { className: "ProductDetailComponent", filePath: "src\\app\\features\\products\\detail\\product-detail.component.ts", lineNumber: 173 });
})();
export {
  ProductDetailComponent
};
//# sourceMappingURL=chunk-GHJLC6VD.js.map
