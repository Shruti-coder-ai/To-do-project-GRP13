import {
  TaskService
} from "./chunk-NT55EZFW.js";
import {
  ThemeService
} from "./chunk-7YKP5DFM.js";
import {
  AuthService,
  CommonModule,
  NgClass,
  Router,
  RouterLink,
  RouterLinkActive
} from "./chunk-7ZAZZXYT.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction2,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-MEIOYS3R.js";

// src/app/components/shared/navbar/navbar.component.ts
var _c0 = (a0, a1) => ({ "bg-purple-100 text-[#7054C8] dark:bg-purple-900/50 dark:text-purple-300": a0, "bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300": a1 });
function NavbarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.pageSubtitle, " ");
  }
}
function NavbarComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13)(4, "p", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 15);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r2 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r2.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r2.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(4, _c0, user_r2.role === "USER", user_r2.role === "ADMIN"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r2.role, " ");
  }
}
var NavbarComponent = class _NavbarComponent {
  authService = inject(AuthService);
  themeService = inject(ThemeService);
  pageTitle = "Dashboard";
  pageSubtitle = "";
  toggleSidebar = new EventEmitter();
  onToggle() {
    this.toggleSidebar.emit();
  }
  onLogout() {
    this.authService.logout();
  }
  static \u0275fac = function NavbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], inputs: { pageTitle: "pageTitle", pageSubtitle: "pageSubtitle" }, outputs: { toggleSidebar: "toggleSidebar" }, decls: 18, vars: 8, consts: [[1, "glass-card-subtle", "px-4", "sm:px-6", "py-3.5", "rounded-2xl", "flex", "items-center", "justify-between", "shadow-sm", "border", "border-white/60", "mb-6"], [1, "flex", "items-center", "gap-3"], ["type", "button", "aria-label", "Toggle navigation menu", 1, "lg:hidden", "w-10", "h-10", "rounded-xl", "bg-white/80", "hover:bg-white", "text-[#7054C8]", "flex", "items-center", "justify-center", "border", "border-purple-200", "shadow-xs", "focus:outline-hidden", "transition-colors", 3, "click"], [1, "pi", "pi-bars", "text-lg"], [1, "text-xl", "sm:text-2xl", "font-extrabold", "text-[#332747]", "tracking-tight", "leading-tight"], [1, "text-xs", "text-[#6b5d82]", "mt-0.5", "hidden", "sm:block"], [1, "flex", "items-center", "gap-2", "sm:gap-3"], ["type", "button", 1, "px-3", "py-2", "rounded-xl", "text-xs", "font-bold", "bg-white/90", "dark:bg-[#1E192F]", "hover:bg-purple-50", "dark:hover:bg-[#2A233F]", "text-[#7054C8]", "dark:text-purple-300", "border", "border-purple-200", "dark:border-purple-800/60", "shadow-xs", "transition-all", "flex", "items-center", "gap-1.5", "cursor-pointer", "active:scale-95", 3, "click", "title"], [1, "hidden", "sm:inline"], [1, "flex", "items-center", "gap-2.5", "bg-white/80", "dark:bg-[#1E192F]/80", "px-3", "py-1.5", "rounded-xl", "border", "border-purple-100", "dark:border-purple-800/40", "shadow-xs"], ["type", "button", "title", "Log out of application", 1, "px-3.5", "py-2", "rounded-xl", "text-xs", "font-bold", "bg-white/90", "dark:bg-[#1E192F]", "hover:bg-rose-50", "dark:hover:bg-rose-950/40", "text-rose-600", "hover:text-rose-700", "dark:text-rose-400", "border", "border-rose-200", "dark:border-rose-900/50", "shadow-xs", "transition-all", "flex", "items-center", "gap-1.5", "cursor-pointer", "active:scale-95", 3, "click"], [1, "pi", "pi-sign-out", "text-sm"], [1, "w-8", "h-8", "rounded-lg", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-xs", "shadow-xs"], [1, "text-left", "hidden", "md:block"], [1, "text-xs", "font-bold", "text-[#332747]", "dark:text-[#EDE7FF]", "leading-none", "truncate", "max-w-[140px]"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-1.5", "py-0.5", "rounded-md", "inline-block", "mt-1", 3, "ngClass"]], template: function NavbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_2_listener() {
        return ctx.onToggle();
      });
      \u0275\u0275element(3, "i", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div")(5, "h1", 4);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, NavbarComponent_Conditional_7_Template, 2, 1, "p", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 6)(9, "button", 7);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_9_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275element(10, "i");
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(13, NavbarComponent_Conditional_13_Template, 8, 7, "div", 9);
      \u0275\u0275elementStart(14, "button", 10);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_14_listener() {
        return ctx.onLogout();
      });
      \u0275\u0275element(15, "i", 11);
      \u0275\u0275elementStart(16, "span", 8);
      \u0275\u0275text(17, "Logout");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_6_0;
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ctx.pageTitle, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.pageSubtitle ? 7 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("title", ctx.themeService.isDarkMode() ? "Switch to Light Mode" : "Switch to Dark Mode");
      \u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to Light Mode" : "Switch to Dark Mode");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.themeService.isDarkMode() ? "pi pi-sun text-amber-400 text-sm" : "pi pi-moon text-[#7054C8] text-sm");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.themeService.isDarkMode() ? "Light" : "Dark");
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_6_0 = ctx.authService.currentUser()) ? 13 : -1, tmp_6_0);
    }
  }, dependencies: [CommonModule, NgClass], styles: ["\n/*# sourceMappingURL=navbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [CommonModule], template: `<header class="glass-card-subtle px-4 sm:px-6 py-3.5 rounded-2xl flex items-center justify-between shadow-sm border border-white/60 mb-6">
  <!-- Left: Mobile Menu Toggle & Title -->
  <div class="flex items-center gap-3">
    <!-- Hamburger button for mobile/tablet screens -->
    <button
      type="button"
      (click)="onToggle()"
      class="lg:hidden w-10 h-10 rounded-xl bg-white/80 hover:bg-white text-[#7054C8] flex items-center justify-center border border-purple-200 shadow-xs focus:outline-hidden transition-colors"
      aria-label="Toggle navigation menu"
    >
      <i class="pi pi-bars text-lg"></i>
    </button>

    <div>
      <h1 class="text-xl sm:text-2xl font-extrabold text-[#332747] tracking-tight leading-tight">
        {{ pageTitle }}
      </h1>
      @if (pageSubtitle) {
        <p class="text-xs text-[#6b5d82] mt-0.5 hidden sm:block">
          {{ pageSubtitle }}
        </p>
      }
    </div>
  </div>

  <!-- Right: User Info Chip, Role Badge & Actions -->
  <div class="flex items-center gap-2 sm:gap-3">
    <!-- Theme Mode Toggle Button -->
    <button
      type="button"
      (click)="themeService.toggleTheme()"
      class="px-3 py-2 rounded-xl text-xs font-bold bg-white/90 dark:bg-[#1E192F] hover:bg-purple-50 dark:hover:bg-[#2A233F] text-[#7054C8] dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 shadow-xs transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
      [title]="themeService.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
      [attr.aria-label]="themeService.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
    >
      <i [class]="themeService.isDarkMode() ? 'pi pi-sun text-amber-400 text-sm' : 'pi pi-moon text-[#7054C8] text-sm'"></i>
      <span class="hidden sm:inline">{{ themeService.isDarkMode() ? 'Light' : 'Dark' }}</span>
    </button>

    <!-- User Chip with Greeting -->
    @if (authService.currentUser(); as user) {
      <div class="flex items-center gap-2.5 bg-white/80 dark:bg-[#1E192F]/80 px-3 py-1.5 rounded-xl border border-purple-100 dark:border-purple-800/40 shadow-xs">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-xs shadow-xs">
          {{ user.name.charAt(0).toUpperCase() }}
        </div>
        <div class="text-left hidden md:block">
          <p class="text-xs font-bold text-[#332747] dark:text-[#EDE7FF] leading-none truncate max-w-[140px]">
            {{ user.name }}
          </p>
          <span
            class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md inline-block mt-1"
            [ngClass]="{
              'bg-purple-100 text-[#7054C8] dark:bg-purple-900/50 dark:text-purple-300': user.role === 'USER',
              'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300': user.role === 'ADMIN'
            }"
          >
            {{ user.role }}
          </span>
        </div>
      </div>
    }

    <!-- Logout Action Button -->
    <button
      type="button"
      (click)="onLogout()"
      class="px-3.5 py-2 rounded-xl text-xs font-bold bg-white/90 dark:bg-[#1E192F] hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 hover:text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 shadow-xs transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
      title="Log out of application"
    >
      <i class="pi pi-sign-out text-sm"></i>
      <span class="hidden sm:inline">Logout</span>
    </button>
  </div>
