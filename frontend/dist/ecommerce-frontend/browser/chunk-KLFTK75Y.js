import {
  NgForOf,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-77J3KPA2.js";

// src/app/features/contact/contact.component.ts
function ContactComponent_article_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 19)(1, "h3", 20);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const info_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(info_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(info_r1.value);
  }
}
var ContactComponent = class _ContactComponent {
  constructor() {
    this.contactInfo = [
      { title: "Email", value: "support@shophub.com" },
      { title: "Phone", value: "+20 100 000 0000" },
      { title: "Address", value: "Nasr City, Cairo, Egypt" }
    ];
  }
  static {
    this.\u0275fac = function ContactComponent_Factory(t) {
      return new (t || _ContactComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactComponent, selectors: [["app-contact"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 31, vars: 1, consts: [[1, "space-y-8"], [1, "rounded-3xl", "bg-gradient-to-r", "from-cyan-600", "via-violet-600", "to-fuchsia-600", "p-8", "text-white", "shadow-xl"], [1, "text-sm", "font-semibold", "uppercase", "tracking-wider", "text-cyan-100"], [1, "mt-2", "text-3xl", "font-black", "md:text-4xl"], [1, "mt-3", "max-w-2xl", "text-cyan-50"], [1, "grid", "gap-6", "lg:grid-cols-3"], ["class", "rounded-2xl bg-white p-6 shadow-lg", 4, "ngFor", "ngForOf"], [1, "rounded-2xl", "bg-white", "p-6", "shadow-lg", "md:p-8"], [1, "text-2xl", "font-black", "text-slate-900"], [1, "mt-2", "text-slate-600"], [1, "mt-6", "grid", "gap-4", "md:grid-cols-2"], [1, "space-y-2", "md:col-span-1"], [1, "text-sm", "font-semibold", "text-slate-700"], ["type", "text", "placeholder", "Your name", 1, "w-full", "rounded-xl", "border", "border-slate-300", "px-4", "py-3", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], ["type", "email", "placeholder", "you@example.com", 1, "w-full", "rounded-xl", "border", "border-slate-300", "px-4", "py-3", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], [1, "space-y-2", "md:col-span-2"], ["rows", "6", "placeholder", "How can we help?", 1, "w-full", "rounded-xl", "border", "border-slate-300", "px-4", "py-3", "outline-none", "ring-violet-300", "transition", "focus:ring-2"], [1, "md:col-span-2"], ["type", "button", 1, "rounded-xl", "bg-gradient-to-r", "from-fuchsia-600", "via-violet-600", "to-cyan-600", "px-6", "py-3", "font-semibold", "text-white", "shadow-md", "transition", "hover:shadow-lg"], [1, "rounded-2xl", "bg-white", "p-6", "shadow-lg"], [1, "text-lg", "font-bold", "text-slate-900"]], template: function ContactComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "p", 2);
        \u0275\u0275text(3, "Contact Us");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "h1", 3);
        \u0275\u0275text(5, "We\u2019re here to help");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "p", 4);
        \u0275\u0275text(7, " Questions, feedback, or support request? Send us a message and we\u2019ll reply as soon as possible. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 5);
        \u0275\u0275template(9, ContactComponent_article_9_Template, 5, 2, "article", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7)(11, "h2", 8);
        \u0275\u0275text(12, "Send Message");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 9);
        \u0275\u0275text(14, "This form is currently UI-only and ready to connect to your backend endpoint.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "form", 10)(16, "label", 11)(17, "span", 12);
        \u0275\u0275text(18, "Name");
        \u0275\u0275elementEnd();
        \u0275\u0275element(19, "input", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "label", 11)(21, "span", 12);
        \u0275\u0275text(22, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275element(23, "input", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "label", 15)(25, "span", 12);
        \u0275\u0275text(26, "Message");
        \u0275\u0275elementEnd();
        \u0275\u0275element(27, "textarea", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 17)(29, "button", 18);
        \u0275\u0275text(30, " Send Message ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngForOf", ctx.contactInfo);
      }
    }, dependencies: [NgForOf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactComponent, { className: "ContactComponent", filePath: "src\\app\\features\\contact\\contact.component.ts", lineNumber: 55 });
})();
export {
  ContactComponent
};
//# sourceMappingURL=chunk-KLFTK75Y.js.map
