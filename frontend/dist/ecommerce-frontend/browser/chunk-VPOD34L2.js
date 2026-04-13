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
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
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
  ToastService
} from "./chunk-QVQDUOEA.js";
import "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  CurrencyPipe,
  NgForOf,
  NgIf,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/features/admin/products/admin-products.component.ts
function AdminProductsComponent_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    \u0275\u0275property("value", cat_r1._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r1.name);
  }
}
function AdminProductsComponent_div_19_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 23)(1, "td", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 25);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 26)(9, "span", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 26)(12, "div", 28)(13, "button", 29);
    \u0275\u0275listener("click", function AdminProductsComponent_div_19_tr_15_Template_button_click_13_listener() {
      const product_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.edit(product_r4));
    });
    \u0275\u0275text(14, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 30);
    \u0275\u0275listener("click", function AdminProductsComponent_div_19_tr_15_Template_button_click_15_listener() {
      const product_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.toggleActive(product_r4));
    });
    \u0275\u0275text(16, "Toggle Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 31);
    \u0275\u0275listener("click", function AdminProductsComponent_div_19_tr_15_Template_button_click_17_listener() {
      const product_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.remove(product_r4._id));
    });
    \u0275\u0275text(18, "Delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const product_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 12, product_r4.price));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r4.stock);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-green-100", product_r4.isActive)("text-green-800", product_r4.isActive)("bg-gray-100", !product_r4.isActive)("text-gray-700", !product_r4.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r4.isActive ? "Yes" : "No");
  }
}
function AdminProductsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "table", 18)(2, "thead")(3, "tr", 19)(4, "th", 20);
    \u0275\u0275text(5, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 20);
    \u0275\u0275text(7, "Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 20);
    \u0275\u0275text(9, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 20);
    \u0275\u0275text(11, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 20);
    \u0275\u0275text(13, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, AdminProductsComponent_div_19_tr_15_Template, 19, 14, "tr", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "app-pagination", 22);
    \u0275\u0275listener("pageChange", function AdminProductsComponent_div_19_Template_app_pagination_pageChange_16_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.load($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r4.products());
    \u0275\u0275advance();
    \u0275\u0275property("currentPage", ctx_r4.page())("totalPages", ctx_r4.totalPages());
  }
}
var AdminProductsComponent = class _AdminProductsComponent {
  constructor(formBuilder, productService, categoryService, toastService) {
    this.formBuilder = formBuilder;
    this.productService = productService;
    this.categoryService = categoryService;
    this.toastService = toastService;
    this.loading = signal(false);
    this.products = signal([]);
    this.categories = signal([]);
    this.editingId = signal(null);
    this.page = signal(1);
    this.totalPages = signal(1);
    this.form = this.formBuilder.group({
      title: ["", [Validators.required]],
      description: ["", [Validators.required]],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      category: ["", [Validators.required]],
      images: [""]
    });
  }
  /**
   * Loads category options and first page of products.
   * @returns void
   */
  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response.categories)
    });
    this.load(1);
  }
  /**
   * Loads paginated product data for admin table.
   * @param page - Page number to fetch.
   * @returns void
   */
  load(page) {
    this.loading.set(true);
    this.productService.getAll({ page, limit: 10 }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.products.set(response.products);
        this.page.set(response.pagination.page);
        this.totalPages.set(response.pagination.totalPages || 1);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Unable to load products.", "error");
      }
    });
  }
  /**
   * Handles create or update product submission.
   * @returns void
   */
  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.getRawValue();
    const payload = {
      title: values.title,
      description: values.description,
      price: Number(values.price),
      stock: Number(values.stock),
      category: values.category,
      images: values.images ? values.images.split(",").map((item) => item.trim()) : []
    };
    const request$ = this.editingId() ? this.productService.update(this.editingId(), payload) : this.productService.create(payload);
    request$.subscribe({
      next: () => {
        this.toastService.show(this.editingId() ? "Product updated." : "Product created.", "success");
        this.form.reset({ title: "", description: "", price: 0, stock: 0, category: "", images: "" });
        this.editingId.set(null);
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Save failed.", "error");
      }
    });
  }
  /**
   * Prefills form for editing selected product.
   * @param product - Product row selected for edit.
   * @returns void
   */
  edit(product) {
    this.editingId.set(product._id);
    this.form.patchValue({
      title: product.title,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: typeof product.category === "string" ? product.category : product.category._id,
      images: product.images.join(", ")
    });
  }
  /**
   * Toggles product active state.
   * @param product - Product to toggle.
   * @returns void
   */
  toggleActive(product) {
    this.productService.update(product._id, { isActive: !product.isActive }).subscribe({
      next: () => {
        this.toastService.show("Product status updated.", "success");
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Toggle failed.", "error");
      }
    });
  }
  /**
   * Deletes product after confirmation.
   * @param id - Product MongoDB ID.
   * @returns void
   */
  remove(id) {
    if (!confirm("Delete this product?")) {
      return;
    }
    this.productService.delete(id).subscribe({
      next: () => {
        this.toastService.show("Product deleted.", "success");
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Delete failed.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function AdminProductsComponent_Factory(t) {
      return new (t || _AdminProductsComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CategoryService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminProductsComponent, selectors: [["app-admin-products"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 20, vars: 5, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-violet-700", "via-fuchsia-700", "to-pink-700", "p-8", "text-white", "shadow-lg"], [1, "text-3xl", "font-bold"], [1, "text-fuchsia-100"], [1, "grid", "gap-4", "rounded-xl", "bg-white", "p-6", "shadow-lg", "md:grid-cols-2", 3, "ngSubmit", "formGroup"], ["placeholder", "Title", "formControlName", "title", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none"], ["placeholder", "Price", "type", "number", "formControlName", "price", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none"], ["placeholder", "Stock", "type", "number", "formControlName", "stock", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none"], ["formControlName", "category", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["rows", "3", "placeholder", "Description", "formControlName", "description", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none", "md:col-span-2"], ["placeholder", "Image URLs comma-separated", "formControlName", "images", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-fuchsia-500", "focus:outline-none", "md:col-span-2"], [1, "rounded-lg", "bg-gradient-to-r", "from-violet-700", "to-fuchsia-700", "px-5", "py-3", "font-semibold", "text-white", "shadow", "md:col-span-2", "hover:shadow-lg"], [3, "show"], ["class", "overflow-x-auto rounded-xl bg-white p-5 shadow-lg", 4, "ngIf"], [3, "value"], [1, "overflow-x-auto", "rounded-xl", "bg-white", "p-5", "shadow-lg"], [1, "w-full", "text-sm"], [1, "border-b-2", "border-gray-200", "bg-gray-50", "text-left"], [1, "px-3", "py-3", "font-semibold", "text-gray-700"], ["class", "border-b border-gray-100 hover:bg-gray-50", 4, "ngFor", "ngForOf"], [3, "pageChange", "currentPage", "totalPages"], [1, "border-b", "border-gray-100", "hover:bg-gray-50"], [1, "px-3", "py-3", "font-medium", "text-gray-900"], [1, "px-3", "py-3", "text-gray-700"], [1, "px-3", "py-3"], [1, "rounded-full", "px-2", "py-1", "text-xs", "font-semibold"], [1, "flex", "flex-wrap", "gap-2"], [1, "rounded-lg", "bg-blue-50", "px-3", "py-1.5", "text-blue-700", "hover:bg-blue-100", 3, "click"], [1, "rounded-lg", "bg-purple-50", "px-3", "py-1.5", "text-purple-700", "hover:bg-purple-100", 3, "click"], [1, "rounded-lg", "bg-red-50", "px-3", "py-1.5", "text-red-700", "hover:bg-red-100", 3, "click"]], template: function AdminProductsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Products Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Create, edit, and publish products");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function AdminProductsComponent_Template_form_ngSubmit_6_listener() {
          return ctx.save();
        });
        \u0275\u0275element(7, "input", 5)(8, "input", 6)(9, "input", 7);
        \u0275\u0275elementStart(10, "select", 8)(11, "option", 9);
        \u0275\u0275text(12, "Select category");
        \u0275\u0275elementEnd();
        \u0275\u0275template(13, AdminProductsComponent_option_13_Template, 2, 2, "option", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275element(14, "textarea", 11)(15, "input", 12);
        \u0275\u0275elementStart(16, "button", 13);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(18, "app-spinner", 14);
        \u0275\u0275template(19, AdminProductsComponent_div_19_Template, 17, 3, "div", 15);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(7);
        \u0275\u0275property("ngForOf", ctx.categories());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.editingId() ? "Update Product" : "Add Product", " ");
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, SpinnerComponent, PaginationComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminProductsComponent, { className: "AdminProductsComponent", filePath: "src\\app\\features\\admin\\products\\admin-products.component.ts", lineNumber: 79 });
})();
export {
  AdminProductsComponent
};
//# sourceMappingURL=chunk-VPOD34L2.js.map
