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
} from "./chunk-J7F7AXT7.js";
import {
  ThemeService
} from "./chunk-7YKP5DFM.js";
import {
  MessageService
} from "./chunk-MRFW7QM6.js";
import {
  ActivatedRoute,
  AuthService,
  CommonModule,
  NgClass,
  Router,
  RouterLink,
  environment
} from "./chunk-7ZAZZXYT.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-MEIOYS3R.js";
import "./chunk-7PLCLRNK.js";

// src/app/components/admin/admin-login/admin-login.component.ts
var _c0 = (a0, a1) => ({ "border-rose-400 bg-rose-50/30": a0, "border-purple-200 hover:border-purple-300": a1 });
function AdminLoginComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "div")(3, "p", 52);
    \u0275\u0275text(4, "Access Error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 53);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function AdminLoginComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1, "Please enter a valid administrator email address.");
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1, "Password is required (minimum 6 characters).");
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 54);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Verifying Administrator Access...");
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 55);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Access Admin Console");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "i", 56);
  }
}
var AdminLoginComponent = class _AdminLoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  messageService = inject(MessageService);
  themeService = inject(ThemeService);
  // UI state signals
  showPassword = signal(
    false,
    ...ngDevMode ? [{ debugName: "showPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Reactive Form
  loginForm = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]]
  });
  get f() {
    return this.loginForm.controls;
  }
  togglePasswordVisibility() {
    this.showPassword.update((val) => !val);
  }
  onSubmit() {
    this.errorMessage.set(null);
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    const credentials = this.loginForm.value;
    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        if (response.user.role !== "ADMIN") {
          this.authService.logout();
          const denied = "This account does not have administrator access.";
          this.errorMessage.set(denied);
          this.messageService.add({
            severity: "error",
            summary: "Access Denied",
            detail: denied,
            life: 4e3
          });
          return;
        }
        this.messageService.add({
          severity: "success",
          summary: "Administrator Authenticated",
          detail: `Welcome, ${response.user.name}! Redirecting to Admin Dashboard...`,
          life: 3e3
        });
        const returnUrl = this.route.snapshot.queryParams["returnUrl"];
        this.router.navigateByUrl(returnUrl || "/admin/dashboard");
      },
      error: (err) => {
        this.isLoading.set(false);
        let errorMsg = "Administrator authentication failed.";
        if (err.error?.message) {
          errorMsg = err.error.message;
        } else if (err.status === 0) {
          errorMsg = `Unable to connect to the backend server (${environment.apiUrl}). Please ensure the backend server is running.`;
        } else if (err.message) {
          errorMsg = err.message;
        }
        this.errorMessage.set(errorMsg);
        this.messageService.add({
          severity: "error",
          summary: "Authentication Failed",
          detail: errorMsg,
          life: 4e3
        });
      }
    });
  }
  static \u0275fac = function AdminLoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLoginComponent, selectors: [["app-admin-login"]], decls: 88, vars: 21, consts: [[1, "min-h-screen", "w-full", "flex", "items-center", "justify-center", "p-4", "sm:p-6", "lg:p-8", "bg-gradient-to-br", "from-[#EDE7FF]", "via-[#F5EEFF]", "to-[#FCE7F3]", "relative", "overflow-hidden"], [1, "fixed", "top-5", "right-5", "z-50"], ["type", "button", "title", "Toggle Light / Dark Mode", 1, "px-3.5", "py-2", "rounded-2xl", "flex", "items-center", "gap-2", "text-xs", "font-bold", "shadow-md", "backdrop-blur-md", "transition-all", "duration-300", "cursor-pointer", "active:scale-95", "border", "border-purple-200/60", "dark:border-purple-700/50", "bg-white/85", "dark:bg-[#1E192F]/90", "text-[#332747]", "dark:text-[#EDE7FF]", "hover:bg-white", "dark:hover:bg-[#28213E]", 3, "click"], [1, "absolute", "-top-32", "-left-32", "w-96", "h-96", "bg-purple-400/30", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "absolute", "-bottom-32", "-right-32", "w-96", "h-96", "bg-indigo-400/30", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "w-full", "max-w-5xl", "glass-card", "rounded-3xl", "overflow-hidden", "shadow-2xl", "grid", "grid-cols-1", "lg:grid-cols-12", "relative", "z-10", "border", "border-white/80"], [1, "lg:col-span-5", "bg-gradient-to-br", "from-[#5B3EB2]", "via-[#7054C8]", "to-[#8C71E5]", "p-8", "sm:p-10", "text-white", "flex", "flex-col", "justify-between", "relative", "overflow-hidden"], [1, "absolute", "-bottom-16", "-left-16", "w-64", "h-64", "bg-white/10", "rounded-full", "blur-2xl"], [1, "absolute", "top-12", "-right-12", "w-48", "h-48", "bg-pink-400/20", "rounded-full", "blur-2xl"], [1, "relative", "z-10"], [1, "inline-flex", "items-center", "gap-3", "bg-white/15", "backdrop-blur-md", "px-4", "py-2", "rounded-2xl", "border", "border-white/20", "mb-8", "shadow-sm"], [1, "w-8", "h-8", "rounded-xl", "bg-white", "text-[#5B3EB2]", "flex", "items-center", "justify-center", "font-black", "text-lg", "shadow-sm"], [1, "pi", "pi-shield"], [1, "font-extrabold", "tracking-tight", "text-xl"], [1, "text-3xl", "sm:text-4xl", "font-extrabold", "leading-tight", "tracking-tight", "mb-4", "text-white"], [1, "text-[#FCE7F3]"], [1, "text-purple-100", "text-sm", "leading-relaxed", "opacity-95"], [1, "relative", "z-10", "my-8", "space-y-3"], [1, "bg-white/15", "backdrop-blur-md", "p-4", "rounded-2xl", "border", "border-white/20", "shadow-lg"], [1, "flex", "items-center", "justify-between", "mb-1.5"], [1, "text-xs", "font-bold", "text-white", "flex", "items-center", "gap-2"], [1, "pi", "pi-users", "text-pink-300"], [1, "text-[10px]", "bg-emerald-400/30", "text-emerald-100", "px-2", "py-0.5", "rounded-full", "font-bold"], [1, "text-[11px]", "text-purple-200"], [1, "pi", "pi-chart-pie", "text-amber-300"], [1, "text-[10px]", "bg-purple-300/30", "text-purple-100", "px-2", "py-0.5", "rounded-full", "font-bold"], [1, "relative", "z-10", "p-3", "rounded-2xl", "bg-black/15", "border", "border-white/15", "text-[11px]", "text-purple-100"], [1, "pi", "pi-lock", "mr-1", "text-[#FCE7F3]"], [1, "lg:col-span-7", "bg-[#FFF9F2]", "p-8", "sm:p-12", "flex", "flex-col", "justify-between"], [1, "mb-6"], [1, "inline-flex", "items-center", "gap-1.5", "bg-pink-100/90", "text-pink-700", "px-3", "py-1", "rounded-full", "text-xs", "font-bold", "uppercase", "tracking-wider", "mb-2"], [1, "pi", "pi-shield", "text-[11px]"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#332747]"], [1, "text-[#6b5d82]", "text-sm", "mt-1"], [1, "mb-5", "p-3.5", "rounded-2xl", "bg-rose-50", "border", "border-rose-200", "text-rose-700", "text-xs", "sm:text-sm", "flex", "items-start", "gap-2.5", "animate-fadeIn"], [1, "space-y-4", 3, "ngSubmit", "formGroup"], ["for", "admin-email", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1.5"], [1, "relative"], [1, "absolute", "inset-y-0", "left-0", "pl-3.5", "flex", "items-center", "pointer-events-none", "text-[#6b5d82]"], [1, "pi", "pi-envelope", "text-sm"], ["id", "admin-email", "type", "email", "formControlName", "email", "placeholder", "admin@taskflow.dev", "autocomplete", "email", 1, "w-full", "pl-10", "pr-4", "py-3", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngClass"], [1, "mt-1", "text-xs", "text-rose-600"], ["for", "admin-password", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1.5"], [1, "pi", "pi-lock", "text-sm"], ["id", "admin-password", "formControlName", "password", "placeholder", "Enter admin password", "autocomplete", "current-password", 1, "w-full", "pl-10", "pr-11", "py-3", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "type", "ngClass"], ["type", "button", 1, "absolute", "inset-y-0", "right-0", "pr-3.5", "flex", "items-center", "text-[#6b5d82]", "hover:text-[#7054C8]", "transition-colors", "focus:outline-hidden", 3, "click"], [1, "pt-2"], ["type", "submit", 1, "w-full", "py-3.5", "px-6", "rounded-xl", "font-bold", "text-white", "bg-gradient-to-r", "from-[#5B3EB2]", "via-[#7054C8]", "to-[#8C71E5]", "hover:opacity-95", "active:scale-[0.99]", "shadow-lg", "shadow-purple-500/25", "transition-all", "flex", "items-center", "justify-center", "gap-2", "cursor-pointer", "disabled:opacity-60", 3, "disabled"], [1, "pt-6", "mt-6", "border-t", "border-purple-100", "text-center"], [1, "text-xs", "sm:text-sm", "text-[#6b5d82]"], ["routerLink", "/login", 1, "font-bold", "text-[#7054C8]", "hover:text-[#5e43b3]", "hover:underline", "transition-colors", "ml-1"], [1, "pi", "pi-exclamation-circle", "text-rose-500", "mt-0.5", "text-base"], [1, "font-semibold"], [1, "text-rose-600/90", "text-xs", "mt-0.5"], [1, "pi", "pi-spin", "pi-spinner", "text-base"], [1, "pi", "pi-shield", "text-xs"], [1, "pi", "pi-arrow-right", "text-xs"]], template: function AdminLoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function AdminLoginComponent_Template_button_click_2_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275element(3, "i");
      \u0275\u0275elementStart(4, "span");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(6, "div", 3)(7, "div", 4);
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6);
      \u0275\u0275element(10, "div", 7)(11, "div", 8);
      \u0275\u0275elementStart(12, "div", 9)(13, "div", 10)(14, "div", 11);
      \u0275\u0275element(15, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span", 13);
      \u0275\u0275text(17, "TaskFlow Admin");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "h2", 14);
      \u0275\u0275text(19, " System Governance & ");
      \u0275\u0275elementStart(20, "span", 15);
      \u0275\u0275text(21, "Analytics");
      \u0275\u0275elementEnd();
      \u0275\u0275text(22, ". ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p", 16);
      \u0275\u0275text(24, " Dedicated administrative control room for user account lifecycle management, platform task oversight, and real-time statistics. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 17)(26, "div", 18)(27, "div", 19)(28, "span", 20);
      \u0275\u0275element(29, "i", 21);
      \u0275\u0275text(30, " User Governance ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "span", 22);
      \u0275\u0275text(32, "Protected");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "p", 23);
      \u0275\u0275text(34, "Activate or deactivate user privileges instantly with full confirmation dialogs.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 18)(36, "div", 19)(37, "span", 20);
      \u0275\u0275element(38, "i", 24);
      \u0275\u0275text(39, " Chart.js Visualizations ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "span", 25);
      \u0275\u0275text(41, "Real-time");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "p", 23);
      \u0275\u0275text(43, "Interactive Doughnut and Bar charts for platform task metrics.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(44, "div", 26);
      \u0275\u0275element(45, "i", 27);
      \u0275\u0275elementStart(46, "span");
      \u0275\u0275text(47, "Restricted Area: Only authorized system administrators may sign in here.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(48, "div", 28)(49, "div")(50, "div", 29)(51, "div", 30);
      \u0275\u0275element(52, "i", 31);
      \u0275\u0275elementStart(53, "span");
      \u0275\u0275text(54, "Administrator Portal");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "h1", 32);
      \u0275\u0275text(56, " Sign In to Admin Console ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "p", 33);
      \u0275\u0275text(58, " Enter your administrative credentials to access the console. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(59, AdminLoginComponent_Conditional_59_Template, 7, 1, "div", 34);
      \u0275\u0275elementStart(60, "form", 35);
      \u0275\u0275listener("ngSubmit", function AdminLoginComponent_Template_form_ngSubmit_60_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(61, "div")(62, "label", 36);
      \u0275\u0275text(63, " Admin Email ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 37)(65, "div", 38);
      \u0275\u0275element(66, "i", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "input", 40);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(68, AdminLoginComponent_Conditional_68_Template, 2, 0, "div", 41);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "div")(70, "label", 42);
      \u0275\u0275text(71, " Admin Password ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "div", 37)(73, "div", 38);
      \u0275\u0275element(74, "i", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "input", 44);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "button", 45);
      \u0275\u0275listener("click", function AdminLoginComponent_Template_button_click_76_listener() {
        return ctx.togglePasswordVisibility();
      });
      \u0275\u0275element(77, "i");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(78, AdminLoginComponent_Conditional_78_Template, 2, 0, "div", 41);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "div", 46)(80, "button", 47);
      \u0275\u0275conditionalCreate(81, AdminLoginComponent_Conditional_81_Template, 3, 0)(82, AdminLoginComponent_Conditional_82_Template, 4, 0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(83, "div", 48)(84, "p", 49);
      \u0275\u0275text(85, " Looking for personal task management? ");
      \u0275\u0275elementStart(86, "a", 50);
      \u0275\u0275text(87, " Go to User Login \u2192 ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to Light Mode" : "Switch to Dark Mode");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.themeService.isDarkMode() ? "pi pi-sun text-amber-400 text-sm" : "pi pi-moon text-[#7054C8] text-sm");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.themeService.isDarkMode() ? "Light Mode" : "Dark Mode");
      \u0275\u0275advance(54);
      \u0275\u0275conditional(ctx.errorMessage() ? 59 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.loginForm);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(15, _c0, ctx.f["email"].touched && ctx.f["email"].invalid, !ctx.f["email"].touched || ctx.f["email"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["email"].touched && ctx.f["email"].invalid ? 68 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275property("type", ctx.showPassword() ? "text" : "password")("ngClass", \u0275\u0275pureFunction2(18, _c0, ctx.f["password"].touched && ctx.f["password"].invalid, !ctx.f["password"].touched || ctx.f["password"].valid));
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.showPassword() ? "pi pi-eye-slash" : "pi pi-eye");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["password"].touched && ctx.f["password"].invalid ? 78 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 81 : 82);
    }
  }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n/*# sourceMappingURL=admin-login.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLoginComponent, [{
    type: Component,
    args: [{ selector: "app-admin-login", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<div class="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-[#EDE7FF] via-[#F5EEFF] to-[#FCE7F3] relative overflow-hidden">
  <!-- Fixed Floating Theme Toggle Button -->
  <div class="fixed top-5 right-5 z-50">
    <button
      type="button"
      (click)="themeService.toggleTheme()"
      class="px-3.5 py-2 rounded-2xl flex items-center gap-2 text-xs font-bold shadow-md backdrop-blur-md transition-all duration-300 cursor-pointer active:scale-95 border border-purple-200/60 dark:border-purple-700/50 bg-white/85 dark:bg-[#1E192F]/90 text-[#332747] dark:text-[#EDE7FF] hover:bg-white dark:hover:bg-[#28213E]"
      [attr.aria-label]="themeService.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
      title="Toggle Light / Dark Mode"
    >
      <i [class]="themeService.isDarkMode() ? 'pi pi-sun text-amber-400 text-sm' : 'pi pi-moon text-[#7054C8] text-sm'"></i>
      <span>{{ themeService.isDarkMode() ? 'Light Mode' : 'Dark Mode' }}</span>
    </button>
  </div>

  <!-- Glowing background orbs -->
  <div class="absolute -top-32 -left-32 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-400/30 rounded-full blur-3xl pointer-events-none"></div>

  <!-- Main Card -->
  <div class="w-full max-w-5xl glass-card rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative z-10 border border-white/80">

    <!-- LEFT COLUMN: Admin Branding & Security Panel -->
    <div class="lg:col-span-5 bg-gradient-to-br from-[#5B3EB2] via-[#7054C8] to-[#8C71E5] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
      <div class="absolute -bottom-16 -left-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      <div class="absolute top-12 -right-12 w-48 h-48 bg-pink-400/20 rounded-full blur-2xl"></div>

      <!-- Header -->
      <div class="relative z-10">
        <div class="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 mb-8 shadow-sm">
          <div class="w-8 h-8 rounded-xl bg-white text-[#5B3EB2] flex items-center justify-center font-black text-lg shadow-sm">
            <i class="pi pi-shield"></i>
          </div>
          <span class="font-extrabold tracking-tight text-xl">TaskFlow Admin</span>
        </div>

        <h2 class="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight mb-4 text-white">
          System Governance & <span class="text-[#FCE7F3]">Analytics</span>.
        </h2>
        <p class="text-purple-100 text-sm leading-relaxed opacity-95">
          Dedicated administrative control room for user account lifecycle management, platform task oversight, and real-time statistics.
        </p>
      </div>

      <!-- Security Feature Cards -->
      <div class="relative z-10 my-8 space-y-3">
        <div class="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-lg">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-xs font-bold text-white flex items-center gap-2">
              <i class="pi pi-users text-pink-300"></i> User Governance
            </span>
            <span class="text-[10px] bg-emerald-400/30 text-emerald-100 px-2 py-0.5 rounded-full font-bold">Protected</span>
          </div>
          <p class="text-[11px] text-purple-200">Activate or deactivate user privileges instantly with full confirmation dialogs.</p>
        </div>

        <div class="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-lg">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-xs font-bold text-white flex items-center gap-2">
              <i class="pi pi-chart-pie text-amber-300"></i> Chart.js Visualizations
            </span>
            <span class="text-[10px] bg-purple-300/30 text-purple-100 px-2 py-0.5 rounded-full font-bold">Real-time</span>
          </div>
          <p class="text-[11px] text-purple-200">Interactive Doughnut and Bar charts for platform task metrics.</p>
        </div>
      </div>

      <!-- Security Notice -->
      <div class="relative z-10 p-3 rounded-2xl bg-black/15 border border-white/15 text-[11px] text-purple-100">
        <i class="pi pi-lock mr-1 text-[#FCE7F3]"></i>
        <span>Restricted Area: Only authorized system administrators may sign in here.</span>
      </div>
    </div>

    <!-- RIGHT COLUMN: Admin Form Panel -->
    <div class="lg:col-span-7 bg-[#FFF9F2] p-8 sm:p-12 flex flex-col justify-between">
      <div>
        <!-- Welcome text -->
        <div class="mb-6">
          <div class="inline-flex items-center gap-1.5 bg-pink-100/90 text-pink-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <i class="pi pi-shield text-[11px]"></i>
            <span>Administrator Portal</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-[#332747]">
            Sign In to Admin Console
          </h1>
          <p class="text-[#6b5d82] text-sm mt-1">
            Enter your administrative credentials to access the console.
          </p>
        </div>

        <!-- Error Alert -->
        @if (errorMessage()) {
          <div class="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
            <i class="pi pi-exclamation-circle text-rose-500 mt-0.5 text-base"></i>
            <div>
              <p class="font-semibold">Access Error</p>
              <p class="text-rose-600/90 text-xs mt-0.5">{{ errorMessage() }}</p>
            </div>
          </div>
        }

        <!-- Admin Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <!-- Email Input -->
          <div>
            <label for="admin-email" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-envelope text-sm"></i>
              </div>
              <input
                id="admin-email"
                type="email"
                formControlName="email"
                placeholder="admin@taskflow.dev"
                autocomplete="email"
                class="w-full pl-10 pr-4 py-3 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['email'].touched && f['email'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['email'].touched || f['email'].valid
                }"
              />
            </div>
            @if (f['email'].touched && f['email'].invalid) {
              <div class="mt-1 text-xs text-rose-600">Please enter a valid administrator email address.</div>
            }
          </div>

          <!-- Password Input -->
          <div>
            <label for="admin-password" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1.5">
              Admin Password
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-lock text-sm"></i>
              </div>
              <input
                id="admin-password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                placeholder="Enter admin password"
                autocomplete="current-password"
                class="w-full pl-10 pr-11 py-3 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['password'].touched && f['password'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['password'].touched || f['password'].valid
                }"
              />
              <button
                type="button"
                (click)="togglePasswordVisibility()"
                class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#6b5d82] hover:text-[#7054C8] transition-colors focus:outline-hidden"
              >
                <i [class]="showPassword() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
            @if (f['password'].touched && f['password'].invalid) {
              <div class="mt-1 text-xs text-rose-600">Password is required (minimum 6 characters).</div>
            }
          </div>

          <!-- Submit Button -->
          <div class="pt-2">
            <button
              type="submit"
              [disabled]="isLoading()"
              class="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-[#5B3EB2] via-[#7054C8] to-[#8C71E5] hover:opacity-95 active:scale-[0.99] shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              @if (isLoading()) {
                <i class="pi pi-spin pi-spinner text-base"></i>
                <span>Verifying Administrator Access...</span>
              } @else {
                <i class="pi pi-shield text-xs"></i>
                <span>Access Admin Console</span>
                <i class="pi pi-arrow-right text-xs"></i>
              }
            </button>
          </div>
        </form>
      </div>

      <!-- Bottom Switch to User Login -->
      <div class="pt-6 mt-6 border-t border-purple-100 text-center">
        <p class="text-xs sm:text-sm text-[#6b5d82]">
          Looking for personal task management?
          <a
            routerLink="/login"
            class="font-bold text-[#7054C8] hover:text-[#5e43b3] hover:underline transition-colors ml-1"
          >
            Go to User Login &rarr;
          </a>
        </p>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/components/admin/admin-login/admin-login.component.css */\n/*# sourceMappingURL=admin-login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLoginComponent, { className: "AdminLoginComponent", filePath: "src/app/components/admin/admin-login/admin-login.component.ts", lineNumber: 22 });
})();
export {
  AdminLoginComponent
};
//# debugId=ffaf709e-4c6f-591b-a3e3-df00178a9f87
//# sourceMappingURL=chunk-BNLLLYXX.js.map