</header>
`, styles: ["/* src/app/components/shared/navbar/navbar.component.css */\n/*# sourceMappingURL=navbar.component.css.map */\n"] }]
  }], null, { pageTitle: [{
    type: Input
  }], pageSubtitle: [{
    type: Input
  }], toggleSidebar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src/app/components/shared/navbar/navbar.component.ts", lineNumber: 21 });
})();

// src/app/components/shared/sidebar/sidebar.component.ts
var _c02 = (a0, a1) => ({ "translate-x-0": a0, "-translate-x-full": a1 });
var _c1 = () => ({ exact: true });
var _c2 = (a0, a1) => ({ "bg-white/20 font-bold text-white shadow-xs": a0, "text-purple-100 hover:bg-white/10 hover:text-white": a1 });
var _c3 = (a0, a1) => ({ "bg-white/20 font-bold shadow-xs text-white": a0, "text-purple-100 hover:bg-white/10 hover:text-white": a1 });
function SidebarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "span", 16);
    \u0275\u0275text(2, " Workspace ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 17)(4, "li")(5, "a", 18);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_a_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275element(6, "i", 19);
    \u0275\u0275elementStart(7, "span", 20);
    \u0275\u0275text(8, "Task Board");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "li")(10, "a", 21);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275element(11, "i", 22);
    \u0275\u0275elementStart(12, "span", 20);
    \u0275\u0275text(13, "AI Productivity Insights");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "li")(15, "a", 23);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_a_click_15_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClose());
    });
    \u0275\u0275element(16, "i", 24);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18, "AI Goal Planner");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "i", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div")(21, "span", 16);
    \u0275\u0275text(22, " Filter Tasks ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ul", 17)(24, "li")(25, "button", 26);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("All"));
    });
    \u0275\u0275elementStart(26, "span", 3);
    \u0275\u0275element(27, "i", 27);
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29, "All Tasks");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "span", 28);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "li")(33, "button", 26);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("Pending"));
    });
    \u0275\u0275elementStart(34, "span", 3);
    \u0275\u0275element(35, "i", 29);
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37, "Pending");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "span", 30);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "li")(41, "button", 26);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_15_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setFilter("Completed"));
    });
    \u0275\u0275elementStart(42, "span", 3);
    \u0275\u0275element(43, "i", 31);
    \u0275\u0275elementStart(44, "span");
    \u0275\u0275text(45, "Completed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "span", 32);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(8, _c1));
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(9, _c1));
    \u0275\u0275advance(15);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c2, ctx_r1.taskService.activeFilter() === "All", ctx_r1.taskService.activeFilter() !== "All"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.taskService.userStatistics().totalTasks, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(13, _c2, ctx_r1.taskService.activeFilter() === "Pending", ctx_r1.taskService.activeFilter() !== "Pending"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.taskService.userStatistics().pendingTasks, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(16, _c2, ctx_r1.taskService.activeFilter() === "Completed", ctx_r1.taskService.activeFilter() !== "Completed"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.taskService.userStatistics().completedTasks, " ");
  }
}
function SidebarComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "span", 16);
    \u0275\u0275text(2, " Administration ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 17)(4, "li")(5, "button", 33);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_16_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectAdminTab("overview"));
    });
    \u0275\u0275element(6, "i", 34);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Analytics & Charts");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "li")(10, "button", 33);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_16_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectAdminTab("users"));
    });
    \u0275\u0275element(11, "i", 35);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "User Management");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "li")(15, "button", 33);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_16_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectAdminTab("tasks"));
    });
    \u0275\u0275element(16, "i", 36);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18, "All Platform Tasks");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "li")(20, "button", 33);
    \u0275\u0275listener("click", function SidebarComponent_Conditional_16_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectAdminTab("ai-monitor"));
    });
    \u0275\u0275element(21, "i", 37);
    \u0275\u0275elementStart(22, "span", 38)(23, "span");
    \u0275\u0275text(24, "AI User Monitor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 39);
    \u0275\u0275text(26, "AI");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(4, _c3, ctx_r1.activeAdminTab === "overview", ctx_r1.activeAdminTab !== "overview"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(7, _c3, ctx_r1.activeAdminTab === "users", ctx_r1.activeAdminTab !== "users"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c3, ctx_r1.activeAdminTab === "tasks", ctx_r1.activeAdminTab !== "tasks"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(13, _c3, ctx_r1.activeAdminTab === "ai-monitor", ctx_r1.activeAdminTab !== "ai-monitor"));
  }
}
function SidebarComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 41)(4, "div", 42)(5, "p", 43);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 44);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r5 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r5.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(user_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.email);
  }
}
var SidebarComponent = class _SidebarComponent {
  authService = inject(AuthService);
  taskService = inject(TaskService);
  router = inject(Router);
  isOpen = false;
  activeAdminTab = "overview";
  closeSidebar = new EventEmitter();
  adminTabSelected = new EventEmitter();
  onClose() {
    this.closeSidebar.emit();
  }
  setFilter(filter) {
    this.taskService.activeFilter.set(filter);
    if (!this.router.url.includes("/user/dashboard")) {
      this.router.navigate(["/user/dashboard"]);
    }
    this.closeSidebar.emit();
  }
  selectAdminTab(tab) {
    this.adminTabSelected.emit(tab);
    if (!this.router.url.includes("/admin/dashboard")) {
      this.router.navigate(["/admin/dashboard"]);
    }
    this.closeSidebar.emit();
  }
  onLogout() {
    this.authService.logout();
  }
  static \u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], inputs: { isOpen: "isOpen", activeAdminTab: "activeAdminTab" }, outputs: { closeSidebar: "closeSidebar", adminTabSelected: "adminTabSelected" }, decls: 23, vars: 9, consts: [["aria-hidden", "true", 1, "fixed", "inset-0", "bg-black/40", "backdrop-blur-xs", "z-40", "lg:hidden", "transition-opacity"], [1, "fixed", "top-0", "lg:top-4", "bottom-0", "lg:bottom-auto", "left-0", "lg:left-4", "z-50", "w-72", "h-screen", "lg:h-[calc(100vh-2rem)]", "bg-gradient-to-b", "from-[#7054C8]", "via-[#6549BE]", "to-[#5337A8]", "text-white", "flex", "flex-col", "overflow-y-auto", "p-6", "shadow-2xl", "transition-transform", "duration-300", "ease-in-out", "lg:translate-x-0", "rounded-r-3xl", "lg:rounded-3xl", 3, "ngClass"], [1, "flex", "items-center", "justify-between", "pb-6", "mb-6", "border-b", "border-white/15"], [1, "flex", "items-center", "gap-3"], [1, "w-10", "h-10", "rounded-2xl", "bg-white", "text-[#7054C8]", "flex", "items-center", "justify-center", "font-black", "text-xl", "shadow-md"], [1, "pi", "pi-check"], [1, "font-extrabold", "text-xl", "tracking-tight", "text-white", "block"], [1, "text-[11px]", "text-[#FCE7F3]", "font-medium", "tracking-wide"], ["type", "button", "aria-label", "Close sidebar", 1, "lg:hidden", "text-white/80", "hover:text-white", "p-2", "rounded-xl", "hover:bg-white/10", 3, "click"], [1, "pi", "pi-times", "text-lg"], [1, "space-y-6"], [1, "mt-auto", "pt-6", "border-t", "border-white/15"], [1, "flex", "items-center", "gap-3", "bg-white/10", "p-3", "rounded-2xl", "mb-3"], ["type", "button", 1, "w-full", "flex", "items-center", "justify-center", "gap-2", "px-4", "py-2.5", "rounded-xl", "text-xs", "font-bold", "bg-white/15", "hover:bg-rose-500/80", "text-white", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-sign-out", "text-sm"], ["aria-hidden", "true", 1, "fixed", "inset-0", "bg-black/40", "backdrop-blur-xs", "z-40", "lg:hidden", "transition-opacity", 3, "click"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-purple-200/80", "px-3", "mb-2", "block"], [1, "space-y-1"], ["routerLink", "/user/dashboard", "routerLinkActive", "bg-white/20 font-bold shadow-xs text-white", 1, "flex", "items-center", "gap-3", "px-3.5", "py-2.5", "rounded-xl", "text-sm", "text-purple-100", "hover:bg-white/10", "hover:text-white", "transition-all", "min-w-0", 3, "click", "routerLinkActiveOptions"], [1, "pi", "pi-th-large", "text-base", "shrink-0"], [1, "truncate"], ["routerLink", "/user/ai-insights", "routerLinkActive", "bg-white/20 font-bold shadow-xs text-white", "data-testid", "sidebar-ai-insights-link", 1, "flex", "items-center", "gap-3", "px-3.5", "py-2.5", "rounded-xl", "text-sm", "text-purple-100", "hover:bg-white/10", "hover:text-white", "transition-all", "min-w-0", 3, "click", "routerLinkActiveOptions"], [1, "pi", "pi-sparkles", "text-base", "shrink-0"], ["routerLink", "/user/ai-planner", "routerLinkActive", "bg-white/20 font-bold shadow-xs text-white", 1, "flex", "items-center", "gap-3", "px-3.5", "py-2.5", "rounded-xl", "text-sm", "text-purple-100", "bg-white/10", "hover:bg-white/20", "hover:text-white", "transition-all", 3, "click"], [1, "pi", "pi-sparkles", "text-base", "text-white"], [1, "pi", "pi-angle-right", "ml-auto", "text-xs", "text-purple-200"], ["type", "button", 1, "w-full", "flex", "items-center", "justify-between", "px-3.5", "py-2", "rounded-xl", "text-sm", "transition-all", "text-left", "cursor-pointer", 3, "click", "ngClass"], [1, "pi", "pi-list", "text-sm"], [1, "text-[11px]", "px-2", "py-0.5", "rounded-full", "bg-white/20", "text-white", "font-semibold"], [1, "pi", "pi-clock", "text-sm", "text-amber-300"], [1, "text-[11px]", "px-2", "py-0.5", "rounded-full", "bg-amber-400/30", "text-amber-100", "font-semibold"], [1, "pi", "pi-check-circle", "text-sm", "text-emerald-300"], [1, "text-[11px]", "px-2", "py-0.5", "rounded-full", "bg-emerald-400/30", "text-emerald-100", "font-semibold"], ["type", "button", 1, "w-full", "flex", "items-center", "gap-3", "px-3.5", "py-2.5", "rounded-xl", "text-sm", "transition-all", "text-left", "cursor-pointer", 3, "click", "ngClass"], [1, "pi", "pi-chart-pie", "text-base", "text-[#FCE7F3]"], [1, "pi", "pi-users", "text-base", "text-[#FCE7F3]"], [1, "pi", "pi-list-check", "text-base", "text-[#FCE7F3]"], [1, "pi", "pi-sparkles", "text-base", "text-[#FCE7F3]"], [1, "flex", "items-center", "justify-between", "flex-1"], [1, "text-[9px]", "bg-pink-400/40", "text-pink-100", "border", "border-pink-300/40", "px-1.5", "py-0.5", "rounded-full", "font-extrabold", "uppercase", "tracking-wider"], [1, "w-10", "h-10", "rounded-xl", "bg-white/20", "flex", "items-center", "justify-center", "font-bold", "text-white"], [1, "truncate", "flex-1"], [1, "flex", "items-center", "gap-1.5"], [1, "text-xs", "font-bold", "text-white", "truncate"], [1, "text-[11px]", "text-purple-200", "truncate"]], template: function SidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SidebarComponent_Conditional_0_Template, 1, 0, "div", 0);
      \u0275\u0275elementStart(1, "aside", 1)(2, "div")(3, "div", 2)(4, "div", 3)(5, "div", 4);
      \u0275\u0275element(6, "i", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "span", 6);
      \u0275\u0275text(9, "TaskFlow");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 7);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "button", 8);
      \u0275\u0275listener("click", function SidebarComponent_Template_button_click_12_listener() {
        return ctx.onClose();
      });
      \u0275\u0275element(13, "i", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "nav", 10);
      \u0275\u0275conditionalCreate(15, SidebarComponent_Conditional_15_Template, 48, 19);
      \u0275\u0275conditionalCreate(16, SidebarComponent_Conditional_16_Template, 27, 16, "div");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 11);
      \u0275\u0275conditionalCreate(18, SidebarComponent_Conditional_18_Template, 9, 3, "div", 12);
      \u0275\u0275elementStart(19, "button", 13);
      \u0275\u0275listener("click", function SidebarComponent_Template_button_click_19_listener() {
        return ctx.onLogout();
      });
      \u0275\u0275element(20, "i", 14);
      \u0275\u0275elementStart(21, "span");
      \u0275\u0275text(22, "Log Out");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_5_0;
      \u0275\u0275conditional(ctx.isOpen ? 0 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(6, _c02, ctx.isOpen, !ctx.isOpen));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", ctx.authService.isAdmin() ? "Admin Workspace" : "Personal Workspace", " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.authService.isUser() ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.authService.isAdmin() ? 16 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_5_0 = ctx.authService.currentUser()) ? 18 : -1, tmp_5_0);
    }
  }, dependencies: [CommonModule, NgClass, RouterLink, RouterLinkActive], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 0;\n  flex: 0 0 0;\n}\n@media (min-width: 64rem) {\n  [_nghost-%COMP%] {\n    width: 19rem;\n    flex-basis: 19rem;\n  }\n}\n/*# sourceMappingURL=sidebar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{ selector: "app-sidebar", standalone: true, imports: [CommonModule, RouterLink, RouterLinkActive], template: `<!-- Mobile Backdrop Overlay -->\r
