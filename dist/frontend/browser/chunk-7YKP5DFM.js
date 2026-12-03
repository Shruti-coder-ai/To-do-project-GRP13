import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-MEIOYS3R.js";

// src/app/services/theme.service.ts
var ThemeService = class _ThemeService {
  THEME_KEY = "taskflow_theme_mode";
  // Reactive state signal for dark mode
  isDarkMode = signal(
    this.loadInitialTheme(),
    ...ngDevMode ? [{ debugName: "isDarkMode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.applyTheme(this.isDarkMode());
  }
  /**
   * Toggles between light and dark modes
   */
  toggleTheme() {
    const nextMode = !this.isDarkMode();
    this.isDarkMode.set(nextMode);
    this.applyTheme(nextMode);
    try {
      localStorage.setItem(this.THEME_KEY, nextMode ? "dark" : "light");
    } catch {
    }
  }
  /**
   * Sets a specific mode explicitly
   */
  setTheme(isDark) {
    this.isDarkMode.set(isDark);
    this.applyTheme(isDark);
    try {
      localStorage.setItem(this.THEME_KEY, isDark ? "dark" : "light");
    } catch {
    }
  }
  loadInitialTheme() {
    try {
      const saved = localStorage.getItem(this.THEME_KEY);
      if (saved) {
        return saved === "dark";
      }
      if (typeof window !== "undefined" && window.matchMedia) {
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
    } catch {
    }
    return false;
  }
  applyTheme(isDark) {
    if (typeof document === "undefined")
      return;
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
  static \u0275fac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  ThemeService
};
//# debugId=4a69a2cc-3a3c-55dc-93db-61555ef5f7b9
//# sourceMappingURL=chunk-7YKP5DFM.js.map
