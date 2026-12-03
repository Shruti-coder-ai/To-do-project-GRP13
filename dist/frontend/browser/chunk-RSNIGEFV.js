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
import {
  __objRest
} from "./chunk-7PLCLRNK.js";

// src/app/components/register/register.component.ts
var _c0 = (a0, a1) => ({ "border-rose-400 bg-rose-50/30": a0, "border-purple-200 hover:border-purple-300": a1 });
function RegisterComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275elementStart(2, "div")(3, "p", 59);
    \u0275\u0275text(4, "Registration Successful!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.successMessage());
  }
}
function RegisterComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275elementStart(2, "div")(3, "p", 62);
    \u0275\u0275text(4, "Registration Error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 63);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function RegisterComponent_Conditional_70_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Full name is required.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_70_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Name must be at least 2 characters.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275conditionalCreate(2, RegisterComponent_Conditional_70_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, RegisterComponent_Conditional_70_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.f["name"].errors?.["required"] ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["name"].errors?.["minlength"] ? 3 : -1);
  }
}
function RegisterComponent_Conditional_78_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email address is required.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_78_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Please enter a valid email format.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275conditionalCreate(2, RegisterComponent_Conditional_78_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, RegisterComponent_Conditional_78_Conditional_3_Template, 2, 0, "span");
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
function RegisterComponent_Conditional_89_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password is required.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_89_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "At least 6 characters required.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275conditionalCreate(2, RegisterComponent_Conditional_89_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, RegisterComponent_Conditional_89_Conditional_3_Template, 2, 0, "span");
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
function RegisterComponent_Conditional_99_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Please confirm your password.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_99_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Passwords do not match.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275conditionalCreate(2, RegisterComponent_Conditional_99_Conditional_2_Template, 2, 0, "span");
    \u0275\u0275conditionalCreate(3, RegisterComponent_Conditional_99_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.f["confirmPassword"].errors?.["required"] ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.f["confirmPassword"].errors?.["passwordMismatch"] ? 3 : -1);
  }
}
function RegisterComponent_Conditional_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 65);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Creating Account...");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Create Account");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "i", 66);
  }
}
function passwordMatchValidator(control) {
  const password = control.get("password");
  const confirmPassword = control.get("confirmPassword");
  if (!password || !confirmPassword) {
    return null;
  }
  if (confirmPassword.errors && !confirmPassword.errors["passwordMismatch"]) {
    return null;
  }
  if (password.value !== confirmPassword.value) {
    confirmPassword.setErrors({ passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    if (confirmPassword.hasError("passwordMismatch")) {
      const _a = confirmPassword.errors || {}, { passwordMismatch } = _a, remainingErrors = __objRest(_a, ["passwordMismatch"]);
      confirmPassword.setErrors(Object.keys(remainingErrors).length ? remainingErrors : null);
    }
    return null;
  }
}
var RegisterComponent = class _RegisterComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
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
  showConfirmPassword = signal(
    false,
    ...ngDevMode ? [{ debugName: "showConfirmPassword" }] : (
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
  successMessage = signal(
    null,
    ...ngDevMode ? [{ debugName: "successMessage" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Reactive Form Definition with cross-field password matching
  registerForm = this.fb.group({
    name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]],
    confirmPassword: ["", [Validators.required]]
  }, { validators: passwordMatchValidator });
  get f() {
    return this.registerForm.controls;
  }
  togglePasswordVisibility() {
    this.showPassword.update((val) => !val);
  }
  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.update((val) => !val);
  }
  onSubmit() {
    this.errorMessage.set(null);
    this.successMessage.set(null);
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    const { name, email, password } = this.registerForm.value;
    this.authService.register({ name, email, password }).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        const msg = response.message || "Account created successfully! Redirecting to login...";
        this.successMessage.set(msg);
        this.messageService.add({
          severity: "success",
          summary: "Registration Successful",
          detail: msg,
          life: 3e3
        });
        setTimeout(() => {
          this.router.navigate(["/login"]);
        }, 1500);
      },
      error: (err) => {
        this.isLoading.set(false);
        let errorMsg = "Registration failed. Please try again.";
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
          summary: "Registration Failed",
          detail: errorMsg,
          life: 4e3
        });
      }
    });
  }
  static \u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 109, vars: 37, consts: [[1, "min-h-screen", "w-full", "flex", "items-center", "justify-center", "p-4", "sm:p-6", "lg:p-8", "bg-gradient-to-br", "from-[#EDE7FF]", "via-[#F5EEFF]", "to-[#FCE7F3]", "relative", "overflow-hidden"], [1, "fixed", "top-5", "right-5", "z-50"], ["type", "button", "title", "Toggle Light / Dark Mode", 1, "px-3.5", "py-2", "rounded-2xl", "flex", "items-center", "gap-2", "text-xs", "font-bold", "shadow-md", "backdrop-blur-md", "transition-all", "duration-300", "cursor-pointer", "active:scale-95", "border", "border-purple-200/60", "dark:border-purple-700/50", "bg-white/85", "dark:bg-[#1E192F]/90", "text-[#332747]", "dark:text-[#EDE7FF]", "hover:bg-white", "dark:hover:bg-[#28213E]", 3, "click"], [1, "absolute", "-top-32", "-right-32", "w-96", "h-96", "bg-purple-300/40", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "absolute", "-bottom-32", "-left-32", "w-96", "h-96", "bg-pink-300/40", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "absolute", "top-1/3", "right-1/4", "w-80", "h-80", "bg-indigo-200/30", "rounded-full", "blur-3xl", "pointer-events-none"], [1, "w-full", "max-w-5xl", "glass-card", "rounded-3xl", "overflow-hidden", "shadow-2xl", "grid", "grid-cols-1", "lg:grid-cols-12", "relative", "z-10", "border", "border-white/80"], [1, "lg:col-span-5", "bg-gradient-to-br", "from-[#7054C8]", "via-[#8165DA]", "to-[#A5A0F5]", "p-8", "sm:p-10", "text-white", "flex", "flex-col", "justify-between", "relative", "overflow-hidden"], [1, "absolute", "inset-0", "bg-radial-pattern", "opacity-10", "pointer-events-none"], [1, "absolute", "-top-16", "-right-16", "w-64", "h-64", "bg-white/10", "rounded-full", "blur-2xl"], [1, "absolute", "bottom-12", "-left-12", "w-48", "h-48", "bg-pink-400/20", "rounded-full", "blur-2xl"], [1, "relative", "z-10"], [1, "inline-flex", "items-center", "gap-3", "bg-white/15", "backdrop-blur-md", "px-4", "py-2", "rounded-2xl", "border", "border-white/20", "mb-8", "shadow-sm"], [1, "w-8", "h-8", "rounded-xl", "bg-white", "text-[#7054C8]", "flex", "items-center", "justify-center", "font-black", "text-lg", "shadow-sm"], [1, "pi", "pi-check", "font-bold"], [1, "font-extrabold", "tracking-tight", "text-xl"], [1, "text-3xl", "sm:text-4xl", "font-extrabold", "leading-tight", "tracking-tight", "mb-4", "text-white"], [1, "text-[#FCE7F3]"], [1, "text-purple-100", "text-sm", "sm:text-base", "leading-relaxed", "opacity-95"], [1, "relative", "z-10", "my-6", "space-y-3"], [1, "bg-white/15", "backdrop-blur-md", "p-3.5", "rounded-2xl", "border", "border-white/20", "flex", "items-center", "gap-3"], [1, "w-8", "h-8", "rounded-xl", "bg-pink-300/30", "text-pink-100", "flex", "items-center", "justify-center", "font-bold"], [1, "pi", "pi-check-circle"], [1, "text-xs", "font-semibold", "text-white"], [1, "text-[11px]", "text-purple-200"], [1, "w-8", "h-8", "rounded-xl", "bg-emerald-300/30", "text-emerald-100", "flex", "items-center", "justify-center", "font-bold"], [1, "pi", "pi-shield"], [1, "relative", "z-10", "p-3", "rounded-2xl", "bg-white/10", "border", "border-white/15", "text-[11px]", "text-purple-100", "leading-snug"], [1, "pi", "pi-info-circle", "mr-1", "text-[#FCE7F3]"], [1, "lg:col-span-7", "bg-[#FFF9F2]", "p-8", "sm:p-12", "flex", "flex-col", "justify-between"], [1, "mb-6"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#7054C8]", "bg-purple-100", "px-3", "py-1", "rounded-full"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#332747]", "mt-3"], [1, "text-[#6b5d82]", "text-sm", "mt-1.5"], [1, "mb-6", "p-4", "rounded-2xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-xs", "sm:text-sm", "flex", "items-start", "gap-3", "animate-fadeIn"], [1, "mb-6", "p-3.5", "rounded-2xl", "bg-rose-50", "border", "border-rose-200", "text-rose-700", "text-xs", "sm:text-sm", "flex", "items-start", "gap-2.5", "animate-fadeIn"], [1, "space-y-3.5", 3, "ngSubmit", "formGroup"], ["for", "name", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1"], [1, "relative"], [1, "absolute", "inset-y-0", "left-0", "pl-3.5", "flex", "items-center", "pointer-events-none", "text-[#6b5d82]"], [1, "pi", "pi-user", "text-sm"], ["id", "name", "type", "text", "formControlName", "name", "placeholder", "e.g. John Doe", "autocomplete", "name", 1, "w-full", "pl-10", "pr-4", "py-2.5", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngClass"], [1, "mt-1", "text-xs", "text-rose-600", "flex", "items-center", "gap-1"], ["for", "reg-email", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1"], [1, "pi", "pi-envelope", "text-sm"], ["id", "reg-email", "type", "email", "formControlName", "email", "placeholder", "name@example.com", "autocomplete", "email", 1, "w-full", "pl-10", "pr-4", "py-2.5", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngClass"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-3.5"], ["for", "reg-password", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1"], [1, "pi", "pi-lock", "text-sm"], ["id", "reg-password", "formControlName", "password", "placeholder", "Min 6 characters", "autocomplete", "new-password", 1, "w-full", "pl-10", "pr-10", "py-2.5", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "type", "ngClass"], ["type", "button", 1, "absolute", "inset-y-0", "right-0", "pr-3", "flex", "items-center", "text-[#6b5d82]", "hover:text-[#7054C8]", "transition-colors", "focus:outline-hidden", 3, "click"], ["for", "confirmPassword", 1, "block", "text-xs", "font-bold", "text-[#332747]", "uppercase", "tracking-wider", "mb-1"], ["id", "confirmPassword", "formControlName", "confirmPassword", "placeholder", "Re-type password", "autocomplete", "new-password", 1, "w-full", "pl-10", "pr-10", "py-2.5", "bg-white", "rounded-xl", "border", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "type", "ngClass"], [1, "pt-3"], ["type", "submit", 1, "w-full", "py-3.5", "px-6", "rounded-xl", "font-bold", "text-white", "bg-gradient-to-r", "from-[#7054C8]", "via-[#7F63DE]", "to-[#A5A0F5]", "hover:opacity-95", "active:scale-[0.99]", "shadow-lg", "shadow-purple-500/25", "transition-all", "flex", "items-center", "justify-center", "gap-2", "cursor-pointer", "disabled:opacity-60", "disabled:cursor-not-allowed", 3, "disabled"], [1, "pt-5", "mt-5", "border-t", "border-purple-100", "text-center"], [1, "text-sm", "text-[#6b5d82]"], ["routerLink", "/login", 1, "font-bold", "text-[#7054C8]", "hover:text-[#5e43b3]", "hover:underline", "transition-colors", "ml-1"], [1, "pi", "pi-check-circle", "text-emerald-600", "mt-0.5", "text-base"], [1, "font-bold"], [1, "text-emerald-700", "text-xs", "mt-0.5"], [1, "pi", "pi-exclamation-circle", "text-rose-500", "mt-0.5", "text-base"], [1, "font-semibold"], [1, "text-rose-600/90", "text-xs", "mt-0.5"], [1, "pi", "pi-info-circle", "text-[11px]"], [1, "pi", "pi-spin", "pi-spinner", "text-base"], [1, "pi", "pi-user-plus", "text-xs"]], template: function RegisterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function RegisterComponent_Template_button_click_2_listener() {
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
      \u0275\u0275text(21, " Join the Future of ");
      \u0275\u0275elementStart(22, "span", 17);
      \u0275\u0275text(23, "Productivity");
      \u0275\u0275elementEnd();
      \u0275\u0275text(24, ". ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 18);
      \u0275\u0275text(26, " Sign up to organize your daily priorities, collaborate with team tasks, and achieve your goals with ease. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 19)(28, "div", 20)(29, "div", 21);
      \u0275\u0275element(30, "i", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div")(32, "p", 23);
      \u0275\u0275text(33, "Intuitive Task Workspace");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "p", 24);
      \u0275\u0275text(35, "Personal boards, priority tags, and due dates");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "div", 20)(37, "div", 25);
      \u0275\u0275element(38, "i", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div")(40, "p", 23);
      \u0275\u0275text(41, "Secure Architecture");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "p", 24);
      \u0275\u0275text(43, "Safe JWT tokens and role-based route guards");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(44, "div", 27);
      \u0275\u0275element(45, "i", 28);
      \u0275\u0275elementStart(46, "span");
      \u0275\u0275text(47, "Public registrations receive standard ");
      \u0275\u0275elementStart(48, "strong");
      \u0275\u0275text(49, "User");
      \u0275\u0275elementEnd();
      \u0275\u0275text(50, " access by default. Administrative roles are provisioned securely by the backend.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(51, "div", 29)(52, "div")(53, "div", 30)(54, "span", 31);
      \u0275\u0275text(55, " Get Started Free ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "h1", 32);
      \u0275\u0275text(57, " Create your account ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "p", 33);
      \u0275\u0275text(59, " Fill in your details below to set up your personal task management workspace. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(60, RegisterComponent_Conditional_60_Template, 7, 1, "div", 34);
      \u0275\u0275conditionalCreate(61, RegisterComponent_Conditional_61_Template, 7, 1, "div", 35);
      \u0275\u0275elementStart(62, "form", 36);
      \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_62_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(63, "div")(64, "label", 37);
      \u0275\u0275text(65, " Full Name ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "div", 38)(67, "div", 39);
      \u0275\u0275element(68, "i", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "input", 41);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(70, RegisterComponent_Conditional_70_Template, 4, 2, "div", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "div")(72, "label", 43);
      \u0275\u0275text(73, " Email Address ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "div", 38)(75, "div", 39);
      \u0275\u0275element(76, "i", 44);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "input", 45);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(78, RegisterComponent_Conditional_78_Template, 4, 2, "div", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "div", 46)(80, "div")(81, "label", 47);
      \u0275\u0275text(82, " Password ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "div", 38)(84, "div", 39);
      \u0275\u0275element(85, "i", 48);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "input", 49);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "button", 50);
      \u0275\u0275listener("click", function RegisterComponent_Template_button_click_87_listener() {
        return ctx.togglePasswordVisibility();
      });
      \u0275\u0275element(88, "i");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(89, RegisterComponent_Conditional_89_Template, 4, 2, "div", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "div")(91, "label", 51);
      \u0275\u0275text(92, " Confirm Password ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "div", 38)(94, "div", 39);
      \u0275\u0275element(95, "i", 48);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "input", 52);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "button", 50);
      \u0275\u0275listener("click", function RegisterComponent_Template_button_click_97_listener() {
        return ctx.toggleConfirmPasswordVisibility();
      });
      \u0275\u0275element(98, "i");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(99, RegisterComponent_Conditional_99_Template, 4, 2, "div", 42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(100, "div", 53)(101, "button", 54);
      \u0275\u0275conditionalCreate(102, RegisterComponent_Conditional_102_Template, 3, 0)(103, RegisterComponent_Conditional_103_Template, 3, 0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(104, "div", 55)(105, "p", 56);
      \u0275\u0275text(106, " Already have an account? ");
      \u0275\u0275elementStart(107, "a", 57);
      \u0275\u0275text(108, " Log In ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to Light Mode" : "Switch to Dark Mode");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.themeService.isDarkMode() ? "pi pi-sun text-amber-400 text-sm" : "pi pi-moon text-[#7054C8] text-sm");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.themeService.isDarkMode() ? "Light Mode" : "Dark Mode");
      \u0275\u0275advance(55);
      \u0275\u0275conditional(ctx.successMessage() ? 60 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 61 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.registerForm);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(25, _c0, ctx.f["name"].touched && ctx.f["name"].invalid, !ctx.f["name"].touched || ctx.f["name"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["name"].touched && ctx.f["name"].invalid ? 70 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(28, _c0, ctx.f["email"].touched && ctx.f["email"].invalid, !ctx.f["email"].touched || ctx.f["email"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["email"].touched && ctx.f["email"].invalid ? 78 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275property("type", ctx.showPassword() ? "text" : "password")("ngClass", \u0275\u0275pureFunction2(31, _c0, ctx.f["password"].touched && ctx.f["password"].invalid, !ctx.f["password"].touched || ctx.f["password"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", ctx.showPassword() ? "Hide password" : "Show password");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.showPassword() ? "pi pi-eye-slash" : "pi pi-eye");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["password"].touched && ctx.f["password"].invalid ? 89 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275property("type", ctx.showConfirmPassword() ? "text" : "password")("ngClass", \u0275\u0275pureFunction2(34, _c0, ctx.f["confirmPassword"].touched && ctx.f["confirmPassword"].invalid, !ctx.f["confirmPassword"].touched || ctx.f["confirmPassword"].valid));
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", ctx.showConfirmPassword() ? "Hide confirm password" : "Show confirm password");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.showConfirmPassword() ? "pi pi-eye-slash" : "pi pi-eye");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f["confirmPassword"].touched && ctx.f["confirmPassword"].invalid ? 99 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 102 : 103);
    }
  }, dependencies: [CommonModule, NgClass, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n/*# sourceMappingURL=register.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [CommonModule, ReactiveFormsModule, RouterLink], template: `<div class="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-[#EDE7FF] via-[#F5EEFF] to-[#FCE7F3] relative overflow-hidden">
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
  <div class="absolute -top-32 -right-32 w-96 h-96 bg-purple-300/40 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-pink-300/40 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>

  <!-- Main Container Card -->
  <div class="w-full max-w-5xl glass-card rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative z-10 border border-white/80">

    <!-- LEFT COLUMN: Decorative Visual & Benefits Panel -->
    <div class="lg:col-span-5 bg-gradient-to-br from-[#7054C8] via-[#8165DA] to-[#A5A0F5] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
      <!-- Background pattern overlay -->
      <div class="absolute inset-0 bg-radial-pattern opacity-10 pointer-events-none"></div>
      <div class="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      <div class="absolute bottom-12 -left-12 w-48 h-48 bg-pink-400/20 rounded-full blur-2xl"></div>

      <!-- Brand Header -->
      <div class="relative z-10">
        <div class="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 mb-8 shadow-sm">
          <div class="w-8 h-8 rounded-xl bg-white text-[#7054C8] flex items-center justify-center font-black text-lg shadow-sm">
            <i class="pi pi-check font-bold"></i>
          </div>
          <span class="font-extrabold tracking-tight text-xl">TaskFlow</span>
        </div>

        <h2 class="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight mb-4 text-white">
          Join the Future of <span class="text-[#FCE7F3]">Productivity</span>.
        </h2>
        <p class="text-purple-100 text-sm sm:text-base leading-relaxed opacity-95">
          Sign up to organize your daily priorities, collaborate with team tasks, and achieve your goals with ease.
        </p>
      </div>

      <!-- Checklist Benefits Cards -->
      <div class="relative z-10 my-6 space-y-3">
        <div class="bg-white/15 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-pink-300/30 text-pink-100 flex items-center justify-center font-bold">
            <i class="pi pi-check-circle"></i>
          </div>
          <div>
            <p class="text-xs font-semibold text-white">Intuitive Task Workspace</p>
            <p class="text-[11px] text-purple-200">Personal boards, priority tags, and due dates</p>
          </div>
        </div>

        <div class="bg-white/15 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-emerald-300/30 text-emerald-100 flex items-center justify-center font-bold">
            <i class="pi pi-shield"></i>
          </div>
          <div>
            <p class="text-xs font-semibold text-white">Secure Architecture</p>
            <p class="text-[11px] text-purple-200">Safe JWT tokens and role-based route guards</p>
          </div>
        </div>
      </div>

      <!-- Notice Banner: Default Role -->
      <div class="relative z-10 p-3 rounded-2xl bg-white/10 border border-white/15 text-[11px] text-purple-100 leading-snug">
        <i class="pi pi-info-circle mr-1 text-[#FCE7F3]"></i>
        <span>Public registrations receive standard <strong>User</strong> access by default. Administrative roles are provisioned securely by the backend.</span>
      </div>
    </div>

    <!-- RIGHT COLUMN: Registration Form Panel -->
    <div class="lg:col-span-7 bg-[#FFF9F2] p-8 sm:p-12 flex flex-col justify-between">
      <div>
        <!-- Top Header Text -->
        <div class="mb-6">
          <span class="text-xs font-bold uppercase tracking-wider text-[#7054C8] bg-purple-100 px-3 py-1 rounded-full">
            Get Started Free
          </span>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-[#332747] mt-3">
            Create your account
          </h1>
          <p class="text-[#6b5d82] text-sm mt-1.5">
            Fill in your details below to set up your personal task management workspace.
          </p>
        </div>

        <!-- Success Alert Banner -->
        @if (successMessage()) {
          <div class="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3 animate-fadeIn">
            <i class="pi pi-check-circle text-emerald-600 mt-0.5 text-base"></i>
            <div>
              <p class="font-bold">Registration Successful!</p>
              <p class="text-emerald-700 text-xs mt-0.5">{{ successMessage() }}</p>
            </div>
          </div>
        }

        <!-- Error Alert Banner -->
        @if (errorMessage()) {
          <div class="mb-6 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
            <i class="pi pi-exclamation-circle text-rose-500 mt-0.5 text-base"></i>
            <div>
              <p class="font-semibold">Registration Error</p>
              <p class="text-rose-600/90 text-xs mt-0.5">{{ errorMessage() }}</p>
            </div>
          </div>
        }

        <!-- Registration Form -->
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-3.5">
          <!-- Full Name Field -->
          <div>
            <label for="name" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1">
              Full Name
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-user text-sm"></i>
              </div>
              <input
                id="name"
                type="text"
                formControlName="name"
                placeholder="e.g. John Doe"
                autocomplete="name"
                class="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['name'].touched && f['name'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['name'].touched || f['name'].valid
                }"
              />
            </div>
            @if (f['name'].touched && f['name'].invalid) {
              <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <i class="pi pi-info-circle text-[11px]"></i>
                @if (f['name'].errors?.['required']) {
                  <span>Full name is required.</span>
                }
                @if (f['name'].errors?.['minlength']) {
                  <span>Name must be at least 2 characters.</span>
                }
              </div>
            }
          </div>

          <!-- Email Address Field -->
          <div>
            <label for="reg-email" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                <i class="pi pi-envelope text-sm"></i>
              </div>
              <input
                id="reg-email"
                type="email"
                formControlName="email"
                placeholder="name@example.com"
                autocomplete="email"
                class="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                [ngClass]="{
                  'border-rose-400 bg-rose-50/30': f['email'].touched && f['email'].invalid,
                  'border-purple-200 hover:border-purple-300': !f['email'].touched || f['email'].valid
                }"
              />
            </div>
            @if (f['email'].touched && f['email'].invalid) {
              <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <i class="pi pi-info-circle text-[11px]"></i>
                @if (f['email'].errors?.['required']) {
                  <span>Email address is required.</span>
                }
                @if (f['email'].errors?.['email']) {
                  <span>Please enter a valid email format.</span>
                }
              </div>
            }
          </div>

          <!-- Password & Confirm Password Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <!-- Password Field -->
            <div>
              <label for="reg-password" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1">
                Password
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                  <i class="pi pi-lock text-sm"></i>
                </div>
                <input
                  id="reg-password"
                  [type]="showPassword() ? 'text' : 'password'"
                  formControlName="password"
                  placeholder="Min 6 characters"
                  autocomplete="new-password"
                  class="w-full pl-10 pr-10 py-2.5 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                  [ngClass]="{
                    'border-rose-400 bg-rose-50/30': f['password'].touched && f['password'].invalid,
                    'border-purple-200 hover:border-purple-300': !f['password'].touched || f['password'].valid
                  }"
                />
                <button
                  type="button"
                  (click)="togglePasswordVisibility()"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center text-[#6b5d82] hover:text-[#7054C8] transition-colors focus:outline-hidden"
                  [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
                >
                  <i [class]="showPassword() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                </button>
              </div>
              @if (f['password'].touched && f['password'].invalid) {
                <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <i class="pi pi-info-circle text-[11px]"></i>
                  @if (f['password'].errors?.['required']) {
                    <span>Password is required.</span>
                  }
                  @if (f['password'].errors?.['minlength']) {
                    <span>At least 6 characters required.</span>
                  }
                </div>
              }
            </div>

            <!-- Confirm Password Field -->
            <div>
              <label for="confirmPassword" class="block text-xs font-bold text-[#332747] uppercase tracking-wider mb-1">
                Confirm Password
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">
                  <i class="pi pi-lock text-sm"></i>
                </div>
                <input
                  id="confirmPassword"
                  [type]="showConfirmPassword() ? 'text' : 'password'"
                  formControlName="confirmPassword"
                  placeholder="Re-type password"
                  autocomplete="new-password"
                  class="w-full pl-10 pr-10 py-2.5 bg-white rounded-xl border text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"
                  [ngClass]="{
                    'border-rose-400 bg-rose-50/30': f['confirmPassword'].touched && f['confirmPassword'].invalid,
                    'border-purple-200 hover:border-purple-300': !f['confirmPassword'].touched || f['confirmPassword'].valid
                  }"
                />
                <button
                  type="button"
                  (click)="toggleConfirmPasswordVisibility()"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center text-[#6b5d82] hover:text-[#7054C8] transition-colors focus:outline-hidden"
                  [attr.aria-label]="showConfirmPassword() ? 'Hide confirm password' : 'Show confirm password'"
                >
                  <i [class]="showConfirmPassword() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                </button>
              </div>
              @if (f['confirmPassword'].touched && f['confirmPassword'].invalid) {
                <div class="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <i class="pi pi-info-circle text-[11px]"></i>
                  @if (f['confirmPassword'].errors?.['required']) {
                    <span>Please confirm your password.</span>
                  }
                  @if (f['confirmPassword'].errors?.['passwordMismatch']) {
                    <span>Passwords do not match.</span>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Register Submit Button -->
          <div class="pt-3">
            <button
              type="submit"
              [disabled]="isLoading()"
              class="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-[#7054C8] via-[#7F63DE] to-[#A5A0F5] hover:opacity-95 active:scale-[0.99] shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              @if (isLoading()) {
                <i class="pi pi-spin pi-spinner text-base"></i>
                <span>Creating Account...</span>
              } @else {
                <span>Create Account</span>
                <i class="pi pi-user-plus text-xs"></i>
              }
            </button>
          </div>
        </form>
      </div>

      <!-- Bottom Switch to Login -->
      <div class="pt-5 mt-5 border-t border-purple-100 text-center">
        <p class="text-sm text-[#6b5d82]">
          Already have an account?
          <a
            routerLink="/login"
            class="font-bold text-[#7054C8] hover:text-[#5e43b3] hover:underline transition-colors ml-1"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/components/register/register.component.css */\n/*# sourceMappingURL=register.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/components/register/register.component.ts", lineNumber: 64 });
})();
export {
  RegisterComponent,
  passwordMatchValidator
};
//# debugId=3095c1b4-0230-5fd8-ae5a-b3f2e0e80187
//# sourceMappingURL=chunk-RSNIGEFV.js.map