@if (isOpen) {\r
  <div\r
    (click)="onClose()"\r
    class="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"\r
    aria-hidden="true"\r
  ></div>\r
}\r
\r
<!-- Sidebar Container -->\r
<aside\r
  class="fixed top-0 lg:top-4 bottom-0 lg:bottom-auto left-0 lg:left-4 z-50 w-72 h-screen lg:h-[calc(100vh-2rem)] bg-gradient-to-b from-[#7054C8] via-[#6549BE] to-[#5337A8] text-white flex flex-col overflow-y-auto p-6 shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 rounded-r-3xl lg:rounded-3xl"\r
  [ngClass]="{\r
    'translate-x-0': isOpen,\r
    '-translate-x-full': !isOpen\r
  }"\r
>\r
  <!-- Top: Brand Header & Close Button (Mobile) -->\r
  <div>\r
    <div class="flex items-center justify-between pb-6 mb-6 border-b border-white/15">\r
      <div class="flex items-center gap-3">\r
        <div class="w-10 h-10 rounded-2xl bg-white text-[#7054C8] flex items-center justify-center font-black text-xl shadow-md">\r
          <i class="pi pi-check"></i>\r
        </div>\r
        <div>\r
          <span class="font-extrabold text-xl tracking-tight text-white block">TaskFlow</span>\r
          <span class="text-[11px] text-[#FCE7F3] font-medium tracking-wide">\r
            {{ authService.isAdmin() ? 'Admin Workspace' : 'Personal Workspace' }}\r
          </span>\r
        </div>\r
      </div>\r
