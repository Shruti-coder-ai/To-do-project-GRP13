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

// src/app/components/login/login.component.ts
var _c0 = (a0, a1) => ({ "border-rose-400 bg-rose-50/30": a0, "border-purple-200 hover:border-purple-300": a1 });
function LoginComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 68);
    \u0275\u0275elementStart(2, "div")(3, "p", 69);
    \u0275\u0275text(4, "Authentication Error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 70);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function LoginComponent_Conditional_78_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email address is required.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_78_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Please enter a valid email address (e.g. user@taskflow.dev).");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "i", 71);
    \u0275\u0275conditionalCreate(2, LoginComponent_Conditional_78_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, LoginComponent_Conditional_78_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.f["email"].errors?.["required"] ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["email"].errors?.["email"] ? 3 : -1);
  }
}
function LoginComponent_Conditional_89_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password is required.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_89_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password must be at least 6 characters long.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "i", 71);
    \u0275\u0275conditionalCreate(2, LoginComponent_Conditional_89_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, LoginComponent_Conditional_89_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.f["password"].errors?.["required"] ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["password"].errors?.["minlength"] ? 3 : -1);
  }
}
function LoginComponent_Conditional_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 72);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Signing in...");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Sign In");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "i", 73);
  }
}
var LoginComponent = class _LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  messageService = inject(MessageService);
  themeService = inject(ThemeService);
  // Reactive UI state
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
  // Reactive Form Definition with validation rules
  loginForm = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]]
  });
  // Convenience getter for form controls in HTML template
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
        this.messageService.add({
          severity: "success",
          summary: "Welcome back!",
          detail: `Logged in as ${response.user.name} (${response.user.role})`,
          life: 3e3
        });
        const returnUrl = this.route.snapshot.queryParams["returnUrl"];
        if (returnUrl) {
          this.router.navigateByUrl(returnUrl);
          return;
        }
        if (response.user.role === "ADMIN") {
          this.router.navigate(["/admin/dashboard"]);
        } else {
          this.router.navigate(["/user/dashboard"]);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        let errorMsg = "Login failed. Please check your credentials and try again.";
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
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 112, vars: 22, consts: [[1, "min-h-screen", "w-full", "flex", "items-center", "justify-center", "p-4", "sm:p-6", "lg:p-8", "bg-gradient-to-br", "from-[#EDE7FF]", "via-[#F5EEFF]", "to-[#FCE7F3]", "relative", "overflow-hidden"], [1, "fixed", "top-5", "right-5", "z-50"], ["type", "button", "title", "Toggle Light / Dark Mode", 1, "px-3.5", "py-2", "rounded-2xl", "flex", "items-center", "gap-2", "text-xs", "font-bold", "shadow-md", "backdrop-blur-md", "transition-all", "duration-300", "cursor-pointer", "active:scale-95", "border", "border-purple-200/60", "dark:border-purple-700/50", "bg-white/85", "dark:bg-[#1E192F]/90", "text-[#332747]", "dark:text-[#EDE7FF]", "hover:bg-white", "dark:hover:bg-[#28213E]", 3, "click"], [1, "absolute", "-top-32", "-left-32", "w-96", "h-96", "bg-purple-300/40", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "absolute", "-bottom-32", "-right-32", "w-96", "h-96", "bg-pink-300/40", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "absolute", "top-1/2", "left-1/4", "w-80", "h-80", "bg-indigo-200/30", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "w-full", "max-w-5xl", "glass-card", "rounded-3xl", "overflow-hidden", "shadow-2xl", "grid", "grid-cols-1", "lg:grid-cols-12", "relative", "z-10", "border", "border-white/80"], [1, "lg:col-span-5", "bg-gradient-to-br", "from-[#7054C8]", "via-[#8165DA]", "to-[#A5A0F5]", "p-8", "sm:p-10", "text-white", "flex", "flex-col", "justify-between", "relative", "overflow-hidden"], [1, "absolute", "inset-0", "bg-radial-pattern", "opacity-10", "pointer-events-none"], [1, "absolute", "-bottom-16", "-left-16", "w-64", "h-64", "bg-white/10", "rounded-full", "blur-2xl"], [1, "absolute", "top-12", "-right-12", "w-48", "h-48", "bg-pink-400/20", "rounded-full", "blur-2xl"], [1, "relative", "z-10"], [1, "inline-flex", "items-center", "gap-3", "bg-white/15", "backdrop-blur-md", "px-4", "py-2", "rounded-2xl", "border", "border-white/20", "mb-8", "shadow-sm"], [1, "w-8", "h-8", "rounded-xl", "bg-white", "text-[#7054C8]", "flex", "items-center", "justify-center", "font-black", "text-lg", "shadow-sm"], [1, "pi", "pi-check", "font-bold"], [1, "font-extrabold", "tracking-tight", "text-xl"], [1, "text-3xl", "sm:text-4xl", "font-extrabold", "leading-tight", "tracking-tight", "mb-4", "text-white"], [1, "text-[#FCE7F3]"], [1, "text-purple-100", "text-sm", "sm:text-base", "leading-relaxed", "opacity-95"], [1, "relative", "z-10", "my-8", "space-y-3"], [1, "bg-white/15", "backdrop-blur-md", "p-4", "rounded-2xl", "border", "border-white/20", "shadow-lg", "transform", "-rotate-1", "hover:rotate-0", "transition-transform", "duration-300"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "flex", "items-center", "gap-2"], [1, "w-2.5", "h-2.5", "rounded-full", "bg-emerald-400", "animate-pulse"], [1, "text-xs", "font-semibold", "text-white/90"], [1, "text-[11px]", "bg-pink-200/30", "text-pink-100", "px-2.5", "py-0.5", "rounded-full", "font-medium"], [1, "text-xs", "text-white/95", "font-medium"], [1, "mt-2", "flex", "items-center", "justify-between", "text-[11px]", "text-purple-200"], [1, "pi", "pi-calendar", "mr-1"], [1, "bg-white/20", "backdrop-blur-md", "p-3.5", "rounded-2xl", "border", "border-white/25", "shadow-lg", "transform", "translate-x-3", "rotate-1", "hover:rotate-0", "transition-transform", "duration-300"], [1, "flex", "items-center", "gap-3"], [1, "w-8", "h-8", "rounded-xl", "bg-emerald-400/30", "text-emerald-200", "flex", "items-center", "justify-center"], [1, "pi", "pi-chart-pie", "text-sm"], [1, "text-xs", "font-semibold", "text-white"], [1, "text-[11px]", "text-purple-200"], [1, "relative", "z-10", "pt-4", "border-t", "border-white/15", "flex", "flex-wrap", "gap-2", "text-xs"], [1, "bg-white/10", "px-3", "py-1", "rounded-full", "backdrop-blur-sm"], [1, "lg:col-span-7", "bg-[#FFF9F2]", "p-8", "sm:p-12", "flex", "flex-col", "justify-between"], [1, "mb-8"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#7054C8]", "bg-purple-100", "px-3", "py-1", "rounded-full"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#332747]", "mt-3"], [1, "text-[#6b5d82]", "text-sm", "mt-1.5"], [1, "mb-6", "p-3.5", "rounded-2xl", "bg-rose-50", "border", "border-rose-200", "text-rose-700", "text-xs", "sm:text-sm", "flex", "items-start", "gap-2.5", "animate-fadeIn"], [1, "space-y-4", 3, "ngSubmit", "formGroup"], ["for", "email", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1.5"], [1, "relative"], [1, "absolute", "inset-y-0", "left-0", "pl-3.5", "flex", "items-center", "pointer-events-none", "text-[#6b5d82]"], [1, "pi", "pi-envelope", "text-sm"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "name@example.com", "autocomplete", "email", 1, "w-full", "pl-10", "pr-4", "py-3", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngClass"], [1, "mt-1", "text-xs", "text-rose-600", "flex", "items-center", "gap-1"], [1, "flex", "items-center", "justify-between", "mb-1.5"], ["for", "password", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider"], [1, "pi", "pi-lock", "text-sm"], ["id", "password", "formControlName", "password", "placeholder", "Enter your password", "autocomplete", "current-password", 1, "w-full", "pl-10", "pr-11", "py-3", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "type", "ngClass"], ["type", "button", 1, "absolute", "inset-y-0", "right-0", "pr-3.5", "flex", "items-center", "text-[#6b5d82]", "hover:text-[#7054C8]", "transition-colors", "focus:outline-hidden", 3, "click"], [1, "pt-2"], ["type", "submit", 1, "w-full", "py-3.5", "px-6", "rounded-xl", "font-bold", "text-white", "bg-gradient-to-r", "from-[#7054C8]", "via-[#7F63DE]", "to-[#A5A0F5]", "hover:opacity-95", "active:scale-[0.99]", "shadow-lg", "shadow-purple-500/25", "transition-all", "flex", "items-center", "justify-center", "gap-2", "cursor-pointer", "disabled:opacity-60", "disabled:cursor-not-allowed", 3, "disabled"], [1, "pt-5", "mt-5", "border-t", "border-purple-100", "text-center", "space-y-3"], [1, "text-sm", "text-[#6b5d82]"], ["routerLink", "/register", 1, "font-bold", "text-[#7054C8]", "hover:text-[#5e43b3]", "hover:underline", "transition-colors", "ml-1"], [1, "pt-3", "border-t", "border-purple-100/70", "flex", "items-center", "justify-between", "p-3", "rounded-2xl", "bg-purple-50/70", "border", "border-purple-200/60"], [1, "flex", "items-center", "gap-2", "text-left"], [1, "w-7", "h-7", "rounded-lg", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "text-xs", "shadow-xs"], [1, "pi", "pi-shield"], [1, "text-xs", "font-bold", "text-[#332747]"], [1, "text-[10px]", "text-[#6b5d82]"], ["routerLink", "/admin-login", 1, "px-3.5", "py-1.5", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-gradient-to-r", "from-[#7054C8]", "to-[#8C71E5]", "hover:opacity-95", "shadow-xs", "transition-all", "inline-flex", "items-center", "gap-1.5", "cursor-pointer"], [1, "pi", "pi-arrow-right", "text-[10px]"], [1, "pi", "pi-exclamation-circle", "text-rose-500", "mt-0.5", "text-base"], [1, "font-semibold"], [1, "text-rose-600/90", "text-xs", "mt-0.5"], [1, "pi", "pi-info-circle", "text-[11px]"], [1, "pi", "pi-spin", "pi-spinner", "text-base"], [1, "pi", "pi-arrow-right", "text-xs"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function LoginComponent_Template_button_click_2_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275element(3, "i");
      \u0275\u0275elementStart(4, "span");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(6, "div", 3)(7, "div", 4)(8, "div", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
      \u0275\u0275element(11, "div", 8)(12, "div", 9)(13, "div", 10);
      \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "div", 13);
      \u0275\u0275element(17, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "span", 15);
      \u0275\u0275text(19, "TaskFlow");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "h2", 16);
      \u0275\u0275text(21, " Manage Tasks with ");
      \u0275\u0275elementStart(22, "span", 17);
      \u0275\u0275text(23, "Elegance");
      \u0275\u0275elementEnd();
      \u0275\u0275text(24, ". ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 18);
      \u0275\u0275text(26, " A modern task management experience designed for both individual contributors and enterprise administrators. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 19)(28, "div", 20)(29, "div", 21)(30, "div", 22);
      \u0275\u0275element(31, "span", 23);
      \u0275\u0275elementStart(32, "span", 24);
      \u0275\u0275text(33, "Personal Productivity");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "span", 25);
      \u0275\u0275text(35, "High");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "p", 26);
      \u0275\u0275text(37, "Design Dreamy Lavender User Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 27)(39, "span");
      \u0275\u0275element(40, "i", 28);
      \u0275\u0275text(41, " Due in 2 days");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "span");
      \u0275\u0275text(43, "85% completed");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(44, "div", 29)(45, "div", 30)(46, "div", 31);
      \u0275\u0275element(47, "i", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div")(49, "p", 33);
      \u0275\u0275text(50, "Admin Analytics");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p", 34);
      \u0275\u0275text(52, "Real-time status tracking & user metrics");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(53, "div", 35)(54, "span", 36);
      \u0275\u0275text(55, "\u2726 Role-based Access");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "span", 36);
      \u0275\u0275text(57, "\u2726 Fastify Ready");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "span", 36);
      \u0275\u0275text(59, "\u2726 PrimeNG Powered");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 37)(61, "div")(62, "div", 38)(63, "span", 39);
      \u0275\u0275text(64, " Welcome Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "h1", 40);
      \u0275\u0275text(66, " Log in to your account ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "p", 41);
      \u0275\u0275text(68, " Enter your email and password to access your personal dashboard. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(69, LoginComponent_Conditional_69_Template, 7, 1, "div", 42);
      \u0275\u0275elementStart(70, "form", 43);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_70_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(71, "div")(72, "label", 44);
      \u0275\u0275text(73, " Email Address ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "div", 45)(75, "div", 46);
      \u0275\u0275element(76, "i", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "input", 48);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(78, LoginComponent_Conditional_78_Template, 4, 2, "div", 49);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "div")(80, "div", 50)(81, "label", 51);
      \u0275\u0275text(82, " Password ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 45)(84, "div", 46);
      \u0275\u0275element(85, "i", 52);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "input", 53);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "button", 54);
      \u0275\u0275listener("click", function LoginComponent_Template_button_click_87_listener() {
        return ctx.togglePasswordVisibility();
      });
      \u0275\u0275element(88, "i");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(89, LoginComponent_Conditional_89_Template, 4, 2, "div", 49);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "div", 55)(91, "button", 56);
      \u0275\u0275conditionalCreate(92, LoginComponent_Conditional_92_Template, 3, 0)(93, LoginComponent_Conditional_93_Template, 3, 0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(94, "div", 57)(95, "p", 58);
      \u0275\u0275text(96, " Don't have an account? ");
      \u0275\u0275elementStart(97, "a", 59);
      \u0275\u0275text(98, " Create an Account ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(99, "div", 60)(100, "div", 61)(101, "div", 62);
      \u0275\u0275element(102, "i", 63);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "div")(104, "p", 64);
      \u0275\u0275text(105, "Are you an Administrator?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(106, "p", 65);
      \u0275\u0275text(107, "Platform analytics & user management");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(108, "a", 66)(109, "span");
      \u0275\u0275text(110, "Admin Login");
      \u0275\u0275elementEnd();
      \u0275\u0275element(111, "i", 67);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to Light Mode" : "Switch to Dark Mode");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.themeService.isDarkMode() ? "pi pi-sun text-amber-400 text-sm" : "pi pi-moon text-[#7054C8] text-sm");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.themeService.isDarkMode() ? "Light Mode" : "Dark Mode");
      \u0275\u0275advance(64);
      \u0275\u0275conditional(ctx.errorMessage() ? 69 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.loginForm);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(16, _c0, ctx.f["email"].touched && ctx.f["email"].invalid, !ctx.f["email"].touched || ctx.f["email"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["email"].touched && ctx.f["email"].invalid ? 78 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275property("type", ctx.showPassword() ? "text" : "password")("ngClass", \u0275\u0275pureFunction2(19, _c0, ctx.f["password"].touched && ctx.f["password"].invalid, !ctx.f["password"].touched || ctx.f["password"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", ctx.showPassword() ? "Hide password" : "Show password");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.showPassword() ? "pi pi-eye-slash" : "pi pi-eye");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["password"].touched && ctx.f["password"].invalid ? 89 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 92 : 93);
    }
  }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n/*# sourceMappingURL=login.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<div class="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-[#EDE7FF] via-[#F5EEFF] to-[#FCE7F3] relative overflow-hidden">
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

  <!-- Subtle decorative glowing background orbs -->
  <div class="absolute -top-32 -left-32 w-96 h-96 bg-purple-300/40 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-300/40 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute top-1/2 left-1/4 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

  <!-- Main Container Card -->
  <div class="w-full max-w-5xl glass-card rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative z-10 border border-white/80">

    <!-- LEFT COLUMN: Decorative Branding & Illustration Panel -->
    <div class="lg:col-span-5 bg-gradient-to-br from-[#7054C8] via-[#8165DA] to-[#A5A0F5] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
      <!-- Background pattern overlay -->
      <div class="absolute inset-0 bg-radial-pattern opacity-10 pointer-events-none"></div>
      <div class="absolute -bottom-16 -left-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      <div class="absolute top-12 -right-12 w-48 h-48 bg-pink-400/20 rounded-full blur-2xl"></div>

      <!-- Brand Header -->
      <div class="relative z-10">
        <div class="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 mb-8 shadow-sm">
          <div class="w-8 h-8 rounded-xl bg-white text-[#7054C8] flex items-center justify-center font-black text-lg shadow-sm">
            <i class="pi pi-check font-bold"></i>
          </div>
          <span class="font-extrabold tracking-tight text-xl">TaskFlow</span>
        </div>

        <h2 class="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight mb-4 text-white">
          Manage Tasks with <span class="text-[#FCE7F3]">Elegance</span>.
        </h2>
        <p class="text-purple-100 text-sm sm:text-base leading-relaxed opacity-95">
          A modern task management experience designed for both individual contributors and enterprise administrators.
        </p>
      </div>

      <!-- Floating Mockup Visual Elements -->
      <div class="relative z-10 my-8 space-y-3">
        <!-- Floating Card 1 -->
        <div class="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-lg transform -rotate-1 hover:rotate-0 transition-transform duration-300">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-xs font-semibold text-white/90">Personal Productivity</span>
            </div>
            <span class="text-[11px] bg-pink-200/30 text-pink-100 px-2.5 py-0.5 rounded-full font-medium">High</span>
          </div>
          <p class="text-xs text-white/95 font-medium">Design Dreamy Lavender User Dashboard</p>
          <div class="mt-2 flex items-center justify-between text-[11px] text-purple-200">
            <span><i class="pi pi-calendar mr-1"></i> Due in 2 days</span>
            <span>85% completed</span>
          </div>
        </div>

        <!-- Floating Card 2 -->
        <div class="bg-white/20 backdrop-blur-md p-3.5 rounded-2xl border border-white/25 shadow-lg transform translate-x-3 rotate-1 hover:rotate-0 transition-transform duration-300">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl bg-emerald-400/30 text-emerald-200 flex items-center justify-center">
              <i class="pi pi-chart-pie text-sm"></i>
            </div>
            <div>
              <p class="text-xs font-semibold text-white">Admin Analytics</p>
              <p class="text-[11px] text-purple-200">Real-time status tracking & user metrics</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Pill Badges -->
      <div class="relative z-10 pt-4 border-t border-white/15 flex flex-wrap gap-2 text-xs">
        <span class="bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">\u2726 Role-based Access</span>
        <span class="bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">\u2726 Fastify Ready</span>
        <span class="bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">\u2726 PrimeNG Powered</span>
      </div>
    </div>

    <!-- RIGHT COLUMN: Login Form Panel -->
    <div class="lg:col-span-7 bg-[#FFF9F2] p-8 sm:p-12 flex flex-col justify-between">
      <div>
        <!-- Top Welcome Text -->
        <div class="mb-8">
          <span class="text-xs font-bold uppercase tracking-wider text-[#7054C8] bg-purple-100 px-3 py-1 rounded-full">
            Welcome Back
          </span>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-[#332747] mt-3">
            Log in to your account
          </h1>
          <p class="text-[#6b5d82] text-sm mt-1.5">
            Enter your email and password to access your personal dashboard.
          </p>
        </div>

        <!-- Error Alert Banner -->
        @if (errorMessage()) {
          <div class="mb-6 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
            <i class="pi pi-exclamation-circle text-rose-500 mt-0.5 text-base"></i>
            <div>
              <p class="font-semibold">Authentication Error</p>
              <p class="text-rose-600/90 text-xs mt-0.5">{{ errorMessage() }}</p>
            </div>
          </div>
        }

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <!-- Email Input Field -->
          <div>
            <label for="email" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-envelope text-sm"></i>
              </div>
              <input
                id="email"
                type="email"
                formControlName="email"
                placeholder="name@example.com"
                autocomplete="email"
                class="w-full pl-10 pr-4 py-3 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['email'].touched && f['email'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['email'].touched || f['email'].valid
                }"
              />
            </div>
            <!-- Validation Error Messages -->
            @if (f['email'].touched && f['email'].invalid) {
              <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <i class="pi pi-info-circle text-[11px]"></i>
                @if (f['email'].errors?.['required']) {
                  <span>Email address is required.</span>
                }
                @if (f['email'].errors?.['email']) {
                  <span>Please enter a valid email address (e.g. user&#64;taskflow.dev).</span>
                }
              </div>
            }
          </div>

          <!-- Password Input Field -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label for="password" class="block text-xs font-bold text-[#332747] uppercase tracking-wider">
                Password
              </label>
            </div>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-lock text-sm"></i>
              </div>
              <input
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                class="w-full pl-10 pr-11 py-3 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['password'].touched && f['password'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['password'].touched || f['password'].valid
                }"
              />
              <!-- Password Show/Hide Toggle Button -->
              <button
                type="button"
                (click)="togglePasswordVisibility()"
                class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#6b5d82] hover:text-[#7054C8] transition-colors focus:outline-hidden"
                [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              >
                <i [class]="showPassword() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
            <!-- Validation Error Messages -->
            @if (f['password'].touched && f['password'].invalid) {
              <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <i class="pi pi-info-circle text-[11px]"></i>
                @if (f['password'].errors?.['required']) {
                  <span>Password is required.</span>
                }
                @if (f['password'].errors?.['minlength']) {
                  <span>Password must be at least 6 characters long.</span>
                }
              </div>
            }
          </div>

          <!-- Submit Button -->
          <div class="pt-2">
            <button
              type="submit"
              [disabled]="isLoading()"
              class="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-[#7054C8] via-[#7F63DE] to-[#A5A0F5] hover:opacity-95 active:scale-[0.99] shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              @if (isLoading()) {
                <i class="pi pi-spin pi-spinner text-base"></i>
                <span>Signing in...</span>
              } @else {
                <span>Sign In</span>
                <i class="pi pi-arrow-right text-xs"></i>
              }
            </button>
          </div>
        </form>
      </div>

      <!-- Bottom Switch to Register & Admin Portal -->
      <div class="pt-5 mt-5 border-t border-purple-100 text-center space-y-3">
        <p class="text-sm text-[#6b5d82]">
          Don't have an account?
          <a
            routerLink="/register"
            class="font-bold text-[#7054C8] hover:text-[#5e43b3] hover:underline transition-colors ml-1"
          >
            Create an Account
          </a>
        </p>

        <!-- Dedicated Admin Login Button/Card -->
        <div class="pt-3 border-t border-purple-100/70 flex items-center justify-between p-3 rounded-2xl bg-purple-50/70 border border-purple-200/60">
          <div class="flex items-center gap-2 text-left">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center text-xs shadow-xs">
              <i class="pi pi-shield"></i>
            </div>
            <div>
              <p class="text-xs font-bold text-[#332747]">Are you an Administrator?</p>
              <p class="text-[10px] text-[#6b5d82]">Platform analytics & user management</p>
            </div>
          </div>
          <a
            routerLink="/admin-login"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#7054C8] to-[#8C71E5] hover:opacity-95 shadow-xs transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Admin Login</span>
            <i class="pi pi-arrow-right text-[10px]"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/components/login/login.component.css */\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/components/login/login.component.ts", lineNumber: 27 });
})();
export {
  LoginComponent
};
//# debugId=24d79274-366a-5051-8db2-89ea811ed5be
//# sourceMappingURL=chunk-GHVIPFA6.js.map
