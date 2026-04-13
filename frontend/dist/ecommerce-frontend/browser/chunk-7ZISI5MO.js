import {
  CategoryService
} from "./chunk-TBUDYLHP.js";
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
import "./chunk-OQ22JTSM.js";
import {
  CommonModule,
  NgForOf,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-77J3KPA2.js";

// src/app/features/admin/categories/admin-categories.component.ts
function AdminCategoriesComponent_div_13_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 16)(1, "td", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 19)(6, "div", 20)(7, "button", 21);
    \u0275\u0275listener("click", function AdminCategoriesComponent_div_13_tr_11_Template_button_click_7_listener() {
      const category_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.edit(category_r2));
    });
    \u0275\u0275text(8, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 22);
    \u0275\u0275listener("click", function AdminCategoriesComponent_div_13_tr_11_Template_button_click_9_listener() {
      const category_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(category_r2._id));
    });
    \u0275\u0275text(10, "Delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const category_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r2.description);
  }
}
function AdminCategoriesComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "table", 12)(2, "thead")(3, "tr", 13)(4, "th", 14);
    \u0275\u0275text(5, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 14);
    \u0275\u0275text(7, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 14);
    \u0275\u0275text(9, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, AdminCategoriesComponent_div_13_tr_11_Template, 11, 2, "tr", 15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.categories());
  }
}
var AdminCategoriesComponent = class _AdminCategoriesComponent {
  constructor(formBuilder, categoryService, toastService) {
    this.formBuilder = formBuilder;
    this.categoryService = categoryService;
    this.toastService = toastService;
    this.loading = signal(false);
    this.categories = signal([]);
    this.editingId = signal(null);
    this.form = this.formBuilder.group({
      name: ["", [Validators.required]],
      description: ["", [Validators.required]],
      image: ["", [Validators.required]]
    });
  }
  /**
   * Loads category data for admin table.
   * @returns void
   */
  ngOnInit() {
    this.load();
  }
  /**
   * Fetches all categories.
   * @returns void
   */
  load() {
    this.loading.set(true);
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.loading.set(false);
        this.categories.set(response.categories);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || "Failed to load categories.", "error");
      }
    });
  }
  /**
   * Creates or updates category record.
   * @returns void
   */
  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.getRawValue();
    const payload = {
      name: values.name || "",
      description: values.description || "",
      image: values.image || ""
    };
    const request$ = this.editingId() ? this.categoryService.update(this.editingId(), payload) : this.categoryService.create(payload);
    request$.subscribe({
      next: () => {
        this.toastService.show(this.editingId() ? "Category updated." : "Category created.", "success");
        this.editingId.set(null);
        this.form.reset({ name: "", description: "", image: "" });
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Save failed.", "error");
      }
    });
  }
  /**
   * Prefills category form for edit mode.
   * @param category - Category to edit.
   * @returns void
   */
  edit(category) {
    this.editingId.set(category._id);
    this.form.patchValue({
      name: category.name,
      description: category.description,
      image: category.image
    });
  }
  /**
   * Deletes category after confirmation.
   * @param id - Category MongoDB ID.
   * @returns void
   */
  remove(id) {
    if (!confirm("Delete this category?")) {
      return;
    }
    this.categoryService.delete(id).subscribe({
      next: () => {
        this.toastService.show("Category deleted.", "success");
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || "Delete failed.", "error");
      }
    });
  }
  static {
    this.\u0275fac = function AdminCategoriesComponent_Factory(t) {
      return new (t || _AdminCategoriesComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(CategoryService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminCategoriesComponent, selectors: [["app-admin-categories"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 4, consts: [[1, "space-y-6"], [1, "rounded-xl", "bg-gradient-to-r", "from-emerald-600", "via-teal-600", "to-cyan-600", "p-8", "text-white", "shadow-lg"], [1, "text-3xl", "font-bold"], [1, "text-cyan-100"], [1, "grid", "gap-4", "rounded-xl", "bg-white", "p-6", "shadow-lg", "md:grid-cols-2", 3, "ngSubmit", "formGroup"], ["placeholder", "Name", "formControlName", "name", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-emerald-500", "focus:outline-none"], ["placeholder", "Image URL", "formControlName", "image", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-emerald-500", "focus:outline-none"], ["rows", "3", "placeholder", "Description", "formControlName", "description", 1, "rounded-lg", "border-2", "border-gray-200", "px-4", "py-3", "focus:border-emerald-500", "focus:outline-none", "md:col-span-2"], [1, "rounded-lg", "bg-gradient-to-r", "from-emerald-600", "to-teal-600", "px-5", "py-3", "font-semibold", "text-white", "shadow", "md:col-span-2", "hover:shadow-lg"], [3, "show"], ["class", "overflow-x-auto rounded-xl bg-white p-5 shadow-lg", 4, "ngIf"], [1, "overflow-x-auto", "rounded-xl", "bg-white", "p-5", "shadow-lg"], [1, "w-full", "text-sm"], [1, "border-b-2", "border-gray-200", "bg-gray-50", "text-left"], [1, "px-3", "py-3", "font-semibold", "text-gray-700"], ["class", "border-b border-gray-100 hover:bg-gray-50", 4, "ngFor", "ngForOf"], [1, "border-b", "border-gray-100", "hover:bg-gray-50"], [1, "px-3", "py-3", "font-medium", "text-gray-900"], [1, "px-3", "py-3", "text-gray-700"], [1, "px-3", "py-3"], [1, "flex", "gap-2"], [1, "rounded-lg", "bg-blue-50", "px-3", "py-1.5", "text-blue-700", "hover:bg-blue-100", 3, "click"], [1, "rounded-lg", "bg-red-50", "px-3", "py-1.5", "text-red-700", "hover:bg-red-100", 3, "click"]], template: function AdminCategoriesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
        \u0275\u0275text(3, "Categories Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Create and organize product categories");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function AdminCategoriesComponent_Template_form_ngSubmit_6_listener() {
          return ctx.save();
        });
        \u0275\u0275element(7, "input", 5)(8, "input", 6)(9, "textarea", 7);
        \u0275\u0275elementStart(10, "button", 8);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(12, "app-spinner", 9);
        \u0275\u0275template(13, AdminCategoriesComponent_div_13_Template, 12, 1, "div", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", ctx.editingId() ? "Update Category" : "Add Category", " ");
        \u0275\u0275advance();
        \u0275\u0275property("show", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, SpinnerComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminCategoriesComponent, { className: "AdminCategoriesComponent", filePath: "src\\app\\features\\admin\\categories\\admin-categories.component.ts", lineNumber: 56 });
})();
export {
  AdminCategoriesComponent
};
//# sourceMappingURL=chunk-7ZISI5MO.js.map