\r
      <!-- Close button on mobile -->\r
      <button\r
        type="button"\r
        (click)="onClose()"\r
        class="lg:hidden text-white/80 hover:text-white p-2 rounded-xl hover:bg-white/10"\r
        aria-label="Close sidebar"\r
      >\r
        <i class="pi pi-times text-lg"></i>\r
      </button>\r
    </div>\r
\r
    <!-- Navigation Menu -->\r
    <nav class="space-y-6">\r
\r
      <!-- USER NAVIGATION LINKS -->\r
      @if (authService.isUser()) {\r
        <div>\r
          <span class="text-[11px] font-bold uppercase tracking-wider text-purple-200/80 px-3 mb-2 block">\r
            Workspace\r
          </span>\r
          <ul class="space-y-1">\r
            <li>\r
              <a\r
                routerLink="/user/dashboard"\r
                routerLinkActive="bg-white/20 font-bold shadow-xs text-white"\r
                [routerLinkActiveOptions]="{ exact: true }"\r
                (click)="onClose()"\r
                class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-purple-100 hover:bg-white/10 hover:text-white transition-all min-w-0"\r
              >\r
                <i class="pi pi-th-large text-base shrink-0"></i>\r
                <span class="truncate">Task Board</span>\r
              </a>\r
            </li>\r
            <li>\r
              <a\r
                routerLink="/user/ai-insights"\r
                routerLinkActive="bg-white/20 font-bold shadow-xs text-white"\r
                [routerLinkActiveOptions]="{ exact: true }"\r
                (click)="onClose()"\r
                data-testid="sidebar-ai-insights-link"\r
                class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-purple-100 hover:bg-white/10 hover:text-white transition-all min-w-0"\r
              >\r
                <i class="pi pi-sparkles text-base shrink-0"></i>\r
                <span class="truncate">AI Productivity Insights</span>\r
              </a>\r
            </li>\r
            <li>\r
  <a\r
    routerLink="/user/ai-planner"\r
    routerLinkActive="bg-white/20 font-bold shadow-xs text-white"\r
    (click)="onClose()"\r
    class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl\r
           text-sm text-purple-100 bg-white/10\r
           hover:bg-white/20 hover:text-white transition-all"\r
  >\r
    <i class="pi pi-sparkles text-base text-white"></i>\r
    <span>AI Goal Planner</span>\r
    <i class="pi pi-angle-right ml-auto text-xs text-purple-200"></i>\r
  </a>\r
</li>\r
          </ul>\r
        </div>\r
\r
        <!-- Task Filters Section for User -->\r
        <div>\r
          <span class="text-[11px] font-bold uppercase tracking-wider text-purple-200/80 px-3 mb-2 block">\r
            Filter Tasks\r
          </span>\r
          <ul class="space-y-1">\r
            <li>\r
              <button\r
                type="button"\r
                (click)="setFilter('All')"\r
                class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold text-white shadow-xs': taskService.activeFilter() === 'All',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': taskService.activeFilter() !== 'All'\r
                }"\r
              >\r
                <span class="flex items-center gap-3">\r
                  <i class="pi pi-list text-sm"></i>\r
                  <span>All Tasks</span>\r
                </span>\r
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-white/20 text-white font-semibold">\r
                  {{ taskService.userStatistics().totalTasks }}\r
                </span>\r
              </button>\r
            </li>\r
\r
            <li>\r
              <button\r
                type="button"\r
                (click)="setFilter('Pending')"\r
                class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold text-white shadow-xs': taskService.activeFilter() === 'Pending',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': taskService.activeFilter() !== 'Pending'\r
                }"\r
              >\r
                <span class="flex items-center gap-3">\r
                  <i class="pi pi-clock text-sm text-amber-300"></i>\r
                  <span>Pending</span>\r
                </span>\r
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/30 text-amber-100 font-semibold">\r
                  {{ taskService.userStatistics().pendingTasks }}\r
                </span>\r
              </button>\r
            </li>\r
\r
            <li>\r
              <button\r
                type="button"\r
                (click)="setFilter('Completed')"\r
                class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold text-white shadow-xs': taskService.activeFilter() === 'Completed',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': taskService.activeFilter() !== 'Completed'\r
                }"\r
              >\r
                <span class="flex items-center gap-3">\r
                  <i class="pi pi-check-circle text-sm text-emerald-300"></i>\r
                  <span>Completed</span>\r
                </span>\r
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-400/30 text-emerald-100 font-semibold">\r
                  {{ taskService.userStatistics().completedTasks }}\r
                </span>\r
              </button>\r
            </li>\r
          </ul>\r
        </div>\r
      }\r
\r
      <!-- ADMIN NAVIGATION LINKS -->\r
      @if (authService.isAdmin()) {\r
        <div>\r
          <span class="text-[11px] font-bold uppercase tracking-wider text-purple-200/80 px-3 mb-2 block">\r
            Administration\r
          </span>\r
          <ul class="space-y-1">\r
            <li>\r
              <button\r
                type="button"\r
                (click)="selectAdminTab('overview')"\r
                class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold shadow-xs text-white': activeAdminTab === 'overview',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': activeAdminTab !== 'overview'\r
                }"\r
              >\r
                <i class="pi pi-chart-pie text-base text-[#FCE7F3]"></i>\r
                <span>Analytics & Charts</span>\r
              </button>\r
            </li>\r
\r
            <li>\r
              <button\r
                type="button"\r
                (click)="selectAdminTab('users')"\r
                class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold shadow-xs text-white': activeAdminTab === 'users',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': activeAdminTab !== 'users'\r
                }"\r
              >\r
                <i class="pi pi-users text-base text-[#FCE7F3]"></i>\r
                <span>User Management</span>\r
              </button>\r
            </li>\r
\r
            <li>\r
              <button\r
                type="button"\r
                (click)="selectAdminTab('tasks')"\r
                class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold shadow-xs text-white': activeAdminTab === 'tasks',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': activeAdminTab !== 'tasks'\r
                }"\r
              >\r
                <i class="pi pi-list-check text-base text-[#FCE7F3]"></i>\r
                <span>All Platform Tasks</span>\r
              </button>\r
            </li>\r
\r
            <li>\r
              <button\r
                type="button"\r
                (click)="selectAdminTab('ai-monitor')"\r
                class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all text-left cursor-pointer"\r
                [ngClass]="{\r
                  'bg-white/20 font-bold shadow-xs text-white': activeAdminTab === 'ai-monitor',\r
                  'text-purple-100 hover:bg-white/10 hover:text-white': activeAdminTab !== 'ai-monitor'\r
                }"\r
              >\r
                <i class="pi pi-sparkles text-base text-[#FCE7F3]"></i>\r
                <span class="flex items-center justify-between flex-1">\r
                  <span>AI User Monitor</span>\r
                  <span class="text-[9px] bg-pink-400/40 text-pink-100 border border-pink-300/40 px-1.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider">AI</span>\r
                </span>\r
              </button>\r
            </li>\r
          </ul>\r
        </div>\r
      }\r
    </nav>\r
  </div>\r
\r
  <!-- Bottom: User Profile Info & Logout -->\r
  <div class="mt-auto pt-6 border-t border-white/15">\r
    @if (authService.currentUser(); as user) {\r
      <div class="flex items-center gap-3 bg-white/10 p-3 rounded-2xl mb-3">\r
        <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold text-white">\r
          {{ user.name.charAt(0).toUpperCase() }}\r
        </div>\r
        <div class="truncate flex-1">\r
          <div class="flex items-center gap-1.5">\r
            <p class="text-xs font-bold text-white truncate">{{ user.name }}</p>\r
          </div>\r
          <p class="text-[11px] text-purple-200 truncate">{{ user.email }}</p>\r
        </div>\r
      </div>\r
    }\r
\r
    <button\r
      type="button"\r
      (click)="onLogout()"\r
      class="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 hover:bg-rose-500/80 text-white transition-colors cursor-pointer"\r
    >\r
      <i class="pi pi-sign-out text-sm"></i>\r
      <span>Log Out</span>\r
    </button>\r
  </div>\r
</aside>\r
`, styles: ["/* src/app/components/shared/sidebar/sidebar.component.css */\n:host {\n  display: block;\n  width: 0;\n  flex: 0 0 0;\n}\n@media (min-width: 64rem) {\n  :host {\n    width: 19rem;\n    flex-basis: 19rem;\n  }\n}\n/*# sourceMappingURL=sidebar.component.css.map */\n"] }]
  }], null, { isOpen: [{
    type: Input
  }], activeAdminTab: [{
    type: Input
  }], closeSidebar: [{
    type: Output
  }], adminTabSelected: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src/app/components/shared/sidebar/sidebar.component.ts", lineNumber: 22 });
})();

export {
  NavbarComponent,
  SidebarComponent
};
//# debugId=111782ce-6149-5150-9e1f-f99e5521b02e
//# sourceMappingURL=chunk-J5Z2VIE7.js.map
