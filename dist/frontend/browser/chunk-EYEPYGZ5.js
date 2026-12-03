import {
  A,
  B,
  C,
  FilterMatchMode,
  H,
  K,
  N,
  OverlayService,
  SharedModule,
  TranslationKeys,
  Z,
  ae,
  b,
  c,
  fe,
  l,
  m,
  p,
  s,
  se,
  x
} from "./chunk-MRFW7QM6.js";
import {
  CommonModule,
  DomSanitizer,
  NgTemplateOutlet,
  isPlatformBrowser,
  isPlatformServer
} from "./chunk-7ZAZZXYT.js";
import {
  APP_ID,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  HostBinding,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  PLATFORM_ID,
  Renderer2,
  SecurityContext,
  Subject,
  ViewChild,
  ViewEncapsulation,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  forwardRef,
  inject,
  input,
  isDevMode,
  isSignal,
  makeEnvironmentProviders,
  model,
  numberAttribute,
  output,
  provideAppInitializer,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElement,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-MEIOYS3R.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-7PLCLRNK.js";

// node_modules/@primeicons/core/dist/esm/utils.mjs
function a(n4) {
  if (!(n4 == null || n4 === "")) return typeof n4 == "number" || /^\d+(\.\d+)?$/.test(n4) ? `${n4}px` : `${n4}`;
}

// node_modules/@primeuix/utils/dist/classnames/index.mjs
function a2(...t3) {
  let e5 = [];
  for (let n4 = 0; n4 < t3.length; n4++) {
    let r3 = t3[n4];
    if (!r3) continue;
    let s4 = typeof r3;
    if (s4 === "string" || s4 === "number") e5.push(r3);
    else if (s4 === "object") {
      let o3 = Array.isArray(r3) ? [a2(...r3)] : Object.entries(r3).map(([i4, f3]) => f3 ? i4 : void 0);
      e5 = o3.length ? e5.concat(o3.filter((i4) => !!i4)) : e5;
    }
  }
  return e5.join(" ").trim();
}
var p2;
var g = (t3) => t3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function d(t3) {
  let { prefix: e5, from: n4 = "p", keep: r3 = [] } = typeof t3 == "object" && t3 !== null ? t3 : { prefix: t3 };
  return { prefix: e5 && e5 !== n4 ? e5 : void 0, from: n4, keep: r3 };
}
function x2(t3, e5, n4) {
  let r3 = `${e5}
${t3}
${n4.join(`
`)}`;
  p2 != null || (p2 = /* @__PURE__ */ new Map());
  let s4 = p2.get(r3);
  if (!s4) {
    let o3 = n4.length ? `(?!${g(e5)}-(?:${n4.map(g).join("|")})(?!\\w))` : "", i4 = `(?!${g(`${t3}-`)})${o3}`, f3 = g(`${e5}-`);
    s4 = { token: new RegExp(`(^|\\s)${i4}${f3}(?=[a-z])`, "g"), dot: new RegExp(`\\.${i4}${f3}(?=[a-z])`, "g"), attribute: /\[\s*class\s*([~|^$*]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\s"'\]]+))/gi, value: new RegExp(`(^|\\s)${i4}${f3}(?=[a-z]|$)`, "g") }, p2.size > 32 && p2.clear(), p2.set(r3, s4);
  }
  return s4;
}
function O(t3, ...e5) {
  let n4 = a2(...e5), { prefix: r3, from: s4, keep: o3 } = d(t3);
  return !n4 || !r3 ? n4 : n4.replace(x2(r3, s4, o3).token, `$1${r3}-`);
}
function y(t3, e5) {
  let { prefix: n4, from: r3, keep: s4 } = d(t3);
  if (!e5 || !n4) return e5;
  let { dot: o3, attribute: i4, value: f3 } = x2(n4, r3, s4), R5 = (c6) => c6.replace(f3, `$1${n4}-`);
  return e5.replace(o3, `.${n4}-`).replace(i4, (c6, E5, u3, m4, h3) => {
    var k4, P6;
    let $4 = (P6 = (k4 = u3 != null ? u3 : m4) != null ? k4 : h3) != null ? P6 : "", l5 = u3 !== void 0 ? '"' : m4 !== void 0 ? "'" : "";
    return c6.slice(0, c6.length - $4.length - l5.length * 2) + l5 + R5($4) + l5;
  });
}

// node_modules/@primeicons/angular/fesm2022/primeicons-angular-core.mjs
var ICON_TEMPLATE = `
        @for (node of iconNodes(); track node[1]['key'] || $index) {
            @switch (node[0]) {
                @case ('path') {
                    <svg:path
                        [attr.d]="node[1]['d']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.fill-rule]="node[1]['fillRule']"
                        [attr.clip-rule]="node[1]['clipRule']"
                        [attr.stroke]="node[1]['stroke']"
                        [attr.stroke-width]="node[1]['strokeWidth']"
                        [attr.stroke-opacity]="node[1]['strokeOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('circle') {
                    <svg:circle
                        [attr.cx]="node[1]['cx']"
                        [attr.cy]="node[1]['cy']"
                        [attr.r]="node[1]['r']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('rect') {
                    <svg:rect
                        [attr.x]="node[1]['x']"
                        [attr.y]="node[1]['y']"
                        [attr.width]="node[1]['width']"
                        [attr.height]="node[1]['height']"
                        [attr.rx]="node[1]['rx']"
                        [attr.ry]="node[1]['ry']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('line') {
                    <svg:line
                        [attr.x1]="node[1]['x1']"
                        [attr.y1]="node[1]['y1']"
                        [attr.x2]="node[1]['x2']"
                        [attr.y2]="node[1]['y2']"
                        [attr.stroke]="node[1]['stroke']"
                        [attr.stroke-opacity]="node[1]['strokeOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('polyline') {
                    <svg:polyline
                        [attr.points]="node[1]['points']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('polygon') {
                    <svg:polygon
                        [attr.points]="node[1]['points']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
                @case ('ellipse') {
                    <svg:ellipse
                        [attr.cx]="node[1]['cx']"
                        [attr.cy]="node[1]['cy']"
                        [attr.rx]="node[1]['rx']"
                        [attr.ry]="node[1]['ry']"
                        [attr.fill]="node[1]['fill']"
                        [attr.fill-opacity]="node[1]['fillOpacity']"
                        [attr.opacity]="node[1]['opacity']"
                    />
                }
            }
        }
`;
var CoreIcon = class _CoreIcon {
  _iconSignal = signal(null, ...ngDevMode ? [{ debugName: "_iconSignal" }] : (
    /* istanbul ignore next */
    []
  ));
  get _icon() {
    return this._iconSignal();
  }
  set _icon(value) {
    this._iconSignal.set(value);
  }
  size = input(void 0, ...ngDevMode ? [{ debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  color = input(void 0, ...ngDevMode ? [{ debugName: "color" }] : (
    /* istanbul ignore next */
    []
  ));
  styleClass = input(void 0, ...ngDevMode ? [{ debugName: "styleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  spin = input(void 0, ...ngDevMode ? [{ debugName: "spin" }] : (
    /* istanbul ignore next */
    []
  ));
  iconNodes = computed(() => this._iconSignal()?.nodes ?? [], ...ngDevMode ? [{ debugName: "iconNodes" }] : (
    /* istanbul ignore next */
    []
  ));
  computedSize = computed(() => this.size() ?? 20, ...ngDevMode ? [{ debugName: "computedSize" }] : (
    /* istanbul ignore next */
    []
  ));
  computedClass = computed(() => {
    const icon = this._iconSignal();
    return a2("p-icon", icon?.name && `p-icon-${icon.name}`, this.spin() && "p-icon-spin", this.styleClass());
  }, ...ngDevMode ? [{ debugName: "computedClass" }] : (
    /* istanbul ignore next */
    []
  ));
  get hostWidth() {
    return this.computedSize();
  }
  get hostHeight() {
    return this.computedSize();
  }
  get hostViewBox() {
    return this._iconSignal()?.svg?.viewBox;
  }
  get hostFill() {
    return this._iconSignal()?.svg?.fill;
  }
  get hostXmlns() {
    return this._iconSignal()?.svg?.xmlns;
  }
  hostAriaHidden = "true";
  get hostClass() {
    return this.computedClass();
  }
  get hostColor() {
    return this.color() || null;
  }
  get hostIconSize() {
    return a(this.size()) ?? null;
  }
  static \u0275fac = function CoreIcon_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CoreIcon)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CoreIcon,
    hostVars: 12,
    hostBindings: function CoreIcon_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("width", ctx.hostWidth)("height", ctx.hostHeight)("viewBox", ctx.hostViewBox)("fill", ctx.hostFill)("xmlns", ctx.hostXmlns)("aria-hidden", ctx.hostAriaHidden);
        \u0275\u0275classMap(ctx.hostClass);
        \u0275\u0275styleProp("color", ctx.hostColor)("--%NS%px-icon-size", ctx.hostIconSize);
      }
    },
    inputs: {
      size: [1, "size"],
      color: [1, "color"],
      styleClass: [1, "styleClass"],
      spin: [1, "spin"]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CoreIcon, [{
    type: Directive
  }], null, { size: [{ type: Input, args: [{ isSignal: true, alias: "size", required: false }] }], color: [{ type: Input, args: [{ isSignal: true, alias: "color", required: false }] }], styleClass: [{ type: Input, args: [{ isSignal: true, alias: "styleClass", required: false }] }], spin: [{ type: Input, args: [{ isSignal: true, alias: "spin", required: false }] }], hostWidth: [{
    type: HostBinding,
    args: ["attr.width"]
  }], hostHeight: [{
    type: HostBinding,
    args: ["attr.height"]
  }], hostViewBox: [{
    type: HostBinding,
    args: ["attr.viewBox"]
  }], hostFill: [{
    type: HostBinding,
    args: ["attr.fill"]
  }], hostXmlns: [{
    type: HostBinding,
    args: ["attr.xmlns"]
  }], hostAriaHidden: [{
    type: HostBinding,
    args: ["attr.aria-hidden"]
  }], hostClass: [{
    type: HostBinding,
    args: ["class"]
  }], hostColor: [{
    type: HostBinding,
    args: ["style.color"]
  }], hostIconSize: [{
    type: HostBinding,
    args: ["style.--px-icon-size"]
  }] });
})();

// node_modules/@primeicons/core/dist/esm/icons/times.mjs
var e = { name: "times", meta: { tags: ["times", "close", "cancel", "delete", "remove"] }, svg: { xmlns: "http://www.w3.org/2000/svg", width: 20, height: 20, viewBox: "0 0 20 20", fill: "none" }, nodes: [["path", { d: "M14.4199 4.51962C14.7128 4.22696 15.1876 4.22685 15.4805 4.51962C15.7731 4.81246 15.7731 5.28732 15.4805 5.58016L11.0606 10L15.4805 14.4199C15.773 14.7129 15.7732 15.1877 15.4805 15.4805C15.1877 15.7732 14.7128 15.773 14.4199 15.4805L10 11.0606L5.58014 15.4805C5.2873 15.7731 4.81245 15.7731 4.5196 15.4805C4.22682 15.1876 4.22692 14.7128 4.5196 14.4199L8.93949 10L4.5196 5.58016C4.22676 5.28727 4.22673 4.8125 4.5196 4.51962C4.81248 4.22677 5.28726 4.22678 5.58014 4.51962L10 8.93951L14.4199 4.51962Z", fill: "currentColor", key: "ow8ecl" }]] };

// node_modules/@primeicons/angular/fesm2022/primeicons-angular-times.mjs
var Times = class _Times extends CoreIcon {
  constructor() {
    super();
    this._icon = e;
  }
  static \u0275fac = function Times_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Times)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _forTrack0 = ($index, $item) => $item[1]["key"] || $index;
    function Times_For_1_Case_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "path");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("d", node_r1[1]["d"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("fill-rule", node_r1[1]["fillRule"])("clip-rule", node_r1[1]["clipRule"])("stroke", node_r1[1]["stroke"])("stroke-width", node_r1[1]["strokeWidth"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "circle");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("r", node_r1[1]["r"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "rect");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x", node_r1[1]["x"])("y", node_r1[1]["y"])("width", node_r1[1]["width"])("height", node_r1[1]["height"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "line");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x1", node_r1[1]["x1"])("y1", node_r1[1]["y1"])("x2", node_r1[1]["x2"])("y2", node_r1[1]["y2"])("stroke", node_r1[1]["stroke"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polyline");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polygon");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Case_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "ellipse");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Times_For_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Times_For_1_Case_0_Template, 1, 9, "path")(1, Times_For_1_Case_1_Template, 1, 6, "circle")(2, Times_For_1_Case_2_Template, 1, 9, "rect")(3, Times_For_1_Case_3_Template, 1, 7, "line")(4, Times_For_1_Case_4_Template, 1, 4, "polyline")(5, Times_For_1_Case_5_Template, 1, 4, "polygon")(6, Times_For_1_Case_6_Template, 1, 7, "ellipse");
      }
      if (rf & 2) {
        let tmp_10_0 = void 0;
        const node_r1 = ctx.$implicit;
        \u0275\u0275conditional((tmp_10_0 = node_r1[0]) === "path" ? 0 : tmp_10_0 === "circle" ? 1 : tmp_10_0 === "rect" ? 2 : tmp_10_0 === "line" ? 3 : tmp_10_0 === "polyline" ? 4 : tmp_10_0 === "polygon" ? 5 : tmp_10_0 === "ellipse" ? 6 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _Times,
      selectors: [["svg", "data-p-icon", "times"]],
      features: [\u0275\u0275InheritDefinitionFeature],
      decls: 2,
      vars: 0,
      template: function Times_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, Times_For_1_Template, 7, 1, null, null, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.iconNodes());
        }
      },
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Times, [{
    type: Component,
    args: [{
      selector: 'svg[data-p-icon="times"]',
      standalone: true,
      template: ICON_TEMPLATE
    }]
  }], () => [], null);
})();

// node_modules/@primeicons/core/dist/esm/icons/window-maximize.mjs
var C2 = { name: "window-maximize", meta: { tags: ["window-maximize", "enlarge", "full-screen", "expand", "increase"] }, svg: { xmlns: "http://www.w3.org/2000/svg", width: 20, height: 20, viewBox: "0 0 20 20", fill: "none" }, nodes: [["path", { d: "M6 12.25C6.9665 12.25 7.75 13.0335 7.75 14V17C7.75 17.9665 6.9665 18.75 6 18.75H3C2.0335 18.75 1.25 17.9665 1.25 17V14C1.25 13.0335 2.0335 12.25 3 12.25H6ZM16 1.25C17.5142 1.25 18.75 2.48579 18.75 4V16C18.75 17.5142 17.5142 18.75 16 18.75H10C9.58579 18.75 9.25 18.4142 9.25 18C9.25 17.5858 9.58579 17.25 10 17.25H16C16.6858 17.25 17.25 16.6858 17.25 16V4C17.25 3.31421 16.6858 2.75 16 2.75H4C3.31421 2.75 2.75 3.31421 2.75 4V10C2.75 10.4142 2.41421 10.75 2 10.75C1.58579 10.75 1.25 10.4142 1.25 10V4C1.25 2.48579 2.48579 1.25 4 1.25H16ZM3 13.75C2.86193 13.75 2.75 13.8619 2.75 14V17C2.75 17.1381 2.86193 17.25 3 17.25H6C6.13807 17.25 6.25 17.1381 6.25 17V14C6.25 13.8619 6.13807 13.75 6 13.75H3ZM14 5.25C14.045 5.25 14.089 5.25413 14.1318 5.26172C14.1374 5.2627 14.1429 5.26354 14.1484 5.26465C14.1618 5.26733 14.1744 5.27298 14.1875 5.27637C14.2207 5.28495 14.2541 5.29344 14.2861 5.30664C14.3153 5.31868 14.342 5.33512 14.3691 5.35059C14.4263 5.3831 14.4816 5.421 14.5303 5.46973C14.5787 5.51812 14.616 5.5732 14.6484 5.62988C14.664 5.65703 14.6803 5.68375 14.6924 5.71289C14.7131 5.76289 14.7279 5.81459 14.7373 5.86719C14.745 5.91035 14.75 5.95462 14.75 6V10C14.75 10.4142 14.4142 10.75 14 10.75C13.5858 10.75 13.25 10.4142 13.25 10V7.81055L10.0303 11.0303C9.73738 11.3232 9.26262 11.3232 8.96973 11.0303C8.67683 10.7374 8.67683 10.2626 8.96973 9.96973L12.1895 6.75H10C9.58579 6.75 9.25 6.41421 9.25 6C9.25 5.58579 9.58579 5.25 10 5.25H14Z", fill: "currentColor", key: "zaqlif" }]] };

// node_modules/@primeicons/angular/fesm2022/primeicons-angular-window-maximize.mjs
var WindowMaximize = class _WindowMaximize extends CoreIcon {
  constructor() {
    super();
    this._icon = C2;
  }
  static \u0275fac = function WindowMaximize_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WindowMaximize)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _forTrack0 = ($index, $item) => $item[1]["key"] || $index;
    function WindowMaximize_For_1_Case_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "path");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("d", node_r1[1]["d"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("fill-rule", node_r1[1]["fillRule"])("clip-rule", node_r1[1]["clipRule"])("stroke", node_r1[1]["stroke"])("stroke-width", node_r1[1]["strokeWidth"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "circle");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("r", node_r1[1]["r"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "rect");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x", node_r1[1]["x"])("y", node_r1[1]["y"])("width", node_r1[1]["width"])("height", node_r1[1]["height"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "line");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x1", node_r1[1]["x1"])("y1", node_r1[1]["y1"])("x2", node_r1[1]["x2"])("y2", node_r1[1]["y2"])("stroke", node_r1[1]["stroke"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polyline");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polygon");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Case_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "ellipse");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMaximize_For_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, WindowMaximize_For_1_Case_0_Template, 1, 9, "path")(1, WindowMaximize_For_1_Case_1_Template, 1, 6, "circle")(2, WindowMaximize_For_1_Case_2_Template, 1, 9, "rect")(3, WindowMaximize_For_1_Case_3_Template, 1, 7, "line")(4, WindowMaximize_For_1_Case_4_Template, 1, 4, "polyline")(5, WindowMaximize_For_1_Case_5_Template, 1, 4, "polygon")(6, WindowMaximize_For_1_Case_6_Template, 1, 7, "ellipse");
      }
      if (rf & 2) {
        let tmp_10_0 = void 0;
        const node_r1 = ctx.$implicit;
        \u0275\u0275conditional((tmp_10_0 = node_r1[0]) === "path" ? 0 : tmp_10_0 === "circle" ? 1 : tmp_10_0 === "rect" ? 2 : tmp_10_0 === "line" ? 3 : tmp_10_0 === "polyline" ? 4 : tmp_10_0 === "polygon" ? 5 : tmp_10_0 === "ellipse" ? 6 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _WindowMaximize,
      selectors: [["svg", "data-p-icon", "window-maximize"]],
      features: [\u0275\u0275InheritDefinitionFeature],
      decls: 2,
      vars: 0,
      template: function WindowMaximize_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, WindowMaximize_For_1_Template, 7, 1, null, null, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.iconNodes());
        }
      },
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowMaximize, [{
    type: Component,
    args: [{
      selector: 'svg[data-p-icon="window-maximize"]',
      standalone: true,
      template: ICON_TEMPLATE
    }]
  }], () => [], null);
})();

// node_modules/@primeicons/core/dist/esm/icons/window-minimize.mjs
var C3 = { name: "window-minimize", meta: { tags: ["window-minimize", "shrink", "small-screen", "collapse", "decrease-size"] }, svg: { xmlns: "http://www.w3.org/2000/svg", width: 20, height: 20, viewBox: "0 0 20 20", fill: "none" }, nodes: [["path", { d: "M6 12.25C6.9665 12.25 7.75 13.0335 7.75 14V17C7.75 17.9665 6.9665 18.75 6 18.75H3C2.0335 18.75 1.25 17.9665 1.25 17V14C1.25 13.0335 2.0335 12.25 3 12.25H6ZM16 1.25C17.5142 1.25 18.75 2.48579 18.75 4V16C18.75 17.5142 17.5142 18.75 16 18.75H10C9.58579 18.75 9.25 18.4142 9.25 18C9.25 17.5858 9.58579 17.25 10 17.25H16C16.6858 17.25 17.25 16.6858 17.25 16V4C17.25 3.31421 16.6858 2.75 16 2.75H4C3.31421 2.75 2.75 3.31421 2.75 4V10C2.75 10.4142 2.41421 10.75 2 10.75C1.58579 10.75 1.25 10.4142 1.25 10V4C1.25 2.48579 2.48579 1.25 4 1.25H16ZM3 13.75C2.86193 13.75 2.75 13.8619 2.75 14V17C2.75 17.1381 2.86193 17.25 3 17.25H6C6.13807 17.25 6.25 17.1381 6.25 17V14C6.25 13.8619 6.13807 13.75 6 13.75H3ZM13.4697 5.46973C13.7626 5.17683 14.2374 5.17683 14.5303 5.46973C14.8232 5.76262 14.8232 6.23738 14.5303 6.53027L11.3105 9.75H13.5C13.9142 9.75 14.25 10.0858 14.25 10.5C14.25 10.9142 13.9142 11.25 13.5 11.25H9.5C9.45462 11.25 9.41035 11.245 9.36719 11.2373C9.36165 11.2363 9.3561 11.2355 9.35059 11.2344C9.3372 11.2317 9.32464 11.2261 9.31152 11.2227C9.27828 11.214 9.24492 11.2057 9.21289 11.1924C9.18375 11.1803 9.15703 11.164 9.12988 11.1484C9.0732 11.116 9.01812 11.0787 8.96973 11.0303C8.921 10.9816 8.8831 10.9263 8.85059 10.8691C8.83512 10.842 8.81868 10.8153 8.80664 10.7861C8.78603 10.7361 8.77106 10.6844 8.76172 10.6318C8.75413 10.589 8.75 10.545 8.75 10.5V6.5C8.75 6.08579 9.08579 5.75 9.5 5.75C9.91421 5.75 10.25 6.08579 10.25 6.5V8.68945L13.4697 5.46973Z", fill: "currentColor", key: "2tiixc" }]] };

// node_modules/@primeicons/angular/fesm2022/primeicons-angular-window-minimize.mjs
var WindowMinimize = class _WindowMinimize extends CoreIcon {
  constructor() {
    super();
    this._icon = C3;
  }
  static \u0275fac = function WindowMinimize_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WindowMinimize)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _forTrack0 = ($index, $item) => $item[1]["key"] || $index;
    function WindowMinimize_For_1_Case_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "path");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("d", node_r1[1]["d"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("fill-rule", node_r1[1]["fillRule"])("clip-rule", node_r1[1]["clipRule"])("stroke", node_r1[1]["stroke"])("stroke-width", node_r1[1]["strokeWidth"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "circle");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("r", node_r1[1]["r"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "rect");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x", node_r1[1]["x"])("y", node_r1[1]["y"])("width", node_r1[1]["width"])("height", node_r1[1]["height"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "line");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x1", node_r1[1]["x1"])("y1", node_r1[1]["y1"])("x2", node_r1[1]["x2"])("y2", node_r1[1]["y2"])("stroke", node_r1[1]["stroke"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polyline");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polygon");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Case_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "ellipse");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function WindowMinimize_For_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, WindowMinimize_For_1_Case_0_Template, 1, 9, "path")(1, WindowMinimize_For_1_Case_1_Template, 1, 6, "circle")(2, WindowMinimize_For_1_Case_2_Template, 1, 9, "rect")(3, WindowMinimize_For_1_Case_3_Template, 1, 7, "line")(4, WindowMinimize_For_1_Case_4_Template, 1, 4, "polyline")(5, WindowMinimize_For_1_Case_5_Template, 1, 4, "polygon")(6, WindowMinimize_For_1_Case_6_Template, 1, 7, "ellipse");
      }
      if (rf & 2) {
        let tmp_10_0 = void 0;
        const node_r1 = ctx.$implicit;
        \u0275\u0275conditional((tmp_10_0 = node_r1[0]) === "path" ? 0 : tmp_10_0 === "circle" ? 1 : tmp_10_0 === "rect" ? 2 : tmp_10_0 === "line" ? 3 : tmp_10_0 === "polyline" ? 4 : tmp_10_0 === "polygon" ? 5 : tmp_10_0 === "ellipse" ? 6 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _WindowMinimize,
      selectors: [["svg", "data-p-icon", "window-minimize"]],
      features: [\u0275\u0275InheritDefinitionFeature],
      decls: 2,
      vars: 0,
      template: function WindowMinimize_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, WindowMinimize_For_1_Template, 7, 1, null, null, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.iconNodes());
        }
      },
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WindowMinimize, [{
    type: Component,
    args: [{
      selector: 'svg[data-p-icon="window-minimize"]',
      standalone: true,
      template: ICON_TEMPLATE
    }]
  }], () => [], null);
})();

// node_modules/@primeuix/utils/dist/dom/index.mjs
function D(t3, e5) {
  return t3 ? t3.classList ? t3.classList.contains(e5) : new RegExp("(^| )" + e5 + "( |$)", "gi").test(t3.className) : false;
}
function M(t3, e5) {
  if (t3 && e5) {
    let o3 = (n4) => {
      D(t3, n4) || (t3.classList ? t3.classList.add(n4) : t3.className += " " + n4);
    };
    [e5].flat().filter(Boolean).forEach((n4) => n4.split(" ").forEach(o3));
  }
}
function I() {
  return window.innerWidth - document.documentElement.offsetWidth;
}
function xt(t3) {
  typeof t3 == "string" ? M(document.body, t3 || "p-overflow-hidden") : (t3 != null && t3.variableName && document.body.style.setProperty(t3.variableName, I() + "px"), M(document.body, (t3 == null ? void 0 : t3.className) || "p-overflow-hidden"));
}
function W(t3, e5) {
  if (t3 && e5) {
    let o3 = (n4) => {
      t3.classList ? t3.classList.remove(n4) : t3.className = t3.className.replace(new RegExp("(^|\\b)" + n4.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    };
    [e5].flat().filter(Boolean).forEach((n4) => n4.split(" ").forEach(o3));
  }
}
function wt(t3) {
  typeof t3 == "string" ? W(document.body, t3 || "p-overflow-hidden") : (t3 != null && t3.variableName && document.body.style.removeProperty(t3.variableName), W(document.body, (t3 == null ? void 0 : t3.className) || "p-overflow-hidden"));
}
function S(t3) {
  if (typeof document == "undefined") return null;
  for (let e5 of Array.from(document.styleSheets || [])) try {
    for (let o3 of Array.from(e5.cssRules || [])) {
      let n4 = o3.style;
      if (n4) {
        for (let r3 of Array.from(n4)) if (t3.lastIndex = 0, t3.test(r3)) return { name: r3, value: n4.getPropertyValue(r3).trim() };
      }
    }
  } catch (o3) {
    continue;
  }
  return null;
}
function v(t3) {
  let e5 = { width: 0, height: 0 };
  if (t3) {
    let [o3, n4] = [t3.style.visibility, t3.style.display], r3 = t3.getBoundingClientRect();
    t3.style.visibility = "hidden", t3.style.display = "block", e5.width = r3.width || t3.offsetWidth, e5.height = r3.height || t3.offsetHeight, t3.style.display = n4, t3.style.visibility = o3;
  }
  return e5;
}
function h() {
  let t3 = window, e5 = document, o3 = e5.documentElement, n4 = e5.getElementsByTagName("body")[0], r3 = t3.innerWidth || o3.clientWidth || n4.clientWidth, i4 = t3.innerHeight || o3.clientHeight || n4.clientHeight;
  return { width: r3, height: i4 };
}
function w(t3) {
  return t3 ? Math.abs(t3.scrollLeft) : 0;
}
var we = /expression\s*\(|url\s*\(\s*['"]?\s*(?:javascript|vbscript):|@import\s+['"]?\s*(?:javascript|vbscript|data):/i;
var Et = /url\s*\(\s*['"]?\s*(data:[^'")]*)/gi;
var Ee = /* @__PURE__ */ new Set(["href", "src", "xlink:href", "action", "formaction"]);
var Te = /* @__PURE__ */ new Set(["http", "https", "mailto", "tel", "sms", "ftp", "ftps", "blob"]);
var Tt = /^data:image\/(?:png|gif|jpeg|jpg|webp|bmp|avif);base64,[a-z0-9+/=\s]+$/i;
function _(t3) {
  if (typeof t3 != "string") return false;
  if (we.test(t3)) return true;
  Et.lastIndex = 0;
  let e5;
  for (; e5 = Et.exec(t3); ) if (!Tt.test(e5[1].trim())) return true;
  return false;
}
function ve(t3) {
  let e5 = "";
  for (let o3 of t3) {
    let n4 = o3.charCodeAt(0);
    n4 <= 31 || n4 === 127 || /\s/.test(o3) || (e5 += o3);
  }
  return e5;
}
function Ce(t3, e5) {
  var i4, s4;
  let o3 = ve(t3), n4 = e5.toLowerCase();
  if (o3.startsWith("#") || o3.startsWith("/") || o3.startsWith("./") || o3.startsWith("../") || o3.startsWith("?")) return true;
  let r3 = (s4 = (i4 = o3.match(/^([a-z][a-z0-9+.-]*):/i)) == null ? void 0 : i4[1]) == null ? void 0 : s4.toLowerCase();
  return r3 ? r3 === "data" ? (n4 === "src" || n4 === "xlink:href") && Tt.test(t3.trim()) : Te.has(r3) : true;
}
function P(t3, e5) {
  return typeof e5 == "string" && Ee.has(t3.toLowerCase()) && !Ce(e5, t3);
}
function O2(t3, e5) {
  return t3.toLowerCase() === "srcdoc" && typeof e5 == "string" && /<\s*script\b|on\w+\s*=|javascript:|data:text\/html/i.test(e5);
}
function He(t3) {
  return t3.startsWith("--") ? t3 : t3.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function X(t3, e5, o3 = {}) {
  o3.clear && (t3.style.cssText = ""), e5.forEach((n4) => {
    let r3 = n4.indexOf(":");
    if (r3 < 0) return;
    let i4 = n4.slice(0, r3).trim(), s4 = n4.slice(r3 + 1).trim();
    if (!i4 || _(s4)) return;
    let l5 = "";
    /!\s*important$/i.test(s4) && (s4 = s4.replace(/!\s*important$/i, "").trim(), l5 = "important"), t3.style.setProperty(i4, s4, l5);
  });
}
function Ae(t3, e5) {
  let o3 = 0;
  for (; e5 - 1 - o3 >= 0 && t3[e5 - 1 - o3] === "\\"; ) o3++;
  return o3 % 2 === 1;
}
function Re(t3) {
  let e5 = [], o3 = 0, n4 = "", r3 = 0;
  for (let i4 = 0; i4 < t3.length; i4++) {
    let s4 = t3[i4];
    n4 ? s4 === n4 && !Ae(t3, i4) && (n4 = "") : s4 === "'" || s4 === '"' ? n4 = s4 : s4 === "(" ? r3++ : s4 === ")" ? r3 = Math.max(0, r3 - 1) : s4 === ";" && r3 === 0 && (e5.push(t3.slice(o3, i4)), o3 = i4 + 1);
  }
  return e5.push(t3.slice(o3)), e5;
}
function E(t3, e5, o3 = {}) {
  if (typeof e5 == "string") {
    let n4 = Re(e5);
    X(t3, n4, o3);
    return;
  }
  o3.clear && (t3.style.cssText = ""), Object.entries(e5).forEach(([n4, r3]) => {
    if (r3 == null || _(r3)) return;
    let i4 = String(r3), s4 = "";
    /!\s*important$/i.test(i4) && (i4 = i4.replace(/!\s*important$/i, "").trim(), s4 = "important"), t3.style.setProperty(He(n4), i4, s4);
  });
}
function C4(t3, e5) {
  t3 && (typeof e5 == "string" ? E(t3, e5, { clear: true }) : E(t3, e5 || {}));
}
function L(t3, e5) {
  if (t3 instanceof HTMLElement) {
    let o3 = t3.offsetWidth;
    if (e5) {
      let n4 = getComputedStyle(t3);
      o3 += parseFloat(n4.marginLeft) + parseFloat(n4.marginRight);
    }
    return o3;
  }
  return 0;
}
function y2(t3) {
  if (t3) {
    let e5 = t3.parentNode;
    return e5 && e5 instanceof ShadowRoot && e5.host && (e5 = e5.host), e5;
  }
  return null;
}
function H2(t3) {
  return !!(t3 !== null && typeof t3 != "undefined" && t3.nodeName && y2(t3));
}
function c2(t3) {
  return typeof Element != "undefined" ? t3 instanceof Element : t3 !== null && typeof t3 == "object" && t3.nodeType === 1 && typeof t3.nodeName == "string";
}
function b2(t3) {
  var o3;
  if (c2(t3)) return t3;
  if (!t3 || typeof t3 != "object") return;
  let e5 = t3;
  if ("current" in t3) e5 = t3.current, e5 = (o3 = b2(e5 == null ? void 0 : e5.elementRef)) != null ? o3 : e5;
  else if ("value" in t3) e5 = t3.value;
  else if ("nativeElement" in t3) e5 = t3.nativeElement;
  else if ("el" in t3) {
    let n4 = t3.el;
    n4 && typeof n4 == "object" && "nativeElement" in n4 ? e5 = n4.nativeElement : e5 = n4;
  } else if ("elementRef" in t3) return b2(t3.elementRef);
  return e5 = x(e5), c2(e5) ? e5 : void 0;
}
function Y(t3, e5) {
  var o3, n4, r3;
  if (t3) switch (t3) {
    case "document":
      return document;
    case "window":
      return window;
    case "body":
      return document.body;
    case "@next":
      return e5 == null ? void 0 : e5.nextElementSibling;
    case "@prev":
      return e5 == null ? void 0 : e5.previousElementSibling;
    case "@first":
      return e5 == null ? void 0 : e5.firstElementChild;
    case "@last":
      return e5 == null ? void 0 : e5.lastElementChild;
    case "@child":
      return (o3 = e5 == null ? void 0 : e5.children) == null ? void 0 : o3[0];
    case "@parent":
      return e5 == null ? void 0 : e5.parentElement;
    case "@grandparent":
      return (n4 = e5 == null ? void 0 : e5.parentElement) == null ? void 0 : n4.parentElement;
    default: {
      if (typeof t3 == "string") {
        let d5 = t3.match(/^@child\[(\d+)]/);
        return d5 ? ((r3 = e5 == null ? void 0 : e5.children) == null ? void 0 : r3[parseInt(d5[1], 10)]) || null : document.querySelector(t3) || null;
      }
      let s4 = ((d5) => typeof d5 == "function" && "call" in d5 && "apply" in d5)(t3) ? t3() : t3, l5 = b2(s4);
      return H2(l5) ? l5 : (s4 == null ? void 0 : s4.nodeType) === 9 ? s4 : void 0;
    }
  }
}
function Ct(t3, e5) {
  let o3 = Y(t3, e5);
  if (o3) o3.appendChild(e5);
  else throw new Error("Cannot append " + e5 + " to " + t3);
}
function A2(t3, e5, o3) {
  if (typeof o3 != "function" && !(typeof o3 == "object" && o3 !== null && "handleEvent" in o3)) return;
  let n4 = t3, r3 = n4._pListeners || (n4._pListeners = []), i4 = false;
  for (let s4 = r3.length - 1; s4 >= 0; s4--) r3[s4][0] === e5 && (r3[s4][1] === o3 ? i4 = true : (t3.removeEventListener(e5, r3[s4][1]), r3.splice(s4, 1)));
  i4 || (t3.addEventListener(e5, o3), r3.push([e5, o3]));
}
function $(t3, e5 = {}) {
  if (c2(t3)) {
    let o3 = t3 == null ? void 0 : t3.$attrs, n4 = (s4, l5) => {
      let d5 = o3 != null && o3[s4] ? [o3[s4]] : [];
      return [l5].flat().reduce((f3, a6) => {
        if (a6 != null) {
          let u3 = typeof a6;
          if (u3 === "string" || u3 === "number") f3.push(a6);
          else if (u3 === "object") {
            let p5 = Array.isArray(a6) ? n4(s4, a6) : Object.entries(a6).map(([m4, T4]) => s4 === "style" && (T4 || T4 === 0) ? `${m4.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${T4}` : T4 ? m4 : void 0);
            f3 = p5.length ? f3.concat(p5.filter((m4) => !!m4)) : f3;
          }
        }
        return f3;
      }, d5);
    }, r3 = (s4) => {
      let l5 = n4("style", s4);
      X(t3, l5);
    }, i4 = t3;
    Object.entries(e5).forEach(([s4, l5]) => {
      if (l5 != null) {
        let d5 = s4.match(/^on(.+)/);
        if (d5) A2(t3, d5[1].toLowerCase(), l5);
        else if (s4 === "p-bind" || s4 === "pBind") $(t3, l5);
        else if (s4 === "style") r3(l5), i4.$attrs = i4.$attrs || {}, i4.$attrs[s4] = t3.style.cssText;
        else {
          if (P(s4, l5) || O2(s4, l5)) return;
          l5 = s4 === "class" ? [...new Set(n4("class", l5))].join(" ").trim() : l5, i4.$attrs = i4.$attrs || {}, i4.$attrs[s4] = l5, t3.setAttribute(s4, l5);
        }
      }
    });
  }
}
function Z2(t3, e5 = {}, ...o3) {
  if (t3) {
    let n4 = document.createElement(t3);
    return $(n4, e5), n4.append(...o3), n4;
  }
}
function Q(t3) {
  return (t3 != null ? t3 : "").replace(/<\/(style)/gi, "<\\/$1");
}
function J(t3) {
  return String(t3).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function K2(t3 = {}) {
  return Object.keys(t3).filter((e5) => /^[^\s"'<>/=]+$/.test(e5)).map((e5) => `${e5}="${J(t3[e5])}"`);
}
function ot(t3, e5) {
  return c2(t3) ? Array.from(t3.querySelectorAll(e5)) : [];
}
function rt(t3) {
  var o3, n4, r3, i4, s4;
  if (t3 && t3.nodeType !== 9) {
    let l5 = (o3 = t3.getRootNode) == null ? void 0 : o3.call(t3);
    if ((l5 == null ? void 0 : l5.nodeType) === 9 || (l5 == null ? void 0 : l5.nodeType) === 11) return (n4 = l5.activeElement) != null ? n4 : null;
    t3 = void 0;
  }
  let e5 = (i4 = (r3 = t3 != null ? t3 : typeof document == "undefined" ? void 0 : document) == null ? void 0 : r3.activeElement) != null ? i4 : null;
  for (; (s4 = e5 == null ? void 0 : e5.shadowRoot) != null && s4.activeElement; ) e5 = e5.shadowRoot.activeElement;
  return e5;
}
function Wt(t3, e5) {
  t3 && rt(t3) !== t3 && t3.focus(e5);
}
function x3(t3, e5 = "") {
  let o3 = ot(t3, `button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5},
            [href]:not([tabindex = "-1"]):not([style*="display:none"]):not([hidden])${e5},
            input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5},
            select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5},
            textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5},
            [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5},
            [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e5}`), n4 = [];
  for (let r3 of o3) {
    let i4 = getComputedStyle(r3);
    i4.display != "none" && i4.visibility != "hidden" && n4.push(r3);
  }
  return n4;
}
function Bt(t3, e5) {
  let o3 = x3(t3, e5);
  return o3.length > 0 ? o3[0] : null;
}
function Dt(t3) {
  if (t3) {
    let e5 = t3.offsetHeight, o3 = getComputedStyle(t3);
    return e5 -= parseFloat(o3.paddingTop) + parseFloat(o3.paddingBottom) + parseFloat(o3.borderTopWidth) + parseFloat(o3.borderBottomWidth), e5;
  }
  return 0;
}
function Vt(t3, e5) {
  let o3 = x3(t3, e5);
  return o3.length > 0 ? o3[o3.length - 1] : null;
}
function ft(t3) {
  if (t3) {
    let e5 = t3.getBoundingClientRect();
    return { top: e5.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0), left: e5.left + (window.pageXOffset || w(document.documentElement) || w(document.body) || 0) };
  }
  return { top: "auto", left: "auto" };
}
function R(t3, e5) {
  if (t3) {
    let o3 = t3.offsetHeight;
    if (e5) {
      let n4 = getComputedStyle(t3);
      o3 += parseFloat(n4.marginTop) + parseFloat(n4.marginBottom);
    }
    return o3;
  }
  return 0;
}
function Gt(t3) {
  var o3;
  let e5 = (o3 = t3 == null ? void 0 : t3.getRootNode) == null ? void 0 : o3.call(t3);
  return e5 && e5.nodeType === 11 && "host" in e5 ? e5 : null;
}
function Zt(t3) {
  if (t3) {
    let e5 = t3.offsetWidth, o3 = getComputedStyle(t3);
    return e5 -= parseFloat(o3.paddingLeft) + parseFloat(o3.paddingRight) + parseFloat(o3.borderLeftWidth) + parseFloat(o3.borderRightWidth), e5;
  }
  return 0;
}
function le() {
  return typeof window == "undefined" || !window.matchMedia ? false : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ue() {
  return new Promise((t3) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => t3());
    });
  });
}
function pe(t3) {
  var e5;
  t3 && ("remove" in Element.prototype ? t3.remove() : (e5 = t3.parentNode) == null || e5.removeChild(t3));
}
function be(t3, e5 = "", o3) {
  if (c2(t3) && o3 !== null && o3 !== void 0) {
    let n4 = e5.toLowerCase();
    if (/^on[a-z]/.test(n4)) {
      A2(t3, n4.slice(2), o3);
      return;
    }
    if (n4 === "style") {
      typeof o3 == "string" ? E(t3, o3, { clear: true }) : typeof o3 == "object" && E(t3, o3);
      return;
    }
    if (P(e5, o3) || O2(e5, o3)) return;
    t3.setAttribute(e5, o3);
  }
}
function xe(t3, e5, o3 = null, n4) {
  e5 && (t3 != null && t3.style) && t3.style.setProperty(e5, o3, n4);
}
function Se(t3) {
  return `"${String(t3).replace(/["\\]/g, "\\$&").replace(/[\n\r\f]/g, (e5) => `\\${e5.charCodeAt(0).toString(16)} `)}"`;
}

// node_modules/@primeuix/utils/dist/eventbus/index.mjs
function v2() {
  let s4 = /* @__PURE__ */ new Map(), r3 = { on(n4, t3) {
    let e5 = s4.get(n4);
    return e5 ? e5.push(t3) : e5 = [t3], s4.set(n4, e5), r3;
  }, off(n4, t3) {
    let e5 = s4.get(n4);
    if (e5) {
      let o3 = e5.indexOf(t3);
      o3 !== -1 && e5.splice(o3, 1);
    }
    return r3;
  }, emit(n4, ...t3) {
    let e5 = s4.get(n4);
    e5 && e5.forEach((o3) => {
      o3(t3[0]);
    });
  }, clear() {
    s4.clear();
  } };
  return r3;
}

// node_modules/@primeuix/utils/dist/mergeprops/index.mjs
var x4 = Object.defineProperty;
var d2 = Object.getOwnPropertySymbols;
var c3 = Object.prototype.hasOwnProperty;
var y3 = Object.prototype.propertyIsEnumerable;
var p3 = (t3, o3, e5) => o3 in t3 ? x4(t3, o3, { enumerable: true, configurable: true, writable: true, value: e5 }) : t3[o3] = e5;
var i = (t3, o3) => {
  for (var e5 in o3 || (o3 = {})) c3.call(o3, e5) && p3(t3, e5, o3[e5]);
  if (d2) for (var e5 of d2(o3)) y3.call(o3, e5) && p3(t3, e5, o3[e5]);
  return t3;
};
function f(...t3) {
  let o3 = [];
  for (let e5 = 0; e5 < t3.length; e5++) {
    let a6 = t3[e5];
    if (!a6) continue;
    let r3 = typeof a6;
    if (r3 === "string" || r3 === "number") o3.push(a6);
    else if (r3 === "object") {
      let n4 = Array.isArray(a6) ? [f(...a6)] : Object.entries(a6).map(([s4, u3]) => u3 ? s4 : void 0);
      o3 = n4.length ? o3.concat(n4.filter((s4) => !!s4)) : o3;
    }
  }
  return o3.join(" ").trim();
}
function l2(t3) {
  return typeof t3 == "function" && "call" in t3 && "apply" in t3;
}
function m2({ skipUndefined: t3 = false }, ...o3) {
  return o3 == null ? void 0 : o3.reduce((e5, a6 = {}) => {
    for (let r3 in a6) {
      let n4 = a6[r3];
      if (!(t3 && n4 === void 0)) if (r3 === "style") e5.style = i(i({}, e5.style), a6.style);
      else if (r3 === "class" || r3 === "className") e5[r3] = f(e5[r3], a6[r3]);
      else if (l2(n4)) {
        let s4 = e5[r3];
        e5[r3] = s4 ? (...u3) => {
          s4(...u3), n4(...u3);
        } : n4;
      } else e5[r3] = n4;
    }
    return e5;
  }, {});
}
function P2(...t3) {
  return m2({ skipUndefined: false }, ...t3);
}

// node_modules/@primeuix/styled/dist/chunk-J33ABP3O.mjs
var e2 = Object.defineProperty;
var t = Object.defineProperties;
var r = Object.getOwnPropertyDescriptors;
var s2 = Object.getOwnPropertySymbols;
var n = Object.prototype.hasOwnProperty;
var i2 = Object.prototype.propertyIsEnumerable;
var o = (t3, r3, s4) => r3 in t3 ? e2(t3, r3, { enumerable: true, configurable: true, writable: true, value: s4 }) : t3[r3] = s4;
var l3 = (e5, t3) => {
  for (var r3 in t3 || (t3 = {})) n.call(t3, r3) && o(e5, r3, t3[r3]);
  if (s2) for (var r3 of s2(t3)) i2.call(t3, r3) && o(e5, r3, t3[r3]);
  return e5;
};
var a3 = (e5, s4) => t(e5, r(s4));
var c4 = (e5, t3) => {
  var r3 = {};
  for (var o3 in e5) n.call(e5, o3) && t3.indexOf(o3) < 0 && (r3[o3] = e5[o3]);
  if (null != e5 && s2) for (var o3 of s2(e5)) t3.indexOf(o3) < 0 && i2.call(e5, o3) && (r3[o3] = e5[o3]);
  return r3;
};
var d3 = /* @__PURE__ */ v2();
var $2 = /{([^{}]*)}/g;
var k = /(?:^|\D)(\d+\s+[+*/-]\s+\d+)/g;
var b3 = /var\((?:(?!var\()[^)])+\)/g;
function x5(e5) {
  return c(e5) ? e5.replace(/[A-Z]/g, (e6, t3) => 0 === t3 ? e6 : "." + e6.toLowerCase()).toLowerCase() : e5;
}
function _2(e5) {
  return s(e5) && Object.prototype.hasOwnProperty.call(e5, "$value") && Object.prototype.hasOwnProperty.call(e5, "$type") ? e5.$value : e5;
}
function C5(e5) {
  return /[^\w-]/.test(e5) ? e5.replace(/ /g, "").replace(/[^\w]/g, "-") : e5;
}
function P3(e5 = "", t3 = "") {
  return C5(`${c(e5, false) && c(t3, false) ? `${e5}-` : e5}${t3}`);
}
function j(e5 = "", t3 = "") {
  return `--${P3(e5, t3)}`;
}
function N2(e5 = "") {
  let t3 = 0;
  for (let r3 = 0; r3 < e5.length; r3++) {
    const s4 = e5.charCodeAt(r3);
    123 !== s4 && 125 !== s4 || t3++;
  }
  return t3 % 2 != 0;
}
var T = (e5) => -1 === e5.indexOf("\r") && -1 === e5.indexOf("\f") ? e5 : e5.replace(/\r\n?|\f/g, "\n");
var A3 = (e5) => 32 === e5 || 9 === e5 || 10 === e5 || 12 === e5 || 13 === e5;
var L2 = (e5) => e5 >= 48 && e5 <= 57 || (32 | e5) >= 97 && (32 | e5) <= 102;
var R2 = (e5) => e5 >= 128 || 45 === e5 || 95 === e5 || e5 >= 48 && e5 <= 57 || (32 | e5) >= 97 && (32 | e5) <= 122;
function M2(e5) {
  if (-1 !== e5.indexOf("\0")) return false;
  const t3 = T(e5), r3 = t3.length;
  let s4 = 0, n4 = 0, i4 = false, o3 = 0;
  for (; o3 < r3; ) {
    const e6 = t3[o3++];
    if ("\\" === e6) {
      if (o3 >= r3) return false;
      let e7 = 0;
      for (; e7 < 6 && L2(t3.charCodeAt(o3)); ) o3++, e7++;
      e7 ? A3(t3.charCodeAt(o3)) && o3++ : o3++, i4 = true;
    } else if ('"' === e6 || "'" === e6) for (; ; ) {
      if (o3 >= r3) return false;
      const s5 = t3[o3++];
      if (s5 === e6) break;
      if ("\\" === s5) o3++;
      else if ("\n" === s5 || "\r" === s5 || "\f" === s5) return false;
    }
    else if ("(" === e6) {
      if (i4) return false;
      if (108 == (32 | t3.charCodeAt(o3 - 2)) && 114 == (32 | t3.charCodeAt(o3 - 3)) && 117 == (32 | t3.charCodeAt(o3 - 4)) && !R2(t3.charCodeAt(o3 - 5)) && "#" !== t3[o3 - 5] && "@" !== t3[o3 - 5]) {
        let e7 = o3;
        for (; e7 < r3 && A3(t3.charCodeAt(e7)); ) e7++;
        if ('"' !== t3[e7] && "'" !== t3[e7]) {
          for (; ; ) {
            if (e7 >= r3) return false;
            const s5 = t3.charCodeAt(e7++);
            if (41 === s5) break;
            if (A3(s5)) {
              for (; e7 < r3 && A3(t3.charCodeAt(e7)); ) e7++;
              if (41 !== t3.charCodeAt(e7++)) return false;
              break;
            }
            if (34 === s5 || 39 === s5 || 40 === s5 || s5 <= 8 || 11 === s5 || s5 >= 14 && s5 <= 31 || 127 === s5) return false;
            if (92 === s5) {
              if (e7 >= r3 || 10 === t3.charCodeAt(e7)) return false;
              let s6 = 0;
              for (; s6 < 6 && L2(t3.charCodeAt(e7)); ) e7++, s6++;
              s6 ? A3(t3.charCodeAt(e7)) && e7++ : e7++;
            }
          }
          o3 = e7;
          continue;
        }
      }
      if (n4++ > 29) return false;
      s4 <<= 1;
    } else if ("[" === e6) {
      if (n4++ > 29) return false;
      s4 = s4 << 1 | 1;
    } else if (")" === e6 || "]" === e6) {
      if (n4-- < 1 || (1 & s4) != ("]" === e6 ? 1 : 0)) return false;
      s4 >>= 1;
    } else if ("/" === e6 && "*" === t3[o3]) {
      const e7 = t3.indexOf("*/", o3 + 1);
      if (e7 < 0) return false;
      o3 = e7 + 2;
    } else {
      if (";" === e6 || "{" === e6 || "}" === e6 || "<" === e6) return false;
      R2(t3.charCodeAt(o3 - 1)) || (i4 = false);
    }
  }
  return 0 === n4;
}
function V(e5, t3 = "", r3 = "", s4 = [], n4) {
  if (c(e5)) {
    if (e5.length > 1e5) return;
    const t4 = e5.trim();
    if (N2(t4)) return;
    if (H(t4, $2)) {
      const e6 = t4.replace($2, (e7) => {
        const t5 = e7.replace(/{|}/g, "").split(".").filter((e8) => !s4.some((t6) => H(e8, t6)));
        return `var(${j(r3, fe(t5.join("-")))}${l(n4) ? `, ${n4}` : ""})`;
      });
      if (!M2(e6)) return;
      return H(e6.replace(b3, "0"), k) ? `calc(${e6})` : e6;
    }
    return M2(t4) ? t4 : void 0;
  }
  if (Z(e5)) return e5;
}
function I2(e5, t3, r3) {
  c(t3, false) && e5.push(`${t3}:${r3};`);
}
function D2(e5, t3) {
  return e5 ? `${e5}{${t3}}` : "";
}
var K3;
var W2 = ["icon"];
function z(e5, t3) {
  if (!t3 || "p" === t3 || "string" != typeof e5 || !e5) return e5;
  const r3 = /^p-[a-z]/.test(t3) ? `p\\-${t3.slice(2)}` : t3, { css: s4, attribute: n4 } = null != K3 ? K3 : (() => {
    const e6 = `(?!(?:${W2.join("|")})(?!\\w))`, t4 = new RegExp(String.raw`\/\*[\s\S]*?(?:\*\/|$)|"(?:[^"\\\n\r\f]|\\[\s\S])*"?|'(?:[^'\\\n\r\f]|\\[\s\S])*'?|\\[\s\S]|(?:^|[^\w\\-])[uU][rR][lL]\((?!\s*["'])[^)]*\)?|(\.p-${e6}(?=[a-z]))|(\[\s*[cC][lL][aA][sS][sS]\s*[~^*]=\s*(?:"[ \t]*p-(?:[^"\\\n\r\f]|\\[\s\S])*"?|'[ \t]*p-(?:[^'\\\n\r\f]|\\[\s\S])*'?|p-))`, "g");
    return null != K3 ? K3 : K3 = { css: t4, attribute: new RegExp(String.raw`(=\s*["']?[ \t]*)p-${e6}`) };
  })();
  return e5.replace(s4, (e6, t4, s5) => t4 ? `.${r3}-` : s5 ? s5.replace(n4, (e7, t5) => `${t5}${r3}-`) : e6);
}
function U(e5, t3) {
  let r3 = e5.indexOf("dt(");
  if (-1 === r3) return e5;
  const s4 = [];
  for (; -1 !== r3; ) {
    let t4 = 1, n5 = e5.indexOf("dt(", r3 + 3), i5 = e5.indexOf(")", r3 + 3);
    for (; -1 !== i5; ) if (-1 !== n5 && n5 < i5) t4++, n5 = e5.indexOf("dt(", n5 + 3);
    else {
      if (0 === --t4) break;
      i5 = e5.indexOf(")", i5 + 1);
    }
    if (-1 === i5) break;
    s4.push([r3, i5]), r3 = e5.indexOf("dt(", i5 + 1);
  }
  if (!s4.length) return e5;
  const n4 = new Array(s4.length);
  for (let r4 = s4.length - 1; r4 >= 0; r4--) {
    const [i5, o4] = s4[r4];
    n4[r4] = String(t3(...Z3(e5.slice(i5 + 3, o4), t3)));
  }
  let i4 = "", o3 = 0;
  for (let t4 = 0; t4 < s4.length; t4++) i4 += e5.slice(o3, s4[t4][0]) + n4[t4], o3 = s4[t4][1] + 1;
  return i4 + e5.slice(o3);
}
function Z3(e5, t3) {
  const r3 = [];
  let s4 = 0, n4 = null, i4 = 0;
  for (let o3 = 0; o3 <= e5.length; o3++) {
    const l5 = e5[o3];
    if ('"' !== l5 && "'" !== l5 && "`" !== l5 || "\\" === e5[o3 - 1] || (n4 = n4 === l5 ? null : l5), !n4 && ("(" === l5 && i4++, ")" === l5 && i4--, ("," === l5 || o3 === e5.length) && 0 === i4)) {
      const n5 = e5.slice(s4, o3).trim();
      r3.push(n5.startsWith("dt(") ? U(n5, t3) : q(n5)), s4 = o3 + 1;
    }
  }
  return r3;
}
function q(e5) {
  const t3 = e5[0];
  if (('"' === t3 || "'" === t3 || "`" === t3) && e5[e5.length - 1] === t3) return e5.slice(1, -1);
  const r3 = Number(e5);
  return isNaN(r3) ? e5 : r3;
}
var F = "primeui.base";
function G(e5, t3) {
  const r3 = null == t3 ? void 0 : t3.replace(/^@layer\s*/, "").replace(/;\s*$/, "").trim();
  if (e5 && r3) {
    const t4 = r3.split(",").map((e6) => e6.trim()), s5 = t4.indexOf(e5.slice(0, e5.lastIndexOf(".")));
    if (s5 > 0) return t4.splice(s5 + 1, 0, e5), `@layer ${t4.join(",")};`;
  }
  const s4 = [e5, r3].filter(l).join(",");
  return l(s4) ? `@layer ${s4};` : t3;
}
var me = { variable: { prefix: "p", selector: ":root,:host", excludedKeyRegex: /^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi }, options: { prefix: "p", darkModeSelector: "system", cssLayer: false, cssVariables: true, scoped: false } };
var ge = (e5, t3, r3) => ({ name: t3, theme: e5.theme, params: r3, defaults: e5.defaults, region: e5._region(), set: { layerNames: e5.setLayerNames.bind(e5) }, dt: e5._dt });
var ve2 = /^[A-Za-z_][\w-]*$/;
var ye = (e5) => {
  if (void 0 !== e5 && "" !== e5 && ("string" != typeof e5 || !ve2.test(e5))) throw new TypeError('[primeuix] classPrefix takes letters, digits, "_" or "-".');
};
var Se2 = class {
  constructor(e5) {
    this.defaults = me, this._theme = void 0, this._layerNames = /* @__PURE__ */ new Set(), this._loadedStyleNames = /* @__PURE__ */ new Set(), this._loadingStyles = /* @__PURE__ */ new Set(), this._tokens = {}, this._scopedTokenPaths = /* @__PURE__ */ new Set();
    for (let e6 = Object.getPrototypeOf(this); e6 && e6 !== Object.prototype; e6 = Object.getPrototypeOf(e6)) for (const t3 of Object.getOwnPropertyNames(e6)) "constructor" === t3 || Object.prototype.hasOwnProperty.call(this, t3) || Object.defineProperty(this, t3, a3(l3({}, Object.getOwnPropertyDescriptor(e6, t3)), { enumerable: true }));
    this.service = e5;
  }
  static get defaults() {
    return me;
  }
  _styleId() {
    return this.key ? this.styleName.bind(this) : void 0;
  }
  _region() {
  }
  styleName(e5) {
    var t3;
    const { prefix: r3 = "p", classPrefix: s4 = "p" } = this.options, n4 = null != (t3 = this.key) ? t3 : "p" === s4 ? "" : `${r3}-${s4}`;
    return n4 ? `${e5}@${n4}` : e5;
  }
  update(e5 = {}) {
    const { theme: t3 } = e5;
    if (t3) {
      const e6 = l3(l3({}, this.defaults.options), t3.options);
      ye(e6.classPrefix), this._theme = a3(l3({}, t3), { options: e6 }), this._tokens = Be.createTokens(this.preset, this.defaults), this.resetCaches();
    }
  }
  get theme() {
    return this._theme;
  }
  get preset() {
    var e5;
    return (null == (e5 = this.theme) ? void 0 : e5.preset) || {};
  }
  get options() {
    var e5;
    return (null == (e5 = this.theme) ? void 0 : e5.options) || {};
  }
  get tokens() {
    return this._tokens;
  }
  hasScopedTokenPath(e5) {
    return this._scopedTokenPaths.has(e5);
  }
  getScopedTokenPaths() {
    return [...this._scopedTokenPaths];
  }
  addScopedToken(e5) {
    let t3 = false;
    return l(e5) && N(e5).forEach((e6) => {
      const r3 = ae(e6);
      this._scopedTokenPaths.has(r3) || (this._scopedTokenPaths.add(r3), t3 = true);
    }), t3;
  }
  clearScopedTokenPaths() {
    this._scopedTokenPaths.clear();
  }
  getTheme() {
    return this.theme;
  }
  setTheme(e5) {
    this.update({ theme: e5 }), this.service.emit("theme:change", e5);
  }
  getPreset() {
    return this.preset;
  }
  setPreset(e5) {
    this._theme = a3(l3({}, this.theme), { preset: e5 }), this._tokens = Be.createTokens(e5, this.defaults), this.resetCaches(), this.service.emit("preset:change", e5), this.service.emit("theme:change", this.theme);
  }
  getOptions() {
    return this.options;
  }
  setOptions(e5) {
    ye(null == e5 ? void 0 : e5.classPrefix), this._theme = a3(l3({}, this.theme), { options: e5 }), this.resetStyleCaches(), this.service.emit("options:change", e5), this.service.emit("theme:change", this.theme);
  }
  resetStyleCaches() {
    this.clearLoadedStyleNames(), this.clearLayerNames();
  }
  resetCaches() {
    this.resetStyleCaches(), this.clearScopedTokenPaths();
  }
  getLayerNames() {
    return [...this._layerNames];
  }
  setLayerNames(e5) {
    this._layerNames.add(e5);
  }
  clearLayerNames() {
    this._layerNames.clear();
  }
  getLoadedStyleNames() {
    return this._loadedStyleNames;
  }
  isStyleNameLoaded(e5) {
    return this._loadedStyleNames.has(e5);
  }
  setLoadedStyleName(e5) {
    this._loadedStyleNames.add(e5);
  }
  deleteLoadedStyleName(e5) {
    this._loadedStyleNames.delete(e5);
  }
  clearLoadedStyleNames() {
    this._loadedStyleNames.clear();
  }
  getTokenValue(e5) {
    return Be.getTokenValue(this.tokens, e5, this.defaults);
  }
  getCommon(e5 = "", t3) {
    return Be.getCommon(ge(this, e5, t3));
  }
  getComponent(e5 = "", t3) {
    return Be.getPresetC(ge(this, e5, t3));
  }
  getDirective(e5 = "", t3) {
    return Be.getPresetD(ge(this, e5, t3));
  }
  getCustomPreset(e5 = "", t3, r3, s4) {
    var n4, i4, o3;
    const c6 = l3({}, this._region());
    return r3 && Object.assign(c6, { selector: null != (i4 = null == (n4 = c6.within) ? void 0 : n4.call(c6, r3)) ? i4 : r3, darkSelector: null == (o3 = c6.within) ? void 0 : o3.call(c6, r3, true) }), Be.getPreset(a3(l3({}, ge(this, e5, s4)), { preset: t3, options: this.options, region: c6, isScopedTokenPaths: true }));
  }
  getLayerOrderCSS(e5 = "") {
    return Be.getLayerOrder(e5, this.options, { names: this.getLayerNames() }, this.defaults);
  }
  transformCSS(e5 = "", t3, r3 = "style", s4) {
    return Be.transformCSS(e5, t3, s4, r3, this.options, { layerNames: this.setLayerNames.bind(this) }, this.defaults, void 0, this._region());
  }
  getCommonStyleSheet(e5 = "", t3, r3 = {}, s4) {
    return Be.getCommonStyleSheet(a3(l3({}, ge(this, e5, t3)), { props: r3, styleId: null != s4 ? s4 : this._styleId() }));
  }
  getStyleSheet(e5, t3, r3 = {}, s4) {
    return Be.getStyleSheet(a3(l3({}, ge(this, e5, t3)), { props: r3, styleId: null != s4 ? s4 : this._styleId() }));
  }
  onStyleMounted(e5) {
    this._loadingStyles.add(e5);
  }
  onStyleUpdated(e5) {
    this._loadingStyles.add(e5);
  }
  onStyleLoaded(e5, { name: t3 }) {
    this._loadingStyles.size && (this._loadingStyles.delete(t3), this.service.emit(`theme:${t3}:load`, e5), this._loadingStyles.size || this.service.emit("theme:load"));
  }
};
var $e = /* @__PURE__ */ new Se2(d3);
var xe2 = (e5, t3, r3, s4, n4, i4) => {
  if ("string" != typeof t3) return null != t3 ? t3 : e5.getTokenValue(r3);
  if ($2.lastIndex = 0, !$2.test(t3)) return t3;
  const o3 = r3.slice(0, r3.indexOf("."));
  return V(t3.replace($2, (t4) => {
    const r4 = t4.slice(1, -1), s5 = r4.indexOf(".");
    if ((-1 === s5 ? r4 : r4.slice(0, s5)) !== o3) return t4;
    const n5 = e5.getTokenValue(r4);
    return null == n5 ? t4 : `${n5}`;
  }), void 0, s4, [n4], i4);
};
var Oe = (e5, t3, r3, s4, n4) => {
  var i4, o3, l5, a6;
  const c6 = ((e6, t4) => {
    const r4 = e6.split(".");
    let s5 = "";
    for (let e7 = 0; e7 < r4.length; e7++) {
      const n5 = x5(r4[e7]);
      t4.lastIndex = 0, t4.test(n5) || (s5 = s5 ? `${s5}.${n5}` : n5);
    }
    return s5;
  })(t3, s4), u3 = e5.tokens;
  let d5 = Be._caches.strict.get(u3);
  d5 || Be._caches.strict.set(u3, d5 = /* @__PURE__ */ new Map());
  const h3 = null == n4 || "object" != typeof n4, p5 = h3 && null != n4 ? `${r3}|${c6}|${n4}` : `${r3}|${c6}`;
  let f3 = h3 ? d5.get(p5) : void 0;
  if (!(void 0 !== f3 || h3 && d5.has(p5))) {
    const t4 = null == (i4 = u3[c6]) ? void 0 : i4.paths, m4 = null == t4 ? void 0 : t4.find((e6) => "none" === e6.scheme), g4 = null != (o3 = null == t4 ? void 0 : t4.find((e6) => "light" === e6.scheme)) ? o3 : m4, v4 = null != (l5 = null == t4 ? void 0 : t4.find((e6) => "dark" === e6.scheme)) ? l5 : m4;
    if (g4 && v4 && g4 !== v4) {
      const t5 = xe2(e5, g4.value, c6, r3, s4, n4), i5 = xe2(e5, v4.value, c6, r3, s4, n4);
      f3 = t5 === i5 ? t5 : `light-dark(${t5},${i5})`;
    } else f3 = xe2(e5, null == (a6 = null != g4 ? g4 : v4) ? void 0 : a6.value, c6, r3, s4, n4);
    "string" != typeof f3 || M2(f3) || (f3 = void 0), h3 && d5.set(p5, f3);
  }
  return e5.hasScopedTokenPath(c6) ? V(`{${c6}}`, void 0, r3, [s4], f3) : f3;
};
var _e = (e5) => we2($e, e5);
var we2 = (e5, t3) => {
  var r3, s4, n4;
  const i4 = e5.getTheme(), o3 = `${null != (r3 = je(e5, i4, t3, void 0, "variable")) ? r3 : ""}`;
  return { name: null != (n4 = null == (s4 = o3.match(/--[\w-]+/g)) ? void 0 : s4[0]) ? n4 : "", variable: o3, value: je(e5, i4, t3, void 0, "value") };
};
var Ce2 = (e5, t3, r3) => je($e, $e.getTheme(), e5, t3, r3);
var je = (e5, t3 = {}, r3, s4, n4) => {
  var i4, o3, l5, a6, c6;
  if (!r3) return "";
  const u3 = e5.defaults, d5 = null == t3 ? void 0 : t3.options, h3 = null == u3 ? void 0 : u3.variable, p5 = null != (o3 = null == d5 ? void 0 : d5.prefix) ? o3 : null == (i4 = null == u3 ? void 0 : u3.options) ? void 0 : i4.prefix, f3 = null == (c6 = null != (a6 = null == d5 ? void 0 : d5.cssVariables) ? a6 : null == (l5 = null == u3 ? void 0 : u3.options) ? void 0 : l5.cssVariables) || c6;
  if ("value" === n4) return e5.getTokenValue(r3);
  if (p(n4) && !f3) return Oe(e5, r3, p5, h3.excludedKeyRegex, s4);
  const m4 = "object" == typeof s4 && null !== s4 || !h3.excludedKeyRegex ? void 0 : Ae2(h3.excludedKeyRegex), g4 = m4 && `${p5}\0${r3}\0${null != s4 ? s4 : ""}\0${void 0 === s4 ? 0 : "number" == typeof s4 ? 1 : 2}`;
  let v4 = null == m4 ? void 0 : m4.get(g4);
  if (void 0 === v4 && !(null == m4 ? void 0 : m4.has(g4))) {
    v4 = V(H(r3, $2) ? r3 : `{${r3}}`, void 0, p5, [h3.excludedKeyRegex], s4), m4 && (m4.size >= Ne && m4.clear(), m4.set(g4, v4));
  }
  return v4;
};
var Ne = 4096;
var Te2 = /* @__PURE__ */ new WeakMap();
var Ae2 = (e5) => {
  let t3 = Te2.get(e5);
  return t3 || Te2.set(e5, t3 = /* @__PURE__ */ new Map()), t3;
};
var Me = (...e5) => {
  var t3;
  return `${null != (t3 = Ce2(...e5)) ? t3 : ""}`;
};
function Ie(e5, ...t3) {
  var r3;
  const s4 = null == (r3 = $e.getOptions()) ? void 0 : r3.classPrefix;
  if (e5 instanceof Array) {
    return z(U(e5.reduce((e6, r4, s5) => {
      var n4;
      return e6 + r4 + (null != (n4 = x(t3[s5], { dt: Ce2 })) ? n4 : "");
    }, ""), Me), s4);
  }
  return z(x(e5, { dt: Ce2 }), s4);
}
function Ze(e5, t3 = {}) {
  const r3 = $e.defaults.variable, { prefix: s4 = r3.prefix, selector: n4 = r3.selector, excludedKeyRegex: i4 = r3.excludedKeyRegex } = t3, o3 = [], l5 = [], a6 = [{ node: e5, path: s4 }];
  for (; a6.length; ) {
    const { node: e6, path: t4 } = a6.pop();
    for (const r4 of Object.keys(e6)) {
      const n5 = _2(e6[r4]), c7 = H(r4, i4) ? P3(t4) : P3(t4, fe(r4));
      if (s(n5)) a6.push({ node: n5, path: c7 });
      else {
        const e7 = j(c7), t5 = V(n5, c7, s4, [i4]);
        void 0 === t5 && "string" == typeof n5 || I2(l5, e7, null == t5 ? t5 : `${t5}`);
        let r5 = c7;
        s4 && r5.startsWith(s4 + "-") && (r5 = r5.slice(s4.length + 1)), o3.push(r5.replace(/-/g, "."));
      }
    }
  }
  const c6 = l5.join("");
  return { value: l5, tokens: o3, declarations: c6, css: D2(n4, c6) };
}
var qe = (...e5) => [...new Set(e5.flatMap((e6) => null != e6 ? e6 : []))];
var Be = { _caches: { value: /* @__PURE__ */ new WeakMap(), strict: /* @__PURE__ */ new WeakMap() }, regex: { rules: { class: { pattern: /^\.([a-zA-Z][\w-]*)$/, resolve(e5) {
  return { type: "class", selector: e5, matched: this.pattern.test(e5.trim()) };
} }, attr: { pattern: /^\[(.*)\]$/, resolve(e5) {
  const t3 = /^(\[[^\]]*\])+$/.test(e5.trim()) ? `:host(${e5})` : `:host${e5}`;
  return { type: "attr", selector: `:root${e5},${t3}`, matched: this.pattern.test(e5.trim()) };
} }, media: { pattern: /^@media (.*)$/, resolve(e5) {
  return { type: "media", selector: e5, matched: this.pattern.test(e5.trim()) };
} }, system: { pattern: /^system$/, resolve(e5) {
  return { type: "system", selector: "@media (prefers-color-scheme: dark)", matched: this.pattern.test(e5.trim()) };
} }, custom: { resolve: (e5) => ({ type: "custom", selector: e5, matched: true }) } }, resolve(e5) {
  const t3 = Object.keys(this.rules).filter((e6) => "custom" !== e6).map((e6) => this.rules[e6]);
  return [e5].flat().map((e6) => {
    var r3;
    return null != (r3 = t3.map((t4) => t4.resolve(e6)).find((e7) => e7.matched)) ? r3 : this.rules.custom.resolve(e6);
  });
} }, _toVariables: (e5, t3) => Ze(e5, { prefix: null == t3 ? void 0 : t3.prefix }), getCommon({ name: e5 = "", theme: t3 = {}, params: r3, set: s4, defaults: n4, selector: i4, region: o3, dt: l5 }) {
  const { preset: a6, options: u3 } = t3;
  let d5, h3, p5, f3, m4, g4, v4;
  if (l(a6)) {
    const { primitive: t4, semantic: r4, extend: y5 } = a6, S4 = r4 || {}, { colorScheme: $4 } = S4, k4 = c4(S4, ["colorScheme"]), b5 = y5 || {}, { colorScheme: x8 } = b5, O6 = c4(b5, ["colorScheme"]), _5 = $4 || {}, { dark: w4 } = _5, C8 = c4(_5, ["dark"]), P6 = x8 || {}, { dark: j4 } = P6, N5 = c4(P6, ["dark"]), T4 = (e6, t5) => {
      var r5;
      const s5 = l(t5) ? this._toVariables({ [e6]: t5 }, u3) : {};
      return [null != (r5 = s5.declarations) ? r5 : "", s5.tokens];
    }, [A5, L4] = T4("primitive", t4), [R5, M4] = T4("semantic", k4), [V4, E5] = T4("light", C8), [I4, D4] = T4("dark", w4), [K6, W5] = T4("semantic", O6), [U3, Z6] = T4("light", N5), [q4, B4] = T4("dark", j4);
    d5 = this.transformCSS(e5, A5, "light", "variable", u3, s4, n4, i4, o3), h3 = L4;
    p5 = `${this.transformCSS(e5, `${R5}${V4}`, "light", "variable", u3, s4, n4, i4, o3)}${this.transformCSS(e5, `${I4}`, "dark", "variable", u3, s4, n4, i4, o3)}`, f3 = qe(M4, E5, D4);
    m4 = `${this.transformCSS(e5, `${K6}${U3}color-scheme:light`, "light", "variable", u3, s4, n4, i4, o3)}${this.transformCSS(e5, `${q4}color-scheme:dark`, "dark", "variable", u3, s4, n4, i4, o3)}`, g4 = qe(W5, Z6, B4), v4 = z(x(a6.css, { dt: null != l5 ? l5 : Ce2 }), null == u3 ? void 0 : u3.classPrefix);
  }
  return { primitive: { css: d5, tokens: h3 }, semantic: { css: p5, tokens: f3 }, global: { css: m4, tokens: g4 }, style: v4 };
}, getPreset({ name: e5 = "", preset: t3 = {}, options: r3, params: s4, set: n4, defaults: i4, selector: o3, region: a6, isScopedTokenPaths: u3, dt: d5 }) {
  var h3, p5, f3, m4;
  let g4, v4, y5;
  if (l(t3) && (null == (h3 = null == r3 ? void 0 : r3.cssVariables) || h3 || u3)) {
    const s5 = e5.replace("-directive", ""), u4 = t3, { colorScheme: h4, extend: S4, css: $4 } = u4, k4 = c4(u4, ["colorScheme", "extend", "css"]), b5 = S4 || {}, { colorScheme: x8 } = b5, O6 = c4(b5, ["colorScheme"]), _5 = h4 || {}, { dark: w4 } = _5, C8 = c4(_5, ["dark"]), P6 = x8 || {}, { dark: j4 } = P6, N5 = c4(P6, ["dark"]), T4 = l(k4) ? this._toVariables({ [s5]: l3(l3({}, k4), O6) }, r3) : {}, A5 = l(C8) ? this._toVariables({ [s5]: l3(l3({}, C8), N5) }, r3) : {}, L4 = l(w4) ? this._toVariables({ [s5]: l3(l3({}, w4), j4) }, r3) : {};
    g4 = `${this.transformCSS(s5, `${null != (p5 = T4.declarations) ? p5 : ""}${null != (f3 = A5.declarations) ? f3 : ""}`, "light", "variable", r3, n4, i4, o3, a6)}${this.transformCSS(s5, null != (m4 = L4.declarations) ? m4 : "", "dark", "variable", r3, n4, i4, o3, a6)}`, v4 = qe(T4.tokens, A5.tokens, L4.tokens), y5 = z(x($4, { dt: null != d5 ? d5 : Ce2 }), null == r3 ? void 0 : r3.classPrefix);
  }
  return { css: g4, tokens: v4, style: y5 };
}, getScopedSelector(e5, t3) {
  if ((null == t3 ? void 0 : t3.scoped) && e5) return `[data-styled="${e5}"]`;
}, withinRuntime: (e5, t3) => e5 && t3 ? `${t3} ${e5}` : null != e5 ? e5 : t3, withinRegion(e5, t3, r3 = {}) {
  var s4;
  const n4 = e5 && !t3 && (null == (s4 = r3.within) ? void 0 : s4.call(r3, e5));
  return a3(l3({}, r3), n4 ? { selector: n4, darkSelector: r3.within(e5, true) } : { selector: this.withinRuntime(e5, null != t3 ? t3 : r3.selector), darkSelector: r3.darkSelector && this.withinRuntime(e5, r3.darkSelector) });
}, getPresetC({ name: e5 = "", theme: t3 = {}, params: r3, set: s4, defaults: n4, selector: i4, region: o3, dt: l5 }) {
  var a6;
  const { preset: c6, options: u3 } = t3, d5 = null == (a6 = null == c6 ? void 0 : c6.components) ? void 0 : a6[e5], h3 = this.getScopedSelector(e5, u3);
  return this.getPreset({ name: e5, preset: d5, options: u3, params: r3, set: s4, defaults: n4, region: this.withinRegion(h3, i4, o3), dt: l5 });
}, getPresetD({ name: e5 = "", theme: t3 = {}, params: r3, set: s4, defaults: n4, selector: i4, region: o3, dt: l5 }) {
  var a6, c6;
  const u3 = e5.replace("-directive", ""), { preset: d5, options: h3 } = t3, p5 = (null == (a6 = null == d5 ? void 0 : d5.components) ? void 0 : a6[u3]) || (null == (c6 = null == d5 ? void 0 : d5.directives) ? void 0 : c6[u3]), f3 = this.getScopedSelector(u3, h3);
  return this.getPreset({ name: u3, preset: p5, options: h3, params: r3, set: s4, defaults: n4, region: this.withinRegion(f3, i4, o3), dt: l5 });
}, applyDarkColorScheme(e5) {
  const t3 = e5.darkModeSelector;
  return !("none" === t3 || false === t3);
}, getColorSchemeOption(e5, t3) {
  var r3;
  return this.applyDarkColorScheme(e5) ? this.regex.resolve(true === e5.darkModeSelector ? t3.options.darkModeSelector : null != (r3 = e5.darkModeSelector) ? r3 : t3.options.darkModeSelector) : [];
}, getLayerOrder(e5, t3 = {}, r3, s4) {
  const { cssLayer: n4 } = t3;
  if (n4) {
    return `@layer ${x(n4.order || n4.name || "primeui", r3)}`;
  }
  return "";
}, getCommonStyleSheet({ name: e5 = "", theme: t3 = {}, params: r3, props: s4 = {}, set: n4, defaults: i4, selector: o3, region: l5, styleId: a6 = (e6) => e6, dt: c6 }) {
  const u3 = this.getCommon({ name: e5, theme: t3, params: r3, set: n4, defaults: i4, selector: o3, region: l5, dt: c6 }), d5 = K2(s4).join(" ");
  return Object.entries(u3 || {}).reduce((e6, [t4, r4]) => {
    if (s(r4) && Object.prototype.hasOwnProperty.call(r4, "css")) {
      const s5 = B(r4.css);
      e6.push(`<style type="text/css" ${this.styleIdAttributes(a6(`${t4}-variables`))} ${d5}>${Q(s5)}</style>`);
    }
    return e6;
  }, []).join("");
}, getStyleSheet({ name: e5 = "", theme: t3 = {}, params: r3, props: s4 = {}, set: n4, defaults: i4, selector: o3, region: l5, styleId: a6 = (e6) => e6, dt: c6 }) {
  var u3;
  const d5 = { name: e5, theme: t3, params: r3, set: n4, defaults: i4, selector: o3, region: l5, dt: c6 }, h3 = null == (u3 = e5.includes("-directive") ? this.getPresetD(d5) : this.getPresetC(d5)) ? void 0 : u3.css, p5 = K2(s4).join(" ");
  return h3 ? `<style type="text/css" ${this.styleIdAttributes(a6(`${e5}-variables`))} ${p5}>${Q(B(h3))}</style>` : "";
}, styleIdAttributes: (e5) => `data-primevue-style-id="${J(e5)}"`, createTokens(e5 = {}, t3, r3 = "", s4 = "", n4 = /* @__PURE__ */ Object.create(null)) {
  const i4 = function(e6, t4, r4, s5) {
    return e6.replace($2, (e7) => {
      var n5;
      const i5 = e7.slice(1, -1), o4 = this.tokens[i5];
      if (!o4) return console.warn(`Token not found for path: ${i5}`), "__UNRESOLVED__";
      const l6 = o4.computed(t4, r4, s5);
      if (Array.isArray(l6) && 2 === l6.length) {
        const e8 = l6[0].value, t5 = l6[1].value;
        return e8 === t5 ? null != e8 ? e8 : "__UNRESOLVED__" : `light-dark(${e8},${t5})`;
      }
      return null != (n5 = null == l6 ? void 0 : l6.value) ? n5 : "__UNRESOLVED__";
    });
  }, o3 = function(e6, t4, r4, s5) {
    if (-1 === e6.indexOf("light-dark(")) return e6;
    const n5 = [], l6 = e6.length;
    let a7 = 0;
    for (; a7 < l6; ) {
      const c6 = e6.indexOf("light-dark(", a7);
      if (-1 === c6) {
        n5.push(e6.slice(a7));
        break;
      }
      n5.push(e6.slice(a7, c6));
      let u3 = 1, d5 = c6 + 11, h3 = -1;
      for (; d5 < l6 && u3 > 0; ) {
        const t5 = e6.charCodeAt(d5);
        40 === t5 ? u3++ : 41 === t5 ? u3-- : 44 === t5 && 1 === u3 && -1 === h3 && (h3 = d5), d5++;
      }
      if (0 !== u3 || -1 === h3) {
        n5.push(e6.slice(c6));
        break;
      }
      const p5 = e6.slice(c6 + 11, h3).trim(), f3 = e6.slice(h3 + 1, d5 - 1).trim();
      if ("light" === t4 || "dark" === t4) n5.push(o3.call(this, "light" === t4 ? p5 : f3, t4, r4, s5));
      else {
        const e7 = i4.call(this, o3.call(this, p5, "light", r4, s5), "light", r4, s5), t5 = i4.call(this, o3.call(this, f3, "dark", r4, s5), "dark", r4, s5);
        n5.push(e7 === t5 ? e7 : `light-dark(${e7},${t5})`);
      }
      a7 = d5;
    }
    return n5.join("");
  }, l5 = function(e6, t4 = {}, r4 = []) {
    if (r4.includes(this.path)) return console.warn(`Circular reference detected at ${this.path}`), { colorScheme: e6, path: this.path, paths: t4, value: void 0 };
    r4.push(this.path), t4.name = this.path, t4.binding || (t4.binding = {});
    let s5 = this.value;
    if ("string" == typeof this.value) {
      const n5 = this.value.trim(), l6 = -1 !== n5.indexOf("light-dark("), a7 = -1 !== n5.indexOf("{");
      if (l6 || a7) {
        const a8 = l6 ? o3.call(this, n5, e6, t4, r4) : n5, c6 = -1 !== a8.indexOf("{") ? i4.call(this, a8, e6, t4, r4) : a8;
        k.lastIndex = 0, b3.lastIndex = 0, s5 = k.test(c6.replace(b3, "0")) ? `calc(${c6})` : c6;
      }
    }
    return p(t4.binding) && delete t4.binding, r4.pop(), { colorScheme: e6, path: this.path, paths: t4, value: "string" == typeof s5 && -1 !== s5.indexOf("__UNRESOLVED__") ? void 0 : s5 };
  }, a6 = (e6, r4, s5) => {
    Object.entries(e6).forEach(([e7, i5]) => {
      const o4 = H(e7, t3.variable.excludedKeyRegex) ? r4 : r4 ? `${r4}.${x5(e7)}` : x5(e7), c6 = s5 ? [s5, e7].join(".") : e7;
      if (s(i5)) a6(i5, o4, c6);
      else {
        const e8 = { path: c6, value: i5, scheme: c6.includes("colorScheme.light") ? "light" : c6.includes("colorScheme.dark") ? "dark" : "none", computed: l5, tokens: n4 }, t4 = n4[o4];
        if (t4) t4.paths.push(e8);
        else {
          const t5 = { paths: [e8] };
          t5.computed = /* @__PURE__ */ ((e9) => (t6, r5 = {}, s6 = []) => {
            const n5 = e9.paths;
            if (1 === n5.length) {
              const e10 = n5[0], i6 = "none" !== e10.scheme ? e10.scheme : t6;
              return e10.computed(i6, r5.binding, s6);
            }
            if (t6 && "none" !== t6) for (let e10 = 0; e10 < n5.length; e10++) {
              const i6 = n5[e10];
              if (i6.scheme === t6) return i6.computed(t6, r5.binding, s6);
            }
            return n5.map((e10) => e10.computed(e10.scheme, r5[e10.scheme], s6));
          })(t5), n4[o4] = t5;
        }
      }
    });
  };
  return a6(e5, r3, s4), n4;
}, getTokenValue(e5, t3, r3) {
  let s4 = this._caches.value.get(e5);
  s4 || this._caches.value.set(e5, s4 = /* @__PURE__ */ new Map());
  const n4 = s4.get(t3);
  if (void 0 !== n4 || s4.has(t3)) return n4;
  const i4 = r3.variable.excludedKeyRegex, o3 = t3.split("."), l5 = [];
  for (let e6 = 0; e6 < o3.length; e6++) {
    const t4 = o3[e6];
    i4.lastIndex = 0, i4.test(t4.toLowerCase()) || l5.push(t4);
  }
  const a6 = l5.join("."), c6 = -1 !== t3.indexOf("colorScheme.light") ? "light" : -1 !== t3.indexOf("colorScheme.dark") ? "dark" : void 0, u3 = e5[a6];
  if (!(null == u3 ? void 0 : u3.paths)) return void s4.set(t3, void 0);
  const d5 = (e6) => {
    var t4;
    const r4 = u3.computed(e6);
    return Array.isArray(r4) ? null == (t4 = r4.find((t5) => (null == t5 ? void 0 : t5.colorScheme) === e6)) ? void 0 : t4.value : null == r4 ? void 0 : r4.value;
  };
  let h3;
  if (c6) h3 = d5(c6);
  else {
    const e6 = d5("light"), t4 = d5("dark");
    h3 = void 0 === e6 && void 0 === t4 ? void 0 : void 0 === e6 ? t4 : void 0 === t4 || e6 === t4 ? e6 : `light-dark(${e6},${t4})`;
  }
  return s4.set(t3, h3), h3;
}, getSelectorRule(e5, t3, r3, s4, n4 = ":root,:host", i4) {
  if ("class" === r3 || "attr" === r3) {
    if (!t3) return D2(e5, s4);
    const n5 = e5.split(/,(?=:host\()/).flatMap((e6) => {
      if (e6.startsWith(":host")) return [`${e6} ${t3}`];
      return [("attr" === r3 && /^:root(\[[^\]]*\])+$/.test(e6) ? e6.slice(5) : e6) + t3, `${e6} ${t3}`];
    });
    return D2((null == i4 ? void 0 : i4.darkSelector) ? [...n5, i4.darkSelector].join(",") : n5.join(","), s4);
  }
  return D2(e5, D2(null != t3 ? t3 : n4, s4));
}, transformCSS(e5, t3, r3, s4, n4 = {}, i4, o3, l5, a6) {
  var c6, u3;
  if (l(t3)) {
    const { cssLayer: d5 } = n4;
    if ("style" === s4) t3 = z(t3, n4.classPrefix), (null == a6 ? void 0 : a6.scope) && (t3 = a6.scope(t3));
    else {
      const e6 = this.getColorSchemeOption(n4, o3), s5 = null != (u3 = null == (c6 = null == o3 ? void 0 : o3.variable) ? void 0 : c6.selector) ? u3 : ":root,:host", i5 = null != l5 ? l5 : null == a6 ? void 0 : a6.selector;
      t3 = "dark" === r3 ? e6.reduce((e7, { type: r4, selector: n5 }) => (l(n5) && (e7 += n5.includes("[CSS]") ? n5.replace("[CSS]", () => t3) : this.getSelectorRule(n5, i5, r4, t3, s5, a6)), e7), "") : D2(null != i5 ? i5 : s5, t3);
    }
    if (d5) {
      const r4 = { name: "primeui", order: "primeui" };
      s(d5) && (r4.name = x(d5.name, { name: e5, type: s4 })), l(r4.name) && (t3 = D2(`@layer ${r4.name}`, t3), null == i4 || i4.layerNames(r4.name));
    }
    return t3;
  }
  return "";
} };

// node_modules/@primeuix/styles/dist/base/index.mjs
var n2 = "\n@layer primeui.base {\n    :where(:is([data-scope], [data-pc-section])),\n    :where(:is([data-scope], [data-pc-section]))::before,\n    :where(:is([data-scope], [data-pc-section]))::after {\n        box-sizing: border-box;\n    }\n\n    :where(button:is([data-scope], [data-pc-section])),\n    :where([type='button']:is([data-scope], [data-pc-section])),\n    :where([type='reset']:is([data-scope], [data-pc-section])),\n    :where([type='submit']:is([data-scope], [data-pc-section])) {\n        appearance: button;\n        background-color: transparent;\n        background-image: none;\n        border: 0 solid;\n        border-radius: 0;\n        padding: 0;\n        margin: 0;\n        font: inherit;\n        font-feature-settings: inherit;\n        font-variation-settings: inherit;\n        letter-spacing: inherit;\n        color: inherit;\n        text-align: inherit;\n        text-transform: none;\n        cursor: pointer;\n    }\n\n    :where(button:disabled:is([data-scope], [data-pc-section])) {\n        cursor: default;\n    }\n\n    :where(input:is([data-scope], [data-pc-section])),\n    :where(select:is([data-scope], [data-pc-section])),\n    :where(textarea:is([data-scope], [data-pc-section])),\n    :where(optgroup:is([data-scope], [data-pc-section])) {\n        appearance: none;\n        background-color: transparent;\n        background-image: none;\n        border: 0 solid;\n        border-radius: 0;\n        padding: 0;\n        margin: 0;\n        font: inherit;\n        font-feature-settings: inherit;\n        font-variation-settings: inherit;\n        letter-spacing: inherit;\n        color: inherit;\n        opacity: 1;\n    }\n\n    :where(textarea:is([data-scope], [data-pc-section])) {\n        resize: vertical;\n    }\n\n    :where(:is([data-scope], [data-pc-section]))::placeholder {\n        opacity: 1;\n        color: color-mix(in oklab, currentcolor 50%, transparent);\n    }\n\n    :where(:is([data-scope], [data-pc-section]))::-webkit-inner-spin-button,\n    :where(:is([data-scope], [data-pc-section]))::-webkit-outer-spin-button {\n        height: auto;\n    }\n\n    :where(:is([data-scope], [data-pc-section]))::-webkit-search-decoration {\n        -webkit-appearance: none;\n    }\n\n    :where(:is([data-scope], [data-pc-section]))::-webkit-datetime-edit {\n        display: inline-flex;\n    }\n\n    :where(:is([data-scope], [data-pc-section]))::-webkit-datetime-edit-fields-wrapper {\n        padding: 0;\n    }\n\n    :where(:-moz-ui-invalid:is([data-scope], [data-pc-section])) {\n        box-shadow: none;\n    }\n\n    :where(ul:is([data-scope], [data-pc-section])),\n    :where(ol:is([data-scope], [data-pc-section])),\n    :where(menu:is([data-scope], [data-pc-section])) {\n        list-style: none;\n        margin: 0;\n        padding: 0;\n    }\n\n    :where(table:is([data-scope], [data-pc-section])) {\n        border-collapse: collapse;\n        border-color: inherit;\n        text-indent: 0;\n    }\n\n    :where(caption:is([data-scope], [data-pc-section])),\n    :where(th:is([data-scope], [data-pc-section])),\n    :where(td:is([data-scope], [data-pc-section])) {\n        text-align: inherit;\n        font-weight: inherit;\n        padding: 0;\n    }\n\n    :where(h1:is([data-scope], [data-pc-section])),\n    :where(h2:is([data-scope], [data-pc-section])),\n    :where(h3:is([data-scope], [data-pc-section])),\n    :where(h4:is([data-scope], [data-pc-section])),\n    :where(h5:is([data-scope], [data-pc-section])),\n    :where(h6:is([data-scope], [data-pc-section])),\n    :where(p:is([data-scope], [data-pc-section])),\n    :where(figure:is([data-scope], [data-pc-section])),\n    :where(blockquote:is([data-scope], [data-pc-section])),\n    :where(dl:is([data-scope], [data-pc-section])),\n    :where(dd:is([data-scope], [data-pc-section])) {\n        font-size: inherit;\n        font-weight: inherit;\n        margin: 0;\n    }\n\n    :where(a:is([data-scope], [data-pc-section])) {\n        color: inherit;\n        -webkit-text-decoration: inherit;\n        text-decoration: inherit;\n    }\n\n    :where(fieldset:is([data-scope], [data-pc-section])),\n    :where(legend:is([data-scope], [data-pc-section])) {\n        border: 0 solid;\n        margin: 0;\n        padding: 0;\n    }\n\n    :where(img:is([data-scope], [data-pc-section])),\n    :where(svg:is([data-scope], [data-pc-section])),\n    :where(video:is([data-scope], [data-pc-section])),\n    :where(canvas:is([data-scope], [data-pc-section])),\n    :where(iframe:is([data-scope], [data-pc-section])),\n    :where(embed:is([data-scope], [data-pc-section])),\n    :where(object:is([data-scope], [data-pc-section])) {\n        display: block;\n        vertical-align: middle;\n    }\n\n    :where(img:is([data-scope], [data-pc-section])),\n    :where(video:is([data-scope], [data-pc-section])) {\n        max-width: 100%;\n    }\n\n    :where(img:is([data-scope], [data-pc-section]):not([height])),\n    :where(video:is([data-scope], [data-pc-section]):not([height])) {\n        height: auto;\n    }\n\n    :where(hr:is([data-scope], [data-pc-section])) {\n        height: 0;\n        color: inherit;\n        border-top-width: 1px;\n    }\n\n    :where(summary:is([data-scope], [data-pc-section])) {\n        display: list-item;\n    }\n\n    :where(dialog:is([data-scope], [data-pc-section])) {\n        border: 0 solid;\n        padding: 0;\n        margin: 0;\n        max-width: none;\n        max-height: none;\n        background-color: transparent;\n        color: inherit;\n    }\n\n    :where(:-moz-focusring:is([data-scope], [data-pc-section])) {\n        outline: auto;\n    }\n}\n";
var style = "\n    *,\n    ::before,\n    ::after {\n        box-sizing: border-box;\n    }\n\n    .p-component {\n        font-family: dt('typography.font.family');\n        font-feature-settings: inherit;\n        line-height: dt('typography.line.height');\n    }\n\n    .p-collapsible-enter-active {\n        animation: p-animate-collapsible-expand 0.2s ease-out;\n        overflow: hidden;\n    }\n\n    .p-collapsible-leave-active {\n        animation: p-animate-collapsible-collapse 0.2s ease-out;\n        overflow: hidden;\n    }\n\n    @keyframes p-animate-collapsible-expand {\n        from {\n            grid-template-rows: 0fr;\n        }\n        to {\n            grid-template-rows: 1fr;\n        }\n    }\n\n    @keyframes p-animate-collapsible-collapse {\n        from {\n            grid-template-rows: 1fr;\n        }\n        to {\n            grid-template-rows: 0fr;\n        }\n    }\n\n    .p-disabled,\n    .p-disabled * {\n        cursor: default;\n        pointer-events: none;\n        user-select: none;\n    }\n\n    .p-disabled,\n    .p-component:disabled {\n        opacity: dt('disabled.opacity');\n    }\n\n    .pi {\n        font-size: dt('icon.size');\n    }\n\n    .p-icon {\n        width: var(--px-icon-size, dt('icon.size'));\n        height: var(--px-icon-size, dt('icon.size'));\n        flex-shrink: 0;\n    }\n\n    .p-icon-spin {\n        -webkit-animation: p-icon-spin 2s infinite linear;\n        animation: p-icon-spin 2s infinite linear;\n    }\n\n    @-webkit-keyframes p-icon-spin {\n        0% {\n            -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n        }\n        100% {\n            -webkit-transform: rotate(359deg);\n            transform: rotate(359deg);\n        }\n    }\n\n    @keyframes p-icon-spin {\n        0% {\n            -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n        }\n        100% {\n            -webkit-transform: rotate(359deg);\n            transform: rotate(359deg);\n        }\n    }\n\n    .p-overlay-mask {\n        background: var(--px-mask-background, dt('mask.background'));\n        color: dt('mask.color');\n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n    }\n\n    .p-overlay-mask-enter-active {\n        animation: p-animate-overlay-mask-enter dt('mask.transition.duration') forwards;\n    }\n\n    .p-overlay-mask-leave-active {\n        animation: p-animate-overlay-mask-leave dt('mask.transition.duration') forwards;\n    }\n\n    @keyframes p-animate-overlay-mask-enter {\n        from {\n            background: transparent;\n        }\n        to {\n            background: var(--px-mask-background, dt('mask.background'));\n        }\n    }\n    @keyframes p-animate-overlay-mask-leave {\n        from {\n            background: var(--px-mask-background, dt('mask.background'));\n        }\n        to {\n            background: transparent;\n        }\n    }\n\n    .p-anchored-overlay-enter-active {\n        animation: p-animate-anchored-overlay-enter 300ms cubic-bezier(.19,1,.22,1);\n    }\n\n    .p-anchored-overlay-leave-active {\n        animation: p-animate-anchored-overlay-leave 300ms cubic-bezier(.19,1,.22,1);\n        pointer-events: none;\n    }\n\n    @keyframes p-animate-anchored-overlay-enter {\n        from {\n            opacity: 0;\n            transform: scale(0.93);\n        }\n    }\n\n    @keyframes p-animate-anchored-overlay-leave {\n        to {\n            opacity: 0;\n            transform: scale(0.93);\n        }\n    }\n";

// node_modules/primeng/fesm2022/primeng-utils.mjs
function ZIndexUtils() {
  let zIndexes = [];
  const generateZIndex = (key, baseZIndex) => {
    let lastZIndex = zIndexes.length > 0 ? zIndexes[zIndexes.length - 1] : {
      key,
      value: baseZIndex
    };
    let newZIndex = lastZIndex.value + (lastZIndex.key === key ? 0 : baseZIndex) + 2;
    zIndexes.push({
      key,
      value: newZIndex
    });
    return newZIndex;
  };
  const revertZIndex = (zIndex) => {
    zIndexes = zIndexes.filter((obj) => obj.value !== zIndex);
  };
  const getCurrentZIndex = () => zIndexes.length > 0 ? zIndexes[zIndexes.length - 1].value : 0;
  const getZIndex = (el) => el ? parseInt(el.style.zIndex, 10) || 0 : 0;
  return {
    get: getZIndex,
    set: (key, el, baseZIndex) => {
      if (el) el.style.zIndex = String(generateZIndex(key, baseZIndex));
    },
    clear: (el) => {
      if (el) {
        revertZIndex(getZIndex(el));
        el.style.zIndex = "";
      }
    },
    getCurrent: () => getCurrentZIndex(),
    generateZIndex,
    revertZIndex
  };
}
var zindexutils_default = ZIndexUtils();
var unsupportedClassPrefix = false;
function getClassPrefix(theme) {
  const classPrefix = theme?.getOptions?.()?.classPrefix;
  if (!classPrefix || classPrefix === "p" || theme?.styleName) return classPrefix;
  if (!unsupportedClassPrefix && isDevMode()) {
    unsupportedClassPrefix = true;
    console.warn(`[PrimeNG] The theme option classPrefix "${classPrefix}" needs a newer @primeuix/styled; class names keep the "p-" prefix.`);
  }
}
function prefixClasses(value, prefix) {
  return O({
    prefix,
    keep: W2
  }, value);
}
function prefixSelector(selector, prefix) {
  return !prefix || prefix === "p" || !selector ? selector : y({
    prefix,
    keep: W2
  }, selector);
}
function markInstance(el, ids) {
  if (!el || !ids) return;
  const added = ids.split(" ").filter(Boolean);
  const current = el.getAttribute("data-pc-id")?.split(" ").filter(Boolean) ?? [];
  const next = [.../* @__PURE__ */ new Set([...current, ...added])];
  if (next.length !== current.length) el.setAttribute("data-pc-id", next.join(" "));
  added.forEach((id) => el.setAttribute(id, ""));
}

// node_modules/@primeuix/styled/dist/isolation/index.mjs
var a4 = "data-p-dark";
function u(e5, { warn: t3 = console.warn } = {}) {
  const n4 = /* @__PURE__ */ new Set(), r3 = /* @__PURE__ */ new Map();
  let o3 = "";
  const s4 = (e6) => {
    try {
      return !!o3 && e6.documentElement.matches(o3);
    } catch (e7) {
      return false;
    }
  };
  function c6(e6) {
    !(function(e7) {
      if (!o3 || r3.has(e7)) return;
      const t4 = new MutationObserver(() => {
        const t5 = s4(e7);
        n4.forEach((n5) => n5.ownerDocument === e7 && n5.toggleAttribute(a4, t5));
      });
      t4.observe(e7.documentElement, { attributes: true }), r3.set(e7, t4);
    })(e6.ownerDocument), e6.toggleAttribute(a4, s4(e6.ownerDocument));
  }
  function l5() {
    r3.forEach((e6) => e6.disconnect()), r3.clear();
  }
  function u3(e6) {
    if (f3 || h3 && e6 === d5) return;
    h3 = true, d5 = e6;
    const r4 = null == e6 || "none" === e6 || "boolean" == typeof e6 ? [] : Be.regex.resolve(e6), s5 = r4.filter(({ type: e7 }) => "custom" === e7);
    s5.length && t3 && t3(`[primeuix] darkModeSelector ${s5.map((e7) => JSON.stringify(e7.selector)).join(", ")} cannot be mirrored into an isolated scope; use a class (".dark"), an attribute ("[data-theme=dark]") or "system".`), o3 = r4.filter(({ type: e7 }) => "class" === e7 || "attr" === e7).map((e7) => e7.selector.split(",:host(")[0]).join(","), l5(), n4.forEach(c6);
  }
  let d5, f3 = false, h3 = false;
  return u3(e5), { add: (e6) => f3 ? () => {
  } : (n4.add(e6), c6(e6), () => {
    var t4;
    if (!n4.delete(e6)) return;
    e6.removeAttribute(a4);
    const o4 = e6.ownerDocument;
    [...n4].some((e7) => e7.ownerDocument === o4) || (null == (t4 = r3.get(o4)) || t4.disconnect(), r3.delete(o4));
  }), update: u3, dispose() {
    f3 = true, n4.forEach((e6) => e6.removeAttribute(a4)), n4.clear(), l5();
  } };
}

// node_modules/primeng/fesm2022/primeng-usestyle.mjs
var _id = 0;
var STYLE_ID_ATTRIBUTE = "data-primeng-style-id";
var styleSelector = (name) => `style[${STYLE_ID_ATTRIBUTE}=${Se(name)}]`;
var escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function darkHeadsOf() {
  const heads = Be.getColorSchemeOption($e.getOptions(), $e.defaults).filter(({ type }) => type === "class" || type === "attr").map(({ selector }) => escapeRegExp(selector.split(",:host(")[0]));
  return heads.length ? new RegExp(`(^|[,{}])\\s*(?:${heads.join("|")})\\s+(?=[^\\s,{}])`, "g") : void 0;
}
var canAdopt = (root) => "adoptedStyleSheets" in root && root.ownerDocument.defaultView?.CSSStyleSheet === CSSStyleSheet;
function sheetOf(style9) {
  if (!style9.sheet) {
    style9.sheet = new CSSStyleSheet();
    style9.sheet.replaceSync(style9.hostCss);
  }
  return style9.sheet;
}
var UseStyle = class UseStyle2 {
  document = inject(DOCUMENT);
  zone = inject(NgZone);
  sharedStyles = /* @__PURE__ */ new Map();
  shadowRoots = /* @__PURE__ */ new Map();
  owned = /* @__PURE__ */ new WeakSet();
  keyed = false;
  dark;
  onThemeChange = () => {
    const selector = $e.getOptions()?.darkModeSelector;
    if (!this.dark || selector === this.dark.selector) return;
    this.dark.selector = selector;
    this.dark.heads = darkHeadsOf();
    this.dark.mirror.update(selector);
    this.sharedStyles.forEach((style9, name) => {
      const old = style9.sheet;
      style9.hostCss = this.toHost(style9.css);
      style9.sheet = void 0;
      this.shadowRoots.forEach((state, shadowRoot) => this.update(shadowRoot, state, name, style9, old));
    });
  };
  addShadowRoot(shadowRoot) {
    if (shadowRoot?.nodeType !== 11 || !("host" in shadowRoot)) return () => {
    };
    const state = this.shadowRoots.get(shadowRoot) ?? this.register(shadowRoot);
    state.count++;
    d3.off("theme:change", this.onThemeChange);
    d3.on("theme:change", this.onThemeChange);
    let released = false;
    return () => {
      if (released) return;
      released = true;
      if (!--state.count && this.shadowRoots.get(shadowRoot) === state) this.removeShadowRoot(shadowRoot);
    };
  }
  removeShadowRoot(shadowRoot) {
    const state = this.shadowRoots.get(shadowRoot);
    if (!state) return;
    this.shadowRoots.delete(shadowRoot);
    state.unmark();
    this.clear(shadowRoot, state);
    if (this.shadowRoots.size || !this.dark) return;
    d3.off("theme:change", this.onThemeChange);
    this.dark.mirror.dispose();
    this.dark = void 0;
  }
  remove(name, el) {
    const style9 = this.sharedStyles.get(name);
    this.sharedStyles.delete(name);
    (el?.isConnected && el.getAttribute("data-primeng-style-id") === name ? el : this.document?.querySelector(styleSelector(name)))?.remove();
    if (!style9) return;
    this.shadowRoots.forEach((state, shadowRoot) => {
      state.copies.get(name)?.remove();
      state.copies.delete(name);
      if (state.adopt && style9.sheet) shadowRoot.adoptedStyleSheets = shadowRoot.adoptedStyleSheets.filter((sheet) => sheet !== style9.sheet);
    });
  }
  use(css2, options = {}) {
    let cssRef = css2;
    let styleRef = null;
    const { name = `style_${++_id}`, id = void 0, media = void 0, nonce = void 0, first = false, variables = false, unkeyed = void 0 } = options;
    if (!this.document) return;
    this.keyed ||= !!unkeyed && unkeyed !== name;
    if (unkeyed) this.dropStale(unkeyed, name);
    styleRef = this.document.querySelector(styleSelector(name)) || id && this.document.getElementById(id) || this.document.createElement("style");
    this.owned.add(styleRef);
    if (styleRef) {
      if (!styleRef.isConnected) {
        cssRef = css2;
        const HEAD = this.document.head;
        be(styleRef, "nonce", nonce);
        if (first && HEAD.firstChild) HEAD.insertBefore(styleRef, HEAD.firstChild);
        else HEAD.appendChild(styleRef);
        $(styleRef, {
          type: "text/css",
          media,
          nonce,
          [STYLE_ID_ATTRIBUTE]: name
        });
      }
      if (styleRef.textContent !== cssRef) styleRef.textContent = cssRef;
    }
    if (!variables) this.share(name, cssRef ?? "", first, nonce);
    return {
      id,
      name,
      el: styleRef,
      css: cssRef
    };
  }
  dropStale(unkeyed, name) {
    if (!this.keyed) return;
    this.document.querySelectorAll(`${styleSelector(unkeyed)},style[${STYLE_ID_ATTRIBUTE}^=${Se(`${unkeyed}@`)}]`).forEach((el) => {
      const staleName = el.getAttribute(STYLE_ID_ATTRIBUTE);
      if (staleName !== name && this.owned.has(el)) this.remove(staleName);
    });
  }
  register(shadowRoot) {
    if (!this.dark) {
      const selector = $e.getOptions()?.darkModeSelector;
      this.dark = {
        selector,
        heads: darkHeadsOf(),
        mirror: this.zone.runOutsideAngular(() => u(selector))
      };
      this.sharedStyles.forEach((style9) => (style9.hostCss = this.toHost(style9.css), style9.sheet = void 0));
    }
    const dark = this.dark;
    const state = {
      count: 0,
      adopt: canAdopt(shadowRoot),
      copies: /* @__PURE__ */ new Map(),
      unmark: this.zone.runOutsideAngular(() => dark.mirror.add(shadowRoot.host))
    };
    this.shadowRoots.set(shadowRoot, state);
    this.apply(shadowRoot, state);
    return state;
  }
  apply(shadowRoot, state) {
    const sheets = [];
    this.sharedStyles.forEach((style9, name) => style9.first || !state.adopt ? this.copy(shadowRoot, state, name, style9) : sheets.push(sheetOf(style9)));
    if (sheets.length) shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, ...sheets.filter((sheet) => !shadowRoot.adoptedStyleSheets.includes(sheet))];
  }
  clear(shadowRoot, state) {
    state.copies.forEach((el) => el.remove());
    state.copies.clear();
    if (!state.adopt) return;
    const sheets = new Set([...this.sharedStyles.values()].map((style9) => style9.sheet));
    shadowRoot.adoptedStyleSheets = shadowRoot.adoptedStyleSheets.filter((sheet) => !sheets.has(sheet));
  }
  toHost(css2) {
    const heads = this.dark?.heads;
    return heads ? css2.replace(heads, "$1:host([data-p-dark]) ") : css2;
  }
  share(name, css2, first, nonce) {
    const old = this.sharedStyles.get(name);
    if (old && old.css === css2 && old.first === first) return;
    const style9 = {
      css: css2,
      first,
      nonce,
      hostCss: this.toHost(css2)
    };
    this.sharedStyles.set(name, style9);
    this.shadowRoots.forEach((state, shadowRoot) => this.update(shadowRoot, state, name, style9, old?.sheet));
  }
  update(shadowRoot, state, name, style9, old) {
    const sheets = state.adopt ? shadowRoot.adoptedStyleSheets : [];
    const at = old ? sheets.indexOf(old) : -1;
    if (style9.first || !state.adopt) {
      this.copy(shadowRoot, state, name, style9);
      if (at >= 0) shadowRoot.adoptedStyleSheets = sheets.filter((sheet) => sheet !== old);
      return;
    }
    state.copies.get(name)?.remove();
    state.copies.delete(name);
    shadowRoot.adoptedStyleSheets = at >= 0 ? sheets.map((sheet, i4) => i4 === at ? sheetOf(style9) : sheet) : [...sheets, sheetOf(style9)];
  }
  copy(shadowRoot, state, name, { hostCss: css2, first, nonce }) {
    let el = state.copies.get(name);
    if (!el) {
      el = shadowRoot.ownerDocument.createElement("style");
      el.setAttribute(STYLE_ID_ATTRIBUTE, name);
      if (nonce) el.setAttribute("nonce", nonce);
      if (first) shadowRoot.prepend(el);
      else shadowRoot.append(el);
      state.copies.set(name, el);
    }
    if (el.textContent !== css2) el.textContent = css2;
  }
  static \u0275fac = function UseStyle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || UseStyle2)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: UseStyle2,
    factory: UseStyle2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UseStyle, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var StyleScope = class StyleScope2 {
  isolated = false;
  document = inject(DOCUMENT);
  platformId = inject(PLATFORM_ID);
  useStyle = inject(UseStyle);
  theme = this.createTheme();
  resolvers = this.createResolvers();
  service = this.theme.service ?? d3;
  coreStyleNames = void 0;
  isolation = void 0;
  _classPrefix = signal(this.readClassPrefix(), ...ngDevMode ? [{ debugName: "_classPrefix" }] : (
    /* istanbul ignore next */
    []
  ));
  classPrefix = this._classPrefix.asReadonly();
  onThemeChange = () => this.themeChanged();
  bodyLock;
  constructor() {
    this.service.on("theme:change", this.onThemeChange);
    this.service.on("options:change", this.onThemeChange);
  }
  get key() {
  }
  styleName(name) {
    return this.theme.styleName?.(name) ?? name;
  }
  prime(_theme) {
  }
  pcn(...classes7) {
    return prefixClasses(classes7.length > 1 ? classes7 : classes7[0], this._classPrefix());
  }
  psel(selector) {
    return prefixSelector(selector, this._classPrefix());
  }
  batch(fn) {
    return fn();
  }
  connect(el, injector) {
    if (isPlatformServer(this.platformId)) return;
    const rootNode = el?.getRootNode?.();
    if (rootNode?.nodeType !== 11) return;
    injector.get(DestroyRef).onDestroy(this.useStyle.addShadowRoot(rootNode));
  }
  scopeCSS(css2) {
    return css2;
  }
  keyedId(id) {
    return id;
  }
  setInstanceStyle(_name, _css, _nonce) {
  }
  removeInstanceStyle(_name) {
  }
  overlayParent(target, _overlay) {
    return target;
  }
  lockBodyScroll(options) {
    if (!this.isolation || !options || this.bodyLock || !this.document?.body) return;
    this.isolation.set("body-scroll-lock", `body.${options.className}{overflow:hidden;padding-right:var(${options.variableName})}`);
    this.bodyLock = this.isolation.retain(this.document);
  }
  unlockBodyScroll() {
    if (!this.bodyLock) return;
    this.isolation?.delete("body-scroll-lock");
    this.bodyLock();
    this.bodyLock = void 0;
  }
  ngOnDestroy() {
    this.unlockBodyScroll();
    this.service.off("theme:change", this.onThemeChange);
    this.service.off("options:change", this.onThemeChange);
  }
  createTheme() {
    return $e;
  }
  createResolvers() {
    return {
      dt: Ce2,
      $dt: _e,
      css: Ie
    };
  }
  themeChanged() {
    this._classPrefix.set(this.readClassPrefix());
  }
  readClassPrefix() {
    return getClassPrefix(this.theme) ?? "p";
  }
  static \u0275fac = function StyleScope_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || StyleScope2)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: StyleScope2,
    factory: StyleScope2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StyleScope, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// node_modules/primeng/fesm2022/primeng-base.mjs
var base_default = {
  _loadedStyleNames: /* @__PURE__ */ new Set(),
  getLoadedStyleNames() {
    return this._loadedStyleNames;
  },
  isStyleNameLoaded(name) {
    return this._loadedStyleNames.has(name);
  },
  setLoadedStyleName(name) {
    this._loadedStyleNames.add(name);
  },
  deleteLoadedStyleName(name) {
    this._loadedStyleNames.delete(name);
  },
  clearLoadedStyleNames() {
    this._loadedStyleNames.clear();
  }
};
var css = `
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
    transform: scale(0);
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: dt('scrollbar.width');
}
`;
var BaseStyle = class BaseStyle2 {
  name = "base";
  useStyle = inject(UseStyle);
  #scope = inject(StyleScope);
  css = void 0;
  style = void 0;
  classes = {};
  inlineStyles = {};
  load = (style9, options = {}, transform = (cs) => cs) => {
    const { css: Css, dt: dt2 } = this.#scope.resolvers;
    const computedStyle = transform(options.raw ? style9 : Css`${x(style9, { dt: dt2 })}`);
    return computedStyle ? this.#use(computedStyle, options) : {};
  };
  loadCSS = (options = {}) => this.load(this.css, options, (computedStyle) => this.#scope.scopeCSS(computedStyle));
  loadStyle = (options = {}, style9 = "") => this.load(this.style, options, (computedStyle = "") => this.#scope.theme.transformCSS(options.name || this.name, `${computedStyle}${this.#scope.resolvers.css`${style9}`}`));
  loadBaseCSS = (options = {}) => this.load(css, options, (computedStyle) => this.#scope.scopeCSS(computedStyle));
  loadBaseStyle = (options = {}, style$1 = "") => this.load(style, options, (computedStyle = "") => this.#scope.theme.transformCSS(options.name || this.name, `${computedStyle}${this.#scope.resolvers.css`${style$1}`}`));
  loadPreflight = (options = {}) => this.load(n2, __spreadProps(__spreadValues({}, options), {
    name: "preflight-style",
    raw: true
  }), (computedStyle) => this.#scope.scopeCSS(computedStyle));
  getCommonTheme = (params) => this.#scope.theme.getCommon(this.name, params);
  getComponentTheme = (params) => this.#scope.theme.getComponent(this.name, params);
  getPresetTheme = (preset, selector, params) => this.#scope.theme.getCustomPreset(this.name, preset, selector, params);
  getLayerOrderThemeCSS = () => this.#scope.theme.getLayerOrderCSS(this.name);
  getStyleSheet = (extendedCSS = "", props = {}) => {
    if (this.css) {
      const { css: Css, dt: dt2 } = this.#scope.resolvers;
      const _css = x(this.css, { dt: dt2 });
      const _style = B(Css`${_css}${extendedCSS}`);
      const _props = K2(props).join(" ");
      return `<style type="text/css" ${this.styleIdAttributes(this.name)} ${_props}>${Q(_style)}</style>`;
    }
    return "";
  };
  styleIdAttributes(name) {
    return `${STYLE_ID_ATTRIBUTE}="${J(this.#scope.styleName(name))}"`;
  }
  getCommonThemeStyleSheet = (params, props = {}) => this.#scope.theme.getCommonStyleSheet(this.name, params, props, (name) => this.#scope.styleName(name));
  getThemeStyleSheet = (params, props = {}) => {
    let css2 = [this.#scope.theme.getStyleSheet(this.name, params, props, (name) => this.#scope.styleName(name))];
    if (this.style) {
      const { css: Css, dt: dt2 } = this.#scope.resolvers;
      const name = this.name === "base" ? "global-style" : `${this.name}-style`;
      const _css = Css`${x(this.style, { dt: dt2 })}`;
      const _style = B(this.#scope.theme.transformCSS(name, _css));
      const _props = K2(props).join(" ");
      css2.push(`<style type="text/css" ${this.styleIdAttributes(name)} ${_props}>${Q(_style)}</style>`);
    }
    return css2.join("");
  };
  #use(css2, options) {
    const name = options.name || this.name;
    return this.useStyle.use(B(css2), __spreadProps(__spreadValues({}, options), {
      name: this.#scope.styleName(name),
      unkeyed: name
    }));
  }
  static \u0275fac = function BaseStyle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BaseStyle2)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: BaseStyle2,
    factory: BaseStyle2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseStyle, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// node_modules/@primeui/license-manager/dist/index.mjs
var e3 = Object.defineProperty;
var t2 = Object.getOwnPropertySymbols;
var r2 = Object.prototype.hasOwnProperty;
var n3 = Object.prototype.propertyIsEnumerable;
var i3 = (t3, r3, n4) => r3 in t3 ? e3(t3, r3, { enumerable: true, configurable: true, writable: true, value: n4 }) : t3[r3] = n4;
var o2 = (e5, o3) => {
  for (var c6 in o3 || (o3 = {})) r2.call(o3, c6) && i3(e5, c6, o3[c6]);
  if (t2) for (var c6 of t2(o3)) n3.call(o3, c6) && i3(e5, c6, o3[c6]);
  return e5;
};
var c5 = (e5, t3, r3) => new Promise((n4, i4) => {
  var o3 = (e6) => {
    try {
      u3(r3.next(e6));
    } catch (e7) {
      i4(e7);
    }
  }, c6 = (e6) => {
    try {
      u3(r3.throw(e6));
    } catch (e7) {
      i4(e7);
    }
  }, u3 = (e6) => e6.done ? n4(e6.value) : Promise.resolve(e6.value).then(o3, c6);
  u3((r3 = r3.apply(e5, t3)).next());
});
var u2 = class extends Error {
};
var l4 = (e5) => " " === e5 || "\n" === e5 || "\r" === e5 || "	" === e5;
var a5 = (e5) => void 0 !== e5 && e5 >= "0" && e5 <= "9";
function s3(e5) {
  if (void 0 === e5) throw new u2("Bad escape");
  if (e5 >= "0" && e5 <= "9") return e5.charCodeAt(0) - 48;
  if (e5 >= "a" && e5 <= "f") return e5.charCodeAt(0) - 87;
  if (e5 >= "A" && e5 <= "F") return e5.charCodeAt(0) - 55;
  throw new u2("Bad escape");
}
var f2 = (() => {
  const e5 = /* @__PURE__ */ Object.create(null);
  for (let t3 = 0; t3 < 64; t3++) e5["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"[t3]] = t3;
  return e5;
})();
function d4(e5) {
  if (1 == e5.length % 4) throw new Error("Invalid base64url length");
  const t3 = Math.floor(6 * e5.length / 8), r3 = new Uint8Array(t3);
  let n4 = 0, i4 = 0, o3 = 0;
  for (let t4 = 0; t4 < e5.length; t4++) {
    const c6 = e5[t4], u3 = f2[c6];
    if (void 0 === u3) throw new Error("Invalid base64url character");
    n4 = n4 << 6 | u3, i4 += 6, i4 >= 8 && (i4 -= 8, r3[o3++] = n4 >> i4 & 255);
  }
  if (i4 > 0 && n4 & (1 << i4) - 1) throw new Error("Invalid base64url trailing bits");
  return r3;
}
var h2 = "primeui";
var w3 = "primeui-pro:";
var y4 = Object.freeze({ primeui: "primeui", scheduler: "primeui-pro:scheduler", texteditor: "primeui-pro:text-editor", charts: "primeui-pro:charts", diagram: "primeui-pro:diagram", pdfviewer: "primeui-pro:pdf-viewer", taskboard: "primeui-pro:task-board", datagrid: "primeui-pro:datagrid", ganttchart: "primeui-pro:gantt-chart", filemanager: "primeui-pro:file-manager" });
var g2 = 16;
var v3 = 65536;
var m3 = () => new Array(g2).fill(0);
function b4(e5) {
  const t3 = m3();
  let r3 = e5;
  for (let e6 = 0; e6 < g2 && 0 !== r3; e6++) t3[e6] = r3 % v3, r3 = Math.floor(r3 / v3);
  return t3;
}
var x6 = m3();
var U2 = b4(1);
var E3 = (() => {
  const e5 = m3();
  e5[0] = 65517;
  for (let t3 = 1; t3 < 15; t3++) e5[t3] = 65535;
  return e5[15] = 32767, e5;
})();
function z2(e5, t3) {
  let r3 = t3;
  for (; 0 !== r3; ) {
    let t4 = 38 * r3;
    r3 = 0;
    for (let r4 = 0; r4 < g2; r4++) {
      const n4 = e5[r4] + t4;
      if (t4 = Math.floor(n4 / v3), e5[r4] = n4 - t4 * v3, 0 === t4) break;
    }
    r3 = t4;
  }
}
function k2(e5, t3) {
  const r3 = new Array(32).fill(0);
  for (let n4 = 0; n4 < g2; n4++) {
    const i4 = e5[n4];
    if (0 !== i4) {
      for (let e6 = 0; e6 < g2; e6++) r3[n4 + e6] = r3[n4 + e6] + i4 * t3[e6];
      if (n4 % 4 == 3) {
        let e6 = 0;
        for (let t4 = 0; t4 < 32; t4++) {
          const n5 = r3[t4] + e6;
          e6 = Math.floor(n5 / v3), r3[t4] = n5 - e6 * v3;
        }
      }
    }
  }
  return (function(e6) {
    for (let t5 = g2; t5 < e6.length; t5++) e6[t5 - g2] = e6[t5 - g2] + 38 * e6[t5], e6[t5] = 0;
    let t4 = 0;
    for (let r5 = 0; r5 < g2; r5++) {
      const n4 = e6[r5] + t4;
      t4 = Math.floor(n4 / v3), e6[r5] = n4 - t4 * v3;
    }
    const r4 = e6.slice(0, g2);
    return z2(r4, t4), r4;
  })(r3);
}
function A4(e5) {
  return k2(e5, e5);
}
function O4(e5, t3) {
  const r3 = m3();
  let n4 = 0;
  for (let i4 = 0; i4 < g2; i4++) {
    const o3 = e5[i4] + t3[i4] + n4;
    n4 = o3 >= v3 ? 1 : 0, r3[i4] = o3 - n4 * v3;
  }
  return z2(r3, n4), r3;
}
function j2(e5, t3) {
  const r3 = m3();
  let n4 = 0;
  for (let i4 = 0; i4 < g2; i4++) {
    const o3 = e5[i4] - t3[i4] - n4;
    n4 = o3 < 0 ? 1 : 0, r3[i4] = o3 + n4 * v3;
  }
  return z2(r3, -n4), r3;
}
function P4(e5) {
  return j2(x6, e5);
}
function I3(e5) {
  for (let t3 = 15; t3 >= 0; t3--) {
    if (e5[t3] > E3[t3]) return true;
    if (e5[t3] < E3[t3]) return false;
  }
  return true;
}
function D3(e5) {
  const t3 = (function(e6) {
    const t4 = e6.slice();
    let r4 = 0;
    for (let e7 = 0; e7 < g2; e7++) {
      const n4 = t4[e7] + r4;
      r4 = Math.floor(n4 / v3), t4[e7] = n4 - r4 * v3;
    }
    z2(t4, r4);
    for (let e7 = 0; e7 < 2 && I3(t4); e7++) {
      let e8 = 0;
      for (let r5 = 0; r5 < g2; r5++) {
        const n4 = t4[r5] - E3[r5] - e8;
        e8 = n4 < 0 ? 1 : 0, t4[r5] = n4 + e8 * v3;
      }
    }
    return t4;
  })(e5), r3 = new Uint8Array(32);
  for (let e6 = 0; e6 < g2; e6++) r3[2 * e6] = 255 & t3[e6], r3[2 * e6 + 1] = t3[e6] >> 8 & 255;
  return r3;
}
function T2(e5) {
  const t3 = D3(e5);
  let r3 = 0;
  for (let e6 = 0; e6 < 32; e6++) r3 |= t3[e6];
  return 0 === r3;
}
function F2(e5, t3) {
  return T2(j2(e5, t3));
}
function C6(e5, t3) {
  let r3 = e5;
  for (let e6 = 0; e6 < t3; e6++) r3 = A4(r3);
  return r3;
}
function M3(e5) {
  const t3 = A4(e5), r3 = k2(e5, C6(t3, 2)), n4 = k2(t3, r3), i4 = k2(r3, A4(n4)), o3 = k2(C6(i4, 5), i4), c6 = k2(C6(o3, 10), o3), u3 = k2(C6(c6, 20), c6), l5 = k2(C6(u3, 10), o3), a6 = k2(C6(l5, 50), l5), s4 = k2(C6(a6, 100), a6);
  return { z11: n4, z250: k2(C6(s4, 50), l5) };
}
function $3(e5) {
  const { z11: t3, z250: r3 } = M3(e5);
  return k2(C6(r3, 5), t3);
}
var B2 = k2(P4(b4(121665)), $3(b4(121666)));
var N3 = (() => {
  const e5 = new Uint8Array(32);
  e5[0] = 251;
  for (let t4 = 1; t4 < 31; t4++) e5[t4] = 255;
  e5[31] = 31;
  let t3 = U2, r3 = b4(2);
  for (let n4 = 0; n4 < 32; n4++) for (let i4 = 0; i4 < 8; i4++) 1 == (e5[n4] >> i4 & 1) && (t3 = k2(t3, r3)), r3 = A4(r3);
  return t3;
})();
function L3(e5, t3) {
  const r3 = k2(j2(e5.y, e5.x), j2(t3.y, t3.x)), n4 = k2(O4(e5.y, e5.x), O4(t3.y, t3.x)), i4 = k2(k2(O4(B2, B2), e5.t), t3.t), o3 = k2(O4(e5.z, e5.z), t3.z), c6 = j2(n4, r3), u3 = j2(o3, i4), l5 = O4(o3, i4), a6 = O4(n4, r3);
  return { x: k2(c6, u3), y: k2(l5, a6), z: k2(u3, l5), t: k2(c6, a6) };
}
function S2(e5) {
  return L3(e5, e5);
}
function _3(e5, t3) {
  let r3 = { x: x6.slice(), y: U2.slice(), z: U2.slice(), t: x6.slice() }, n4 = false;
  for (let i4 = e5.length - 1; i4 >= 0; i4--) for (let o3 = 7; o3 >= 0; o3--) n4 && (r3 = S2(r3)), 1 == (e5[i4] >> o3 & 1) && (n4 ? r3 = L3(r3, t3) : (r3 = { x: t3.x.slice(), y: t3.y.slice(), z: t3.z.slice(), t: t3.t.slice() }, n4 = true));
  return r3;
}
function V2(e5) {
  if (32 !== e5.length) return null;
  const t3 = Uint8Array.from(e5), r3 = 1 == (t3[31] >> 7 & 1);
  t3[31] = 127 & t3[31];
  const n4 = (function(e6) {
    const t4 = m3();
    for (let r4 = 0; r4 < g2; r4++) t4[r4] = e6[2 * r4] | e6[2 * r4 + 1] << 8;
    return t4;
  })(t3);
  if (I3(n4)) return null;
  const i4 = A4(n4), o3 = j2(i4, U2), c6 = O4(k2(B2, i4), U2), u3 = k2(A4(c6), c6), l5 = k2(A4(u3), c6);
  let a6 = k2(k2(o3, u3), (function(e6) {
    const { z250: t4 } = M3(e6);
    return k2(C6(t4, 2), e6);
  })(k2(o3, l5)));
  return F2(k2(A4(a6), c6), o3) || (a6 = k2(a6, N3), F2(k2(A4(a6), c6), o3)) ? T2(a6) && r3 ? null : (!(1 & ~D3(a6)[0]) !== r3 && (a6 = P4(a6)), { x: a6, y: n4, z: U2.slice(), t: k2(a6, n4) }) : null;
}
var W3 = (() => {
  const e5 = V2(D3(k2(b4(4), $3(b4(5)))));
  if (!e5) throw new Error("[@primeui/license-manager] Ed25519 base point failed to initialise");
  return e5;
})();
function G2(e5) {
  const t3 = S2(S2(S2(e5)));
  return T2(k2(t3.x, t3.z)) && F2(t3.y, t3.z);
}
var R3 = new Uint8Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
function q2(e5) {
  for (let t3 = 31; t3 >= 0; t3--) {
    if (e5[t3] < R3[t3]) return true;
    if (e5[t3] > R3[t3]) return false;
  }
  return false;
}
var K4 = Object.freeze({ primeui: "PrimeUI", scheduler: "Scheduler", texteditor: "TextEditor", charts: "Charts", diagram: "Diagram", pdfviewer: "PDF Viewer", taskboard: "Task Board", datagrid: "DataGrid", ganttchart: "Gantt", filemanager: "File Manager" });
var H3 = (e5, t3) => Object.prototype.hasOwnProperty.call(e5, t3);
function J2(e5) {
  return H3(K4, e5) ? K4[e5] : "PrimeUI";
}
function Q2(e5) {
  return H3(y4, e5) ? y4[e5] : void 0;
}
function X3(e5, t3 = "PrimeUI") {
  switch (e5) {
    case "active":
      return `${t3} license is active.`;
    case "grace":
      return `${t3} license is in its grace period. Renew soon to keep using this version.`;
    case "expired":
      return `${t3} license does not cover this version. Renew at primeui.store, or downgrade to a version released within your updates window.`;
    case "tampered":
      return `${t3} license signature is invalid.`;
    case "wrong-product":
      return `License does not cover ${t3}.`;
    case "missing":
      return `No license key configured for ${t3}.`;
    case "invalid":
      return `${t3} license is malformed.`;
    case "unconfigured":
      return `${t3} license is not configured.`;
    default:
      return `${t3} license status unknown.`;
  }
}
var Y3 = [[1116352408, 3609767458], [1899447441, 602891725], [3049323471, 3964484399], [3921009573, 2173295548], [961987163, 4081628472], [1508970993, 3053834265], [2453635748, 2937671579], [2870763221, 3664609560], [3624381080, 2734883394], [310598401, 1164996542], [607225278, 1323610764], [1426881987, 3590304994], [1925078388, 4068182383], [2162078206, 991336113], [2614888103, 633803317], [3248222580, 3479774868], [3835390401, 2666613458], [4022224774, 944711139], [264347078, 2341262773], [604807628, 2007800933], [770255983, 1495990901], [1249150122, 1856431235], [1555081692, 3175218132], [1996064986, 2198950837], [2554220882, 3999719339], [2821834349, 766784016], [2952996808, 2566594879], [3210313671, 3203337956], [3336571891, 1034457026], [3584528711, 2466948901], [113926993, 3758326383], [338241895, 168717936], [666307205, 1188179964], [773529912, 1546045734], [1294757372, 1522805485], [1396182291, 2643833823], [1695183700, 2343527390], [1986661051, 1014477480], [2177026350, 1206759142], [2456956037, 344077627], [2730485921, 1290863460], [2820302411, 3158454273], [3259730800, 3505952657], [3345764771, 106217008], [3516065817, 3606008344], [3600352804, 1432725776], [4094571909, 1467031594], [275423344, 851169720], [430227734, 3100823752], [506948616, 1363258195], [659060556, 3750685593], [883997877, 3785050280], [958139571, 3318307427], [1322822218, 3812723403], [1537002063, 2003034995], [1747873779, 3602036899], [1955562222, 1575990012], [2024104815, 1125592928], [2227730452, 2716904306], [2361852424, 442776044], [2428436474, 593698344], [2756734187, 3733110249], [3204031479, 2999351573], [3329325298, 3815920427], [3391569614, 3928383900], [3515267271, 566280711], [3940187606, 3454069534], [4118630271, 4000239992], [116418474, 1914138554], [174292421, 2731055270], [289380356, 3203993006], [460393269, 320620315], [685471733, 587496836], [852142971, 1086792851], [1017036298, 365543100], [1126000580, 2618297676], [1288033470, 3409855158], [1501505948, 4234509866], [1607167915, 987167468], [1816402316, 1246189591]];
var Z4 = [[1779033703, 4089235720], [3144134277, 2227873595], [1013904242, 4271175723], [2773480762, 1595750129], [1359893119, 2917565137], [2600822924, 725511199], [528734635, 4215389547], [1541459225, 327033209]];
function ee2(e5, t3, r3) {
  return 32 === r3 ? [0 | t3, 0 | e5] : r3 < 32 ? [e5 >>> r3 | t3 << 32 - r3, t3 >>> r3 | e5 << 32 - r3] : [t3 >>> r3 - 32 | e5 << 64 - r3, e5 >>> r3 - 32 | t3 << 64 - r3];
}
function te(e5, t3, r3) {
  return r3 < 32 ? [e5 >>> r3, t3 >>> r3 | e5 << 32 - r3] : [0, e5 >>> r3 - 32];
}
function re(e5, t3, r3, n4) {
  const i4 = (t3 >>> 0) + (n4 >>> 0);
  return [e5 + r3 + (i4 / 4294967296 | 0) | 0, 0 | i4];
}
function ne(e5) {
  const t3 = e5.length, r3 = Math.floor(t3 / 536870912), n4 = t3 << 3 >>> 0, i4 = 128 * Math.ceil((t3 + 17) / 128), o3 = new Uint8Array(i4);
  o3.set(e5), o3[t3] = 128;
  const c6 = new DataView(o3.buffer);
  c6.setUint32(i4 - 8, r3), c6.setUint32(i4 - 4, n4);
  const u3 = Z4.map((e6) => [e6[0], e6[1]]), l5 = new Array(160);
  for (let e6 = 0; e6 < i4; e6 += 128) {
    for (let t5 = 0; t5 < 16; t5++) l5[2 * t5] = c6.getUint32(e6 + 8 * t5), l5[2 * t5 + 1] = c6.getUint32(e6 + 8 * t5 + 4);
    for (let e7 = 16; e7 < 80; e7++) {
      const t5 = l5[2 * (e7 - 15)], r5 = l5[2 * (e7 - 15) + 1], [n6, i6] = ee2(t5, r5, 1), [o5, c7] = ee2(t5, r5, 8), [u4, a8] = te(t5, r5, 7), s6 = n6 ^ o5 ^ u4, f4 = i6 ^ c7 ^ a8, d6 = l5[2 * (e7 - 2)], p6 = l5[2 * (e7 - 2) + 1], [h4, w5] = ee2(d6, p6, 19), [y6, g5] = ee2(d6, p6, 61), [v5, m5] = te(d6, p6, 6), b5 = h4 ^ y6 ^ v5, x8 = w5 ^ g5 ^ m5;
      let [U3, E5] = re(l5[2 * (e7 - 16)], l5[2 * (e7 - 16) + 1], s6, f4);
      [U3, E5] = re(U3, E5, l5[2 * (e7 - 7)], l5[2 * (e7 - 7) + 1]), [U3, E5] = re(U3, E5, b5, x8), l5[2 * e7] = U3, l5[2 * e7 + 1] = E5;
    }
    let [t4, r4] = u3[0], [n5, i5] = u3[1], [o4, a7] = u3[2], [s5, f3] = u3[3], [d5, p5] = u3[4], [h3, w4] = u3[5], [y5, g4] = u3[6], [v4, m4] = u3[7];
    for (let e7 = 0; e7 < 80; e7++) {
      const [c7, u4] = ee2(d5, p5, 14), [b5, x8] = ee2(d5, p5, 18), [U3, E5] = ee2(d5, p5, 41), z4 = c7 ^ b5 ^ U3, k4 = u4 ^ x8 ^ E5, A5 = d5 & h3 ^ ~d5 & y5, O6 = p5 & w4 ^ ~p5 & g4;
      let [j4, P6] = re(v4, m4, z4, k4);
      [j4, P6] = re(j4, P6, A5, O6), [j4, P6] = re(j4, P6, Y3[e7][0], Y3[e7][1]), [j4, P6] = re(j4, P6, l5[2 * e7], l5[2 * e7 + 1]);
      const [I4, D4] = ee2(t4, r4, 28), [T4, F3] = ee2(t4, r4, 34), [C8, M4] = ee2(t4, r4, 39), $4 = I4 ^ T4 ^ C8, B4 = D4 ^ F3 ^ M4, N5 = t4 & n5 ^ t4 & o4 ^ n5 & o4, L4 = r4 & i5 ^ r4 & a7 ^ i5 & a7, [S4, _5] = re($4, B4, N5, L4);
      v4 = y5, m4 = g4, y5 = h3, g4 = w4, h3 = d5, w4 = p5, [d5, p5] = re(s5, f3, j4, P6), s5 = o4, f3 = a7, o4 = n5, a7 = i5, n5 = t4, i5 = r4, [t4, r4] = re(j4, P6, S4, _5);
    }
    u3[0] = re(u3[0][0], u3[0][1], t4, r4), u3[1] = re(u3[1][0], u3[1][1], n5, i5), u3[2] = re(u3[2][0], u3[2][1], o4, a7), u3[3] = re(u3[3][0], u3[3][1], s5, f3), u3[4] = re(u3[4][0], u3[4][1], d5, p5), u3[5] = re(u3[5][0], u3[5][1], h3, w4), u3[6] = re(u3[6][0], u3[6][1], y5, g4), u3[7] = re(u3[7][0], u3[7][1], v4, m4);
  }
  const a6 = new Uint8Array(64), s4 = new DataView(a6.buffer);
  for (let e6 = 0; e6 < 8; e6++) s4.setUint32(8 * e6, u3[e6][0] >>> 0), s4.setUint32(8 * e6 + 4, u3[e6][1] >>> 0);
  return a6;
}
var ie = 864e5;
var oe = Date.UTC(2025, 0, 1);
var ce = (() => Object.assign(/* @__PURE__ */ Object.create(null), { community: true, commercial: true }))();
var ue2 = /* @__PURE__ */ Object.create(null);
var le2 = [];
function ae2(e5) {
  let t3 = "";
  for (let r3 = 0; r3 < e5.length; r3++) t3 += (256 | e5[r3]).toString(16).slice(1);
  return t3;
}
function se2(e5, t3, r3 = {}) {
  return o2({ valid: "active" === e5 || "grace" === e5, status: e5, message: X3(e5, t3) }, r3);
}
function fe2(e5) {
  return "community" === e5.tier;
}
function de(e5, t3) {
  return c5(this, null, function* () {
    const r3 = t3.productLabel;
    if ("string" != typeof e5 || e5.length > 2048 || !e5.includes(".")) return se2("invalid", r3);
    const n4 = e5.split(".");
    if (2 !== n4.length) return se2("invalid", r3);
    const [i4, o3] = n4;
    let f3;
    try {
      f3 = (function(e6) {
        let t4 = 0;
        const r4 = () => {
          for (; t4 < e6.length && l4(e6[t4]); ) t4++;
        }, n5 = (r5) => {
          if (e6.substr(t4, r5.length) !== r5) throw new u2("Unexpected token");
          t4 += r5.length;
        }, i5 = () => {
          let r5 = "";
          for (; ; ) {
            if (t4 >= e6.length) throw new u2("Unterminated string");
            const n6 = e6[t4++];
            if ('"' === n6) return r5;
            if (n6 < " ") throw new u2("Control character in string");
            if ("\\" !== n6) {
              r5 += n6;
              continue;
            }
            const i6 = e6[t4++];
            switch (i6) {
              case '"':
              case "\\":
              case "/":
                r5 += i6;
                break;
              case "b":
                r5 += "\b";
                break;
              case "f":
                r5 += "\f";
                break;
              case "n":
                r5 += "\n";
                break;
              case "r":
                r5 += "\r";
                break;
              case "t":
                r5 += "	";
                break;
              case "u": {
                const n7 = s3(e6[t4]) << 12 | s3(e6[t4 + 1]) << 8 | s3(e6[t4 + 2]) << 4 | s3(e6[t4 + 3]);
                t4 += 4, r5 += String.fromCharCode(n7);
                break;
              }
              default:
                throw new u2("Bad escape");
            }
          }
        }, o4 = (c7) => {
          if (c7 > 16) throw new u2("Too deep");
          r4();
          const l5 = e6[t4];
          if (void 0 === l5) throw new u2("Unexpected end");
          if ("{" === l5) {
            t4++;
            const n6 = {};
            if (r4(), "}" === e6[t4]) return t4++, n6;
            for (; ; ) {
              if (r4(), '"' !== e6[t4]) throw new u2("Expected key");
              t4++;
              const l6 = i5();
              if ("__proto__" === l6 || Object.prototype.hasOwnProperty.call(n6, l6)) throw new u2("Bad key");
              if (r4(), ":" !== e6[t4]) throw new u2("Expected colon");
              if (t4++, n6[l6] = o4(c7 + 1), r4(), "," !== e6[t4]) {
                if ("}" === e6[t4]) return t4++, n6;
                throw new u2("Expected , or }");
              }
              t4++;
            }
          }
          if ("[" === l5) {
            t4++;
            const n6 = [];
            if (r4(), "]" === e6[t4]) return t4++, n6;
            for (; ; ) {
              if (n6.push(o4(c7 + 1)), r4(), "," !== e6[t4]) {
                if ("]" === e6[t4]) return t4++, n6;
                throw new u2("Expected , or ]");
              }
              t4++;
            }
          }
          if ('"' === l5) return t4++, i5();
          if ("t" === l5) return n5("true"), true;
          if ("f" === l5) return n5("false"), false;
          if ("n" === l5) return n5("null"), null;
          if ("-" === l5 || a5(l5)) return (() => {
            const r5 = t4;
            if ("-" === e6[t4] && t4++, "0" === e6[t4]) t4++;
            else {
              if (!a5(e6[t4])) throw new u2("Bad number");
              for (; a5(e6[t4]); ) t4++;
            }
            if ("." === e6[t4]) {
              if (t4++, !a5(e6[t4])) throw new u2("Bad number");
              for (; a5(e6[t4]); ) t4++;
            }
            if ("e" === e6[t4] || "E" === e6[t4]) {
              if (t4++, "+" !== e6[t4] && "-" !== e6[t4] || t4++, !a5(e6[t4])) throw new u2("Bad number");
              for (; a5(e6[t4]); ) t4++;
            }
            return Number(e6.slice(r5, t4));
          })();
          throw new u2("Unexpected token");
        }, c6 = o4(0);
        if (r4(), t4 !== e6.length) throw new u2("Trailing characters");
        return c6;
      })((function(e6) {
        const t4 = [];
        let r4 = 0;
        for (; r4 < e6.length; ) {
          const n6 = e6[r4++];
          if (n6 < 128) {
            t4.push(n6);
            continue;
          }
          let i5, o4, c6;
          if (n6 >= 194 && n6 <= 223) i5 = 31 & n6, o4 = 1, c6 = 128;
          else if (n6 >= 224 && n6 <= 239) i5 = 15 & n6, o4 = 2, c6 = 2048;
          else {
            if (!(n6 >= 240 && n6 <= 244)) throw new u2("Invalid UTF-8");
            i5 = 7 & n6, o4 = 3, c6 = 65536;
          }
          if (r4 + o4 > e6.length) throw new u2("Invalid UTF-8");
          for (let t5 = 0; t5 < o4; t5++) {
            const t6 = e6[r4++];
            if (128 != (192 & t6)) throw new u2("Invalid UTF-8");
            i5 = i5 << 6 | 63 & t6;
          }
          if (i5 < c6 || i5 > 1114111 || i5 >= 55296 && i5 <= 57343) throw new u2("Invalid UTF-8");
          i5 >= 65536 ? (i5 -= 65536, t4.push(55296 | i5 >> 10, 56320 | 1023 & i5)) : t4.push(i5);
        }
        let n5 = "";
        for (let e7 = 0; e7 < t4.length; e7 += 4096) n5 += String.fromCharCode.apply(null, t4.slice(e7, e7 + 4096));
        return n5;
      })(d4(i4)));
    } catch (e6) {
      return se2("invalid", r3);
    }
    if (!f3 || "object" != typeof f3 || Array.isArray(f3)) return se2("invalid", r3);
    const p5 = f3, y5 = (e6) => Object.prototype.hasOwnProperty.call(p5, e6) ? p5[e6] : void 0, g4 = { id: y5("id"), product: y5("product"), tier: y5("tier"), type: y5("type"), iat: y5("iat"), exp: y5("exp") };
    if ("string" != typeof g4.product || "string" != typeof g4.type || !Number.isFinite(g4.exp) || !Number.isFinite(g4.iat) || "string" != typeof g4.id) return se2("invalid", r3);
    if (void 0 !== g4.tier && ("string" != typeof g4.tier || true !== ce[g4.tier])) return se2("invalid", r3);
    if (g4.product === h2 && void 0 === g4.tier) return se2("invalid", r3);
    let v4, m4, b5;
    try {
      v4 = d4(o3), m4 = new TextEncoder().encode(i4);
    } catch (e6) {
      return se2("invalid", r3);
    }
    try {
      b5 = (function(e6) {
        if (!/^[0-9a-fA-F]*$/.test(e6)) throw new Error("Invalid hex character");
        const t4 = new Uint8Array(32);
        for (let r4 = 0; r4 < t4.length; r4++) t4[r4] = parseInt(e6.slice(2 * r4, 2 * r4 + 2), 16);
        return t4;
      })("dae75e66b9f59bebf87d4bb29ca6494f37deccfcc2b132b98ee159ee7505373b");
    } catch (e6) {
      return se2("invalid", r3);
    }
    let x8 = false;
    try {
      x8 = yield (function(e6, t4, r4) {
        return c5(this, null, function* () {
          const n5 = (function(e7, t5, r5) {
            const n6 = ae2(r5) + ":" + ae2(e7) + ":" + ae2(t5), i6 = ue2[n6];
            if (true === i6 || false === i6) return i6;
            const o4 = (function(e8, t6, r6, n7) {
              if (64 !== e8.length || 32 !== r6.length) return false;
              const i7 = e8.slice(32, 64);
              if (!q2(i7)) return false;
              const o5 = V2(r6);
              if (!o5) return false;
              if (G2(o5)) return false;
              const c6 = e8.slice(0, 32), u3 = V2(c6);
              if (!u3) return false;
              if (G2(u3)) return false;
              const l5 = new Uint8Array(64 + t6.length);
              l5.set(c6, 0), l5.set(r6, 32), l5.set(t6, 64);
              const a6 = (function(e9) {
                const t7 = new Uint8Array(32);
                for (let r7 = e9.length - 1; r7 >= 0; r7--) {
                  let n8 = e9[r7];
                  for (let e10 = 0; e10 < 32; e10++) {
                    const r8 = 256 * t7[e10] + n8;
                    t7[e10] = 255 & r8, n8 = r8 >> 8;
                  }
                  for (; n8 > 0 || !q2(t7); ) {
                    let e10 = 0;
                    for (let r8 = 0; r8 < 32; r8++) {
                      const n9 = t7[r8] - R3[r8] - e10;
                      e10 = n9 < 0 ? 1 : 0, t7[r8] = n9 + 256 * e10;
                    }
                    n8 -= e10, n8 < 0 && (n8 = 0);
                  }
                }
                return t7;
              })(n7(l5)), s4 = _3(i7, W3);
              return d5 = L3(u3, _3(a6, o5)), F2(k2((f4 = s4).x, d5.z), k2(d5.x, f4.z)) && F2(k2(f4.y, d5.z), k2(d5.y, f4.z));
              var f4, d5;
            })(e7, t5, r5, ne);
            return le2.length >= 32 && delete ue2[le2.shift()], le2.push(n6), ue2[n6] = true === o4, true === o4;
          })(e6, t4, r4);
          if (!n5) return false;
          const i5 = yield (function(e7, t5, r5) {
            return c5(this, null, function* () {
              var n6;
              const i6 = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : "undefined" != typeof window ? window : void 0, o4 = null == (n6 = null == i6 ? void 0 : i6.crypto) ? void 0 : n6.subtle;
              if (o4) try {
                const n7 = yield o4.importKey("raw", r5, { name: "Ed25519" }, false, ["verify"]);
                return yield o4.verify({ name: "Ed25519" }, n7, e7, t5);
              } catch (e8) {
                return;
              }
            });
          })(e6, t4, r4);
          return void 0 === i5 || true === i5;
        });
      })(v4, m4, b5);
    } catch (e6) {
      return se2("tampered", r3, { payload: g4 });
    }
    if (!x8) return se2("tampered", r3, { payload: g4 });
    if (!(function(e6, t4) {
      return e6.product === t4 || !(!t4.startsWith(w3) || e6.product !== h2 || "commercial" !== e6.tier);
    })(g4, t3.product)) return se2("wrong-product", r3, { payload: g4 });
    const U3 = 1e3 * g4.exp, E5 = Date.now(), z4 = Math.floor((U3 - E5) / ie), A5 = (function(e6) {
      const t4 = (function(e7) {
        if ("number" == typeof e7) return Number.isFinite(e7) ? 1e3 * e7 : null;
        if ("string" != typeof e7 || "" === e7) return null;
        const t5 = Date.parse(e7);
        return Number.isNaN(t5) ? null : t5;
      })(e6);
      return null !== t4 && t4 >= oe ? t4 : null;
    })(t3.releaseDate);
    if (null === A5 && !fe2(g4)) return se2("invalid", r3, { daysUntilExpiry: z4, payload: g4 });
    if (null !== A5 && A5 > U3) return se2("expired", r3, { daysUntilExpiry: z4, payload: g4 });
    if (fe2(g4)) {
      if (E5 > U3 + 30 * ie) return se2("expired", r3, { daysUntilExpiry: z4, payload: g4 });
      if (E5 > U3) return se2("grace", r3, { daysUntilExpiry: z4, payload: g4 });
    }
    return se2("active", r3, { daysUntilExpiry: z4, payload: g4 });
  });
}
function pe2(e5, t3) {
  const r3 = Object.prototype.hasOwnProperty.call(e5, t3) ? e5[t3] : void 0;
  return "string" == typeof r3 ? r3 : void 0;
}
function he(e5, t3) {
  return { valid: false, status: e5, message: X3(e5, t3) };
}
function we3(e5, t3) {
  const r3 = {};
  return { verify(t4, n4) {
    return c5(this, null, function* () {
      const i4 = Q2(t4), c6 = J2(t4), u3 = null == n4 ? void 0 : n4.releaseDate;
      if (!i4) return he("invalid", c6);
      const l5 = pe2(e5, t4), a6 = pe2(e5, "primeui");
      if (l5) {
        const e6 = yield de(l5, o2({ product: i4, productLabel: c6, releaseDate: u3 }, r3));
        if (e6.valid) return e6;
        if ("wrong-product" !== e6.status) return e6;
      }
      return a6 && "primeui" !== t4 && i4.startsWith(w3) ? de(a6, o2({ product: i4, productLabel: c6, releaseDate: u3 }, r3)) : he(l5 ? "wrong-product" : "missing", c6);
    });
  }, has(t4) {
    const r4 = Q2(t4);
    return !!r4 && (!!pe2(e5, t4) || "primeui" !== t4 && r4.startsWith(w3) && !!pe2(e5, "primeui"));
  } };
}
var ye2 = null;
function ge2(e5, t3) {
  if (!e5) throw new Error("[@primeui/license-manager] registerLicense: keys argument is required.");
  return ye2 = we3(e5);
}
function me2(e5, t3) {
  if (!ye2) {
    const t4 = J2(e5);
    return Promise.resolve({ valid: false, status: "unconfigured", message: X3("unconfigured", t4) });
  }
  return ye2.verify(e5, t3);
}

// node_modules/primeng/fesm2022/primeng-license.mjs
function showInvalidLicenseBanner() {
  if (typeof document === "undefined") return;
  if (document.getElementById("p-license-host")) return;
  const host = document.createElement("div");
  host.id = "p-license-host";
  host.style.cssText = "all:initial;position:fixed;bottom:16px;right:16px;z-index:2147483647;pointer-events:none;";
  const shadow = host.attachShadow({ mode: "closed" });
  shadow.innerHTML = '<div role="alert" style="padding:10px 14px;background:#991b1b;color:#fff;font:600 13px/1.2 system-ui,-apple-system,sans-serif;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,0.2);">Invalid PrimeUI License</div>';
  document.body.appendChild(host);
}

// node_modules/primeng/fesm2022/primeng-config.mjs
var ThemeProvider = class ThemeProvider2 {
  theme = signal(void 0, ...ngDevMode ? [{ debugName: "theme" }] : (
    /* istanbul ignore next */
    []
  ));
  csp = signal({ nonce: void 0 }, ...ngDevMode ? [{ debugName: "csp" }] : (
    /* istanbul ignore next */
    []
  ));
  isThemeChanged = false;
  document = inject(DOCUMENT);
  baseStyle = inject(BaseStyle);
  styleScope = inject(StyleScope);
  clearCoreStyleNames = () => (this.styleScope.coreStyleNames ?? base_default).clearLoadedStyleNames();
  constructor() {
    this.styleScope.service.on("theme:change", this.clearCoreStyleNames);
    effect(() => {
      this.styleScope.service.on("theme:change", (newTheme) => {
        untracked(() => {
          this.isThemeChanged = true;
          this.theme.set(newTheme);
        });
      });
    });
    effect(() => {
      const themeValue = this.theme();
      if (this.document && themeValue) {
        if (!this.isThemeChanged) this.onThemeChange(themeValue);
        this.isThemeChanged = false;
      }
    });
  }
  ngOnDestroy() {
    this.styleScope.service.off("theme:change", this.clearCoreStyleNames);
    if (this.styleScope.isolated) return;
    base_default.clearLoadedStyleNames();
    $e.clearLoadedStyleNames();
    d3.clear();
  }
  onThemeChange(value) {
    this.styleScope.theme.setTheme(value);
    if (this.document) this.loadCommonTheme();
  }
  loadCommonTheme() {
    if (this.theme() === "none") return;
    if (!this.styleScope.theme.isStyleNameLoaded("common")) {
      const { primitive, semantic, global, style: style9 } = this.baseStyle.getCommonTheme?.() || {};
      const styleOptions = { nonce: this.csp?.()?.nonce };
      this.baseStyle.load(primitive?.css, __spreadValues({
        name: "primitive-variables",
        variables: true,
        raw: true
      }, styleOptions));
      this.baseStyle.load(semantic?.css, __spreadValues({
        name: "semantic-variables",
        variables: true,
        raw: true
      }, styleOptions));
      this.baseStyle.load(global?.css, __spreadValues({
        name: "global-variables",
        variables: true,
        raw: true
      }, styleOptions));
      this.baseStyle.loadBaseStyle(__spreadValues({
        name: "global-style"
      }, styleOptions), style9);
      this.styleScope.theme.setLoadedStyleName("common");
    }
  }
  setThemeConfig(config) {
    const { theme, csp } = config || {};
    if (theme) this.styleScope.prime(theme);
    if (theme) this.theme.set(theme);
    if (csp) this.csp.set(csp);
  }
  static \u0275fac = function ThemeProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ThemeProvider2)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: ThemeProvider2,
    factory: ThemeProvider2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeProvider, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();
var PrimeNG = class PrimeNG2 extends ThemeProvider {
  ripple = signal(false, ...ngDevMode ? [{ debugName: "ripple" }] : (
    /* istanbul ignore next */
    []
  ));
  platformId = inject(PLATFORM_ID);
  inputVariant = signal(null, ...ngDevMode ? [{ debugName: "inputVariant" }] : (
    /* istanbul ignore next */
    []
  ));
  _verified = signal(null, ...ngDevMode ? [{ debugName: "_verified" }] : (
    /* istanbul ignore next */
    []
  ));
  verified = this._verified.asReadonly();
  overlayAppendTo = signal("self", ...ngDevMode ? [{ debugName: "overlayAppendTo" }] : (
    /* istanbul ignore next */
    []
  ));
  overlayOptions = {};
  csp = signal({ nonce: void 0 }, ...ngDevMode ? [{ debugName: "csp" }] : (
    /* istanbul ignore next */
    []
  ));
  unstyled = signal(void 0, ...ngDevMode ? [{ debugName: "unstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  preflight = signal(false, ...ngDevMode ? [{ debugName: "preflight" }] : (
    /* istanbul ignore next */
    []
  ));
  pt = signal(void 0, ...ngDevMode ? [{ debugName: "pt" }] : (
    /* istanbul ignore next */
    []
  ));
  ptOptions = signal(void 0, ...ngDevMode ? [{ debugName: "ptOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  filterMatchModeOptions = {
    text: [
      FilterMatchMode.STARTS_WITH,
      FilterMatchMode.CONTAINS,
      FilterMatchMode.NOT_CONTAINS,
      FilterMatchMode.ENDS_WITH,
      FilterMatchMode.EQUALS,
      FilterMatchMode.NOT_EQUALS
    ],
    numeric: [
      FilterMatchMode.EQUALS,
      FilterMatchMode.NOT_EQUALS,
      FilterMatchMode.LESS_THAN,
      FilterMatchMode.LESS_THAN_OR_EQUAL_TO,
      FilterMatchMode.GREATER_THAN,
      FilterMatchMode.GREATER_THAN_OR_EQUAL_TO
    ],
    date: [
      FilterMatchMode.DATE_IS,
      FilterMatchMode.DATE_IS_NOT,
      FilterMatchMode.DATE_BEFORE,
      FilterMatchMode.DATE_AFTER
    ]
  };
  translation = {
    startsWith: "Starts with",
    contains: "Contains",
    notContains: "Not contains",
    endsWith: "Ends with",
    equals: "Equals",
    notEquals: "Not equals",
    noFilter: "No Filter",
    lt: "Less than",
    lte: "Less than or equal to",
    gt: "Greater than",
    gte: "Greater than or equal to",
    is: "Is",
    isNot: "Is not",
    before: "Before",
    after: "After",
    dateIs: "Date is",
    dateIsNot: "Date is not",
    dateBefore: "Date is before",
    dateAfter: "Date is after",
    clear: "Clear",
    apply: "Apply",
    matchAll: "Match All",
    matchAny: "Match Any",
    addRule: "Add Rule",
    removeRule: "Remove Rule",
    accept: "Yes",
    reject: "No",
    choose: "Choose",
    completed: "Completed",
    upload: "Upload",
    cancel: "Cancel",
    pending: "Pending",
    fileSizeTypes: [
      "B",
      "KB",
      "MB",
      "GB",
      "TB",
      "PB",
      "EB",
      "ZB",
      "YB"
    ],
    dayNames: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    dayNamesShort: [
      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat"
    ],
    dayNamesMin: [
      "Su",
      "Mo",
      "Tu",
      "We",
      "Th",
      "Fr",
      "Sa"
    ],
    monthNames: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ],
    monthNamesShort: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ],
    chooseYear: "Choose Year",
    chooseMonth: "Choose Month",
    chooseDate: "Choose Date",
    prevDecade: "Previous Decade",
    nextDecade: "Next Decade",
    prevYear: "Previous Year",
    nextYear: "Next Year",
    prevMonth: "Previous Month",
    nextMonth: "Next Month",
    prevHour: "Previous Hour",
    nextHour: "Next Hour",
    prevMinute: "Previous Minute",
    nextMinute: "Next Minute",
    prevSecond: "Previous Second",
    nextSecond: "Next Second",
    am: "am",
    pm: "pm",
    dateFormat: "mm/dd/yy",
    firstDayOfWeek: 0,
    today: "Today",
    weekHeader: "Wk",
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
    passwordPrompt: "Enter a password",
    emptyMessage: "No results found",
    searchMessage: "Search results are available",
    selectionMessage: "{0} items selected",
    emptySelectionMessage: "No selected item",
    emptySearchMessage: "No results found",
    emptyFilterMessage: "No results found",
    fileChosenMessage: "Files",
    noFileChosenMessage: "No file chosen",
    aria: {
      trueLabel: "True",
      falseLabel: "False",
      nullLabel: "Not Selected",
      star: "1 star",
      stars: "{star} stars",
      selectAll: "All items selected",
      unselectAll: "All items unselected",
      close: "Close",
      previous: "Previous",
      next: "Next",
      navigation: "Navigation",
      scrollTop: "Scroll Top",
      moveTop: "Move Top",
      moveUp: "Move Up",
      moveDown: "Move Down",
      moveBottom: "Move Bottom",
      moveToTarget: "Move to Target",
      moveToSource: "Move to Source",
      moveAllToTarget: "Move All to Target",
      moveAllToSource: "Move All to Source",
      pageLabel: "{page}",
      firstPageLabel: "First Page",
      lastPageLabel: "Last Page",
      nextPageLabel: "Next Page",
      prevPageLabel: "Previous Page",
      rowsPerPageLabel: "Rows per page",
      previousPageLabel: "Previous Page",
      jumpToPageDropdownLabel: "Jump to Page Dropdown",
      jumpToPageInputLabel: "Jump to Page Input",
      selectRow: "Row Selected",
      unselectRow: "Row Unselected",
      expandRow: "Row Expanded",
      collapseRow: "Row Collapsed",
      expand: "Expand",
      collapse: "Collapse",
      showFilterMenu: "Show Filter Menu",
      hideFilterMenu: "Hide Filter Menu",
      filter: "Filter",
      filterOperator: "Filter Operator",
      filterConstraint: "Filter Constraint",
      editRow: "Row Edit",
      saveEdit: "Save Edit",
      cancelEdit: "Cancel Edit",
      listView: "List View",
      gridView: "Grid View",
      slide: "Slide",
      slideNumber: "{slideNumber}",
      zoomImage: "Zoom Image",
      zoomIn: "Zoom In",
      zoomOut: "Zoom Out",
      rotateRight: "Rotate Right",
      rotateLeft: "Rotate Left",
      listLabel: "Option List",
      selectColor: "Select a color",
      removeLabel: "Remove",
      browseFiles: "Browse Files",
      maximizeLabel: "Maximize",
      minimizeLabel: "Minimize"
    }
  };
  zIndex = {
    modal: 1100,
    overlay: 1e3,
    menu: 1e3,
    tooltip: 1100
  };
  translationSource = new Subject();
  translationObserver = this.translationSource.asObservable();
  _setVerified(value) {
    this._verified.set(value);
  }
  getTranslation(key) {
    return this.translation[key];
  }
  setTranslation(value) {
    this.translation = __spreadValues(__spreadValues({}, this.translation), value);
    this.translationSource.next(this.translation);
  }
  setConfig(config) {
    const { csp, ripple, inputVariant, theme, overlayOptions, translation, filterMatchModeOptions, overlayAppendTo, zIndex, ptOptions, pt, unstyled, preflight } = config || {};
    if (csp) this.csp.set(csp);
    if (overlayAppendTo) this.overlayAppendTo.set(overlayAppendTo);
    if (ripple) this.ripple.set(ripple);
    if (inputVariant) this.inputVariant.set(inputVariant);
    if (overlayOptions) this.overlayOptions = overlayOptions;
    if (translation) this.setTranslation(translation);
    if (filterMatchModeOptions) this.filterMatchModeOptions = filterMatchModeOptions;
    if (zIndex) this.zIndex = zIndex;
    if (pt) this.pt.set(pt);
    if (ptOptions) this.ptOptions.set(ptOptions);
    if (unstyled) this.unstyled.set(unstyled);
    if (preflight !== void 0) this.preflight.set(preflight);
    if (theme) this.setThemeConfig({
      theme,
      csp
    });
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275PrimeNG_BaseFactory = void 0;
    return function PrimeNG_Factory(__ngFactoryType__) {
      return (\u0275PrimeNG_BaseFactory || (\u0275PrimeNG_BaseFactory = \u0275\u0275getInheritedFactory(PrimeNG2)))(__ngFactoryType__ || PrimeNG2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: PrimeNG2,
    factory: PrimeNG2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PrimeNG, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var PRIME_NG_CONFIG = new InjectionToken("PRIME_NG_CONFIG");
var RELEASE_DATE = "2026-11-12";
var isFeature = (value) => Array.isArray(value?.\u0275providers);
function providePrimeNG(...features) {
  const configs = features.filter((feature) => !isFeature(feature));
  const installed = features.filter(isFeature);
  const providers = configs.map((feature) => ({
    provide: PRIME_NG_CONFIG,
    useValue: feature,
    multi: false
  }));
  const initializer = provideAppInitializer(() => {
    const PrimeNGConfig = inject(PrimeNG);
    configs.forEach((feature) => PrimeNGConfig.setConfig(feature));
    const license = configs.map((f3) => f3.license).find(Boolean);
    if (license) ge2({ primeui: license });
    me2("primeui", { releaseDate: RELEASE_DATE }).then((result) => {
      PrimeNGConfig._setVerified(result.valid);
      if (!result.valid) {
        console.warn(`[PrimeUI] ${result.message}`);
        showInvalidLicenseBanner();
      }
    });
  });
  return makeEnvironmentProviders([
    ...providers,
    ...installed.flatMap((feature) => feature.\u0275providers),
    initializer
  ]);
}

// node_modules/primeng/fesm2022/primeng-dom.mjs
var DomHandler = class DomHandler2 {
  static zindex = 1e3;
  static calculatedScrollbarWidth = null;
  static calculatedScrollbarHeight = null;
  static browser;
  static addClass(element, className) {
    if (element && className) {
      if (element.classList) element.classList.add(className);
      else element.className += " " + className;
    }
  }
  static addMultipleClasses(element, className) {
    if (element && className) {
      if (element.classList) {
        let styles = className.trim().split(" ");
        for (let i4 = 0; i4 < styles.length; i4++) element.classList.add(styles[i4]);
      } else {
        let styles = className.split(" ");
        for (let i4 = 0; i4 < styles.length; i4++) element.className += " " + styles[i4];
      }
    }
  }
  static removeClass(element, className) {
    if (element && className) {
      if (element.classList) element.classList.remove(className);
      else element.className = element.className.replace(new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    }
  }
  static removeMultipleClasses(element, classNames) {
    if (element && classNames) [classNames].flat().filter(Boolean).forEach((cNames) => cNames.split(" ").forEach((className) => this.removeClass(element, className)));
  }
  static hasClass(element, className) {
    if (element && className) {
      if (element.classList) return element.classList.contains(className);
      else return new RegExp("(^| )" + className + "( |$)", "gi").test(element.className);
    }
    return false;
  }
  static siblings(element) {
    return Array.prototype.filter.call(element.parentNode.children, function(child) {
      return child !== element;
    });
  }
  static find(element, selector) {
    return Array.from(element.querySelectorAll(selector));
  }
  static findSingle(element, selector) {
    return this.isElement(element) ? element.querySelector(selector) : null;
  }
  static index(element) {
    let children = element.parentNode.childNodes;
    let num = 0;
    for (let i4 = 0; i4 < children.length; i4++) {
      if (children[i4] == element) return num;
      if (children[i4].nodeType == 1) num++;
    }
    return -1;
  }
  static indexWithinGroup(element, attributeName) {
    let children = element.parentNode ? element.parentNode.childNodes : [];
    let num = 0;
    for (let i4 = 0; i4 < children.length; i4++) {
      if (children[i4] == element) return num;
      if (children[i4].attributes && children[i4].attributes[attributeName] && children[i4].nodeType == 1) num++;
    }
    return -1;
  }
  static appendOverlay(overlay, target, appendTo = "self") {
    if (appendTo !== "self" && overlay && target) this.appendChild(overlay, target);
  }
  static alignOverlay(overlay, target, appendTo = "self", calculateMinWidth = true) {
    if (overlay && target) {
      if (calculateMinWidth) overlay.style.minWidth = `${DomHandler2.getOuterWidth(target)}px`;
      if (appendTo === "self") this.relativePosition(overlay, target);
      else this.absolutePosition(overlay, target);
    }
  }
  static relativePosition(element, target, gutter = true) {
    const getClosestRelativeElement = (el) => {
      if (!el) return;
      return getComputedStyle(el).getPropertyValue("position") === "relative" ? el : getClosestRelativeElement(el.parentElement);
    };
    const elementDimensions = element.offsetParent ? {
      width: element.offsetWidth,
      height: element.offsetHeight
    } : this.getHiddenElementDimensions(element);
    const targetHeight = target.offsetHeight;
    const targetOffset = target.getBoundingClientRect();
    const windowScrollTop = this.getWindowScrollTop();
    const windowScrollLeft = this.getWindowScrollLeft();
    const viewport = this.getViewport();
    const relativeElementOffset = getClosestRelativeElement(element)?.getBoundingClientRect() || {
      top: -1 * windowScrollTop,
      left: -1 * windowScrollLeft
    };
    let top, left, origin2 = "top";
    if (targetOffset.top + targetHeight + elementDimensions.height > viewport.height) {
      top = targetOffset.top - relativeElementOffset.top - elementDimensions.height;
      origin2 = "bottom";
      if (targetOffset.top + top < 0) top = -1 * targetOffset.top;
    } else {
      top = targetHeight + targetOffset.top - relativeElementOffset.top;
      origin2 = "top";
    }
    const horizontalOverflow = targetOffset.left + elementDimensions.width - viewport.width;
    const targetLeftOffsetInSpaceOfRelativeElement = targetOffset.left - relativeElementOffset.left;
    if (elementDimensions.width > viewport.width) left = (targetOffset.left - relativeElementOffset.left) * -1;
    else if (horizontalOverflow > 0) left = targetLeftOffsetInSpaceOfRelativeElement - horizontalOverflow;
    else left = targetOffset.left - relativeElementOffset.left;
    element.style.top = top + "px";
    element.style.left = left + "px";
    element.style.transformOrigin = origin2;
    if (gutter) {
      const gutterValue = S(/-anchor-gutter$/)?.value;
      element.style.marginTop = origin2 === "bottom" ? `calc(${gutterValue ?? "2px"} * -1)` : gutterValue ?? "";
    }
  }
  static absolutePosition(element, target, gutter = true) {
    const elementDimensions = element.offsetParent ? {
      width: element.offsetWidth,
      height: element.offsetHeight
    } : this.getHiddenElementDimensions(element);
    const elementOuterHeight = elementDimensions.height;
    const elementOuterWidth = elementDimensions.width;
    const targetOuterHeight = target.offsetHeight;
    const targetOuterWidth = target.offsetWidth;
    const targetOffset = target.getBoundingClientRect();
    const windowScrollTop = this.getWindowScrollTop();
    const windowScrollLeft = this.getWindowScrollLeft();
    const viewport = this.getViewport();
    let top, left;
    if (targetOffset.top + targetOuterHeight + elementOuterHeight > viewport.height) {
      top = targetOffset.top + windowScrollTop - elementOuterHeight;
      element.style.transformOrigin = "bottom";
      if (top < 0) top = windowScrollTop;
    } else {
      top = targetOuterHeight + targetOffset.top + windowScrollTop;
      element.style.transformOrigin = "top";
    }
    if (targetOffset.left + elementOuterWidth > viewport.width) left = Math.max(0, targetOffset.left + windowScrollLeft + targetOuterWidth - elementOuterWidth);
    else left = targetOffset.left + windowScrollLeft;
    element.style.top = top + "px";
    element.style.left = left + "px";
    if (gutter) element.style.marginTop = origin === "bottom" ? "calc(var(--p-anchor-gutter) * -1)" : "calc(var(--p-anchor-gutter))";
  }
  static getParents(element, parents = []) {
    const parent = element["parentNode"] instanceof ShadowRoot ? element["parentNode"].host : element["parentNode"];
    return parent == null ? parents : this.getParents(parent, parents.concat([parent]));
  }
  static getScrollableParents(element) {
    let scrollableParents = [];
    if (element) {
      let parents = this.getParents(element);
      const overflowRegex = /(auto|scroll)/;
      const overflowCheck = (node) => {
        let styleDeclaration = window["getComputedStyle"](node, null);
        return overflowRegex.test(styleDeclaration.getPropertyValue("overflow")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflowX")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflowY"));
      };
      for (let parent of parents) {
        let scrollSelectors = parent.nodeType === 1 && parent.dataset["scrollselectors"];
        if (scrollSelectors) {
          let selectors = scrollSelectors.split(",");
          for (let selector of selectors) {
            let el = this.findSingle(parent, selector);
            if (el && overflowCheck(el)) scrollableParents.push(el);
          }
        }
        if (parent.nodeType !== 9 && overflowCheck(parent)) scrollableParents.push(parent);
      }
    }
    return scrollableParents;
  }
  static getHiddenElementOuterHeight(element) {
    element.style.visibility = "hidden";
    element.style.display = "block";
    let elementHeight = element.offsetHeight;
    element.style.display = "none";
    element.style.visibility = "visible";
    return elementHeight;
  }
  static getHiddenElementOuterWidth(element) {
    element.style.visibility = "hidden";
    element.style.display = "block";
    let elementWidth = element.offsetWidth;
    element.style.display = "none";
    element.style.visibility = "visible";
    return elementWidth;
  }
  static getHiddenElementDimensions(element) {
    let dimensions = {};
    element.style.visibility = "hidden";
    element.style.display = "block";
    dimensions.width = element.offsetWidth;
    dimensions.height = element.offsetHeight;
    element.style.display = "none";
    element.style.visibility = "visible";
    return dimensions;
  }
  static scrollInView(container, item) {
    let borderTopValue = getComputedStyle(container).getPropertyValue("borderTopWidth");
    let borderTop = borderTopValue ? parseFloat(borderTopValue) : 0;
    let paddingTopValue = getComputedStyle(container).getPropertyValue("paddingTop");
    let paddingTop = paddingTopValue ? parseFloat(paddingTopValue) : 0;
    let containerRect = container.getBoundingClientRect();
    let offset = item.getBoundingClientRect().top + document.body.scrollTop - (containerRect.top + document.body.scrollTop) - borderTop - paddingTop;
    let scroll = container.scrollTop;
    let elementHeight = container.clientHeight;
    let itemHeight = this.getOuterHeight(item);
    if (offset < 0) container.scrollTop = scroll + offset;
    else if (offset + itemHeight > elementHeight) container.scrollTop = scroll + offset - elementHeight + itemHeight;
  }
  static fadeIn(element, duration) {
    element.style.opacity = 0;
    let last = +/* @__PURE__ */ new Date();
    let opacity = 0;
    let tick = function() {
      opacity = +element.style.opacity.replace(",", ".") + ((/* @__PURE__ */ new Date()).getTime() - last) / duration;
      element.style.opacity = opacity;
      last = +/* @__PURE__ */ new Date();
      if (+opacity < 1) {
        if (window.requestAnimationFrame) window.requestAnimationFrame(tick);
        else setTimeout(tick, 16);
      }
    };
    tick();
  }
  static fadeOut(element, ms) {
    let opacity = 1, interval = 50, gap = interval / ms;
    let fading = setInterval(() => {
      opacity = opacity - gap;
      if (opacity <= 0) {
        opacity = 0;
        clearInterval(fading);
      }
      element.style.opacity = opacity;
    }, interval);
  }
  static getWindowScrollTop() {
    let doc = document.documentElement;
    return (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
  }
  static getWindowScrollLeft() {
    let doc = document.documentElement;
    return (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
  }
  static matches(element, selector) {
    let p5 = Element.prototype;
    return (p5["matches"] || p5.webkitMatchesSelector || p5["mozMatchesSelector"] || p5["msMatchesSelector"] || function(s4) {
      return [].indexOf.call(document.querySelectorAll(s4), this) !== -1;
    }).call(element, selector);
  }
  static getOuterWidth(el, margin) {
    let width = el.offsetWidth;
    if (margin) {
      let style9 = getComputedStyle(el);
      width += parseFloat(style9.marginLeft) + parseFloat(style9.marginRight);
    }
    return width;
  }
  static getHorizontalPadding(el) {
    let style9 = getComputedStyle(el);
    return parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
  }
  static getHorizontalMargin(el) {
    let style9 = getComputedStyle(el);
    return parseFloat(style9.marginLeft) + parseFloat(style9.marginRight);
  }
  static innerWidth(el) {
    let width = el.offsetWidth;
    let style9 = getComputedStyle(el);
    width += parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
    return width;
  }
  static width(el) {
    let width = el.offsetWidth;
    let style9 = getComputedStyle(el);
    width -= parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight);
    return width;
  }
  static getInnerHeight(el) {
    let height = el.offsetHeight;
    let style9 = getComputedStyle(el);
    height += parseFloat(style9.paddingTop) + parseFloat(style9.paddingBottom);
    return height;
  }
  static getOuterHeight(el, margin) {
    let height = el.offsetHeight;
    if (margin) {
      let style9 = getComputedStyle(el);
      height += parseFloat(style9.marginTop) + parseFloat(style9.marginBottom);
    }
    return height;
  }
  static getHeight(el) {
    let height = el.offsetHeight;
    let style9 = getComputedStyle(el);
    height -= parseFloat(style9.paddingTop) + parseFloat(style9.paddingBottom) + parseFloat(style9.borderTopWidth) + parseFloat(style9.borderBottomWidth);
    return height;
  }
  static getWidth(el) {
    let width = el.offsetWidth;
    let style9 = getComputedStyle(el);
    width -= parseFloat(style9.paddingLeft) + parseFloat(style9.paddingRight) + parseFloat(style9.borderLeftWidth) + parseFloat(style9.borderRightWidth);
    return width;
  }
  static getViewport() {
    let win = window, d5 = document, e5 = d5.documentElement, g4 = d5.getElementsByTagName("body")[0];
    return {
      width: win.innerWidth || e5.clientWidth || g4.clientWidth,
      height: win.innerHeight || e5.clientHeight || g4.clientHeight
    };
  }
  static getOffset(el) {
    let rect = el.getBoundingClientRect();
    return {
      top: rect.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0),
      left: rect.left + (window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0)
    };
  }
  static replaceElementWith(element, replacementElement) {
    let parentNode = element.parentNode;
    if (!parentNode) throw `Can't replace element`;
    return parentNode.replaceChild(replacementElement, element);
  }
  static getUserAgent() {
    if (navigator && this.isClient()) return navigator.userAgent;
  }
  static isIE() {
    let ua = window.navigator.userAgent;
    if (ua.indexOf("MSIE ") > 0) return true;
    if (ua.indexOf("Trident/") > 0) return true;
    if (ua.indexOf("Edge/") > 0) return true;
    return false;
  }
  static isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window["MSStream"];
  }
  static isAndroid() {
    return /(android)/i.test(navigator.userAgent);
  }
  static isTouchDevice() {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }
  static appendChild(element, target) {
    if (this.isElement(target)) target.appendChild(element);
    else if (target && target.el && target.el.nativeElement) target.el.nativeElement.appendChild(element);
    else throw "Cannot append " + target + " to " + element;
  }
  static removeChild(element, target) {
    if (this.isElement(target)) target.removeChild(element);
    else if (target.el && target.el.nativeElement) target.el.nativeElement.removeChild(element);
    else throw "Cannot remove " + element + " from " + target;
  }
  static removeElement(element) {
    if (!("remove" in Element.prototype)) element.parentNode?.removeChild(element);
    else element.remove();
  }
  static isElement(obj) {
    return typeof HTMLElement === "object" ? obj instanceof HTMLElement : obj && typeof obj === "object" && obj !== null && obj.nodeType === 1 && typeof obj.nodeName === "string";
  }
  static calculateScrollbarWidth(el) {
    if (el) {
      let style9 = getComputedStyle(el);
      return el.offsetWidth - el.clientWidth - parseFloat(style9.borderLeftWidth) - parseFloat(style9.borderRightWidth);
    } else {
      if (this.calculatedScrollbarWidth !== null) return this.calculatedScrollbarWidth;
      let scrollDiv = document.createElement("div");
      scrollDiv.className = "p-scrollbar-measure";
      document.body.appendChild(scrollDiv);
      let scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
      document.body.removeChild(scrollDiv);
      this.calculatedScrollbarWidth = scrollbarWidth;
      return scrollbarWidth;
    }
  }
  static calculateScrollbarHeight() {
    if (this.calculatedScrollbarHeight !== null) return this.calculatedScrollbarHeight;
    let scrollDiv = document.createElement("div");
    scrollDiv.className = "p-scrollbar-measure";
    document.body.appendChild(scrollDiv);
    let scrollbarHeight = scrollDiv.offsetHeight - scrollDiv.clientHeight;
    document.body.removeChild(scrollDiv);
    this.calculatedScrollbarWidth = scrollbarHeight;
    return scrollbarHeight;
  }
  static invokeElementMethod(element, methodName, args) {
    element[methodName].apply(element, args);
  }
  static clearSelection() {
    if (window.getSelection && window.getSelection()) {
      if (window.getSelection()?.empty) window.getSelection()?.empty();
      else if (window.getSelection()?.removeAllRanges && (window.getSelection()?.rangeCount || 0) > 0 && (window.getSelection()?.getRangeAt(0)?.getClientRects()?.length || 0) > 0) window.getSelection()?.removeAllRanges();
    } else if (document["selection"] && document["selection"].empty) try {
      document["selection"].empty();
    } catch {
    }
  }
  static getBrowser() {
    if (!this.browser) {
      let matched = this.resolveUserAgent();
      this.browser = {};
      if (matched.browser) {
        this.browser[matched.browser] = true;
        this.browser["version"] = matched.version;
      }
      if (this.browser["chrome"]) this.browser["webkit"] = true;
      else if (this.browser["webkit"]) this.browser["safari"] = true;
    }
    return this.browser;
  }
  static resolveUserAgent() {
    let ua = navigator.userAgent.toLowerCase();
    let match = /(chrome)[ /]([\w.]+)/.exec(ua) || /(webkit)[ /]([\w.]+)/.exec(ua) || /(opera)(?:.*version|)[ /]([\w.]+)/.exec(ua) || /(msie) ([\w.]+)/.exec(ua) || ua.indexOf("compatible") < 0 && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(ua) || [];
    return {
      browser: match[1] || "",
      version: match[2] || "0"
    };
  }
  static isInteger(value) {
    if (Number.isInteger) return Number.isInteger(value);
    else return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
  }
  static isHidden(element) {
    return !element || element.offsetParent === null;
  }
  static isVisible(element) {
    return element && element.offsetParent != null;
  }
  static isExist(element) {
    return element !== null && typeof element !== "undefined" && element.nodeName && element.parentNode;
  }
  static focus(element, options) {
    if (element && document.activeElement !== element) element.focus(options);
  }
  static getFocusableSelectorString(selector = "") {
    return `button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector}`;
  }
  static getFocusableElements(element, selector = "") {
    let focusableElements = this.find(element, this.getFocusableSelectorString(selector));
    let visibleFocusableElements = [];
    for (let focusableElement of focusableElements) {
      const computedStyle = getComputedStyle(focusableElement);
      if (this.isVisible(focusableElement) && computedStyle.display != "none" && computedStyle.visibility != "hidden") visibleFocusableElements.push(focusableElement);
    }
    return visibleFocusableElements;
  }
  static getFocusableElement(element, selector = "") {
    let focusableElement = this.findSingle(element, this.getFocusableSelectorString(selector));
    if (focusableElement) {
      const computedStyle = getComputedStyle(focusableElement);
      if (this.isVisible(focusableElement) && computedStyle.display != "none" && computedStyle.visibility != "hidden") return focusableElement;
    }
    return null;
  }
  static getFirstFocusableElement(element, selector = "") {
    const focusableElements = this.getFocusableElements(element, selector);
    return focusableElements.length > 0 ? focusableElements[0] : null;
  }
  static getLastFocusableElement(element, selector) {
    const focusableElements = this.getFocusableElements(element, selector);
    return focusableElements.length > 0 ? focusableElements[focusableElements.length - 1] : null;
  }
  static getNextFocusableElement(element, reverse = false) {
    const focusableElements = DomHandler2.getFocusableElements(element);
    let index = 0;
    if (focusableElements && focusableElements.length > 0) {
      const focusedIndex = focusableElements.indexOf(focusableElements[0].ownerDocument.activeElement);
      if (reverse) {
        if (focusedIndex == -1 || focusedIndex === 0) index = focusableElements.length - 1;
        else index = focusedIndex - 1;
      } else if (focusedIndex != -1 && focusedIndex !== focusableElements.length - 1) index = focusedIndex + 1;
    }
    return focusableElements[index];
  }
  static generateZIndex() {
    this.zindex = this.zindex || 999;
    return ++this.zindex;
  }
  static getSelection() {
    if (window.getSelection) return window.getSelection()?.toString();
    else if (document.getSelection) return document.getSelection()?.toString();
    else if (document["selection"]) return document["selection"].createRange().text;
    return null;
  }
  static getTargetElement(target, el) {
    if (!target) return null;
    switch (target) {
      case "document":
        return document;
      case "window":
        return window;
      case "@next":
        return el?.nextElementSibling;
      case "@prev":
        return el?.previousElementSibling;
      case "@parent":
        return el?.parentElement;
      case "@grandparent":
        return el?.parentElement?.parentElement;
      default: {
        const type = typeof target;
        if (type === "string") return document.querySelector(target);
        else if (type === "object" && Object.prototype.hasOwnProperty.call(target, "nativeElement")) return this.isExist(target.nativeElement) ? target.nativeElement : void 0;
        const isFunction = (obj) => !!(obj && obj.constructor && obj.call && obj.apply);
        const element = isFunction(target) ? target() : target;
        return element && element.nodeType === 9 || this.isExist(element) ? element : null;
      }
    }
  }
  static isClient() {
    return !!(typeof window !== "undefined" && window.document && window.document.createElement);
  }
  static getAttribute(element, name) {
    if (element) {
      const value = element.getAttribute(name);
      if (!isNaN(value)) return +value;
      if (value === "true" || value === "false") return value === "true";
      return value;
    }
  }
  static calculateBodyScrollbarWidth() {
    return window.innerWidth - document.documentElement.offsetWidth;
  }
  static blockBodyScroll(className = "p-overflow-hidden") {
    document.body.style.setProperty("--px-scrollbar-width", this.calculateBodyScrollbarWidth() + "px");
    this.addClass(document.body, className);
  }
  static unblockBodyScroll(className = "p-overflow-hidden") {
    document.body.style.removeProperty("--px-scrollbar-width");
    this.removeClass(document.body, className);
  }
  static createElement(type, attributes = {}, ...children) {
    if (type) {
      const element = document.createElement(type);
      this.setAttributes(element, attributes);
      element.append(...children);
      return element;
    }
  }
  static setAttribute(element, attribute = "", value) {
    if (this.isElement(element) && value !== null && value !== void 0) element.setAttribute(attribute, value);
  }
  static setAttributes(element, attributes = {}) {
    if (this.isElement(element)) {
      const computedStyles = (rule, value) => {
        const styles = element?.$attrs?.[rule] ? [element?.$attrs?.[rule]] : [];
        return [value].flat().reduce((cv, v4) => {
          if (v4 !== null && v4 !== void 0) {
            const type = typeof v4;
            if (type === "string" || type === "number") cv.push(v4);
            else if (type === "object") {
              const _cv = Array.isArray(v4) ? computedStyles(rule, v4) : Object.entries(v4).map(([_k, _v]) => rule === "style" && (!!_v || _v === 0) ? `${_k.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${_v}` : _v ? _k : void 0);
              cv = _cv.length ? cv.concat(_cv.filter((c6) => !!c6)) : cv;
            }
          }
          return cv;
        }, styles);
      };
      Object.entries(attributes).forEach(([key, value]) => {
        if (value !== void 0 && value !== null) {
          const matchedEvent = key.match(/^on(.+)/);
          if (matchedEvent) element.addEventListener(matchedEvent[1].toLowerCase(), value);
          else if (key === "pBind") this.setAttributes(element, value);
          else {
            value = key === "class" ? [...new Set(computedStyles("class", value))].join(" ").trim() : key === "style" ? computedStyles("style", value).join(";").trim() : value;
            if (element.$attrs = element.$attrs || {}) element.$attrs[key] = value;
            element.setAttribute(key, value);
          }
        }
      });
    }
  }
  static isFocusableElement(element, selector = "") {
    return this.isElement(element) ? element.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${selector}`) : false;
  }
};
function blockBodyScroll(options) {
  xt(__spreadValues({
    variableName: _e("scrollbar.width").name
  }, options));
}
function unblockBodyScroll(options) {
  wt(__spreadValues({
    variableName: _e("scrollbar.width").name
  }, options));
}
function getShadowRoot(el) {
  return Gt(b2(el) ?? el);
}

// node_modules/primeng/fesm2022/primeng-useid.mjs
var UseId = class UseId2 {
  counters = /* @__PURE__ */ new Map();
  scope = ((appId) => appId === "ng" ? "" : `${appId}_`)(inject(APP_ID));
  next(prefix = "pui_id_") {
    const value = (this.counters.get(prefix) ?? 0) + 1;
    this.counters.set(prefix, value);
    return `${prefix}${this.scope}${value}`;
  }
  static \u0275fac = function UseId_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || UseId2)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: UseId2,
    factory: UseId2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UseId, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// node_modules/primeng/fesm2022/primeng-basecomponent.mjs
var BaseComponentStyle = class BaseComponentStyle2 extends BaseStyle {
  name = "common";
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275BaseComponentStyle_BaseFactory = void 0;
    return function BaseComponentStyle_Factory(__ngFactoryType__) {
      return (\u0275BaseComponentStyle_BaseFactory || (\u0275BaseComponentStyle_BaseFactory = \u0275\u0275getInheritedFactory(BaseComponentStyle2)))(__ngFactoryType__ || BaseComponentStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: BaseComponentStyle2,
    factory: BaseComponentStyle2.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseComponentStyle, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var PARENT_INSTANCE = new InjectionToken("PARENT_INSTANCE");
var BaseComponent = class BaseComponent2 {
  document = inject(DOCUMENT);
  platformId = inject(PLATFORM_ID);
  el = inject(ElementRef);
  injector = inject(Injector);
  cd = inject(ChangeDetectorRef);
  renderer = inject(Renderer2);
  config = inject(PrimeNG);
  $parentInstance = inject(PARENT_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  baseComponentStyle = inject(BaseComponentStyle);
  baseStyle = inject(BaseStyle);
  $styleScope = inject(StyleScope);
  scopedStyleEl;
  _scopedStyleName;
  parent = this.$params.parent;
  cn = a2;
  _themeScopedListener;
  _instanceStyles;
  themeChangeListenerMap = /* @__PURE__ */ new Map();
  dt = input(...ngDevMode ? [void 0, { debugName: "dt" }] : (
    /* istanbul ignore next */
    []
  ));
  unstyled = input(...ngDevMode ? [void 0, { debugName: "unstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  pt = input(...ngDevMode ? [void 0, { debugName: "pt" }] : (
    /* istanbul ignore next */
    []
  ));
  ptOptions = input(...ngDevMode ? [void 0, { debugName: "ptOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  $useId = inject(UseId);
  $attrSelector = this.$useId.next("pc");
  get $name() {
    return this["componentName"] || "UnknownComponent";
  }
  get $hostName() {
    const hostName = this["hostName"];
    return isSignal(hostName) ? hostName() : hostName;
  }
  get $el() {
    return this.el?.nativeElement;
  }
  directivePT = signal(void 0, ...ngDevMode ? [{ debugName: "directivePT" }] : (
    /* istanbul ignore next */
    []
  ));
  directiveUnstyled = signal(void 0, ...ngDevMode ? [{ debugName: "directiveUnstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  $unstyled = computed(() => this.unstyled() ?? this.directiveUnstyled() ?? this.config?.unstyled() ?? false, ...ngDevMode ? [{ debugName: "$unstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  $preflight = computed(() => !this.$unstyled() && this.config?.preflight() === true, ...ngDevMode ? [{ debugName: "$preflight" }] : (
    /* istanbul ignore next */
    []
  ));
  $pt = computed(() => x(this.pt() || this.directivePT(), this.$params), ...ngDevMode ? [{ debugName: "$pt" }] : (
    /* istanbul ignore next */
    []
  ));
  get $globalPT() {
    return this._getPT(this.config?.pt(), void 0, (value) => x(value, this.$params));
  }
  get $defaultPT() {
    return this._getPT(this.config?.pt(), void 0, (value) => this._getOptionValue(value, this.$hostName || this.$name, this.$params) || x(value, this.$params));
  }
  _$styleCache;
  get $style() {
    if (!this._$styleCache) this._$styleCache = __spreadValues(__spreadValues({
      theme: void 0,
      css: void 0,
      classes: void 0,
      inlineStyles: void 0
    }, (this._getHostInstance(this) || {}).$style), this["_componentStyle"]);
    return this._$styleCache;
  }
  get $styleOptions() {
    return { nonce: this.config?.csp().nonce };
  }
  _$paramsCache;
  get $params() {
    if (!this._$paramsCache) {
      const parentInstance = this._getHostInstance(this) || this.$parentInstance;
      this._$paramsCache = {
        instance: this,
        parent: { instance: parentInstance }
      };
    }
    return this._$paramsCache;
  }
  onInit() {
  }
  onChanges(_changes) {
  }
  onDoCheck() {
  }
  onAfterContentInit() {
  }
  onAfterContentChecked() {
  }
  onAfterViewInit() {
  }
  onAfterViewChecked() {
  }
  onDestroy() {
  }
  constructor() {
    effect((onCleanup) => {
      if (this.document && !isPlatformServer(this.platformId)) {
        if (this.dt()) {
          this._loadScopedThemeStyles(this.dt());
          this._themeScopedListener = () => this._loadScopedThemeStyles(this.dt());
          this._themeChangeListener("_themeScopedListener", this._themeScopedListener);
        } else this._unloadScopedThemeStyles();
      }
      onCleanup(() => {
        this._offThemeChangeListener("_themeScopedListener");
      });
    });
    effect((onCleanup) => {
      if (this.document && !isPlatformServer(this.platformId)) {
        if (!this.$unstyled()) {
          this._loadCoreStyles();
          this._themeChangeListener("_loadCoreStyles", this._loadCoreStyles);
        }
      }
      onCleanup(() => {
        this._offThemeChangeListener("_loadCoreStyles");
      });
    });
    this._hook("onBeforeInit");
  }
  ngOnInit() {
    this._$paramsCache = void 0;
    this._$styleCache = void 0;
    this.$styleScope.batch(() => {
      this._loadCoreStyles();
      this._loadStyles();
      this.$styleScope.connect(this.$el, this.injector);
    });
    this.onInit();
    this._hook("onInit");
  }
  ngOnChanges(changes) {
    this.onChanges(changes);
    this._hook("onChanges", changes);
  }
  ngDoCheck() {
    this.onDoCheck();
    this._hook("onDoCheck");
  }
  ngAfterContentInit() {
    this.onAfterContentInit();
    this._hook("onAfterContentInit");
  }
  ngAfterContentChecked() {
    this.onAfterContentChecked();
    this._hook("onAfterContentChecked");
  }
  ngAfterViewInit() {
    this.$markInstance(this.$el);
    if (this.config?.verified() === false) showInvalidLicenseBanner();
    this.onAfterViewInit();
    this._hook("onAfterViewInit");
  }
  ngAfterViewChecked() {
    this.onAfterViewChecked();
    this._hook("onAfterViewChecked");
  }
  ngOnDestroy() {
    this._removeThemeListeners();
    this._unloadScopedThemeStyles();
    this.onDestroy();
    if (this.$styleScope.isolated) {
      this._instanceStyles?.forEach((name) => this.$styleScope.removeInstanceStyle(name));
      this._instanceStyles = void 0;
    }
    this._hook("onDestroy");
  }
  _mergeProps(fn, ...args) {
    return m(fn) ? fn(...args) : P2(...args);
  }
  _getHostInstance(instance) {
    return instance ? this.$hostName ? this.$name === this.$hostName ? instance : this._getHostInstance(instance.$parentInstance) : instance.$parentInstance : void 0;
  }
  _getPropValue(name) {
    return this[name] || this._getHostInstance(this)?.[name];
  }
  _getOptionValue(options, key = "", params = {}) {
    return K(options, key, params);
  }
  _hook(hookName, ...args) {
    if (this.$hostName) return;
    if (!this.pt() && !this.directivePT() && !this.config?.pt()) return;
    const selfHook = this._usePT(this._getPT(this.$pt(), this.$name), this._getOptionValue, `hooks.${hookName}`);
    const defaultHook = this._useDefaultPT(this._getOptionValue, `hooks.${hookName}`);
    selfHook?.(...args);
    defaultHook?.(...args);
  }
  get $theme() {
    return this.$styleScope.theme;
  }
  get $base() {
    return this.$styleScope.coreStyleNames ?? base_default;
  }
  _load() {
    if (!this.$base.isStyleNameLoaded("base")) {
      this.baseStyle.loadBaseCSS(this.$styleOptions);
      this._loadGlobalStyles();
      this.$base.setLoadedStyleName("base");
    }
    if (this.$preflight() && !this.$base.isStyleNameLoaded("preflight")) {
      this.baseStyle.loadPreflight(this.$styleOptions);
      this.$base.setLoadedStyleName("preflight");
    }
    this._loadThemeStyles();
  }
  _loadStyles() {
    this._load();
    this._themeChangeListener("_load", () => this._load());
  }
  _loadGlobalStyles() {
    const globalCSS = this._useGlobalPT(this._getOptionValue, "global.css", this.$params);
    if (l(globalCSS)) this.baseStyle.load(globalCSS, __spreadValues({
      name: "global"
    }, this.$styleOptions), (computedStyle) => this.$styleScope.scopeCSS(computedStyle));
  }
  _loadCoreStyles() {
    if (!this.$base.isStyleNameLoaded(this.$style?.name) && this.$style?.name) {
      this.baseComponentStyle.loadCSS(this.$styleOptions);
      this.$style.loadCSS(this.$styleOptions);
      this.$base.setLoadedStyleName(this.$style.name);
    }
  }
  _loadThemeStyles() {
    if (this.$unstyled()) return;
    if (this.config?.theme() !== "none") this._loadThemeSheets();
    if (!this.$theme.isStyleNameLoaded("layer-order")) {
      const layerOrder = G(this.$preflight() ? F : void 0, this.$style?.getLayerOrderThemeCSS?.());
      this.baseStyle.load(layerOrder, __spreadValues({
        name: "layer-order",
        first: true
      }, this.$styleOptions));
      this.$theme.setLoadedStyleName("layer-order");
    }
  }
  _loadThemeSheets() {
    if (!this.$theme.isStyleNameLoaded("common")) {
      const { primitive, semantic, global, style: style9 } = this.$style?.getCommonTheme?.() || {};
      this.baseStyle.load(primitive?.css, __spreadValues({
        name: "primitive-variables",
        variables: true,
        raw: true
      }, this.$styleOptions));
      this.baseStyle.load(semantic?.css, __spreadValues({
        name: "semantic-variables",
        variables: true,
        raw: true
      }, this.$styleOptions));
      this.baseStyle.load(global?.css, __spreadValues({
        name: "global-variables",
        variables: true,
        raw: true
      }, this.$styleOptions));
      this.baseStyle.loadBaseStyle(__spreadValues({
        name: "global-style"
      }, this.$styleOptions), style9);
      this.$theme.setLoadedStyleName("common");
    }
    if (!this.$theme.isStyleNameLoaded(this.$style?.name) && this.$style?.name) {
      const { css: css2, style: style9 } = this.$style?.getComponentTheme?.() || {};
      this.baseStyle.load(css2, __spreadValues({
        name: `${this.$style?.name}-variables`,
        variables: true,
        raw: true
      }, this.$styleOptions));
      this.$style?.loadStyle(__spreadValues({
        name: `${this.$style?.name}-style`
      }, this.$styleOptions), style9);
      this.$theme.setLoadedStyleName(this.$style?.name);
    }
  }
  _loadScopedThemeStyles(preset) {
    if (this.config?.theme()?.options?.cssVariables === false && this.$style?.name) {
      if (this.$theme.addScopedToken({ [this.$style.name]: preset })) {
        this.$theme.deleteLoadedStyleName(this.$style.name);
        this._loadThemeStyles();
      }
    }
    const { css: css2 } = this.$style?.getPresetTheme?.(preset, this.$instanceSelector) || {};
    const scopedStyle = this.baseStyle.load(css2, __spreadValues({
      name: `${this.$attrSelector}-${this.$style?.name}`,
      raw: true
    }, this.$styleOptions));
    this._scopedStyleName = scopedStyle?.name ?? this._scopedStyleName;
    this.scopedStyleEl = scopedStyle?.el;
  }
  _unloadScopedThemeStyles() {
    if (this._scopedStyleName === void 0) return;
    this.baseStyle.useStyle.remove(this._scopedStyleName, this.scopedStyleEl);
    this._scopedStyleName = void 0;
    this.scopedStyleEl = void 0;
  }
  _themeChangeListener(id, callback = () => {
  }) {
    this._offThemeChangeListener(id);
    const hold = callback.bind(this);
    this.themeChangeListenerMap.set(id, hold);
    this.$styleScope.service.on("theme:change", hold);
  }
  _removeThemeListeners() {
    this._offThemeChangeListener("_themeScopedListener");
    this._offThemeChangeListener("_loadCoreStyles");
    this._offThemeChangeListener("_load");
  }
  _offThemeChangeListener(id) {
    if (this.themeChangeListenerMap.has(id)) {
      this.$styleScope.service.off("theme:change", this.themeChangeListenerMap.get(id));
      this.themeChangeListenerMap.delete(id);
    }
  }
  _getPTValue(obj = {}, key = "", params = {}, searchInDefaultPT = true) {
    const searchOut = /./g.test(key) && !!params[key.split(".")[0]];
    const { mergeSections = true, mergeProps: useMergeProps = false } = this._getPropValue("ptOptions")?.() || this.config?.["ptOptions"]?.() || {};
    const global = searchInDefaultPT ? searchOut ? this._useGlobalPT(this._getPTClassValue, key, params) : this._useDefaultPT(this._getPTClassValue, key, params) : void 0;
    const self2 = searchOut ? void 0 : this._usePT(this._getPT(obj, this.$hostName || this.$name), this._getPTClassValue, key, __spreadProps(__spreadValues({}, params), {
      global: global || {}
    }));
    const datasets = this._getPTDatasets(key);
    return mergeSections || !mergeSections && self2 ? useMergeProps ? this._mergeProps(useMergeProps, global, self2, datasets) : __spreadValues(__spreadValues(__spreadValues({}, global), self2), datasets) : __spreadValues(__spreadValues({}, self2), datasets);
  }
  _getPTDatasets(key = "") {
    const datasetPrefix = "data-pc-";
    const isExtended = key === "root" && l(this.$pt()?.["data-pc-section"]);
    return key !== "transition" && __spreadProps(__spreadValues({}, key === "root" && __spreadProps(__spreadValues({
      [`${datasetPrefix}name`]: C(isExtended ? this.$pt()?.["data-pc-section"] : this.$name)
    }, isExtended && { [`${datasetPrefix}extend`]: C(this.$name) }), {
      "data-pc-id": this.$attrSelector,
      [this.$attrSelector]: ""
    })), {
      [`${datasetPrefix}section`]: C(key.includes(".") ? key.split(".").at(-1) ?? "" : key)
    });
  }
  _getPTClassValue(options, key, params) {
    const value = this._getOptionValue(options, key, params);
    return c(value) || A(value) ? { class: value } : value;
  }
  _getPT(pt, key = "", callback) {
    const getValue = (value, checkSameKey = false) => {
      const computedValue = callback ? callback(value) : value;
      const _key = C(key);
      const _cKey = C(this.$hostName || this.$name);
      return (checkSameKey ? _key !== _cKey ? computedValue?.[_key] : void 0 : computedValue?.[_key]) ?? computedValue;
    };
    return pt != null && Object.prototype.hasOwnProperty.call(pt, "_usept") ? {
      _usept: pt["_usept"],
      originalValue: getValue(pt.originalValue),
      value: getValue(pt.value)
    } : getValue(pt, true);
  }
  _usePT(pt, callback, key, params) {
    const fn = (value) => callback?.call(this, value, key, params);
    if (pt != null && Object.prototype.hasOwnProperty.call(pt, "_usept")) {
      const { mergeSections = true, mergeProps: useMergeProps = false } = pt["_usept"] || this.config?.["ptOptions"]() || {};
      const originalValue = fn(pt.originalValue);
      const value = fn(pt.value);
      if (originalValue === void 0 && value === void 0) return void 0;
      else if (c(value)) return value;
      else if (c(originalValue)) return originalValue;
      return mergeSections || !mergeSections && value ? useMergeProps ? this._mergeProps(useMergeProps, originalValue, value) : __spreadValues(__spreadValues({}, originalValue), value) : value;
    }
    return fn(pt);
  }
  _useGlobalPT(callback, key, params) {
    return this._usePT(this.$globalPT, callback, key, params);
  }
  _useDefaultPT(callback, key, params) {
    return this._usePT(this.$defaultPT, callback, key, params);
  }
  ptm(key = "", params = {}) {
    return this._getPTValue(this.$pt(), key, __spreadValues(__spreadValues({}, this.$params), params));
  }
  ptms(keys, params = {}) {
    return keys.reduce((acc, arg) => {
      acc = P2(acc, this.ptm(arg, params)) || {};
      return acc;
    }, {});
  }
  ptmo(obj = {}, key = "", params = {}) {
    return this._getPTValue(obj, key, __spreadValues({
      instance: this
    }, params), false);
  }
  cx(key, params = {}) {
    return !this.$unstyled() ? this.$styleScope.pcn(this._getOptionValue(this.$style.classes, key, __spreadValues(__spreadValues({}, this.$params), params))) : void 0;
  }
  pcn(...classes7) {
    return this.$styleScope.pcn(...classes7);
  }
  psel(selector) {
    return this.$styleScope.psel(selector);
  }
  get $bodyScrollOptions() {
    if (!this.$styleScope.isolated && this.$styleScope.classPrefix() === "p") return void 0;
    return {
      className: this.pcn("p-overflow-hidden"),
      variableName: this.$styleScope.resolvers.$dt("scrollbar.width").name
    };
  }
  $blockBodyScroll() {
    const options = this.$bodyScrollOptions;
    blockBodyScroll(options);
    this.$styleScope.lockBodyScroll(options);
  }
  $unblockBodyScroll() {
    unblockBodyScroll(this.$bodyScrollOptions);
    this.$styleScope.unlockBodyScroll();
  }
  sx(key = "", when = true, params = {}) {
    if (when) {
      const self2 = this._getOptionValue(this.$style.inlineStyles, key, __spreadValues(__spreadValues({}, this.$params), params));
      return __spreadValues(__spreadValues({}, this._getOptionValue(this.baseComponentStyle.inlineStyles, key, __spreadValues(__spreadValues({}, this.$params), params))), self2);
    }
  }
  $markInstance(el) {
    markInstance(el, this.$attrSelector);
  }
  get $instanceSelector() {
    return `[data-pc-id~="${this.$attrSelector}"]`;
  }
  $keyedId(id) {
    return this.$styleScope.keyedId(id);
  }
  $isolatedStyle(name, css2) {
    const id = `${this.$attrSelector}-${name}`;
    if (css2 === null) {
      this.$styleScope.removeInstanceStyle(id);
      this._instanceStyles?.delete(id);
      return;
    }
    this.$styleScope.setInstanceStyle(id, css2, this.config?.csp()?.nonce);
    (this._instanceStyles ??= /* @__PURE__ */ new Set()).add(id);
  }
  $overlayParent(target, overlay) {
    return this.$styleScope.overlayParent(target, overlay);
  }
  translate(key, subKey) {
    const value = this.config.getTranslation(key);
    return subKey ? value?.[subKey] : value;
  }
  static \u0275fac = function BaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BaseComponent2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: BaseComponent2,
    inputs: {
      dt: [1, "dt"],
      unstyled: [1, "unstyled"],
      pt: [1, "pt"],
      ptOptions: [1, "ptOptions"]
    },
    features: [\u0275\u0275ProvidersFeature([BaseComponentStyle, BaseStyle]), \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseComponent, [{
    type: Directive,
    args: [{
      standalone: true,
      providers: [BaseComponentStyle, BaseStyle]
    }]
  }], () => [], {
    dt: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dt",
        required: false
      }]
    }],
    unstyled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "unstyled",
        required: false
      }]
    }],
    pt: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pt",
        required: false
      }]
    }],
    ptOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ptOptions",
        required: false
      }]
    }]
  });
})();

// node_modules/primeng/fesm2022/primeng-bind.mjs
var SANITIZED_SINKS = {
  innerhtml: SecurityContext.HTML,
  srcdoc: SecurityContext.HTML,
  href: SecurityContext.URL,
  src: SecurityContext.URL,
  action: SecurityContext.URL,
  formaction: SecurityContext.URL
};
var REJECTED_SINKS = /* @__PURE__ */ new Set(["outerhtml"]);
var Bind = class Bind2 {
  pBind = input(void 0, ...ngDevMode ? [{ debugName: "pBind" }] : (
    /* istanbul ignore next */
    []
  ));
  _attrs = signal(void 0, ...ngDevMode ? [{ debugName: "_attrs" }] : (
    /* istanbul ignore next */
    []
  ));
  attrs = computed(() => this._attrs() || this.pBind(), ...ngDevMode ? [{ debugName: "attrs" }] : (
    /* istanbul ignore next */
    []
  ));
  styles = computed(() => this.attrs()?.style, ...ngDevMode ? [{ debugName: "styles" }] : (
    /* istanbul ignore next */
    []
  ));
  classes = computed(() => a2(this.attrs()?.class), ...ngDevMode ? [{ debugName: "classes" }] : (
    /* istanbul ignore next */
    []
  ));
  listeners = [];
  el = inject(ElementRef);
  renderer = inject(Renderer2);
  sanitizer = inject(DomSanitizer);
  constructor() {
    effect(() => {
      const attrs = this.attrs() || {};
      const rest = Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== "style" && key !== "class"));
      for (const [key, value] of Object.entries(rest)) {
        const normalizedKey = key.toLowerCase();
        if (normalizedKey.startsWith("on")) {
          if (typeof value === "function") {
            const eventName = normalizedKey.slice(2);
            if (!this.listeners.some((l5) => l5.eventName === eventName)) {
              const unlisten = this.renderer.listen(this.el.nativeElement, eventName, value);
              this.listeners.push({
                eventName,
                unlisten
              });
            }
          }
        } else if (value === null || value === void 0) this.renderer.removeAttribute(this.el.nativeElement, key);
        else if (REJECTED_SINKS.has(normalizedKey)) continue;
        else if (SANITIZED_SINKS[normalizedKey] !== void 0) {
          const safe = this.sanitizer.sanitize(SANITIZED_SINKS[normalizedKey], value.toString()) ?? "";
          this.renderer.setAttribute(this.el.nativeElement, key, safe);
          if (key in this.el.nativeElement) this.el.nativeElement[key] = safe;
        } else if (key === "data-pc-id") markInstance(this.el.nativeElement, value.toString());
        else {
          this.renderer.setAttribute(this.el.nativeElement, key, value.toString());
          if (key in this.el.nativeElement) this.el.nativeElement[key] = value;
        }
      }
    });
  }
  ngOnDestroy() {
    this.clearListeners();
  }
  setAttrs(attrs) {
    if (!b(this._attrs(), attrs)) this._attrs.set(attrs);
  }
  clearListeners() {
    this.listeners.forEach(({ unlisten }) => unlisten());
    this.listeners = [];
  }
  static \u0275fac = function Bind_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || Bind2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: Bind2,
    selectors: [["", "pBind", ""]],
    hostVars: 4,
    hostBindings: function Bind_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275styleMap(ctx.styles());
        \u0275\u0275classMap(ctx.classes());
      }
    },
    inputs: {
      pBind: [1, "pBind"]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Bind, [{
    type: Directive,
    args: [{
      selector: "[pBind]",
      standalone: true,
      host: {
        "[style]": "styles()",
        "[class]": "classes()"
      }
    }]
  }], () => [], { pBind: [{
    type: Input,
    args: [{
      isSignal: true,
      alias: "pBind",
      required: false
    }]
  }] });
})();
var BindModule = class BindModule2 {
  static \u0275fac = function BindModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BindModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: BindModule2,
    imports: [Bind],
    exports: [Bind]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BindModule, [{
    type: NgModule,
    args: [{
      imports: [Bind],
      exports: [Bind]
    }]
  }], null, null);
})();

// node_modules/primeng/fesm2022/primeng-fluid.mjs
var classes = { root: "p-fluid" };
var FluidStyle = class FluidStyle2 extends BaseStyle {
  name = "fluid";
  classes = classes;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FluidStyle_BaseFactory = void 0;
    return function FluidStyle_Factory(__ngFactoryType__) {
      return (\u0275FluidStyle_BaseFactory || (\u0275FluidStyle_BaseFactory = \u0275\u0275getInheritedFactory(FluidStyle2)))(__ngFactoryType__ || FluidStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: FluidStyle2,
    factory: FluidStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FluidStyle, [{ type: Injectable }], null, null);
})();
var FluidClasses;
(function(FluidClasses2) {
  FluidClasses2["root"] = "p-fluid";
})(FluidClasses || (FluidClasses = {}));
var FLUID_INSTANCE = new InjectionToken("FLUID_INSTANCE");
var Fluid = class Fluid2 extends BaseComponent {
  componentName = "Fluid";
  $pcFluid = inject(FLUID_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  _componentStyle = inject(FluidStyle);
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275Fluid_BaseFactory = void 0;
    return function Fluid_Factory(__ngFactoryType__) {
      return (\u0275Fluid_BaseFactory || (\u0275Fluid_BaseFactory = \u0275\u0275getInheritedFactory(Fluid2)))(__ngFactoryType__ || Fluid2);
    };
  })();
  static \u0275cmp = (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: Fluid2,
      selectors: [["p-fluid"]],
      hostVars: 2,
      hostBindings: function Fluid_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classMap(ctx.cx("root"));
        }
      },
      features: [\u0275\u0275ProvidersFeature([
        FluidStyle,
        {
          provide: FLUID_INSTANCE,
          useExisting: Fluid2
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Fluid2
        }
      ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function Fluid_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      dependencies: [CommonModule],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Fluid, [{
    type: Component,
    args: [{
      selector: "p-fluid",
      template: ` <ng-content></ng-content> `,
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [
        FluidStyle,
        {
          provide: FLUID_INSTANCE,
          useExisting: Fluid
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Fluid
        }
      ],
      host: { "[class]": "cx('root')" },
      hostDirectives: [Bind]
    }]
  }], null, null);
})();
var FluidModule = class FluidModule2 {
  static \u0275fac = function FluidModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || FluidModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: FluidModule2,
    imports: [Fluid],
    exports: [Fluid]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Fluid]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FluidModule, [{
    type: NgModule,
    args: [{
      imports: [Fluid],
      exports: [Fluid]
    }]
  }], null, null);
})();

// node_modules/@primeuix/styles/dist/ripple/index.mjs
var style2 = "\n    .p-ink {\n        display: block;\n        position: absolute;\n        background: dt('ripple.background');\n        border-radius: 100%;\n        transform: scale(0);\n        pointer-events: none;\n    }\n\n    .p-ink-active {\n        animation: ripple 0.4s linear;\n    }\n\n    @keyframes ripple {\n        100% {\n            opacity: 0;\n            transform: scale(2.5);\n        }\n    }\n";

// node_modules/primeng/fesm2022/primeng-ripple.mjs
var style3 = `
    ${style2}

    /* For PrimeNG */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;
var classes2 = { root: "p-ink" };
var RippleStyle = class RippleStyle2 extends BaseStyle {
  name = "ripple";
  style = style3;
  classes = classes2;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275RippleStyle_BaseFactory = void 0;
    return function RippleStyle_Factory(__ngFactoryType__) {
      return (\u0275RippleStyle_BaseFactory || (\u0275RippleStyle_BaseFactory = \u0275\u0275getInheritedFactory(RippleStyle2)))(__ngFactoryType__ || RippleStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: RippleStyle2,
    factory: RippleStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RippleStyle, [{ type: Injectable }], null, null);
})();
var RippleClasses;
(function(RippleClasses2) {
  RippleClasses2["root"] = "p-ink";
})(RippleClasses || (RippleClasses = {}));
var Ripple = class Ripple2 extends BaseComponent {
  componentName = "Ripple";
  _componentStyle = inject(RippleStyle);
  animationListener;
  mouseDownListener;
  timeout;
  constructor() {
    super();
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        if (this.config.ripple()) untracked(() => {
          if (this.getInk()) return;
          this.create();
          this.mouseDownListener = this.renderer.listen(this.el.nativeElement, "mousedown", this.onMouseDown.bind(this));
        });
        else this.remove();
      }
    });
  }
  onMouseDown(event) {
    let ink = this.getInk();
    if (!ink || this.document.defaultView?.getComputedStyle(ink, null).display === "none") return;
    if (!this.$unstyled()) W(ink, this.pcn("p-ink-active"));
    ink.setAttribute("data-p-ink-active", "false");
    if (!Dt(ink) && !Zt(ink)) {
      let d5 = Math.max(L(this.el.nativeElement), R(this.el.nativeElement));
      ink.style.height = d5 + "px";
      ink.style.width = d5 + "px";
    }
    const offset = ft(this.el.nativeElement);
    let x8 = event.pageX - offset.left + this.document.body.scrollTop - Zt(ink) / 2;
    let y5 = event.pageY - offset.top + this.document.body.scrollLeft - Dt(ink) / 2;
    this.renderer.setStyle(ink, "top", y5 + "px");
    this.renderer.setStyle(ink, "left", x8 + "px");
    if (!this.$unstyled()) M(ink, this.pcn("p-ink-active"));
    ink.setAttribute("data-p-ink-active", "true");
    this.timeout = setTimeout(() => {
      let ink2 = this.getInk();
      if (ink2) {
        if (!this.$unstyled()) W(ink2, this.pcn("p-ink-active"));
        ink2.setAttribute("data-p-ink-active", "false");
      }
    }, 401);
  }
  getInk() {
    const children = this.el.nativeElement.children;
    for (let i4 = 0; i4 < children.length; i4++) if (children[i4].getAttribute("data-p-ink") === "true") return children[i4];
    return null;
  }
  resetInk() {
    let ink = this.getInk();
    if (ink) {
      if (!this.$unstyled()) W(ink, this.pcn("p-ink-active"));
      ink.setAttribute("data-p-ink-active", "false");
    }
  }
  onAnimationEnd(event) {
    if (this.timeout) clearTimeout(this.timeout);
    if (!this.$unstyled()) W(event.currentTarget, this.pcn("p-ink-active"));
    event.currentTarget.setAttribute("data-p-ink-active", "false");
  }
  create() {
    let ink = this.renderer.createElement("span");
    this.renderer.addClass(ink, this.pcn("p-ink"));
    this.renderer.appendChild(this.el.nativeElement, ink);
    this.renderer.setAttribute(ink, "data-p-ink", "true");
    this.renderer.setAttribute(ink, "data-p-ink-active", "false");
    this.renderer.setAttribute(ink, "aria-hidden", "true");
    this.renderer.setAttribute(ink, "role", "presentation");
    if (!this.animationListener) this.animationListener = this.renderer.listen(ink, "animationend", this.onAnimationEnd.bind(this));
  }
  remove() {
    let ink = this.getInk();
    if (ink) {
      if (this.mouseDownListener) this.mouseDownListener();
      if (this.animationListener) this.animationListener();
      this.mouseDownListener = null;
      this.animationListener = null;
      pe(ink);
    }
  }
  onDestroy() {
    if (this.config && this.config.ripple()) this.remove();
  }
  static \u0275fac = function Ripple_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || Ripple2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: Ripple2,
    selectors: [["", "pRipple", ""]],
    hostVars: 2,
    hostBindings: function Ripple_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classMap(ctx.pcn("p-ripple"));
      }
    },
    features: [\u0275\u0275ProvidersFeature([RippleStyle]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Ripple, [{
    type: Directive,
    args: [{
      selector: "[pRipple]",
      host: { "[class]": "pcn('p-ripple')" },
      standalone: true,
      providers: [RippleStyle]
    }]
  }], () => [], null);
})();
var RippleModule = class RippleModule2 {
  static \u0275fac = function RippleModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || RippleModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: RippleModule2,
    imports: [Ripple],
    exports: [Ripple]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RippleModule, [{
    type: NgModule,
    args: [{
      imports: [Ripple],
      exports: [Ripple]
    }]
  }], null, null);
})();

// node_modules/@primeuix/styles/dist/button/index.mjs
var style4 = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: dt('button.font.size');
        font-weight: dt('button.label.font.weight');
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;

// node_modules/@primeicons/core/dist/esm/icons/spinner.mjs
var e4 = { name: "spinner", meta: { tags: ["spinner", "loading", "process", "wait", "buffering"] }, svg: { xmlns: "http://www.w3.org/2000/svg", width: 20, height: 20, viewBox: "0 0 20 20", fill: "none" }, nodes: [["path", { d: "M1 10C1 5.02579 5.02579 1 10 1C12.3905 1 14.562 1.9393 16.1738 3.45312C16.4756 3.73669 16.4905 4.21178 16.207 4.51367C15.9235 4.81558 15.4484 4.83039 15.1465 4.54688C13.7983 3.2807 11.9895 2.5 10 2.5C5.85421 2.5 2.5 5.85421 2.5 10C2.5 14.1458 5.85421 17.5 10 17.5C14.1458 17.5 17.5 14.1458 17.5 10C17.5 9.58579 17.8358 9.25 18.25 9.25C18.6642 9.25 19 9.58579 19 10C19 14.9742 14.9742 19 10 19C5.02579 19 1 14.9742 1 10Z", fill: "currentColor", key: "p4wko0" }]] };

// node_modules/@primeicons/angular/fesm2022/primeicons-angular-spinner.mjs
var Spinner = class _Spinner extends CoreIcon {
  constructor() {
    super();
    this._icon = e4;
  }
  static \u0275fac = function Spinner_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Spinner)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _forTrack0 = ($index, $item) => $item[1]["key"] || $index;
    function Spinner_For_1_Case_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "path");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("d", node_r1[1]["d"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("fill-rule", node_r1[1]["fillRule"])("clip-rule", node_r1[1]["clipRule"])("stroke", node_r1[1]["stroke"])("stroke-width", node_r1[1]["strokeWidth"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "circle");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("r", node_r1[1]["r"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "rect");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x", node_r1[1]["x"])("y", node_r1[1]["y"])("width", node_r1[1]["width"])("height", node_r1[1]["height"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "line");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("x1", node_r1[1]["x1"])("y1", node_r1[1]["y1"])("x2", node_r1[1]["x2"])("y2", node_r1[1]["y2"])("stroke", node_r1[1]["stroke"])("stroke-opacity", node_r1[1]["strokeOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polyline");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "polygon");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("points", node_r1[1]["points"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Case_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "ellipse");
      }
      if (rf & 2) {
        const node_r1 = \u0275\u0275nextContext().$implicit;
        \u0275\u0275attribute("cx", node_r1[1]["cx"])("cy", node_r1[1]["cy"])("rx", node_r1[1]["rx"])("ry", node_r1[1]["ry"])("fill", node_r1[1]["fill"])("fill-opacity", node_r1[1]["fillOpacity"])("opacity", node_r1[1]["opacity"]);
      }
    }
    function Spinner_For_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Spinner_For_1_Case_0_Template, 1, 9, "path")(1, Spinner_For_1_Case_1_Template, 1, 6, "circle")(2, Spinner_For_1_Case_2_Template, 1, 9, "rect")(3, Spinner_For_1_Case_3_Template, 1, 7, "line")(4, Spinner_For_1_Case_4_Template, 1, 4, "polyline")(5, Spinner_For_1_Case_5_Template, 1, 4, "polygon")(6, Spinner_For_1_Case_6_Template, 1, 7, "ellipse");
      }
      if (rf & 2) {
        let tmp_10_0 = void 0;
        const node_r1 = ctx.$implicit;
        \u0275\u0275conditional((tmp_10_0 = node_r1[0]) === "path" ? 0 : tmp_10_0 === "circle" ? 1 : tmp_10_0 === "rect" ? 2 : tmp_10_0 === "line" ? 3 : tmp_10_0 === "polyline" ? 4 : tmp_10_0 === "polygon" ? 5 : tmp_10_0 === "ellipse" ? 6 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _Spinner,
      selectors: [["svg", "data-p-icon", "spinner"]],
      features: [\u0275\u0275InheritDefinitionFeature],
      decls: 2,
      vars: 0,
      template: function Spinner_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, Spinner_For_1_Template, 7, 1, null, null, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.iconNodes());
        }
      },
      encapsulation: 2,
      changeDetection: 1
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Spinner, [{
    type: Component,
    args: [{
      selector: 'svg[data-p-icon="spinner"]',
      standalone: true,
      template: ICON_TEMPLATE
    }]
  }], () => [], null);
})();

// node_modules/primeng/fesm2022/primeng-autofocus.mjs
var AutoFocus = class AutoFocus2 extends BaseComponent {
  autofocus = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "autofocus" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pAutoFocus",
    transform: booleanAttribute
  }));
  focused = false;
  host = inject(ElementRef);
  onAfterContentChecked() {
    if (this.autofocus() === false) this.host.nativeElement.removeAttribute("autofocus");
    else this.host.nativeElement.setAttribute("autofocus", true);
    if (!this.focused) this.autoFocus();
  }
  onAfterViewChecked() {
    if (!this.focused) this.autoFocus();
  }
  autoFocus() {
    if (isPlatformBrowser(this.platformId) && this.autofocus()) setTimeout(() => {
      const focusableElements = DomHandler.getFocusableElements(this.host?.nativeElement);
      if (focusableElements.length === 0) this.host.nativeElement.focus();
      if (focusableElements.length > 0) focusableElements[0].focus();
      this.focused = true;
    });
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AutoFocus_BaseFactory = void 0;
    return function AutoFocus_Factory(__ngFactoryType__) {
      return (\u0275AutoFocus_BaseFactory || (\u0275AutoFocus_BaseFactory = \u0275\u0275getInheritedFactory(AutoFocus2)))(__ngFactoryType__ || AutoFocus2);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: AutoFocus2,
    selectors: [["", "pAutoFocus", ""]],
    inputs: {
      autofocus: [1, "pAutoFocus", "autofocus"]
    },
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutoFocus, [{
    type: Directive,
    args: [{
      selector: "[pAutoFocus]",
      standalone: true
    }]
  }], null, { autofocus: [{
    type: Input,
    args: [{
      isSignal: true,
      alias: "pAutoFocus",
      required: false
    }]
  }] });
})();
var AutoFocusModule = class AutoFocusModule2 {
  static \u0275fac = function AutoFocusModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AutoFocusModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: AutoFocusModule2,
    imports: [AutoFocus],
    exports: [AutoFocus]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutoFocusModule, [{
    type: NgModule,
    args: [{
      imports: [AutoFocus],
      exports: [AutoFocus]
    }]
  }], null, null);
})();

// node_modules/@primeuix/styles/dist/badge/index.mjs
var style5 = "\n    .p-badge {\n        display: inline-flex;\n        border-radius: dt('badge.border.radius');\n        align-items: center;\n        justify-content: center;\n        padding: dt('badge.padding');\n        background: dt('badge.primary.background');\n        color: dt('badge.primary.color');\n        font-size: dt('badge.font.size');\n        font-weight: dt('badge.font.weight');\n        min-width: dt('badge.min.width');\n        height: dt('badge.height');\n    }\n\n    .p-badge-dot {\n        width: dt('badge.dot.size');\n        min-width: dt('badge.dot.size');\n        height: dt('badge.dot.size');\n        border-radius: 50%;\n        padding: 0;\n    }\n\n    .p-badge-circle {\n        padding: 0;\n        border-radius: 50%;\n    }\n\n    .p-badge-secondary {\n        background: dt('badge.secondary.background');\n        color: dt('badge.secondary.color');\n    }\n\n    .p-badge-success {\n        background: dt('badge.success.background');\n        color: dt('badge.success.color');\n    }\n\n    .p-badge-info {\n        background: dt('badge.info.background');\n        color: dt('badge.info.color');\n    }\n\n    .p-badge-warn {\n        background: dt('badge.warn.background');\n        color: dt('badge.warn.color');\n    }\n\n    .p-badge-danger {\n        background: dt('badge.danger.background');\n        color: dt('badge.danger.color');\n    }\n\n    .p-badge-contrast {\n        background: dt('badge.contrast.background');\n        color: dt('badge.contrast.color');\n    }\n\n    .p-badge-sm {\n        font-size: dt('badge.sm.font.size');\n        min-width: dt('badge.sm.min.width');\n        height: dt('badge.sm.height');\n    }\n\n    .p-badge-lg {\n        font-size: dt('badge.lg.font.size');\n        min-width: dt('badge.lg.min.width');\n        height: dt('badge.lg.height');\n    }\n\n    .p-badge-xl {\n        font-size: dt('badge.xl.font.size');\n        min-width: dt('badge.xl.min.width');\n        height: dt('badge.xl.height');\n    }\n";

// node_modules/primeng/fesm2022/primeng-badge.mjs
var style6 = `
    ${style5}
`;
var classes3 = { root: ({ instance }) => {
  const value = instance.value();
  const size = instance.size();
  const badgeSize = instance.badgeSize();
  const severity = instance.severity();
  return ["p-badge p-component", {
    "p-badge-circle": l(value) && String(value).length === 1,
    "p-badge-dot": p(value),
    "p-badge-sm": size === "small" || badgeSize === "small",
    "p-badge-lg": size === "large" || badgeSize === "large",
    "p-badge-xl": size === "xlarge" || badgeSize === "xlarge",
    "p-badge-info": severity === "info",
    "p-badge-success": severity === "success",
    "p-badge-warn": severity === "warn",
    "p-badge-danger": severity === "danger",
    "p-badge-secondary": severity === "secondary",
    "p-badge-contrast": severity === "contrast"
  }];
} };
var BadgeStyle = class BadgeStyle2 extends BaseStyle {
  name = "badge";
  style = style6;
  classes = classes3;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275BadgeStyle_BaseFactory = void 0;
    return function BadgeStyle_Factory(__ngFactoryType__) {
      return (\u0275BadgeStyle_BaseFactory || (\u0275BadgeStyle_BaseFactory = \u0275\u0275getInheritedFactory(BadgeStyle2)))(__ngFactoryType__ || BadgeStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: BadgeStyle2,
    factory: BadgeStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BadgeStyle, [{ type: Injectable }], null, null);
})();
var BadgeClasses;
(function(BadgeClasses2) {
  BadgeClasses2["root"] = "p-badge";
})(BadgeClasses || (BadgeClasses = {}));
var BADGE_INSTANCE = new InjectionToken("BADGE_INSTANCE");
var Badge = class Badge2 extends BaseComponent {
  componentName = "Badge";
  $pcBadge = inject(BADGE_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  badgeSize = input(...ngDevMode ? [void 0, { debugName: "badgeSize" }] : (
    /* istanbul ignore next */
    []
  ));
  size = input(...ngDevMode ? [void 0, { debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  severity = input(...ngDevMode ? [void 0, { debugName: "severity" }] : (
    /* istanbul ignore next */
    []
  ));
  value = input(...ngDevMode ? [void 0, { debugName: "value" }] : (
    /* istanbul ignore next */
    []
  ));
  badgeDisabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "badgeDisabled" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  _componentStyle = inject(BadgeStyle);
  displayStyle = computed(() => this.badgeDisabled() ? "none" : null, ...ngDevMode ? [{ debugName: "displayStyle" }] : (
    /* istanbul ignore next */
    []
  ));
  dataP = computed(() => {
    const value = this.value();
    const severity = this.severity();
    const size = this.size();
    return this.cn({
      circle: value != null && String(value).length === 1,
      empty: value == null,
      disabled: this.badgeDisabled(),
      [severity]: severity,
      [size]: size
    });
  }, ...ngDevMode ? [{ debugName: "dataP" }] : (
    /* istanbul ignore next */
    []
  ));
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275Badge_BaseFactory = void 0;
    return function Badge_Factory(__ngFactoryType__) {
      return (\u0275Badge_BaseFactory || (\u0275Badge_BaseFactory = \u0275\u0275getInheritedFactory(Badge2)))(__ngFactoryType__ || Badge2);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: Badge2,
    selectors: [["p-badge"]],
    hostVars: 5,
    hostBindings: function Badge_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("data-p", ctx.dataP());
        \u0275\u0275classMap(ctx.cx("root"));
        \u0275\u0275styleProp("display", ctx.displayStyle());
      }
    },
    inputs: {
      badgeSize: [1, "badgeSize"],
      size: [1, "size"],
      severity: [1, "severity"],
      value: [1, "value"],
      badgeDisabled: [1, "badgeDisabled"]
    },
    features: [\u0275\u0275ProvidersFeature([
      BadgeStyle,
      {
        provide: BADGE_INSTANCE,
        useExisting: Badge2
      },
      {
        provide: PARENT_INSTANCE,
        useExisting: Badge2
      }
    ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
    decls: 1,
    vars: 1,
    template: function Badge_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275text(0);
      }
      if (rf & 2) {
        \u0275\u0275textInterpolate(ctx.value());
      }
    },
    dependencies: [SharedModule],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Badge, [{
    type: Component,
    args: [{
      selector: "p-badge",
      template: `{{ value() }}`,
      standalone: true,
      imports: [SharedModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [
        BadgeStyle,
        {
          provide: BADGE_INSTANCE,
          useExisting: Badge
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Badge
        }
      ],
      host: {
        "[class]": "cx('root')",
        "[style.display]": "displayStyle()",
        "[attr.data-p]": "dataP()"
      },
      hostDirectives: [Bind]
    }]
  }], null, {
    badgeSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "badgeSize",
        required: false
      }]
    }],
    size: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "size",
        required: false
      }]
    }],
    severity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "severity",
        required: false
      }]
    }],
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }],
    badgeDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "badgeDisabled",
        required: false
      }]
    }]
  });
})();
var BadgeModule = class BadgeModule2 {
  static \u0275fac = function BadgeModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BadgeModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: BadgeModule2,
    imports: [Badge, SharedModule],
    exports: [Badge, SharedModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Badge, SharedModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BadgeModule, [{
    type: NgModule,
    args: [{
      imports: [Badge, SharedModule],
      exports: [Badge, SharedModule]
    }]
  }], null, null);
})();

// node_modules/primeng/fesm2022/primeng-button.mjs
var classes4 = {
  root: ({ instance }) => {
    const hasIcon = instance.hasIcon();
    const label = instance.label();
    const buttonProps = instance.buttonProps();
    const loading = instance.loading();
    const link = instance.link();
    const severity = instance.severity();
    const raised = instance.raised();
    const rounded = instance.rounded();
    const text = instance.text();
    const variant = instance.variant();
    const outlined = instance.outlined();
    const size = instance.size();
    const plain = instance.plain();
    const badge = instance.badge();
    const hasFluid = instance.hasFluid();
    const iconPos = instance.iconPos();
    return ["p-button p-component", {
      "p-button-icon-only": hasIcon && !label && !buttonProps?.label && !badge,
      "p-button-vertical": (iconPos === "top" || iconPos === "bottom") && label,
      "p-button-loading": loading || buttonProps?.loading,
      "p-button-link": link || buttonProps?.link,
      [`p-button-${severity || buttonProps?.severity}`]: severity || buttonProps?.severity,
      "p-button-raised": raised || buttonProps?.raised,
      "p-button-rounded": rounded || buttonProps?.rounded,
      "p-button-text": text || variant === "text" || buttonProps?.text || buttonProps?.variant === "text",
      "p-button-outlined": outlined || variant === "outlined" || buttonProps?.outlined || buttonProps?.variant === "outlined",
      "p-button-sm": size === "small" || buttonProps?.size === "small",
      "p-button-lg": size === "large" || buttonProps?.size === "large",
      "p-button-plain": plain || buttonProps?.plain,
      "p-button-fluid": hasFluid
    }];
  },
  loadingIcon: "p-button-loading-icon",
  icon: ({ instance }) => {
    const iconPos = instance.iconPos();
    const buttonProps = instance.buttonProps();
    const label = instance.label();
    return ["p-button-icon", {
      [`p-button-icon-${iconPos || buttonProps?.iconPos}`]: label || buttonProps?.label,
      "p-button-icon-left": (iconPos === "left" || buttonProps?.iconPos === "left") && label || buttonProps?.label,
      "p-button-icon-right": (iconPos === "right" || buttonProps?.iconPos === "right") && label || buttonProps?.label,
      "p-button-icon-top": (iconPos === "top" || buttonProps?.iconPos === "top") && label || buttonProps?.label,
      "p-button-icon-bottom": (iconPos === "bottom" || buttonProps?.iconPos === "bottom") && label || buttonProps?.label
    }];
  },
  spinnerIcon: ({ instance }) => Object.entries(instance.cx("icon")).filter(([, value]) => !!value).reduce((acc, [key]) => acc + ` ${key}`, "p-button-loading-icon"),
  label: "p-button-label"
};
var ButtonStyle = class ButtonStyle2 extends BaseStyle {
  name = "button";
  style = style4;
  classes = classes4;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275ButtonStyle_BaseFactory = void 0;
    return function ButtonStyle_Factory(__ngFactoryType__) {
      return (\u0275ButtonStyle_BaseFactory || (\u0275ButtonStyle_BaseFactory = \u0275\u0275getInheritedFactory(ButtonStyle2)))(__ngFactoryType__ || ButtonStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: ButtonStyle2,
    factory: ButtonStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonStyle, [{ type: Injectable }], null, null);
})();
var ButtonClasses;
(function(ButtonClasses2) {
  ButtonClasses2["root"] = "p-button";
  ButtonClasses2["loadingIcon"] = "p-button-loading-icon";
  ButtonClasses2["icon"] = "p-button-icon";
  ButtonClasses2["label"] = "p-button-label";
})(ButtonClasses || (ButtonClasses = {}));
var BUTTON_INSTANCE = new InjectionToken("BUTTON_INSTANCE");
var Button = class Button2 extends BaseComponent {
  componentName = "Button";
  hostName = input("", ...ngDevMode ? [{ debugName: "hostName" }] : (
    /* istanbul ignore next */
    []
  ));
  $pcButton = inject(BUTTON_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  _componentStyle = inject(ButtonStyle);
  type = input("button", ...ngDevMode ? [{ debugName: "type" }] : (
    /* istanbul ignore next */
    []
  ));
  badge = input(...ngDevMode ? [void 0, { debugName: "badge" }] : (
    /* istanbul ignore next */
    []
  ));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  raised = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "raised" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  rounded = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "rounded" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  text = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "text" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  plain = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "plain" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  outlined = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "outlined" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  link = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "link" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  tabindex = input(0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "tabindex" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: numberAttribute
  }));
  size = input(...ngDevMode ? [void 0, { debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  variant = input(...ngDevMode ? [void 0, { debugName: "variant" }] : (
    /* istanbul ignore next */
    []
  ));
  style = input(...ngDevMode ? [void 0, { debugName: "style" }] : (
    /* istanbul ignore next */
    []
  ));
  styleClass = input(...ngDevMode ? [void 0, { debugName: "styleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  badgeSeverity = input("secondary", ...ngDevMode ? [{ debugName: "badgeSeverity" }] : (
    /* istanbul ignore next */
    []
  ));
  ariaLabel = input(...ngDevMode ? [void 0, { debugName: "ariaLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  autofocus = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "autofocus" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  iconPos = input("left", ...ngDevMode ? [{ debugName: "iconPos" }] : (
    /* istanbul ignore next */
    []
  ));
  icon = input(...ngDevMode ? [void 0, { debugName: "icon" }] : (
    /* istanbul ignore next */
    []
  ));
  label = input(...ngDevMode ? [void 0, { debugName: "label" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "loading" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  loadingIcon = input(...ngDevMode ? [void 0, { debugName: "loadingIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  severity = input(...ngDevMode ? [void 0, { debugName: "severity" }] : (
    /* istanbul ignore next */
    []
  ));
  buttonProps = input(...ngDevMode ? [void 0, { debugName: "buttonProps" }] : (
    /* istanbul ignore next */
    []
  ));
  fluid = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "fluid" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  iconOnly = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "iconOnly" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  onClick = output();
  onFocus = output();
  onBlur = output();
  contentTemplate = contentChild("content", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "contentTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  loadingIconTemplate = contentChild("loadingicon", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "loadingIconTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  iconTemplate = contentChild("icon", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "iconTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  pcFluid = inject(Fluid, {
    optional: true,
    host: true,
    skipSelf: true
  });
  hasFluid = computed(() => this.fluid() ?? !!this.pcFluid, ...ngDevMode ? [{ debugName: "hasFluid" }] : (
    /* istanbul ignore next */
    []
  ));
  $type = computed(() => this.type() || this.buttonProps()?.type, ...ngDevMode ? [{ debugName: "$type" }] : (
    /* istanbul ignore next */
    []
  ));
  $ariaLabel = computed(() => this.ariaLabel() || this.buttonProps()?.ariaLabel, ...ngDevMode ? [{ debugName: "$ariaLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  mergedStyle = computed(() => this.style() || this.buttonProps()?.style, ...ngDevMode ? [{ debugName: "mergedStyle" }] : (
    /* istanbul ignore next */
    []
  ));
  $disabled = computed(() => this.disabled() || this.loading() || this.buttonProps()?.disabled, ...ngDevMode ? [{ debugName: "$disabled" }] : (
    /* istanbul ignore next */
    []
  ));
  $severity = computed(() => this.severity() || this.buttonProps()?.severity, ...ngDevMode ? [{ debugName: "$severity" }] : (
    /* istanbul ignore next */
    []
  ));
  $tabindex = computed(() => this.tabindex() || this.buttonProps()?.tabindex, ...ngDevMode ? [{ debugName: "$tabindex" }] : (
    /* istanbul ignore next */
    []
  ));
  $autofocus = computed(() => this.autofocus() || this.buttonProps()?.autofocus, ...ngDevMode ? [{ debugName: "$autofocus" }] : (
    /* istanbul ignore next */
    []
  ));
  $loading = computed(() => this.loading() || this.buttonProps()?.loading, ...ngDevMode ? [{ debugName: "$loading" }] : (
    /* istanbul ignore next */
    []
  ));
  $icon = computed(() => this.icon() || this.buttonProps()?.icon, ...ngDevMode ? [{ debugName: "$icon" }] : (
    /* istanbul ignore next */
    []
  ));
  $label = computed(() => this.label() || this.buttonProps()?.label, ...ngDevMode ? [{ debugName: "$label" }] : (
    /* istanbul ignore next */
    []
  ));
  $badge = computed(() => this.badge() || this.buttonProps()?.badge, ...ngDevMode ? [{ debugName: "$badge" }] : (
    /* istanbul ignore next */
    []
  ));
  $loadingIcon = computed(() => this.loadingIcon() || this.buttonProps()?.loadingIcon, ...ngDevMode ? [{ debugName: "$loadingIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  $badgeSeverity = computed(() => this.badgeSeverity() || this.buttonProps()?.badgeSeverity, ...ngDevMode ? [{ debugName: "$badgeSeverity" }] : (
    /* istanbul ignore next */
    []
  ));
  showLabel = computed(() => !this.contentTemplate() && this.$label(), ...ngDevMode ? [{ debugName: "showLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  showBadge = computed(() => !this.contentTemplate() && this.$badge(), ...ngDevMode ? [{ debugName: "showBadge" }] : (
    /* istanbul ignore next */
    []
  ));
  hasIcon = computed(() => this.$icon() || this.iconTemplate() || this.loadingIcon() || this.loadingIconTemplate(), ...ngDevMode ? [{ debugName: "hasIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  $outlined = computed(() => this.outlined() || this.variant() === "outlined" || this.buttonProps()?.outlined || this.buttonProps()?.variant === "outlined", ...ngDevMode ? [{ debugName: "$outlined" }] : (
    /* istanbul ignore next */
    []
  ));
  $text = computed(() => this.text() || this.variant() === "text" || this.buttonProps()?.text || this.buttonProps()?.variant === "text", ...ngDevMode ? [{ debugName: "$text" }] : (
    /* istanbul ignore next */
    []
  ));
  $iconOnly = computed(() => this.iconOnly() || this.hasIcon() && !this.$label() && !this.$badge(), ...ngDevMode ? [{ debugName: "$iconOnly" }] : (
    /* istanbul ignore next */
    []
  ));
  dataP = computed(() => this.cn({
    [this.size()]: this.size(),
    "icon-only": this.$iconOnly(),
    loading: this.$loading(),
    fluid: this.hasFluid(),
    rounded: this.rounded(),
    raised: this.raised(),
    outlined: this.$outlined(),
    text: this.$text(),
    link: this.link(),
    vertical: (this.iconPos() === "top" || this.iconPos() === "bottom") && this.$label()
  }), ...ngDevMode ? [{ debugName: "dataP" }] : (
    /* istanbul ignore next */
    []
  ));
  dataIconP = computed(() => this.cn({
    [this.iconPos()]: this.iconPos(),
    [this.size()]: this.size()
  }), ...ngDevMode ? [{ debugName: "dataIconP" }] : (
    /* istanbul ignore next */
    []
  ));
  dataLabelP = computed(() => this.cn({
    [this.size()]: this.size(),
    "icon-only": this.$iconOnly()
  }), ...ngDevMode ? [{ debugName: "dataLabelP" }] : (
    /* istanbul ignore next */
    []
  ));
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("host"));
  }
  getLoadingIconTemplateContext() {
    return {
      class: this.cx("loadingIcon"),
      pt: this.ptm("loadingIcon")
    };
  }
  getIconTemplateContext() {
    const iconClass = this.cx("icon");
    return {
      class: iconClass && this.cn(iconClass, this.$icon()),
      pt: this.ptm("icon")
    };
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275Button_BaseFactory = void 0;
    return function Button_Factory(__ngFactoryType__) {
      return (\u0275Button_BaseFactory || (\u0275Button_BaseFactory = \u0275\u0275getInheritedFactory(Button2)))(__ngFactoryType__ || Button2);
    };
  })();
  static \u0275cmp = (function() {
    const _c0 = ["content"];
    const _c1 = ["loadingicon"];
    const _c2 = ["icon"];
    const _c3 = ["*"];
    function Button_ng_container_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Button_Conditional_3_Conditional_0_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "span", 5);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(3);
        \u0275\u0275classMap(ctx_r0.cn(ctx_r0.cx("loadingIcon"), "pi-spin", ctx_r0.$loadingIcon()));
        \u0275\u0275property("pBind", ctx_r0.ptm("loadingIcon"));
        \u0275\u0275attribute("aria-hidden", true);
      }
    }
    function Button_Conditional_3_Conditional_0_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275element(0, "svg", 6);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(3);
        \u0275\u0275classMap(ctx_r0.cn(ctx_r0.cx("loadingIcon"), ctx_r0.cx("spinnerIcon")));
        \u0275\u0275property("spin", true)("pBind", ctx_r0.ptm("loadingIcon"));
        \u0275\u0275attribute("aria-hidden", true);
      }
    }
    function Button_Conditional_3_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Button_Conditional_3_Conditional_0_Conditional_0_Template, 1, 4, "span", 2)(1, Button_Conditional_3_Conditional_0_Conditional_1_Template, 1, 5, "svg", 4);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275conditional(ctx_r0.$loadingIcon() ? 0 : 1);
      }
    }
    function Button_Conditional_3_Conditional_1_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Button_Conditional_3_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Button_Conditional_3_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 7);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275property("ngTemplateOutlet", ctx_r0.loadingIconTemplate())("ngTemplateOutletContext", ctx_r0.getLoadingIconTemplateContext());
      }
    }
    function Button_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Button_Conditional_3_Conditional_0_Template, 2, 1)(1, Button_Conditional_3_Conditional_1_Template, 1, 2, "ng-container");
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275conditional(!ctx_r0.loadingIconTemplate() ? 0 : 1);
      }
    }
    function Button_Conditional_4_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "span", 5);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275classMap(ctx_r0.cn(ctx_r0.cx("icon"), ctx_r0.$icon()));
        \u0275\u0275property("pBind", ctx_r0.ptm("icon"));
        \u0275\u0275attribute("data-p", ctx_r0.dataIconP());
      }
    }
    function Button_Conditional_4_Conditional_1_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Button_Conditional_4_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Button_Conditional_4_Conditional_1_ng_container_0_Template, 1, 0, "ng-container", 7);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext(2);
        \u0275\u0275property("ngTemplateOutlet", ctx_r0.iconTemplate())("ngTemplateOutletContext", ctx_r0.getIconTemplateContext());
      }
    }
    function Button_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Button_Conditional_4_Conditional_0_Template, 1, 4, "span", 2);
        \u0275\u0275conditionalCreate(1, Button_Conditional_4_Conditional_1_Template, 1, 2, "ng-container");
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275conditional(ctx_r0.$icon() && !ctx_r0.iconTemplate() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx_r0.icon() && ctx_r0.iconTemplate() ? 1 : -1);
      }
    }
    function Button_Conditional_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 5);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275classMap(ctx_r0.cx("label"));
        \u0275\u0275property("pBind", ctx_r0.ptm("label"));
        \u0275\u0275attribute("aria-hidden", ctx_r0.$icon() && !ctx_r0.$label())("data-p", ctx_r0.dataLabelP());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r0.$label());
      }
    }
    function Button_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "p-badge", 3);
      }
      if (rf & 2) {
        const ctx_r0 = \u0275\u0275nextContext();
        \u0275\u0275property("value", ctx_r0.$badge())("severity", ctx_r0.$badgeSeverity())("pt", ctx_r0.ptm("pcBadge"))("unstyled", ctx_r0.unstyled());
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: Button2,
      selectors: [["p-button"]],
      contentQueries: function Button_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx.contentTemplate, _c0, 4)(dirIndex, ctx.loadingIconTemplate, _c1, 4)(dirIndex, ctx.iconTemplate, _c2, 4);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(3);
        }
      },
      inputs: {
        hostName: [1, "hostName"],
        type: [1, "type"],
        badge: [1, "badge"],
        disabled: [1, "disabled"],
        raised: [1, "raised"],
        rounded: [1, "rounded"],
        text: [1, "text"],
        plain: [1, "plain"],
        outlined: [1, "outlined"],
        link: [1, "link"],
        tabindex: [1, "tabindex"],
        size: [1, "size"],
        variant: [1, "variant"],
        style: [1, "style"],
        styleClass: [1, "styleClass"],
        badgeSeverity: [1, "badgeSeverity"],
        ariaLabel: [1, "ariaLabel"],
        autofocus: [1, "autofocus"],
        iconPos: [1, "iconPos"],
        icon: [1, "icon"],
        label: [1, "label"],
        loading: [1, "loading"],
        loadingIcon: [1, "loadingIcon"],
        severity: [1, "severity"],
        buttonProps: [1, "buttonProps"],
        fluid: [1, "fluid"],
        iconOnly: [1, "iconOnly"]
      },
      outputs: {
        onClick: "onClick",
        onFocus: "onFocus",
        onBlur: "onBlur"
      },
      features: [\u0275\u0275ProvidersFeature([
        ButtonStyle,
        {
          provide: BUTTON_INSTANCE,
          useExisting: Button2
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Button2
        }
      ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c3,
      decls: 7,
      vars: 18,
      consts: [["pRipple", "", 3, "click", "focus", "blur", "disabled", "pAutoFocus", "pBind"], [4, "ngTemplateOutlet"], [3, "class", "pBind"], [3, "value", "severity", "pt", "unstyled"], ["data-p-icon", "spinner", 3, "class", "spin", "pBind"], [3, "pBind"], ["data-p-icon", "spinner", 3, "spin", "pBind"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]],
      template: function Button_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275elementStart(0, "button", 0);
          \u0275\u0275listener("click", function Button_Template_button_click_0_listener($event) {
            return ctx.onClick.emit($event);
          })("focus", function Button_Template_button_focus_0_listener($event) {
            return ctx.onFocus.emit($event);
          })("blur", function Button_Template_button_blur_0_listener($event) {
            return ctx.onBlur.emit($event);
          });
          \u0275\u0275projection(1);
          \u0275\u0275template(2, Button_ng_container_2_Template, 1, 0, "ng-container", 1);
          \u0275\u0275conditionalCreate(3, Button_Conditional_3_Template, 2, 1);
          \u0275\u0275conditionalCreate(4, Button_Conditional_4_Template, 2, 2);
          \u0275\u0275conditionalCreate(5, Button_Conditional_5_Template, 2, 6, "span", 2);
          \u0275\u0275conditionalCreate(6, Button_Conditional_6_Template, 1, 4, "p-badge", 3);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275styleMap(ctx.mergedStyle());
          \u0275\u0275classMap(ctx.cn(ctx.cx("root"), ctx.styleClass(), ctx.buttonProps()?.styleClass));
          \u0275\u0275property("disabled", ctx.$disabled())("pAutoFocus", ctx.$autofocus())("pBind", ctx.ptm("root"));
          \u0275\u0275attribute("type", ctx.$type())("aria-label", ctx.$ariaLabel())("tabindex", ctx.$tabindex())("data-p", ctx.dataP())("data-p-disabled", ctx.$disabled())("data-p-severity", ctx.$severity());
          \u0275\u0275advance(2);
          \u0275\u0275property("ngTemplateOutlet", ctx.contentTemplate());
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.$loading() ? 3 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(!ctx.$loading() ? 4 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showLabel() ? 5 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showBadge() ? 6 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, Ripple, AutoFocus, Spinner, BadgeModule, Badge, Bind],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Button, [{
    type: Component,
    args: [{
      selector: "p-button",
      standalone: true,
      imports: [
        NgTemplateOutlet,
        Ripple,
        AutoFocus,
        Spinner,
        BadgeModule,
        Bind
      ],
      template: `
        <button
            [attr.type]="$type()"
            [attr.aria-label]="$ariaLabel()"
            [style]="mergedStyle()"
            [disabled]="$disabled()"
            [class]="cn(cx('root'), styleClass(), buttonProps()?.styleClass)"
            (click)="onClick.emit($event)"
            (focus)="onFocus.emit($event)"
            (blur)="onBlur.emit($event)"
            pRipple
            [attr.tabindex]="$tabindex()"
            [pAutoFocus]="$autofocus()"
            [pBind]="ptm('root')"
            [attr.data-p]="dataP()"
            [attr.data-p-disabled]="$disabled()"
            [attr.data-p-severity]="$severity()"
        >
            <ng-content />
            <ng-container *ngTemplateOutlet="contentTemplate()" />
            @if ($loading()) {
                @if (!loadingIconTemplate()) {
                    @if ($loadingIcon()) {
                        <span [class]="cn(cx('loadingIcon'), 'pi-spin', $loadingIcon())" [pBind]="ptm('loadingIcon')" [attr.aria-hidden]="true"></span>
                    } @else {
                        <svg data-p-icon="spinner" [class]="cn(cx('loadingIcon'), cx('spinnerIcon'))" [spin]="true" [pBind]="ptm('loadingIcon')" [attr.aria-hidden]="true" />
                    }
                } @else {
                    <ng-container *ngTemplateOutlet="loadingIconTemplate(); context: getLoadingIconTemplateContext()" />
                }
            }
            @if (!$loading()) {
                @if ($icon() && !iconTemplate()) {
                    <span [class]="cn(cx('icon'), $icon())" [pBind]="ptm('icon')" [attr.data-p]="dataIconP()"></span>
                }
                @if (!icon() && iconTemplate()) {
                    <ng-container *ngTemplateOutlet="iconTemplate(); context: getIconTemplateContext()" />
                }
            }
            @if (showLabel()) {
                <span [class]="cx('label')" [attr.aria-hidden]="$icon() && !$label()" [pBind]="ptm('label')" [attr.data-p]="dataLabelP()">{{ $label() }}</span>
            }
            @if (showBadge()) {
                <p-badge [value]="$badge()" [severity]="$badgeSeverity()" [pt]="ptm('pcBadge')" [unstyled]="unstyled()" />
            }
        </button>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [
        ButtonStyle,
        {
          provide: BUTTON_INSTANCE,
          useExisting: Button
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Button
        }
      ],
      hostDirectives: [Bind]
    }]
  }], null, {
    hostName: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hostName",
        required: false
      }]
    }],
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "type",
        required: false
      }]
    }],
    badge: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "badge",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    raised: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "raised",
        required: false
      }]
    }],
    rounded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rounded",
        required: false
      }]
    }],
    text: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "text",
        required: false
      }]
    }],
    plain: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "plain",
        required: false
      }]
    }],
    outlined: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "outlined",
        required: false
      }]
    }],
    link: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "link",
        required: false
      }]
    }],
    tabindex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabindex",
        required: false
      }]
    }],
    size: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "size",
        required: false
      }]
    }],
    variant: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "variant",
        required: false
      }]
    }],
    style: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "style",
        required: false
      }]
    }],
    styleClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "styleClass",
        required: false
      }]
    }],
    badgeSeverity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "badgeSeverity",
        required: false
      }]
    }],
    ariaLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaLabel",
        required: false
      }]
    }],
    autofocus: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "autofocus",
        required: false
      }]
    }],
    iconPos: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "iconPos",
        required: false
      }]
    }],
    icon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "icon",
        required: false
      }]
    }],
    label: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "label",
        required: false
      }]
    }],
    loading: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loading",
        required: false
      }]
    }],
    loadingIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loadingIcon",
        required: false
      }]
    }],
    severity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "severity",
        required: false
      }]
    }],
    buttonProps: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "buttonProps",
        required: false
      }]
    }],
    fluid: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "fluid",
        required: false
      }]
    }],
    iconOnly: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "iconOnly",
        required: false
      }]
    }],
    onClick: [{
      type: Output,
      args: ["onClick"]
    }],
    onFocus: [{
      type: Output,
      args: ["onFocus"]
    }],
    onBlur: [{
      type: Output,
      args: ["onBlur"]
    }],
    contentTemplate: [{
      type: ContentChild,
      args: ["content", {
        descendants: false,
        isSignal: true
      }]
    }],
    loadingIconTemplate: [{
      type: ContentChild,
      args: ["loadingicon", {
        descendants: false,
        isSignal: true
      }]
    }],
    iconTemplate: [{
      type: ContentChild,
      args: ["icon", {
        descendants: false,
        isSignal: true
      }]
    }]
  });
})();
var BUTTON_ICON_INSTANCE = new InjectionToken("BUTTON_ICON_INSTANCE");
var ButtonIcon = class ButtonIcon2 extends BaseComponent {
  componentName = "ButtonIcon";
  pButtonIconPT = input(...ngDevMode ? [void 0, { debugName: "pButtonIconPT" }] : (
    /* istanbul ignore next */
    []
  ));
  pButtonUnstyled = input(...ngDevMode ? [void 0, { debugName: "pButtonUnstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  $pcButtonIcon = inject(BUTTON_ICON_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  constructor() {
    super();
    effect(() => {
      const pt = this.pButtonIconPT();
      if (pt) this.directivePT.set(pt);
    });
    effect(() => {
      if (this.pButtonUnstyled()) this.directiveUnstyled.set(this.pButtonUnstyled());
    });
  }
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
  }
  static \u0275fac = function ButtonIcon_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ButtonIcon2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: ButtonIcon2,
    selectors: [["", "pButtonIcon", ""]],
    hostVars: 2,
    hostBindings: function ButtonIcon_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classMap(ctx.$unstyled() ? void 0 : ctx.pcn("p-button-icon"));
      }
    },
    inputs: {
      pButtonIconPT: [1, "pButtonIconPT"],
      pButtonUnstyled: [1, "pButtonUnstyled"]
    },
    features: [\u0275\u0275ProvidersFeature([
      ButtonStyle,
      {
        provide: BUTTON_ICON_INSTANCE,
        useExisting: ButtonIcon2
      },
      {
        provide: PARENT_INSTANCE,
        useExisting: ButtonIcon2
      }
    ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonIcon, [{
    type: Directive,
    args: [{
      selector: "[pButtonIcon]",
      providers: [
        ButtonStyle,
        {
          provide: BUTTON_ICON_INSTANCE,
          useExisting: ButtonIcon
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: ButtonIcon
        }
      ],
      standalone: true,
      host: { "[class]": "$unstyled() ? undefined : pcn('p-button-icon')" },
      hostDirectives: [Bind]
    }]
  }], () => [], {
    pButtonIconPT: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonIconPT",
        required: false
      }]
    }],
    pButtonUnstyled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonUnstyled",
        required: false
      }]
    }]
  });
})();
var BUTTON_LABEL_INSTANCE = new InjectionToken("BUTTON_LABEL_INSTANCE");
var ButtonLabel = class ButtonLabel2 extends BaseComponent {
  componentName = "ButtonLabel";
  pButtonLabelPT = input(...ngDevMode ? [void 0, { debugName: "pButtonLabelPT" }] : (
    /* istanbul ignore next */
    []
  ));
  pButtonLabelUnstyled = input(...ngDevMode ? [void 0, { debugName: "pButtonLabelUnstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  $pcButtonLabel = inject(BUTTON_LABEL_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  constructor() {
    super();
    effect(() => {
      const pt = this.pButtonLabelPT();
      if (pt) this.directivePT.set(pt);
    });
    effect(() => {
      if (this.pButtonLabelUnstyled()) this.directiveUnstyled.set(this.pButtonLabelUnstyled());
    });
  }
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
  }
  static \u0275fac = function ButtonLabel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ButtonLabel2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: ButtonLabel2,
    selectors: [["", "pButtonLabel", ""]],
    hostVars: 2,
    hostBindings: function ButtonLabel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classMap(ctx.$unstyled() ? void 0 : ctx.pcn("p-button-label"));
      }
    },
    inputs: {
      pButtonLabelPT: [1, "pButtonLabelPT"],
      pButtonLabelUnstyled: [1, "pButtonLabelUnstyled"]
    },
    features: [\u0275\u0275ProvidersFeature([
      ButtonStyle,
      {
        provide: BUTTON_LABEL_INSTANCE,
        useExisting: ButtonLabel2
      },
      {
        provide: PARENT_INSTANCE,
        useExisting: ButtonLabel2
      }
    ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonLabel, [{
    type: Directive,
    args: [{
      selector: "[pButtonLabel]",
      providers: [
        ButtonStyle,
        {
          provide: BUTTON_LABEL_INSTANCE,
          useExisting: ButtonLabel
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: ButtonLabel
        }
      ],
      standalone: true,
      host: { "[class]": "$unstyled() ? undefined : pcn('p-button-label')" },
      hostDirectives: [Bind]
    }]
  }], () => [], {
    pButtonLabelPT: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonLabelPT",
        required: false
      }]
    }],
    pButtonLabelUnstyled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonLabelUnstyled",
        required: false
      }]
    }]
  });
})();
var BUTTON_DIRECTIVE_INSTANCE = new InjectionToken("BUTTON_DIRECTIVE_INSTANCE");
var ButtonDirective = class ButtonDirective2 extends BaseComponent {
  componentName = "Button";
  pButton = input(void 0, ...ngDevMode ? [{ debugName: "pButton" }] : (
    /* istanbul ignore next */
    []
  ));
  pButtonPT = input(...ngDevMode ? [void 0, { debugName: "pButtonPT" }] : (
    /* istanbul ignore next */
    []
  ));
  pButtonUnstyled = input(...ngDevMode ? [void 0, { debugName: "pButtonUnstyled" }] : (
    /* istanbul ignore next */
    []
  ));
  hostName = input("", ...ngDevMode ? [{ debugName: "hostName" }] : (
    /* istanbul ignore next */
    []
  ));
  text = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "text" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  plain = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "plain" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  raised = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "raised" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  size = input(...ngDevMode ? [void 0, { debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  outlined = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "outlined" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  link = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "link" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  rounded = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "rounded" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  fluid = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "fluid" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  variant = input(...ngDevMode ? [void 0, { debugName: "variant" }] : (
    /* istanbul ignore next */
    []
  ));
  iconOnly = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "iconOnly" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  loading = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "loading" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  severity = input(...ngDevMode ? [void 0, { debugName: "severity" }] : (
    /* istanbul ignore next */
    []
  ));
  $pcButtonDirective = inject(BUTTON_DIRECTIVE_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  pcFluid = inject(Fluid, {
    optional: true,
    host: true,
    skipSelf: true
  });
  _componentStyle = inject(ButtonStyle);
  iconSignal = contentChild(ButtonIcon, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "iconSignal" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  labelSignal = contentChild(ButtonLabel, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "labelSignal" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  isIconOnly = computed(() => !!(!this.labelSignal() && this.iconSignal()), ...ngDevMode ? [{ debugName: "isIconOnly" }] : (
    /* istanbul ignore next */
    []
  ));
  styleClass = computed(() => {
    if (this.$unstyled()) return "";
    const v4 = this.pButton();
    const o3 = typeof v4 === "object" && v4 !== null ? v4 : {};
    const stringSeverity = typeof v4 === "string" && v4 !== "" ? v4 : void 0;
    const severity = o3.severity ?? stringSeverity ?? this.severity();
    const size = o3.size ?? this.size();
    const variant = o3.variant ?? this.variant();
    const base = this.pcn("p-button", "p-component", {
      "p-button-icon-only": this.iconOnly() || o3.iconOnly || this.isIconOnly(),
      "p-button-loading": this.loading(),
      "p-disabled": this.loading(),
      "p-button-text": this.text() || variant === "text" || o3.text,
      "p-button-outlined": this.outlined() || variant === "outlined" || o3.outlined,
      "p-button-link": this.link() || variant === "link" || o3.link,
      "p-button-plain": this.plain() || o3.plain,
      "p-button-raised": this.raised() || o3.raised,
      "p-button-rounded": this.rounded() || o3.rounded,
      "p-button-sm": size === "small",
      "p-button-lg": size === "large",
      "p-button-fluid": this.fluid() ?? o3.fluid ?? !!this.pcFluid,
      [`p-button-${severity}`]: !!severity
    });
    return o3.styleClass ? `${base} ${o3.styleClass}` : base;
  }, ...ngDevMode ? [{ debugName: "styleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  hostStyle = computed(() => {
    const v4 = this.pButton();
    return (typeof v4 === "object" && v4 !== null ? v4 : {}).style ?? null;
  }, ...ngDevMode ? [{ debugName: "hostStyle" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    super();
    effect(() => {
      const pt = this.pButtonPT();
      if (pt) this.directivePT.set(pt);
    });
    effect(() => {
      const unstyled = this.pButtonUnstyled();
      if (unstyled !== void 0) this.directiveUnstyled.set(unstyled);
    });
  }
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("root"));
  }
  static \u0275fac = function ButtonDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ButtonDirective2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: ButtonDirective2,
    selectors: [["", "pButton", ""]],
    contentQueries: function ButtonDirective_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx.iconSignal, ButtonIcon, 4)(dirIndex, ctx.labelSignal, ButtonLabel, 4);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    },
    hostVars: 4,
    hostBindings: function ButtonDirective_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275styleMap(ctx.hostStyle());
        \u0275\u0275classMap(ctx.styleClass());
      }
    },
    inputs: {
      pButton: [1, "pButton"],
      pButtonPT: [1, "pButtonPT"],
      pButtonUnstyled: [1, "pButtonUnstyled"],
      hostName: [1, "hostName"],
      text: [1, "text"],
      plain: [1, "plain"],
      raised: [1, "raised"],
      size: [1, "size"],
      outlined: [1, "outlined"],
      link: [1, "link"],
      rounded: [1, "rounded"],
      fluid: [1, "fluid"],
      variant: [1, "variant"],
      iconOnly: [1, "iconOnly"],
      loading: [1, "loading"],
      severity: [1, "severity"]
    },
    features: [\u0275\u0275ProvidersFeature([
      ButtonStyle,
      {
        provide: BUTTON_DIRECTIVE_INSTANCE,
        useExisting: ButtonDirective2
      },
      {
        provide: PARENT_INSTANCE,
        useExisting: ButtonDirective2
      }
    ]), \u0275\u0275HostDirectivesFeature([Bind, Ripple]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonDirective, [{
    type: Directive,
    args: [{
      selector: "[pButton]",
      standalone: true,
      providers: [
        ButtonStyle,
        {
          provide: BUTTON_DIRECTIVE_INSTANCE,
          useExisting: ButtonDirective
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: ButtonDirective
        }
      ],
      host: {
        "[class]": "styleClass()",
        "[style]": "hostStyle()"
      },
      hostDirectives: [Bind, Ripple]
    }]
  }], () => [], {
    pButton: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButton",
        required: false
      }]
    }],
    pButtonPT: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonPT",
        required: false
      }]
    }],
    pButtonUnstyled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pButtonUnstyled",
        required: false
      }]
    }],
    hostName: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hostName",
        required: false
      }]
    }],
    text: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "text",
        required: false
      }]
    }],
    plain: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "plain",
        required: false
      }]
    }],
    raised: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "raised",
        required: false
      }]
    }],
    size: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "size",
        required: false
      }]
    }],
    outlined: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "outlined",
        required: false
      }]
    }],
    link: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "link",
        required: false
      }]
    }],
    rounded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rounded",
        required: false
      }]
    }],
    fluid: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "fluid",
        required: false
      }]
    }],
    variant: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "variant",
        required: false
      }]
    }],
    iconOnly: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "iconOnly",
        required: false
      }]
    }],
    loading: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loading",
        required: false
      }]
    }],
    severity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "severity",
        required: false
      }]
    }],
    iconSignal: [{
      type: ContentChild,
      args: [forwardRef(() => ButtonIcon), {
        descendants: false,
        isSignal: true
      }]
    }],
    labelSignal: [{
      type: ContentChild,
      args: [forwardRef(() => ButtonLabel), {
        descendants: false,
        isSignal: true
      }]
    }]
  });
})();
var ButtonModule = class ButtonModule2 {
  static \u0275fac = function ButtonModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ButtonModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: ButtonModule2,
    imports: [ButtonDirective, Button, ButtonLabel, ButtonIcon],
    exports: [ButtonDirective, Button, ButtonLabel, ButtonIcon]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Button]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonModule, [{
    type: NgModule,
    args: [{
      imports: [
        ButtonDirective,
        Button,
        ButtonLabel,
        ButtonIcon
      ],
      exports: [
        ButtonDirective,
        Button,
        ButtonLabel,
        ButtonIcon
      ]
    }]
  }], null, null);
})();

// node_modules/primeng/fesm2022/primeng-focustrap.mjs
var FocusTrap = class FocusTrap2 extends BaseComponent {
  pFocusTrapDisabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "pFocusTrapDisabled" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  firstHiddenFocusableElement;
  lastHiddenFocusableElement;
  constructor() {
    super();
    effect(() => {
      const disabled = this.pFocusTrapDisabled();
      if (isPlatformBrowser(this.platformId)) {
        if (disabled) this.removeHiddenFocusableElements();
        else if (!this.firstHiddenFocusableElement && !this.lastHiddenFocusableElement) this.createHiddenFocusableElements();
      }
    });
  }
  onInit() {
    if (isPlatformBrowser(this.platformId) && !this.pFocusTrapDisabled()) {
      if (!this.firstHiddenFocusableElement && !this.lastHiddenFocusableElement) this.createHiddenFocusableElements();
    }
  }
  removeHiddenFocusableElements() {
    if (this.firstHiddenFocusableElement && this.firstHiddenFocusableElement.parentNode) this.firstHiddenFocusableElement.parentNode.removeChild(this.firstHiddenFocusableElement);
    if (this.lastHiddenFocusableElement && this.lastHiddenFocusableElement.parentNode) this.lastHiddenFocusableElement.parentNode.removeChild(this.lastHiddenFocusableElement);
    this.firstHiddenFocusableElement = null;
    this.lastHiddenFocusableElement = null;
  }
  getComputedSelector(selector) {
    return this.psel(`:not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])${selector ?? ""}`);
  }
  createHiddenFocusableElements() {
    const tabindex = "0";
    const createFocusableElement = (onFocus) => Z2("span", {
      class: this.pcn("p-hidden-accessible p-hidden-focusable"),
      tabindex,
      role: "presentation",
      "aria-hidden": true,
      "data-p-hidden-accessible": true,
      "data-p-hidden-focusable": true,
      onFocus: onFocus?.bind(this)
    });
    this.firstHiddenFocusableElement = createFocusableElement(this.onFirstHiddenElementFocus);
    this.lastHiddenFocusableElement = createFocusableElement(this.onLastHiddenElementFocus);
    this.firstHiddenFocusableElement.setAttribute("data-pc-section", "firstfocusableelement");
    this.lastHiddenFocusableElement.setAttribute("data-pc-section", "lastfocusableelement");
    this.el.nativeElement.prepend(this.firstHiddenFocusableElement);
    this.el.nativeElement.append(this.lastHiddenFocusableElement);
  }
  onFirstHiddenElementFocus(event) {
    const { currentTarget, relatedTarget } = event;
    const focusableElement = relatedTarget === this.lastHiddenFocusableElement || !this.el.nativeElement?.contains(relatedTarget) ? Bt(currentTarget.parentElement, this.psel(":not(.p-hidden-focusable)")) : this.lastHiddenFocusableElement;
    Wt(focusableElement);
  }
  onLastHiddenElementFocus(event) {
    const { currentTarget, relatedTarget } = event;
    const focusableElement = relatedTarget === this.firstHiddenFocusableElement || !this.el.nativeElement?.contains(relatedTarget) ? Vt(currentTarget.parentElement, this.psel(":not(.p-hidden-focusable)")) : this.firstHiddenFocusableElement;
    Wt(focusableElement);
  }
  static \u0275fac = function FocusTrap_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || FocusTrap2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: FocusTrap2,
    selectors: [["", "pFocusTrap", ""]],
    inputs: {
      pFocusTrapDisabled: [1, "pFocusTrapDisabled"]
    },
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FocusTrap, [{
    type: Directive,
    args: [{
      selector: "[pFocusTrap]",
      standalone: true
    }]
  }], () => [], { pFocusTrapDisabled: [{
    type: Input,
    args: [{
      isSignal: true,
      alias: "pFocusTrapDisabled",
      required: false
    }]
  }] });
})();
var FocusTrapModule = class FocusTrapModule2 {
  static \u0275fac = function FocusTrapModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || FocusTrapModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: FocusTrapModule2,
    imports: [FocusTrap],
    exports: [FocusTrap]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FocusTrapModule, [{
    type: NgModule,
    args: [{
      imports: [FocusTrap],
      exports: [FocusTrap]
    }]
  }], null, null);
})();

// node_modules/@primeuix/motion/dist/index.mjs
var J3 = Object.defineProperty;
var N4 = Object.getOwnPropertySymbols;
var K5 = Object.prototype.hasOwnProperty;
var Q3 = Object.prototype.propertyIsEnumerable;
var S3 = (t3, o3, e5) => o3 in t3 ? J3(t3, o3, { enumerable: true, configurable: true, writable: true, value: e5 }) : t3[o3] = e5;
var x7 = (t3, o3) => {
  for (var e5 in o3 || (o3 = {})) K5.call(o3, e5) && S3(t3, e5, o3[e5]);
  if (N4) for (var e5 of N4(o3)) Q3.call(o3, e5) && S3(t3, e5, o3[e5]);
  return t3;
};
var k3 = (t3, o3, e5) => new Promise((i4, u3) => {
  var a6 = (s4) => {
    try {
      h3(e5.next(s4));
    } catch (f3) {
      u3(f3);
    }
  }, M4 = (s4) => {
    try {
      h3(e5.throw(s4));
    } catch (f3) {
      u3(f3);
    }
  }, h3 = (s4) => s4.done ? i4(s4.value) : Promise.resolve(s4.value).then(a6, M4);
  h3((e5 = e5.apply(t3, o3)).next());
});
var p4 = "animation";
var E4 = "transition";
var Z5 = ["data-enter-phase", "data-enter-from", "data-enter-to", "data-enter-active", "data-leave-phase", "data-leave-from", "data-leave-to", "data-leave-active"];
function j3(t3) {
  return t3 ? t3.disabled || !!(t3.safe && le()) : false;
}
function V3(t3, o3) {
  return t3 ? x7(x7({}, t3), Object.entries(o3).reduce((e5, [i4, u3]) => {
    var a6;
    return e5[i4] = (a6 = t3[i4]) != null ? a6 : u3, e5;
  }, {})) : x7({}, o3);
}
function _4(t3) {
  let { name: o3, enterClass: e5, leaveClass: i4 } = t3 || {};
  return { enter: { from: (e5 == null ? void 0 : e5.from) || `${o3}-enter-from`, to: (e5 == null ? void 0 : e5.to) || `${o3}-enter-to`, active: (e5 == null ? void 0 : e5.active) || `${o3}-enter-active` }, leave: { from: (i4 == null ? void 0 : i4.from) || `${o3}-leave-from`, to: (i4 == null ? void 0 : i4.to) || `${o3}-leave-to`, active: (i4 == null ? void 0 : i4.active) || `${o3}-leave-active` } };
}
function C7(t3) {
  return { enter: { onBefore: t3 == null ? void 0 : t3.onBeforeEnter, onStart: t3 == null ? void 0 : t3.onEnter, onAfter: t3 == null ? void 0 : t3.onAfterEnter, onCancelled: t3 == null ? void 0 : t3.onEnterCancelled }, leave: { onBefore: t3 == null ? void 0 : t3.onBeforeLeave, onStart: t3 == null ? void 0 : t3.onLeave, onAfter: t3 == null ? void 0 : t3.onAfterLeave, onCancelled: t3 == null ? void 0 : t3.onLeaveCancelled } };
}
function R4(t3, o3) {
  let e5 = window.getComputedStyle(t3), i4 = (d5) => {
    let l5 = e5[`${d5}Duration`].split(", ").map(se), m4 = e5[`${d5}Delay`].split(", ").map(se);
    return m4.length < l5.length && m4.length > 0 && (m4 = l5.map((v4, b5) => m4[b5 % m4.length])), [m4, l5];
  }, [u3, a6] = i4(E4), [M4, h3] = i4(p4), s4 = Math.max(...a6.map((d5, l5) => d5 + u3[l5])), f3 = Math.max(...h3.map((d5, l5) => d5 + M4[l5])), r3, n4 = 0, c6 = 0;
  return o3 === E4 ? s4 > 0 && (r3 = E4, n4 = s4, c6 = a6.length) : o3 === p4 ? f3 > 0 && (r3 = p4, n4 = f3, c6 = h3.length) : (n4 = Math.max(s4, f3), r3 = n4 > 0 ? s4 > f3 ? E4 : p4 : void 0, c6 = r3 ? r3 === E4 ? a6.length : h3.length : 0), { type: r3, timeout: n4, count: c6 };
}
function q3(t3, o3) {
  return typeof t3 == "number" ? t3 : t3 != null && typeof t3 == "object" && t3[o3] != null ? t3[o3] : null;
}
function W4(t3, o3) {
  return t3 ? `--${t3}-${o3}` : `--${o3}`;
}
function g3(t3, o3, e5) {
  let { autoHeight: i4, autoWidth: u3, cssVarPrefix: a6 } = o3, M4 = typeof e5 == "object";
  i4 && xe(t3, W4(a6, "height"), M4 ? e5.height : e5), u3 && xe(t3, W4(a6, "width"), M4 ? e5.width : e5);
}
function P5(t3, o3) {
  if (!o3.autoHeight && !o3.autoWidth) return;
  let e5 = t3.scrollHeight, i4 = t3.scrollWidth;
  if (!e5 || !i4) {
    let u3 = v(t3);
    e5 || (e5 = u3.height), i4 || (i4 = u3.width);
  }
  g3(t3, o3, { height: e5 + "px", width: i4 + "px" });
}
function z3(t3, o3) {
  t3.setAttribute(`data-${o3}-phase`, "");
}
function O5(t3, o3, e5) {
  t3.removeAttribute("data-enter-from"), t3.removeAttribute("data-enter-to"), t3.removeAttribute("data-leave-from"), t3.removeAttribute("data-leave-to"), t3.setAttribute(`data-${o3}-${e5}`, ""), t3.setAttribute(`data-${o3}-active`, "");
}
function T3(t3) {
  t3.removeAttribute("data-enter-phase"), t3.removeAttribute("data-leave-phase");
}
function B3(t3) {
  Z5.forEach((o3) => t3.removeAttribute(o3));
}
var tt = Object.freeze({ name: "p", safe: true, disabled: false, enter: true, leave: true, autoHeight: true, autoWidth: true, cssVarPrefix: "" });
function dt(t3, o3) {
  if (!t3) throw new Error("Element is required.");
  let e5 = {}, i4 = false, u3 = {}, a6 = null, M4 = {}, h3 = (r3) => {
    for (let n4 of Object.keys(e5)) delete e5[n4];
    if (Object.assign(e5, V3(r3, tt)), !e5.enter && !e5.leave) throw new Error("Enter or leave must be true.");
    M4 = C7(e5), i4 = j3(e5), u3 = _4(e5), a6 = null;
  }, s4 = (r3) => k3(null, null, function* () {
    a6 == null || a6();
    let n4 = t3, { onBefore: c6, onStart: d5, onAfter: l5, onCancelled: m4 } = M4[r3] || {}, v4 = { element: t3 };
    if (z3(n4, r3), i4) {
      c6 == null || c6(v4), d5 == null || d5(v4), l5 == null || l5(v4), T3(n4), g3(n4, e5, r3 === "enter" ? "auto" : "0px");
      return;
    }
    let { from: b5, active: A5, to: H4 } = u3[r3] || {};
    return c6 == null || c6(v4), r3 === "enter" ? g3(n4, e5, "0px") : r3 === "leave" && P5(n4, e5), M(n4, b5), M(n4, A5), O5(n4, r3, "from"), n4.offsetHeight, r3 === "enter" ? P5(n4, e5) : r3 === "leave" && g3(n4, e5, "0px"), W(n4, b5), M(n4, H4), O5(n4, r3, "to"), d5 == null || d5(v4), new Promise((D4) => {
      let U3 = q3(e5.duration, r3), w4 = () => {
        W(n4, [H4, A5]), a6 = null, B3(n4), T3(n4);
      }, G3 = () => {
        w4(), l5 == null || l5(v4), D4(), r3 === "enter" ? g3(n4, e5, "auto") : r3 === "leave" && g3(n4, e5, "0px");
      }, L4 = () => {
      };
      a6 = () => {
        L4(), w4(), m4 == null || m4(v4), D4();
      }, L4 = ot2(n4, e5.type, U3, G3);
    });
  });
  h3(o3), g3(t3, e5, "0px");
  let f3 = { enter: () => e5.enter ? s4("enter") : Promise.resolve(), leave: () => e5.leave ? s4("leave") : Promise.resolve(), cancel: () => {
    a6 == null || a6(), a6 = null;
  }, update: (r3, n4) => {
    if (!r3) throw new Error("Element is required.");
    t3 = r3, f3.cancel(), n4 && h3(n4);
  } };
  return e5.appear && f3.enter(), f3;
}
var et = 0;
function ot2(t3, o3, e5, i4) {
  let u3 = t3._motionEndId = ++et, a6 = () => {
    u3 === t3._motionEndId && i4();
  };
  if (e5 != null) {
    let m4 = setTimeout(a6, e5);
    return () => clearTimeout(m4);
  }
  let { type: M4, timeout: h3, count: s4 } = R4(t3, o3);
  if (!M4) return i4(), () => {
  };
  let f3 = M4 + "end", r3 = 0, n4 = () => {
    t3.removeEventListener(f3, d5, true), clearTimeout(l5);
  }, c6 = () => {
    n4(), a6();
  }, d5 = (m4) => {
    m4.target === t3 && ++r3 >= s4 && c6();
  };
  t3.addEventListener(f3, d5, { capture: true });
  let l5 = setTimeout(() => {
    r3 < s4 && c6();
  }, h3 + 1);
  return n4;
}

// node_modules/primeng/fesm2022/primeng-motion.mjs
var originalStyles = /* @__PURE__ */ new WeakMap();
function applyHiddenStyles(element, strategy) {
  if (!element) return;
  if (!originalStyles.has(element)) originalStyles.set(element, {
    display: element.style.display,
    visibility: element.style.visibility,
    maxHeight: element.style.maxHeight
  });
  switch (strategy) {
    case "display":
      element.style.display = "none";
      break;
    case "visibility":
      element.style.visibility = "hidden";
      element.style.maxHeight = "0";
  }
}
function resetStyles(element, strategy) {
  if (!element) return;
  const original = originalStyles.get(element) ?? element.style;
  switch (strategy) {
    case "display":
      element.style.display = original?.display || "";
      break;
    case "visibility":
      element.style.visibility = original?.visibility || "";
      element.style.maxHeight = original?.maxHeight || "";
  }
  originalStyles.delete(element);
}
var style7 = `
    .p-motion {
        display: block;
    }
`;
var classes5 = { root: "p-motion" };
var MotionStyle = class MotionStyle2 extends BaseStyle {
  name = "motion";
  style = style7;
  classes = classes5;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MotionStyle_BaseFactory = void 0;
    return function MotionStyle_Factory(__ngFactoryType__) {
      return (\u0275MotionStyle_BaseFactory || (\u0275MotionStyle_BaseFactory = \u0275\u0275getInheritedFactory(MotionStyle2)))(__ngFactoryType__ || MotionStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: MotionStyle2,
    factory: MotionStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MotionStyle, [{ type: Injectable }], null, null);
})();
var MotionClasses;
(function(MotionClasses2) {
  MotionClasses2["root"] = "p-motion";
})(MotionClasses || (MotionClasses = {}));
var MOTION_INSTANCE = new InjectionToken("MOTION_INSTANCE");
var Motion = class Motion2 extends BaseComponent {
  $pcMotion = inject(MOTION_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  _componentStyle = inject(MotionStyle);
  visible = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "visible" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: (value) => value ?? false
  }));
  mountOnEnter = input(true, ...ngDevMode ? [{ debugName: "mountOnEnter" }] : (
    /* istanbul ignore next */
    []
  ));
  unmountOnLeave = input(true, ...ngDevMode ? [{ debugName: "unmountOnLeave" }] : (
    /* istanbul ignore next */
    []
  ));
  name = input(void 0, ...ngDevMode ? [{ debugName: "name" }] : (
    /* istanbul ignore next */
    []
  ));
  type = input(void 0, ...ngDevMode ? [{ debugName: "type" }] : (
    /* istanbul ignore next */
    []
  ));
  safe = input(void 0, ...ngDevMode ? [{ debugName: "safe" }] : (
    /* istanbul ignore next */
    []
  ));
  disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : (
    /* istanbul ignore next */
    []
  ));
  appear = input(false, ...ngDevMode ? [{ debugName: "appear" }] : (
    /* istanbul ignore next */
    []
  ));
  enter = input(true, ...ngDevMode ? [{ debugName: "enter" }] : (
    /* istanbul ignore next */
    []
  ));
  leave = input(true, ...ngDevMode ? [{ debugName: "leave" }] : (
    /* istanbul ignore next */
    []
  ));
  duration = input(void 0, ...ngDevMode ? [{ debugName: "duration" }] : (
    /* istanbul ignore next */
    []
  ));
  hideStrategy = input("display", ...ngDevMode ? [{ debugName: "hideStrategy" }] : (
    /* istanbul ignore next */
    []
  ));
  enterFromClass = input(void 0, ...ngDevMode ? [{ debugName: "enterFromClass" }] : (
    /* istanbul ignore next */
    []
  ));
  enterToClass = input(void 0, ...ngDevMode ? [{ debugName: "enterToClass" }] : (
    /* istanbul ignore next */
    []
  ));
  enterActiveClass = input(void 0, ...ngDevMode ? [{ debugName: "enterActiveClass" }] : (
    /* istanbul ignore next */
    []
  ));
  leaveFromClass = input(void 0, ...ngDevMode ? [{ debugName: "leaveFromClass" }] : (
    /* istanbul ignore next */
    []
  ));
  leaveToClass = input(void 0, ...ngDevMode ? [{ debugName: "leaveToClass" }] : (
    /* istanbul ignore next */
    []
  ));
  leaveActiveClass = input(void 0, ...ngDevMode ? [{ debugName: "leaveActiveClass" }] : (
    /* istanbul ignore next */
    []
  ));
  options = input({}, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: (value) => value ?? {}
  }));
  onBeforeEnter = output();
  onEnter = output();
  onAfterEnter = output();
  onEnterCancelled = output();
  onBeforeLeave = output();
  onLeave = output();
  onAfterLeave = output();
  onLeaveCancelled = output();
  motionOptions = computed(() => {
    const options = this.options();
    return {
      name: options.name ?? this.name(),
      type: options.type ?? this.type(),
      safe: options.safe ?? this.safe(),
      disabled: options.disabled ?? this.disabled(),
      appear: false,
      enter: options.enter ?? this.enter(),
      leave: options.leave ?? this.leave(),
      duration: options.duration ?? this.duration(),
      enterClass: {
        from: options.enterClass?.from ?? (!options.name ? this.enterFromClass() : void 0),
        to: options.enterClass?.to ?? (!options.name ? this.enterToClass() : void 0),
        active: options.enterClass?.active ?? (!options.name ? this.enterActiveClass() : void 0)
      },
      leaveClass: {
        from: options.leaveClass?.from ?? (!options.name ? this.leaveFromClass() : void 0),
        to: options.leaveClass?.to ?? (!options.name ? this.leaveToClass() : void 0),
        active: options.leaveClass?.active ?? (!options.name ? this.leaveActiveClass() : void 0)
      },
      onBeforeEnter: options.onBeforeEnter ?? this.handleBeforeEnter,
      onEnter: options.onEnter ?? this.handleEnter,
      onAfterEnter: options.onAfterEnter ?? this.handleAfterEnter,
      onEnterCancelled: options.onEnterCancelled ?? this.handleEnterCancelled,
      onBeforeLeave: options.onBeforeLeave ?? this.handleBeforeLeave,
      onLeave: options.onLeave ?? this.handleLeave,
      onAfterLeave: options.onAfterLeave ?? this.handleAfterLeave,
      onLeaveCancelled: options.onLeaveCancelled ?? this.handleLeaveCancelled
    };
  }, ...ngDevMode ? [{ debugName: "motionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  motion;
  isInitialMount = true;
  cancelled = false;
  destroyed = false;
  rendered = signal(false, ...ngDevMode ? [{ debugName: "rendered" }] : (
    /* istanbul ignore next */
    []
  ));
  handleBeforeEnter = (event) => !this.destroyed && this.onBeforeEnter.emit(event);
  handleEnter = (event) => !this.destroyed && this.onEnter.emit(event);
  handleAfterEnter = (event) => !this.destroyed && this.onAfterEnter.emit(event);
  handleEnterCancelled = (event) => !this.destroyed && this.onEnterCancelled.emit(event);
  handleBeforeLeave = (event) => !this.destroyed && this.onBeforeLeave.emit(event);
  handleLeave = (event) => !this.destroyed && this.onLeave.emit(event);
  handleAfterLeave = (event) => !this.destroyed && this.onAfterLeave.emit(event);
  handleLeaveCancelled = (event) => !this.destroyed && this.onLeaveCancelled.emit(event);
  constructor() {
    super();
    effect(() => {
      const hideStrategy = this.hideStrategy();
      if (this.isInitialMount) {
        applyHiddenStyles(this.$el, hideStrategy);
        this.rendered.set(this.visible() && this.mountOnEnter() || !this.mountOnEnter());
      } else if (this.visible() && !this.rendered()) {
        applyHiddenStyles(this.$el, hideStrategy);
        this.rendered.set(true);
      }
    });
    effect(() => {
      if (!this.motion) this.motion = dt(this.$el, this.motionOptions());
    });
    afterRenderEffect(async () => {
      if (!this.$el) return;
      const shouldAppear = this.isInitialMount && this.visible() && this.appear();
      const hideStrategy = this.hideStrategy();
      if (this.visible()) {
        await ue();
        resetStyles(this.$el, hideStrategy);
        if (shouldAppear || !this.isInitialMount) {
          this.applyMotionDuration("enter");
          this.motion?.enter();
        }
      } else if (!this.isInitialMount) {
        await ue();
        this.applyMotionDuration("leave");
        this.motion?.leave()?.then(async () => {
          if (this.$el && !this.cancelled && !this.visible()) {
            applyHiddenStyles(this.$el, hideStrategy);
            if (this.unmountOnLeave()) {
              await ue();
              if (!this.cancelled) this.rendered.set(false);
            }
          }
        });
      }
      this.isInitialMount = false;
    });
  }
  applyMotionDuration(phase) {
    const options = untracked(this.motionOptions);
    const ms = q3(options.duration, phase);
    if (ms == null || !this.$el) return;
    const el = this.$el;
    const durationValue = `${ms}ms`;
    if (options.type === "transition") el.style.transitionDuration = durationValue;
    else el.style.animationDuration = durationValue;
  }
  onAfterViewChecked() {
    const optionsAttrs = this.options()?.root || {};
    this.bindDirectiveInstance.setAttrs(__spreadValues(__spreadValues({}, this.ptms(["host", "root"])), optionsAttrs));
  }
  onDestroy() {
    this.destroyed = true;
    this.cancelled = true;
    this.motion?.cancel();
    this.motion = void 0;
    resetStyles(this.$el, this.hideStrategy());
    this.$el?.remove();
    this.isInitialMount = true;
  }
  static \u0275fac = function Motion_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || Motion2)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["*"];
    function Motion_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projection(0);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: Motion2,
      selectors: [["p-motion"]],
      hostVars: 2,
      hostBindings: function Motion_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classMap(ctx.cx("root"));
        }
      },
      inputs: {
        visible: [1, "visible"],
        mountOnEnter: [1, "mountOnEnter"],
        unmountOnLeave: [1, "unmountOnLeave"],
        name: [1, "name"],
        type: [1, "type"],
        safe: [1, "safe"],
        disabled: [1, "disabled"],
        appear: [1, "appear"],
        enter: [1, "enter"],
        leave: [1, "leave"],
        duration: [1, "duration"],
        hideStrategy: [1, "hideStrategy"],
        enterFromClass: [1, "enterFromClass"],
        enterToClass: [1, "enterToClass"],
        enterActiveClass: [1, "enterActiveClass"],
        leaveFromClass: [1, "leaveFromClass"],
        leaveToClass: [1, "leaveToClass"],
        leaveActiveClass: [1, "leaveActiveClass"],
        options: [1, "options"]
      },
      outputs: {
        onBeforeEnter: "onBeforeEnter",
        onEnter: "onEnter",
        onAfterEnter: "onAfterEnter",
        onEnterCancelled: "onEnterCancelled",
        onBeforeLeave: "onBeforeLeave",
        onLeave: "onLeave",
        onAfterLeave: "onAfterLeave",
        onLeaveCancelled: "onLeaveCancelled"
      },
      features: [\u0275\u0275ProvidersFeature([
        MotionStyle,
        {
          provide: MOTION_INSTANCE,
          useExisting: Motion2
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Motion2
        }
      ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 1,
      template: function Motion_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275conditionalCreate(0, Motion_Conditional_0_Template, 1, 0);
        }
        if (rf & 2) {
          \u0275\u0275conditional(ctx.rendered() ? 0 : -1);
        }
      },
      dependencies: [CommonModule, BindModule],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Motion, [{
    type: Component,
    args: [{
      selector: "p-motion",
      standalone: true,
      imports: [CommonModule, BindModule],
      template: `
        @if (rendered()) {
            <ng-content />
        }
    `,
      providers: [
        MotionStyle,
        {
          provide: MOTION_INSTANCE,
          useExisting: Motion
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Motion
        }
      ],
      host: { "[class]": "cx('root')" },
      hostDirectives: [Bind]
    }]
  }], () => [], {
    visible: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "visible",
        required: false
      }]
    }],
    mountOnEnter: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "mountOnEnter",
        required: false
      }]
    }],
    unmountOnLeave: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "unmountOnLeave",
        required: false
      }]
    }],
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: false
      }]
    }],
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "type",
        required: false
      }]
    }],
    safe: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "safe",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    appear: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "appear",
        required: false
      }]
    }],
    enter: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enter",
        required: false
      }]
    }],
    leave: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "leave",
        required: false
      }]
    }],
    duration: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "duration",
        required: false
      }]
    }],
    hideStrategy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hideStrategy",
        required: false
      }]
    }],
    enterFromClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enterFromClass",
        required: false
      }]
    }],
    enterToClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enterToClass",
        required: false
      }]
    }],
    enterActiveClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enterActiveClass",
        required: false
      }]
    }],
    leaveFromClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "leaveFromClass",
        required: false
      }]
    }],
    leaveToClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "leaveToClass",
        required: false
      }]
    }],
    leaveActiveClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "leaveActiveClass",
        required: false
      }]
    }],
    options: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "options",
        required: false
      }]
    }],
    onBeforeEnter: [{
      type: Output,
      args: ["onBeforeEnter"]
    }],
    onEnter: [{
      type: Output,
      args: ["onEnter"]
    }],
    onAfterEnter: [{
      type: Output,
      args: ["onAfterEnter"]
    }],
    onEnterCancelled: [{
      type: Output,
      args: ["onEnterCancelled"]
    }],
    onBeforeLeave: [{
      type: Output,
      args: ["onBeforeLeave"]
    }],
    onLeave: [{
      type: Output,
      args: ["onLeave"]
    }],
    onAfterLeave: [{
      type: Output,
      args: ["onAfterLeave"]
    }],
    onLeaveCancelled: [{
      type: Output,
      args: ["onLeaveCancelled"]
    }]
  });
})();
var MOTION_DIRECTIVE_INSTANCE = new InjectionToken("MOTION_DIRECTIVE_INSTANCE");
var MotionDirective = class MotionDirective2 extends BaseComponent {
  $pcMotionDirective = inject(MOTION_DIRECTIVE_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  visible = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "visible" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotion",
    transform: (value) => value ?? false
  }));
  name = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "name" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionName"
  }));
  type = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "type" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionType"
  }));
  safe = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "safe" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionSafe"
  }));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "disabled" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionDisabled"
  }));
  appear = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "appear" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionAppear"
  }));
  enter = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "enter" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionEnter"
  }));
  leave = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "leave" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionLeave"
  }));
  duration = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "duration" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionDuration"
  }));
  hideStrategy = input("display", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "hideStrategy" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionHideStrategy"
  }));
  enterFromClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "enterFromClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionEnterFromClass"
  }));
  enterToClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "enterToClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionEnterToClass"
  }));
  enterActiveClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "enterActiveClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionEnterActiveClass"
  }));
  leaveFromClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "leaveFromClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionLeaveFromClass"
  }));
  leaveToClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "leaveToClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionLeaveToClass"
  }));
  leaveActiveClass = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "leaveActiveClass" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionLeaveActiveClass"
  }));
  options = input({}, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "options" } : (
    /* istanbul ignore next */
    {}
  )), {
    alias: "pMotionOptions",
    transform: (value) => value ?? {}
  }));
  onBeforeEnter = output({ alias: "pMotionOnBeforeEnter" });
  onEnter = output({ alias: "pMotionOnEnter" });
  onAfterEnter = output({ alias: "pMotionOnAfterEnter" });
  onEnterCancelled = output({ alias: "pMotionOnEnterCancelled" });
  onBeforeLeave = output({ alias: "pMotionOnBeforeLeave" });
  onLeave = output({ alias: "pMotionOnLeave" });
  onAfterLeave = output({ alias: "pMotionOnAfterLeave" });
  onLeaveCancelled = output({ alias: "pMotionOnLeaveCancelled" });
  motionOptions = computed(() => {
    const options = this.options() ?? {};
    return {
      name: options.name ?? this.name(),
      type: options.type ?? this.type(),
      safe: options.safe ?? this.safe(),
      disabled: options.disabled ?? this.disabled(),
      appear: false,
      enter: options.enter ?? this.enter(),
      leave: options.leave ?? this.leave(),
      duration: options.duration ?? this.duration(),
      enterClass: {
        from: options.enterClass?.from ?? (!options.name ? this.enterFromClass() : void 0),
        to: options.enterClass?.to ?? (!options.name ? this.enterToClass() : void 0),
        active: options.enterClass?.active ?? (!options.name ? this.enterActiveClass() : void 0)
      },
      leaveClass: {
        from: options.leaveClass?.from ?? (!options.name ? this.leaveFromClass() : void 0),
        to: options.leaveClass?.to ?? (!options.name ? this.leaveToClass() : void 0),
        active: options.leaveClass?.active ?? (!options.name ? this.leaveActiveClass() : void 0)
      },
      onBeforeEnter: options.onBeforeEnter ?? this.handleBeforeEnter,
      onEnter: options.onEnter ?? this.handleEnter,
      onAfterEnter: options.onAfterEnter ?? this.handleAfterEnter,
      onEnterCancelled: options.onEnterCancelled ?? this.handleEnterCancelled,
      onBeforeLeave: options.onBeforeLeave ?? this.handleBeforeLeave,
      onLeave: options.onLeave ?? this.handleLeave,
      onAfterLeave: options.onAfterLeave ?? this.handleAfterLeave,
      onLeaveCancelled: options.onLeaveCancelled ?? this.handleLeaveCancelled
    };
  }, ...ngDevMode ? [{ debugName: "motionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  motion;
  isInitialMount = true;
  cancelled = false;
  destroyed = false;
  handleBeforeEnter = (event) => !this.destroyed && this.onBeforeEnter.emit(event);
  handleEnter = (event) => !this.destroyed && this.onEnter.emit(event);
  handleAfterEnter = (event) => !this.destroyed && this.onAfterEnter.emit(event);
  handleEnterCancelled = (event) => !this.destroyed && this.onEnterCancelled.emit(event);
  handleBeforeLeave = (event) => !this.destroyed && this.onBeforeLeave.emit(event);
  handleLeave = (event) => !this.destroyed && this.onLeave.emit(event);
  handleAfterLeave = (event) => !this.destroyed && this.onAfterLeave.emit(event);
  handleLeaveCancelled = (event) => !this.destroyed && this.onLeaveCancelled.emit(event);
  constructor() {
    super();
    afterRenderEffect(() => {
      if (!this.$el) return;
      this.motion ??= dt(this.$el, untracked(this.motionOptions));
      const shouldAppear = this.isInitialMount && this.visible() && this.appear();
      const hideStrategy = this.hideStrategy();
      if (this.visible()) {
        resetStyles(this.$el, hideStrategy);
        if (shouldAppear || !this.isInitialMount) {
          this.applyMotionDuration("enter");
          this.motion?.enter();
        }
      } else if (!this.isInitialMount) {
        this.applyMotionDuration("leave");
        this.motion?.leave()?.then(() => {
          if (this.$el && !this.cancelled && !this.visible()) applyHiddenStyles(this.$el, hideStrategy);
        });
      } else applyHiddenStyles(this.$el, hideStrategy);
      this.isInitialMount = false;
    });
  }
  applyMotionDuration(phase) {
    const options = untracked(this.motionOptions);
    const ms = q3(options.duration, phase);
    if (ms == null || !this.$el) return;
    const el = this.$el;
    const durationValue = `${ms}ms`;
    if (options.type === "transition") el.style.transitionDuration = durationValue;
    else el.style.animationDuration = durationValue;
  }
  onDestroy() {
    this.destroyed = true;
    this.cancelled = true;
    this.motion?.cancel();
    this.motion = void 0;
    resetStyles(this.$el, this.hideStrategy());
    this.$el?.remove();
    this.isInitialMount = true;
  }
  static \u0275fac = function MotionDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || MotionDirective2)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: MotionDirective2,
    selectors: [["", "pMotion", ""]],
    inputs: {
      visible: [1, "pMotion", "visible"],
      name: [1, "pMotionName", "name"],
      type: [1, "pMotionType", "type"],
      safe: [1, "pMotionSafe", "safe"],
      disabled: [1, "pMotionDisabled", "disabled"],
      appear: [1, "pMotionAppear", "appear"],
      enter: [1, "pMotionEnter", "enter"],
      leave: [1, "pMotionLeave", "leave"],
      duration: [1, "pMotionDuration", "duration"],
      hideStrategy: [1, "pMotionHideStrategy", "hideStrategy"],
      enterFromClass: [1, "pMotionEnterFromClass", "enterFromClass"],
      enterToClass: [1, "pMotionEnterToClass", "enterToClass"],
      enterActiveClass: [1, "pMotionEnterActiveClass", "enterActiveClass"],
      leaveFromClass: [1, "pMotionLeaveFromClass", "leaveFromClass"],
      leaveToClass: [1, "pMotionLeaveToClass", "leaveToClass"],
      leaveActiveClass: [1, "pMotionLeaveActiveClass", "leaveActiveClass"],
      options: [1, "pMotionOptions", "options"]
    },
    outputs: {
      onBeforeEnter: "pMotionOnBeforeEnter",
      onEnter: "pMotionOnEnter",
      onAfterEnter: "pMotionOnAfterEnter",
      onEnterCancelled: "pMotionOnEnterCancelled",
      onBeforeLeave: "pMotionOnBeforeLeave",
      onLeave: "pMotionOnLeave",
      onAfterLeave: "pMotionOnAfterLeave",
      onLeaveCancelled: "pMotionOnLeaveCancelled"
    },
    features: [\u0275\u0275ProvidersFeature([
      MotionStyle,
      {
        provide: MOTION_DIRECTIVE_INSTANCE,
        useExisting: MotionDirective2
      },
      {
        provide: PARENT_INSTANCE,
        useExisting: MotionDirective2
      }
    ]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MotionDirective, [{
    type: Directive,
    args: [{
      selector: "[pMotion]",
      standalone: true,
      providers: [
        MotionStyle,
        {
          provide: MOTION_DIRECTIVE_INSTANCE,
          useExisting: MotionDirective
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: MotionDirective
        }
      ]
    }]
  }], () => [], {
    visible: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotion",
        required: false
      }]
    }],
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionName",
        required: false
      }]
    }],
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionType",
        required: false
      }]
    }],
    safe: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionSafe",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionDisabled",
        required: false
      }]
    }],
    appear: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionAppear",
        required: false
      }]
    }],
    enter: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionEnter",
        required: false
      }]
    }],
    leave: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionLeave",
        required: false
      }]
    }],
    duration: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionDuration",
        required: false
      }]
    }],
    hideStrategy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionHideStrategy",
        required: false
      }]
    }],
    enterFromClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionEnterFromClass",
        required: false
      }]
    }],
    enterToClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionEnterToClass",
        required: false
      }]
    }],
    enterActiveClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionEnterActiveClass",
        required: false
      }]
    }],
    leaveFromClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionLeaveFromClass",
        required: false
      }]
    }],
    leaveToClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionLeaveToClass",
        required: false
      }]
    }],
    leaveActiveClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionLeaveActiveClass",
        required: false
      }]
    }],
    options: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pMotionOptions",
        required: false
      }]
    }],
    onBeforeEnter: [{
      type: Output,
      args: ["pMotionOnBeforeEnter"]
    }],
    onEnter: [{
      type: Output,
      args: ["pMotionOnEnter"]
    }],
    onAfterEnter: [{
      type: Output,
      args: ["pMotionOnAfterEnter"]
    }],
    onEnterCancelled: [{
      type: Output,
      args: ["pMotionOnEnterCancelled"]
    }],
    onBeforeLeave: [{
      type: Output,
      args: ["pMotionOnBeforeLeave"]
    }],
    onLeave: [{
      type: Output,
      args: ["pMotionOnLeave"]
    }],
    onAfterLeave: [{
      type: Output,
      args: ["pMotionOnAfterLeave"]
    }],
    onLeaveCancelled: [{
      type: Output,
      args: ["pMotionOnLeaveCancelled"]
    }]
  });
})();
var MotionModule = class MotionModule2 {
  static \u0275fac = function MotionModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || MotionModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: MotionModule2,
    imports: [Motion, MotionDirective],
    exports: [Motion, MotionDirective]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Motion]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MotionModule, [{
    type: NgModule,
    args: [{
      imports: [Motion, MotionDirective],
      exports: [Motion, MotionDirective]
    }]
  }], null, null);
})();

// node_modules/@primeuix/styles/dist/dialog/index.mjs
var style8 = "\n    .p-dialog {\n        max-height: 90%;\n        transform: scale(1);\n        border-radius: dt('dialog.border.radius');\n        box-shadow: dt('dialog.shadow');\n        background: dt('dialog.background');\n        border: 1px solid dt('dialog.border.color');\n        color: dt('dialog.color');\n        will-change: transform;\n    }\n\n    .p-dialog-content {\n        overflow-y: auto;\n        padding: dt('dialog.content.padding');\n        flex-grow: 1;\n    }\n\n    .p-dialog-header {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        flex-shrink: 0;\n        padding: dt('dialog.header.padding');\n    }\n\n    .p-dialog-title {\n        font-weight: dt('dialog.title.font.weight');\n        font-size: dt('dialog.title.font.size');\n    }\n\n    .p-dialog-footer {\n        flex-shrink: 0;\n        padding: dt('dialog.footer.padding');\n        display: flex;\n        justify-content: flex-end;\n        gap: dt('dialog.footer.gap');\n    }\n\n    .p-dialog-header-actions {\n        display: flex;\n        align-items: center;\n        gap: dt('dialog.header.gap');\n    }\n\n    .p-dialog-top .p-dialog,\n    .p-dialog-bottom .p-dialog,\n    .p-dialog-left .p-dialog,\n    .p-dialog-right .p-dialog,\n    .p-dialog-topleft .p-dialog,\n    .p-dialog-topright .p-dialog,\n    .p-dialog-bottomleft .p-dialog,\n    .p-dialog-bottomright .p-dialog {\n        margin: 1rem;\n    }\n\n    .p-dialog-maximized {\n        width: 100vw !important;\n        height: 100vh !important;\n        top: 0px !important;\n        left: 0px !important;\n        max-height: 100%;\n        height: 100%;\n        border-radius: 0;\n    }\n\n    .p-dialog .p-resizable-handle {\n        position: absolute;\n        font-size: 0.1px;\n        display: block;\n        cursor: se-resize;\n        width: 12px;\n        height: 12px;\n        right: 1px;\n        bottom: 1px;\n    }\n\n    .p-dialog-enter-active {\n        animation: p-animate-dialog-enter 300ms cubic-bezier(.19,1,.22,1);\n    }\n\n    .p-dialog-leave-active {\n        animation: p-animate-dialog-leave 300ms cubic-bezier(.19,1,.22,1);\n    }\n\n    @keyframes p-animate-dialog-enter {\n        from {\n            opacity: 0;\n            transform: scale(0.93);\n        }\n    }\n\n    @keyframes p-animate-dialog-leave {\n        to {\n            opacity: 0;\n            transform: scale(0.93);\n        }\n    }\n";

// node_modules/primeng/fesm2022/primeng-dialog.mjs
var inlineStyles = {
  mask: ({ instance }) => {
    const position = instance.position();
    const modal = instance.modal();
    const maskStyle = instance.maskStyle();
    return __spreadValues({
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: position === "left" || position === "topleft" || position === "bottomleft" ? "flex-start" : position === "right" || position === "topright" || position === "bottomright" ? "flex-end" : "center",
      alignItems: position === "top" || position === "topleft" || position === "topright" ? "flex-start" : position === "bottom" || position === "bottomleft" || position === "bottomright" ? "flex-end" : "center",
      pointerEvents: modal ? "auto" : "none"
    }, maskStyle);
  },
  root: ({ instance }) => {
    return __spreadValues({
      display: "flex",
      flexDirection: "column",
      pointerEvents: "auto"
    }, instance.style());
  }
};
var classes6 = {
  mask: ({ instance }) => {
    const positions = [
      "left",
      "right",
      "top",
      "topleft",
      "topright",
      "bottom",
      "bottomleft",
      "bottomright"
    ];
    const position = instance.position();
    const pos = positions.find((item) => item === position);
    return [
      "p-dialog-mask",
      { "p-overlay-mask": instance.modal() },
      pos ? `p-dialog-${pos}` : ""
    ];
  },
  root: ({ instance }) => ["p-dialog p-component", { "p-dialog-maximized": instance.maximizable() && instance.maximized() }],
  header: "p-dialog-header",
  title: "p-dialog-title",
  resizeHandle: "p-resizable-handle",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: () => ["p-dialog-content"],
  footer: "p-dialog-footer"
};
var DialogStyle = class DialogStyle2 extends BaseStyle {
  name = "dialog";
  style = style8;
  classes = classes6;
  inlineStyles = inlineStyles;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275DialogStyle_BaseFactory = void 0;
    return function DialogStyle_Factory(__ngFactoryType__) {
      return (\u0275DialogStyle_BaseFactory || (\u0275DialogStyle_BaseFactory = \u0275\u0275getInheritedFactory(DialogStyle2)))(__ngFactoryType__ || DialogStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: DialogStyle2,
    factory: DialogStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogStyle, [{ type: Injectable }], null, null);
})();
var DialogClasses;
(function(DialogClasses2) {
  DialogClasses2["mask"] = "p-dialog-mask";
  DialogClasses2["root"] = "p-dialog";
  DialogClasses2["header"] = "p-dialog-header";
  DialogClasses2["title"] = "p-dialog-title";
  DialogClasses2["headerActions"] = "p-dialog-header-actions";
  DialogClasses2["pcMaximizeButton"] = "p-dialog-maximize-button";
  DialogClasses2["pcCloseButton"] = "p-dialog-close-button";
  DialogClasses2["content"] = "p-dialog-content";
  DialogClasses2["footer"] = "p-dialog-footer";
})(DialogClasses || (DialogClasses = {}));
var DIALOG_INSTANCE = new InjectionToken("DIALOG_INSTANCE");
var Dialog = class Dialog2 extends BaseComponent {
  componentName = "Dialog";
  hostName = input("", ...ngDevMode ? [{ debugName: "hostName" }] : (
    /* istanbul ignore next */
    []
  ));
  $pcDialog = inject(DIALOG_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  header = input(...ngDevMode ? [void 0, { debugName: "header" }] : (
    /* istanbul ignore next */
    []
  ));
  draggable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "draggable" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  resizable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "resizable" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  contentStyle = input(...ngDevMode ? [void 0, { debugName: "contentStyle" }] : (
    /* istanbul ignore next */
    []
  ));
  contentStyleClass = input(...ngDevMode ? [void 0, { debugName: "contentStyleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  modal = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "modal" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  closeOnEscape = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "closeOnEscape" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  dismissableMask = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "dismissableMask" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  rtl = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "rtl" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  closable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "closable" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  breakpoints = input(...ngDevMode ? [void 0, { debugName: "breakpoints" }] : (
    /* istanbul ignore next */
    []
  ));
  styleClass = input(...ngDevMode ? [void 0, { debugName: "styleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  maskStyleClass = input(...ngDevMode ? [void 0, { debugName: "maskStyleClass" }] : (
    /* istanbul ignore next */
    []
  ));
  maskStyle = input(...ngDevMode ? [void 0, { debugName: "maskStyle" }] : (
    /* istanbul ignore next */
    []
  ));
  showHeader = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "showHeader" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  blockScroll = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "blockScroll" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  autoZIndex = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "autoZIndex" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  baseZIndex = input(0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "baseZIndex" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: numberAttribute
  }));
  minX = input(0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "minX" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: numberAttribute
  }));
  minY = input(0, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "minY" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: numberAttribute
  }));
  focusOnShow = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "focusOnShow" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  maximizable = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "maximizable" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  keepInViewport = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "keepInViewport" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  focusTrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "focusTrap" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  maskMotionOptions = input(void 0, ...ngDevMode ? [{ debugName: "maskMotionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  computedMaskMotionOptions = computed(() => __spreadValues(__spreadValues({}, this.ptm("maskMotion")), this.maskMotionOptions()), ...ngDevMode ? [{ debugName: "computedMaskMotionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  maskEnterActiveClass = computed(() => this.modal() ? "p-overlay-mask-enter-active" : "", ...ngDevMode ? [{ debugName: "maskEnterActiveClass" }] : (
    /* istanbul ignore next */
    []
  ));
  maskLeaveActiveClass = computed(() => this.modal() ? "p-overlay-mask-leave-active" : "", ...ngDevMode ? [{ debugName: "maskLeaveActiveClass" }] : (
    /* istanbul ignore next */
    []
  ));
  motionOptions = input(void 0, ...ngDevMode ? [{ debugName: "motionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  computedMotionOptions = computed(() => __spreadValues(__spreadValues({}, this.ptm("motion")), this.motionOptions()), ...ngDevMode ? [{ debugName: "computedMotionOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  closeIcon = input(...ngDevMode ? [void 0, { debugName: "closeIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  closeAriaLabel = input(...ngDevMode ? [void 0, { debugName: "closeAriaLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  closeTabindex = input("0", ...ngDevMode ? [{ debugName: "closeTabindex" }] : (
    /* istanbul ignore next */
    []
  ));
  minimizeIcon = input(...ngDevMode ? [void 0, { debugName: "minimizeIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  maximizeIcon = input(...ngDevMode ? [void 0, { debugName: "maximizeIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  closeButtonProps = input({
    severity: "secondary",
    variant: "text",
    rounded: true
  }, ...ngDevMode ? [{ debugName: "closeButtonProps" }] : (
    /* istanbul ignore next */
    []
  ));
  maximizeButtonProps = input({
    severity: "secondary",
    variant: "text",
    rounded: true
  }, ...ngDevMode ? [{ debugName: "maximizeButtonProps" }] : (
    /* istanbul ignore next */
    []
  ));
  visible = model(false, ...ngDevMode ? [{ debugName: "visible" }] : (
    /* istanbul ignore next */
    []
  ));
  style = input(...ngDevMode ? [void 0, { debugName: "style" }] : (
    /* istanbul ignore next */
    []
  ));
  position = input(...ngDevMode ? [void 0, { debugName: "position" }] : (
    /* istanbul ignore next */
    []
  ));
  role = input("dialog", ...ngDevMode ? [{ debugName: "role" }] : (
    /* istanbul ignore next */
    []
  ));
  appendTo = input(void 0, ...ngDevMode ? [{ debugName: "appendTo" }] : (
    /* istanbul ignore next */
    []
  ));
  onShow = output();
  onHide = output();
  onResizeInit = output();
  onResizeEnd = output();
  onDragStart = output();
  onDragEnd = output();
  onMaximize = output();
  headerViewChild = viewChild("titlebar", ...ngDevMode ? [{ debugName: "headerViewChild" }] : (
    /* istanbul ignore next */
    []
  ));
  contentViewChild = viewChild("content", ...ngDevMode ? [{ debugName: "contentViewChild" }] : (
    /* istanbul ignore next */
    []
  ));
  footerViewChild = viewChild("footer", ...ngDevMode ? [{ debugName: "footerViewChild" }] : (
    /* istanbul ignore next */
    []
  ));
  headerTemplate = contentChild("header", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "headerTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  contentTemplate = contentChild("content", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "contentTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  footerTemplate = contentChild("footer", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "footerTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  closeIconTemplate = contentChild("closeicon", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "closeIconTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  maximizeIconTemplate = contentChild("maximizeicon", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "maximizeIconTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  minimizeIconTemplate = contentChild("minimizeicon", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "minimizeIconTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  headlessTemplate = contentChild("headless", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "headlessTemplate" } : (
    /* istanbul ignore next */
    {}
  )), {
    descendants: false
  }));
  $appendTo = computed(() => this.appendTo() || this.config.overlayAppendTo(), ...ngDevMode ? [{ debugName: "$appendTo" }] : (
    /* istanbul ignore next */
    []
  ));
  renderMask = signal(false, ...ngDevMode ? [{ debugName: "renderMask" }] : (
    /* istanbul ignore next */
    []
  ));
  renderDialog = signal(false, ...ngDevMode ? [{ debugName: "renderDialog" }] : (
    /* istanbul ignore next */
    []
  ));
  maskVisible;
  container = signal(null, ...ngDevMode ? [{ debugName: "container" }] : (
    /* istanbul ignore next */
    []
  ));
  wrapper;
  dragging;
  ariaId = this.$useId.next("pn_id_") + "_header";
  ariaLabelledBy = computed(() => this.header() !== null ? this.ariaId : null, ...ngDevMode ? [{ debugName: "ariaLabelledBy" }] : (
    /* istanbul ignore next */
    []
  ));
  headerTemplateContext = computed(() => ({ ariaLabelledBy: this.ariaLabelledBy() }), ...ngDevMode ? [{ debugName: "headerTemplateContext" }] : (
    /* istanbul ignore next */
    []
  ));
  documentDragListener;
  documentDragEndListener;
  resizing;
  documentResizeListener;
  documentResizeEndListener;
  documentEscapeListener;
  maskClickListener;
  lastPageX;
  lastPageY;
  preventVisibleChangePropagation;
  maximized = signal(false, ...ngDevMode ? [{ debugName: "maximized" }] : (
    /* istanbul ignore next */
    []
  ));
  preMaximizeContentHeight;
  preMaximizeContainerWidth;
  preMaximizeContainerHeight;
  preMaximizePageX;
  preMaximizePageY;
  id = this.$useId.next("pn_id_");
  _style = {};
  originalStyle;
  styleElement = null;
  _componentStyle = inject(DialogStyle);
  overlayService = inject(OverlayService);
  zIndexForLayering;
  get maximizeLabel() {
    return this.translate(TranslationKeys.ARIA, "maximizeLabel");
  }
  get minimizeLabel() {
    return this.translate(TranslationKeys.ARIA, "minimizeLabel");
  }
  maximizeButtonAriaLabel = computed(() => this.maximized() ? this.minimizeLabel : this.maximizeLabel, ...ngDevMode ? [{ debugName: "maximizeButtonAriaLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  maximizeButtonTabindex = computed(() => this.maximizable() ? "0" : "-1", ...ngDevMode ? [{ debugName: "maximizeButtonTabindex" }] : (
    /* istanbul ignore next */
    []
  ));
  toggleIcon = computed(() => this.maximized() ? this.minimizeIcon() : this.maximizeIcon(), ...ngDevMode ? [{ debugName: "toggleIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  showToggleIcon = computed(() => !!this.maximizeIcon() && !this.maximizeIconTemplate() && !this.minimizeIconTemplate(), ...ngDevMode ? [{ debugName: "showToggleIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  showDefaultMaximizeIcon = computed(() => !this.maximizeIcon(), ...ngDevMode ? [{ debugName: "showDefaultMaximizeIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  showMaximizeSvg = computed(() => !this.maximized() && !this.maximizeIconTemplate(), ...ngDevMode ? [{ debugName: "showMaximizeSvg" }] : (
    /* istanbul ignore next */
    []
  ));
  showMinimizeSvg = computed(() => this.maximized() && !this.minimizeIconTemplate(), ...ngDevMode ? [{ debugName: "showMinimizeSvg" }] : (
    /* istanbul ignore next */
    []
  ));
  showMaximizeIconTemplate = computed(() => !this.maximized() && !!this.maximizeIconTemplate(), ...ngDevMode ? [{ debugName: "showMaximizeIconTemplate" }] : (
    /* istanbul ignore next */
    []
  ));
  showMinimizeIconTemplate = computed(() => this.maximized() && !!this.minimizeIconTemplate(), ...ngDevMode ? [{ debugName: "showMinimizeIconTemplate" }] : (
    /* istanbul ignore next */
    []
  ));
  showDefaultCloseIcon = computed(() => !this.closeIconTemplate(), ...ngDevMode ? [{ debugName: "showDefaultCloseIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  scrollBlockerActive = computed(() => this.modal() || this.blockScroll(), ...ngDevMode ? [{ debugName: "scrollBlockerActive" }] : (
    /* istanbul ignore next */
    []
  ));
  focusTrapDisabled = computed(() => this.focusTrap() === false, ...ngDevMode ? [{ debugName: "focusTrapDisabled" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    super();
    effect(() => {
      const isVisible = this.visible();
      untracked(() => {
        if (isVisible && !this.maskVisible) {
          this.maskVisible = true;
          this.renderMask.set(true);
          this.renderDialog.set(true);
        }
      });
    });
  }
  dataP = computed(() => this.cn({
    maximized: this.maximized(),
    modal: this.modal()
  }), ...ngDevMode ? [{ debugName: "dataP" }] : (
    /* istanbul ignore next */
    []
  ));
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("host"));
  }
  onInit() {
    if (this.breakpoints()) this.createStyle();
  }
  _focus(focusParentElement) {
    if (focusParentElement) {
      let _focusableElements = DomHandler.getFocusableElements(focusParentElement);
      if (_focusableElements && _focusableElements.length > 0) {
        _focusableElements[0].focus();
        return true;
      }
    }
    return false;
  }
  focus(focusParentElement) {
    const element = focusParentElement ?? this.contentViewChild()?.nativeElement;
    let focused = this._focus(element);
    if (!focused) {
      focused = this._focus(this.footerViewChild()?.nativeElement);
      if (!focused) {
        focused = this._focus(this.headerViewChild()?.nativeElement);
        if (!focused) this._focus(this.contentViewChild()?.nativeElement);
      }
    }
  }
  close(event) {
    this.visible.set(false);
    event.preventDefault();
  }
  enableModality() {
    this.maskClickListener = this.renderer.listen(this.wrapper, "mousedown", (event) => {
      if (this.wrapper && this.wrapper.isSameNode(event.target)) {
        if (this.closable() && this.dismissableMask()) this.close(event);
        else if (this.focusTrap()) event.preventDefault();
      }
    });
    if (this.modal()) this.$blockBodyScroll();
  }
  disableModality() {
    if (this.wrapper) {
      this.unbindMaskClickListener();
      const scrollBlockers = this.wrapper.getRootNode().querySelectorAll('[data-p-scrollblocker-active="true"]');
      if (this.modal()) {
        if (scrollBlockers && scrollBlockers.length == 1) this.$unblockBodyScroll();
      }
      if (!this.cd.destroyed) this.cd.detectChanges();
    }
  }
  maximize() {
    this.maximized.update((v4) => !v4);
    if (!this.modal() && !this.blockScroll()) {
      if (this.maximized()) this.$blockBodyScroll();
      else this.$unblockBodyScroll();
    }
    this.onMaximize.emit({ maximized: this.maximized() });
  }
  unbindMaskClickListener() {
    if (this.maskClickListener) {
      this.maskClickListener();
      this.maskClickListener = null;
    }
  }
  moveOnTop() {
    if (this.autoZIndex()) {
      zindexutils_default.set("modal", this.container(), this.baseZIndex() + this.config.zIndex.modal);
      this.wrapper.style.zIndex = String(parseInt(this.container().style.zIndex, 10) - 1);
    } else this.zIndexForLayering = zindexutils_default.generateZIndex("modal", (this.baseZIndex() ?? 0) + this.config.zIndex.modal);
  }
  createStyle() {
    if (isPlatformBrowser(this.platformId)) {
      if (this.$styleScope.isolated) {
        if (!this.$unstyled()) this.$isolatedStyle("breakpoints", this.psel(this.breakpointsCSS()));
        return;
      }
      if (!this.styleElement && !this.$unstyled()) {
        const styleElement = this.renderer.createElement("style");
        be(styleElement, "nonce", this.config?.csp()?.nonce);
        this.renderer.appendChild(getShadowRoot(this.$appendTo() === "self" ? this.el.nativeElement : this.$appendTo()) ?? this.document.head, styleElement);
        const innerHTML = this.breakpointsCSS();
        this.renderer.setProperty(styleElement, "innerHTML", this.psel(innerHTML));
        be(styleElement, "nonce", this.config?.csp()?.nonce);
        this.styleElement = styleElement;
      }
    }
  }
  breakpointsCSS() {
    let innerHTML = "";
    for (let breakpoint in this.breakpoints()) innerHTML += `
                        @media screen and (max-width: ${breakpoint}) {
                            .p-dialog[${this.id}]:not(.p-dialog-maximized) {
                                width: ${this.breakpoints()[breakpoint]} !important;
                            }
                        }
                    `;
    return innerHTML;
  }
  initDrag(event) {
    if (event.target.closest("div")?.getAttribute("data-pc-section") === "headeractions") return;
    if (this.draggable()) {
      this.dragging = true;
      this.lastPageX = event.pageX;
      this.lastPageY = event.pageY;
      this.container().style.margin = "0";
      this.document.body.setAttribute("data-p-unselectable-text", "true");
      if (!this.$unstyled()) C4(this.document.body, { "user-select": "none" });
      this.onDragStart.emit(event);
    }
  }
  onDrag(event) {
    if (this.dragging && this.container()) {
      const containerWidth = L(this.container());
      const containerHeight = R(this.container());
      const deltaX = event.pageX - this.lastPageX;
      const deltaY = event.pageY - this.lastPageY;
      const offset = this.container().getBoundingClientRect();
      const containerComputedStyle = getComputedStyle(this.container());
      const leftMargin = parseFloat(containerComputedStyle.marginLeft);
      const topMargin = parseFloat(containerComputedStyle.marginTop);
      const leftPos = offset.left + deltaX - leftMargin;
      const topPos = offset.top + deltaY - topMargin;
      const viewport = h();
      this.container().style.position = "fixed";
      if (this.keepInViewport()) {
        if (leftPos >= this.minX() && leftPos + containerWidth < viewport.width) {
          this._style.left = `${leftPos}px`;
          this.lastPageX = event.pageX;
          this.container().style.left = `${leftPos}px`;
        }
        if (topPos >= this.minY() && topPos + containerHeight < viewport.height) {
          this._style.top = `${topPos}px`;
          this.lastPageY = event.pageY;
          this.container().style.top = `${topPos}px`;
        }
      } else {
        this.lastPageX = event.pageX;
        this.container().style.left = `${leftPos}px`;
        this.lastPageY = event.pageY;
        this.container().style.top = `${topPos}px`;
      }
      this.overlayService.emitParentDrag(this.container());
    }
  }
  endDrag(event) {
    if (this.dragging) {
      this.dragging = false;
      this.document.body.removeAttribute("data-p-unselectable-text");
      if (!this.$unstyled()) this.document.body.style["user-select"] = "";
      this.cd.detectChanges();
      this.onDragEnd.emit(event);
    }
  }
  resetPosition() {
    this.container().style.position = "";
    this.container().style.left = "";
    this.container().style.top = "";
    this.container().style.margin = "";
  }
  center() {
    this.resetPosition();
  }
  initResize(event) {
    if (this.resizable()) {
      this.resizing = true;
      this.lastPageX = event.pageX;
      this.lastPageY = event.pageY;
      this.document.body.setAttribute("data-p-unselectable-text", "true");
      if (!this.$unstyled()) C4(this.document.body, { "user-select": "none" });
      this.onResizeInit.emit(event);
    }
  }
  onResize(event) {
    if (this.resizing) {
      let deltaX = event.pageX - this.lastPageX;
      let deltaY = event.pageY - this.lastPageY;
      let containerWidth = L(this.container());
      let containerHeight = R(this.container());
      let contentHeight = R(this.contentViewChild()?.nativeElement);
      let newWidth = containerWidth + deltaX;
      let newHeight = containerHeight + deltaY;
      let minWidth = this.container().style.minWidth;
      let minHeight = this.container().style.minHeight;
      let offset = this.container().getBoundingClientRect();
      let viewport = h();
      if (!parseInt(this.container().style.top) || !parseInt(this.container().style.left)) {
        newWidth += deltaX;
        newHeight += deltaY;
      }
      if ((!minWidth || newWidth > parseInt(minWidth)) && offset.left + newWidth < viewport.width) {
        this._style.width = newWidth + "px";
        this.container().style.width = this._style.width;
      }
      if ((!minHeight || newHeight > parseInt(minHeight)) && offset.top + newHeight < viewport.height) {
        this.contentViewChild().nativeElement.style.height = contentHeight + newHeight - containerHeight + "px";
        if (this._style.height) {
          this._style.height = newHeight + "px";
          this.container().style.height = this._style.height;
        }
      }
      this.lastPageX = event.pageX;
      this.lastPageY = event.pageY;
    }
  }
  resizeEnd(event) {
    if (this.resizing) {
      this.resizing = false;
      this.document.body.removeAttribute("data-p-unselectable-text");
      if (!this.$unstyled()) this.document.body.style["user-select"] = "";
      this.onResizeEnd.emit(event);
    }
  }
  bindGlobalListeners() {
    if (this.draggable()) {
      this.bindDocumentDragListener();
      this.bindDocumentDragEndListener();
    }
    if (this.resizable()) this.bindDocumentResizeListeners();
    if (this.closeOnEscape() && this.closable()) this.bindDocumentEscapeListener();
  }
  unbindGlobalListeners() {
    this.unbindDocumentDragListener();
    this.unbindDocumentDragEndListener();
    this.unbindDocumentResizeListeners();
    this.unbindDocumentEscapeListener();
  }
  bindDocumentDragListener() {
    if (!this.documentDragListener) this.documentDragListener = this.renderer.listen(this.document.defaultView, "mousemove", this.onDrag.bind(this));
  }
  unbindDocumentDragListener() {
    if (this.documentDragListener) {
      this.documentDragListener();
      this.documentDragListener = null;
    }
  }
  bindDocumentDragEndListener() {
    if (!this.documentDragEndListener) this.documentDragEndListener = this.renderer.listen(this.document.defaultView, "mouseup", this.endDrag.bind(this));
  }
  unbindDocumentDragEndListener() {
    if (this.documentDragEndListener) {
      this.documentDragEndListener();
      this.documentDragEndListener = null;
    }
  }
  bindDocumentResizeListeners() {
    if (!this.documentResizeListener && !this.documentResizeEndListener) {
      this.documentResizeListener = this.renderer.listen(this.document.defaultView, "mousemove", this.onResize.bind(this));
      this.documentResizeEndListener = this.renderer.listen(this.document.defaultView, "mouseup", this.resizeEnd.bind(this));
    }
  }
  unbindDocumentResizeListeners() {
    if (this.documentResizeListener && this.documentResizeEndListener) {
      this.documentResizeListener();
      this.documentResizeEndListener();
      this.documentResizeListener = null;
      this.documentResizeEndListener = null;
    }
  }
  bindDocumentEscapeListener() {
    const documentTarget = this.el ? this.el.nativeElement.ownerDocument : this.document;
    this.documentEscapeListener = this.renderer.listen(documentTarget, "keydown", (event) => {
      if (event.key == "Escape") {
        const container = this.container();
        if (!container) return;
        const currentZIndex = zindexutils_default.getCurrent();
        if (parseInt(container.style.zIndex) == currentZIndex || this.zIndexForLayering == currentZIndex) this.close(event);
      }
    });
  }
  unbindDocumentEscapeListener() {
    if (this.documentEscapeListener) {
      this.documentEscapeListener();
      this.documentEscapeListener = null;
    }
  }
  appendContainer() {
    const target = this.$appendTo();
    if (target !== "self") Ct(this.$overlayParent(!target || target === "body" ? this.document.body : target, this.wrapper), this.wrapper);
  }
  restoreAppend() {
    if (this.container() && this.$appendTo() !== "self") this.renderer.appendChild(this.el.nativeElement, this.wrapper);
  }
  onBeforeEnter(event) {
    this.container.set(event.element);
    this.wrapper = this.container()?.parentElement;
    if (this.$attrSelector) this.$markInstance(this.container());
    this.appendContainer();
    this.moveOnTop();
    this.bindGlobalListeners();
    this.container()?.setAttribute(this.id, "");
    if (this.modal()) this.enableModality();
  }
  onAfterEnter() {
    if (this.focusOnShow()) this.focus();
    this.onShow.emit({});
  }
  onBeforeLeave() {
    if (this.modal()) this.maskVisible = false;
  }
  onAfterLeave() {
    this.onContainerDestroy();
    this.renderDialog.set(false);
    if (this.modal()) this.renderMask.set(false);
    else this.maskVisible = false;
    this.onHide.emit({});
  }
  onMaskAfterLeave() {
    if (!this.renderDialog()) this.renderMask.set(false);
  }
  onContainerDestroy() {
    this.unbindGlobalListeners();
    this.dragging = false;
    if (this.maximized()) {
      W(this.document.body, this.pcn("p-overflow-hidden"));
      this.document.body.style.removeProperty("--px-scrollbar-width");
      this.maximized.set(false);
    }
    if (this.modal()) this.disableModality();
    if (this.document.querySelectorAll('[data-p-scrollblocker-active="true"]').length <= 1 && D(this.document.body, this.pcn("p-overflow-hidden"))) {
      W(this.document.body, this.pcn("p-overflow-hidden"));
      this.$styleScope.unlockBodyScroll();
    }
    if (this.container() && this.autoZIndex()) zindexutils_default.clear(this.container());
    if (this.zIndexForLayering) zindexutils_default.revertZIndex(this.zIndexForLayering);
    this.container.set(null);
    this.wrapper = null;
    this._style = this.originalStyle ? __spreadValues({}, this.originalStyle) : {};
  }
  destroyStyle() {
    if (this.styleElement) {
      this.renderer.removeChild(this.document.head, this.styleElement);
      this.styleElement = null;
    }
  }
  onDestroy() {
    if (this.container()) {
      this.restoreAppend();
      this.onContainerDestroy();
    }
    this.destroyStyle();
  }
  static \u0275fac = function Dialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || Dialog2)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["header"];
    const _c1 = ["content"];
    const _c2 = ["footer"];
    const _c3 = ["closeicon"];
    const _c4 = ["maximizeicon"];
    const _c5 = ["minimizeicon"];
    const _c6 = ["headless"];
    const _c7 = ["titlebar"];
    const _c8 = ["*", [["p-footer"]]];
    const _c9 = ["*", "p-footer"];
    function Dialog_Conditional_0_Conditional_1_Conditional_2_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Dialog_Conditional_0_Conditional_1_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 8);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(3);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.headlessTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        const _r4 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 12);
        \u0275\u0275listener("mousedown", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_0_Template_div_mousedown_0_listener($event) {
          \u0275\u0275restoreView(_r4);
          const ctx_r1 = \u0275\u0275nextContext(4);
          return \u0275\u0275resetView(ctx_r1.initResize($event));
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(4);
        \u0275\u0275classMap(ctx_r1.cx("resizeHandle"));
        \u0275\u0275styleProp("z-index", 90);
        \u0275\u0275property("pBind", ctx_r1.ptm("resizeHandle"));
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 16);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(5);
        \u0275\u0275classMap(ctx_r1.cx("title"));
        \u0275\u0275property("id", ctx_r1.ariaLabelledBy())("pBind", ctx_r1.ptm("title"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r1.header());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_ng_container_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "span");
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275classMap(ctx_r1.toggleIcon());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275element(0, "svg", 19);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275element(0, "svg", 20);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Conditional_0_Template, 1, 0, "svg", 19);
        \u0275\u0275conditionalCreate(1, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Conditional_1_Template, 1, 0, "svg", 20);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275conditional(ctx_r1.showMaximizeSvg() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showMinimizeSvg() ? 1 : -1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_3_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_3_ng_container_0_Template, 1, 0, "ng-container", 8);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.maximizeIconTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_4_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_4_ng_container_0_Template, 1, 0, "ng-container", 8);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.minimizeIconTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Template(rf, ctx) {
      if (rf & 1) {
        const _r6 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 17);
        \u0275\u0275listener("click", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r6);
          const ctx_r1 = \u0275\u0275nextContext(5);
          return \u0275\u0275resetView(ctx_r1.maximize());
        })("keydown.enter", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Template_button_keydown_enter_0_listener() {
          \u0275\u0275restoreView(_r6);
          const ctx_r1 = \u0275\u0275nextContext(5);
          return \u0275\u0275resetView(ctx_r1.maximize());
        });
        \u0275\u0275conditionalCreate(1, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_1_Template, 1, 2, "span", 18);
        \u0275\u0275conditionalCreate(2, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_2_Template, 2, 2);
        \u0275\u0275conditionalCreate(3, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_3_Template, 1, 1, "ng-container");
        \u0275\u0275conditionalCreate(4, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Conditional_4_Template, 1, 1, "ng-container");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(5);
        \u0275\u0275classMap(ctx_r1.cx("pcMaximizeButton"));
        \u0275\u0275property("pButton", ctx_r1.maximizeButtonProps())("tabindex", ctx_r1.maximizeButtonTabindex())("pButtonPT", ctx_r1.ptm("pcMaximizeButton"))("pButtonUnstyled", ctx_r1.unstyled());
        \u0275\u0275attribute("aria-label", ctx_r1.maximizeButtonAriaLabel())("data-pc-group-section", "headericon");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showToggleIcon() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showDefaultMaximizeIcon() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showMaximizeIconTemplate() ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showMinimizeIconTemplate() ? 4 : -1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "span");
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(7);
        \u0275\u0275classMap(ctx_r1.closeIcon());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275element(0, "svg", 21);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Conditional_0_Template, 1, 2, "span", 18)(1, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Conditional_1_Template, 1, 0, "svg", 21);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275conditional(ctx_r1.closeIcon() ? 0 : 1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_2_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 8);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(6);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.closeIconTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        const _r7 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 17);
        \u0275\u0275listener("click", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Template_button_click_0_listener($event) {
          \u0275\u0275restoreView(_r7);
          const ctx_r1 = \u0275\u0275nextContext(5);
          return \u0275\u0275resetView(ctx_r1.close($event));
        })("keydown.enter", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Template_button_keydown_enter_0_listener($event) {
          \u0275\u0275restoreView(_r7);
          const ctx_r1 = \u0275\u0275nextContext(5);
          return \u0275\u0275resetView(ctx_r1.close($event));
        });
        \u0275\u0275conditionalCreate(1, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_1_Template, 2, 1);
        \u0275\u0275conditionalCreate(2, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Conditional_2_Template, 1, 1, "ng-container");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(5);
        \u0275\u0275classMap(ctx_r1.cx("pcCloseButton"));
        \u0275\u0275property("pButton", ctx_r1.closeButtonProps())("tabindex", ctx_r1.closeTabindex())("pButtonPT", ctx_r1.ptm("pcCloseButton"))("pButtonUnstyled", ctx_r1.unstyled());
        \u0275\u0275attribute("aria-label", ctx_r1.closeAriaLabel())("data-pc-group-section", "headericon");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showDefaultCloseIcon() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.closeIconTemplate() ? 2 : -1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        const _r5 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 12, 2);
        \u0275\u0275listener("mousedown", function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Template_div_mousedown_0_listener($event) {
          \u0275\u0275restoreView(_r5);
          const ctx_r1 = \u0275\u0275nextContext(4);
          return \u0275\u0275resetView(ctx_r1.initDrag($event));
        });
        \u0275\u0275conditionalCreate(2, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_2_Template, 2, 5, "span", 13);
        \u0275\u0275template(3, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_ng_container_3_Template, 1, 0, "ng-container", 14);
        \u0275\u0275elementStart(4, "div", 11);
        \u0275\u0275conditionalCreate(5, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_5_Template, 5, 12, "button", 15);
        \u0275\u0275conditionalCreate(6, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Conditional_6_Template, 3, 10, "button", 15);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(4);
        \u0275\u0275classMap(ctx_r1.cx("header"));
        \u0275\u0275property("pBind", ctx_r1.ptm("header"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx_r1.headerTemplate() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.headerTemplate())("ngTemplateOutletContext", ctx_r1.headerTemplateContext());
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx_r1.cx("headerActions"));
        \u0275\u0275property("pBind", ctx_r1.ptm("headerActions"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.maximizable() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.closable() ? 6 : -1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_5_ng_container_0_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_5_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_5_ng_container_0_Template, 1, 0, "ng-container", 8);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(4);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.contentTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_6_ng_container_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementContainer(0);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 11, 3);
        \u0275\u0275projection(2, 1);
        \u0275\u0275template(3, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_6_ng_container_3_Template, 1, 0, "ng-container", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(4);
        \u0275\u0275classMap(ctx_r1.cx("footer"));
        \u0275\u0275property("pBind", ctx_r1.ptm("footer"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngTemplateOutlet", ctx_r1.footerTemplate());
      }
    }
    function Dialog_Conditional_0_Conditional_1_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_0_Template, 1, 5, "div", 9);
        \u0275\u0275conditionalCreate(1, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_1_Template, 7, 11, "div", 10);
        \u0275\u0275elementStart(2, "div", 11, 1);
        \u0275\u0275projection(4);
        \u0275\u0275conditionalCreate(5, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_5_Template, 1, 1, "ng-container");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, Dialog_Conditional_0_Conditional_1_Conditional_3_Conditional_6_Template, 4, 4, "div", 10);
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(3);
        \u0275\u0275conditional(ctx_r1.resizable() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.showHeader() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275styleMap(ctx_r1.contentStyle());
        \u0275\u0275classMap(ctx_r1.cn(ctx_r1.cx("content"), ctx_r1.contentStyleClass()));
        \u0275\u0275property("pBind", ctx_r1.ptm("content"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx_r1.contentTemplate() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.footerTemplate() ? 6 : -1);
      }
    }
    function Dialog_Conditional_0_Conditional_1_Template(rf, ctx) {
      if (rf & 1) {
        const _r3 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 7, 0);
        \u0275\u0275listener("pMotionOnBeforeEnter", function Dialog_Conditional_0_Conditional_1_Template_div_pMotionOnBeforeEnter_0_listener($event) {
          \u0275\u0275restoreView(_r3);
          const ctx_r1 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r1.onBeforeEnter($event));
        })("pMotionOnAfterEnter", function Dialog_Conditional_0_Conditional_1_Template_div_pMotionOnAfterEnter_0_listener() {
          \u0275\u0275restoreView(_r3);
          const ctx_r1 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r1.onAfterEnter());
        })("pMotionOnBeforeLeave", function Dialog_Conditional_0_Conditional_1_Template_div_pMotionOnBeforeLeave_0_listener() {
          \u0275\u0275restoreView(_r3);
          const ctx_r1 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r1.onBeforeLeave());
        })("pMotionOnAfterLeave", function Dialog_Conditional_0_Conditional_1_Template_div_pMotionOnAfterLeave_0_listener() {
          \u0275\u0275restoreView(_r3);
          const ctx_r1 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r1.onAfterLeave());
        });
        \u0275\u0275conditionalCreate(2, Dialog_Conditional_0_Conditional_1_Conditional_2_Template, 1, 1, "ng-container")(3, Dialog_Conditional_0_Conditional_1_Conditional_3_Template, 7, 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275styleMap(ctx_r1.sx("root"));
        \u0275\u0275classMap(ctx_r1.cn(ctx_r1.cx("root"), ctx_r1.styleClass()));
        \u0275\u0275property("pBind", ctx_r1.ptm("root"))("pFocusTrapDisabled", ctx_r1.focusTrapDisabled())("pMotion", ctx_r1.visible())("pMotionAppear", true)("pMotionName", ctx_r1.pcn("p-dialog"))("pMotionOptions", ctx_r1.computedMotionOptions());
        \u0275\u0275attribute("role", ctx_r1.role())("aria-labelledby", ctx_r1.ariaLabelledBy())("aria-modal", true)("data-p", ctx_r1.dataP());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx_r1.headlessTemplate() ? 2 : 3);
      }
    }
    function Dialog_Conditional_0_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 5);
        \u0275\u0275listener("pMotionOnAfterLeave", function Dialog_Conditional_0_Template_div_pMotionOnAfterLeave_0_listener() {
          \u0275\u0275restoreView(_r1);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1.onMaskAfterLeave());
        });
        \u0275\u0275conditionalCreate(1, Dialog_Conditional_0_Conditional_1_Template, 4, 15, "div", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275styleMap(ctx_r1.sx("mask"));
        \u0275\u0275classMap(ctx_r1.cn(ctx_r1.cx("mask"), ctx_r1.maskStyleClass()));
        \u0275\u0275property("pBind", ctx_r1.ptm("mask"))("pMotion", ctx_r1.maskVisible)("pMotionAppear", true)("pMotionEnterActiveClass", ctx_r1.maskEnterActiveClass())("pMotionLeaveActiveClass", ctx_r1.maskLeaveActiveClass())("pMotionOptions", ctx_r1.computedMaskMotionOptions());
        \u0275\u0275attribute("data-p-scrollblocker-active", ctx_r1.scrollBlockerActive())("data-p", ctx_r1.dataP());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1.renderDialog() ? 1 : -1);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: Dialog2,
      selectors: [["p-dialog"]],
      contentQueries: function Dialog_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx.headerTemplate, _c0, 4)(dirIndex, ctx.contentTemplate, _c1, 4)(dirIndex, ctx.footerTemplate, _c2, 4)(dirIndex, ctx.closeIconTemplate, _c3, 4)(dirIndex, ctx.maximizeIconTemplate, _c4, 4)(dirIndex, ctx.minimizeIconTemplate, _c5, 4)(dirIndex, ctx.headlessTemplate, _c6, 4);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(7);
        }
      },
      viewQuery: function Dialog_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.headerViewChild, _c7, 5)(ctx.contentViewChild, _c1, 5)(ctx.footerViewChild, _c2, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(3);
        }
      },
      inputs: {
        hostName: [1, "hostName"],
        header: [1, "header"],
        draggable: [1, "draggable"],
        resizable: [1, "resizable"],
        contentStyle: [1, "contentStyle"],
        contentStyleClass: [1, "contentStyleClass"],
        modal: [1, "modal"],
        closeOnEscape: [1, "closeOnEscape"],
        dismissableMask: [1, "dismissableMask"],
        rtl: [1, "rtl"],
        closable: [1, "closable"],
        breakpoints: [1, "breakpoints"],
        styleClass: [1, "styleClass"],
        maskStyleClass: [1, "maskStyleClass"],
        maskStyle: [1, "maskStyle"],
        showHeader: [1, "showHeader"],
        blockScroll: [1, "blockScroll"],
        autoZIndex: [1, "autoZIndex"],
        baseZIndex: [1, "baseZIndex"],
        minX: [1, "minX"],
        minY: [1, "minY"],
        focusOnShow: [1, "focusOnShow"],
        maximizable: [1, "maximizable"],
        keepInViewport: [1, "keepInViewport"],
        focusTrap: [1, "focusTrap"],
        maskMotionOptions: [1, "maskMotionOptions"],
        motionOptions: [1, "motionOptions"],
        closeIcon: [1, "closeIcon"],
        closeAriaLabel: [1, "closeAriaLabel"],
        closeTabindex: [1, "closeTabindex"],
        minimizeIcon: [1, "minimizeIcon"],
        maximizeIcon: [1, "maximizeIcon"],
        closeButtonProps: [1, "closeButtonProps"],
        maximizeButtonProps: [1, "maximizeButtonProps"],
        visible: [1, "visible"],
        style: [1, "style"],
        position: [1, "position"],
        role: [1, "role"],
        appendTo: [1, "appendTo"]
      },
      outputs: {
        visible: "visibleChange",
        onShow: "onShow",
        onHide: "onHide",
        onResizeInit: "onResizeInit",
        onResizeEnd: "onResizeEnd",
        onDragStart: "onDragStart",
        onDragEnd: "onDragEnd",
        onMaximize: "onMaximize"
      },
      features: [\u0275\u0275ProvidersFeature([
        DialogStyle,
        {
          provide: DIALOG_INSTANCE,
          useExisting: Dialog2
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Dialog2
        }
      ]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c9,
      decls: 1,
      vars: 1,
      consts: [["container", ""], ["content", ""], ["titlebar", ""], ["footer", ""], [3, "class", "style", "pBind", "pMotion", "pMotionAppear", "pMotionEnterActiveClass", "pMotionLeaveActiveClass", "pMotionOptions"], [3, "pMotionOnAfterLeave", "pBind", "pMotion", "pMotionAppear", "pMotionEnterActiveClass", "pMotionLeaveActiveClass", "pMotionOptions"], ["pFocusTrap", "", 3, "class", "style", "pBind", "pFocusTrapDisabled", "pMotion", "pMotionAppear", "pMotionName", "pMotionOptions"], ["pFocusTrap", "", 3, "pMotionOnBeforeEnter", "pMotionOnAfterEnter", "pMotionOnBeforeLeave", "pMotionOnAfterLeave", "pBind", "pFocusTrapDisabled", "pMotion", "pMotionAppear", "pMotionName", "pMotionOptions"], [4, "ngTemplateOutlet"], [3, "class", "pBind", "z-index"], [3, "class", "pBind"], [3, "pBind"], [3, "mousedown", "pBind"], [3, "id", "class", "pBind"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["type", "button", "iconOnly", "", 3, "pButton", "class", "tabindex", "pButtonPT", "pButtonUnstyled"], [3, "id", "pBind"], ["type", "button", "iconOnly", "", 3, "click", "keydown.enter", "pButton", "tabindex", "pButtonPT", "pButtonUnstyled"], [3, "class"], ["data-p-icon", "window-maximize"], ["data-p-icon", "window-minimize"], ["data-p-icon", "times"]],
      template: function Dialog_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef(_c8);
          \u0275\u0275conditionalCreate(0, Dialog_Conditional_0_Template, 2, 13, "div", 4);
        }
        if (rf & 2) {
          \u0275\u0275conditional(ctx.renderMask() ? 0 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, ButtonDirective, FocusTrap, Times, WindowMaximize, WindowMinimize, SharedModule, Bind, MotionModule, MotionDirective],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dialog, [{
    type: Component,
    args: [{
      selector: "p-dialog",
      standalone: true,
      imports: [
        NgTemplateOutlet,
        ButtonDirective,
        FocusTrap,
        Times,
        WindowMaximize,
        WindowMinimize,
        SharedModule,
        Bind,
        MotionModule
      ],
      template: `
        @if (renderMask()) {
            <div
                [class]="cn(cx('mask'), maskStyleClass())"
                [style]="sx('mask')"
                [pBind]="ptm('mask')"
                [pMotion]="maskVisible"
                [pMotionAppear]="true"
                [pMotionEnterActiveClass]="maskEnterActiveClass()"
                [pMotionLeaveActiveClass]="maskLeaveActiveClass()"
                [pMotionOptions]="computedMaskMotionOptions()"
                (pMotionOnAfterLeave)="onMaskAfterLeave()"
                [attr.data-p-scrollblocker-active]="scrollBlockerActive()"
                [attr.data-p]="dataP()"
            >
                @if (renderDialog()) {
                    <div
                        #container
                        [class]="cn(cx('root'), styleClass())"
                        [style]="sx('root')"
                        [pBind]="ptm('root')"
                        pFocusTrap
                        [pFocusTrapDisabled]="focusTrapDisabled()"
                        [pMotion]="visible()"
                        [pMotionAppear]="true"
                        [pMotionName]="pcn('p-dialog')"
                        [pMotionOptions]="computedMotionOptions()"
                        (pMotionOnBeforeEnter)="onBeforeEnter($event)"
                        (pMotionOnAfterEnter)="onAfterEnter()"
                        (pMotionOnBeforeLeave)="onBeforeLeave()"
                        (pMotionOnAfterLeave)="onAfterLeave()"
                        [attr.role]="role()"
                        [attr.aria-labelledby]="ariaLabelledBy()"
                        [attr.aria-modal]="true"
                        [attr.data-p]="dataP()"
                    >
                        @if (headlessTemplate()) {
                            <ng-container *ngTemplateOutlet="headlessTemplate()"></ng-container>
                        } @else {
                            @if (resizable()) {
                                <div [class]="cx('resizeHandle')" [pBind]="ptm('resizeHandle')" [style.z-index]="90" (mousedown)="initResize($event)"></div>
                            }
                            @if (showHeader()) {
                                <div #titlebar [class]="cx('header')" [pBind]="ptm('header')" (mousedown)="initDrag($event)">
                                    @if (!headerTemplate()) {
                                        <span [id]="ariaLabelledBy()" [class]="cx('title')" [pBind]="ptm('title')">{{ header() }}</span>
                                    }
                                    <ng-container *ngTemplateOutlet="headerTemplate(); context: headerTemplateContext()"></ng-container>
                                    <div [class]="cx('headerActions')" [pBind]="ptm('headerActions')">
                                        @if (maximizable()) {
                                            <button
                                                type="button"
                                                iconOnly
                                                [pButton]="maximizeButtonProps()"
                                                [class]="cx('pcMaximizeButton')"
                                                [tabindex]="maximizeButtonTabindex()"
                                                [attr.aria-label]="maximizeButtonAriaLabel()"
                                                [attr.data-pc-group-section]="'headericon'"
                                                [pButtonPT]="ptm('pcMaximizeButton')"
                                                [pButtonUnstyled]="unstyled()"
                                                (click)="maximize()"
                                                (keydown.enter)="maximize()"
                                            >
                                                @if (showToggleIcon()) {
                                                    <span [class]="toggleIcon()"></span>
                                                }
                                                @if (showDefaultMaximizeIcon()) {
                                                    @if (showMaximizeSvg()) {
                                                        <svg data-p-icon="window-maximize" />
                                                    }
                                                    @if (showMinimizeSvg()) {
                                                        <svg data-p-icon="window-minimize" />
                                                    }
                                                }
                                                @if (showMaximizeIconTemplate()) {
                                                    <ng-container *ngTemplateOutlet="maximizeIconTemplate()"></ng-container>
                                                }
                                                @if (showMinimizeIconTemplate()) {
                                                    <ng-container *ngTemplateOutlet="minimizeIconTemplate()"></ng-container>
                                                }
                                            </button>
                                        }
                                        @if (closable()) {
                                            <button
                                                type="button"
                                                iconOnly
                                                [pButton]="closeButtonProps()"
                                                [class]="cx('pcCloseButton')"
                                                [tabindex]="closeTabindex()"
                                                [attr.aria-label]="closeAriaLabel()"
                                                [attr.data-pc-group-section]="'headericon'"
                                                [pButtonPT]="ptm('pcCloseButton')"
                                                [pButtonUnstyled]="unstyled()"
                                                (click)="close($event)"
                                                (keydown.enter)="close($event)"
                                            >
                                                @if (showDefaultCloseIcon()) {
                                                    @if (closeIcon()) {
                                                        <span [class]="closeIcon()"></span>
                                                    } @else {
                                                        <svg data-p-icon="times" />
                                                    }
                                                }
                                                @if (closeIconTemplate()) {
                                                    <ng-container *ngTemplateOutlet="closeIconTemplate()"></ng-container>
                                                }
                                            </button>
                                        }
                                    </div>
                                </div>
                            }
                            <div #content [class]="cn(cx('content'), contentStyleClass())" [style]="contentStyle()" [pBind]="ptm('content')">
                                <ng-content></ng-content>
                                @if (contentTemplate()) {
                                    <ng-container *ngTemplateOutlet="contentTemplate()"></ng-container>
                                }
                            </div>
                            @if (footerTemplate()) {
                                <div #footer [class]="cx('footer')" [pBind]="ptm('footer')">
                                    <ng-content select="p-footer"></ng-content>
                                    <ng-container *ngTemplateOutlet="footerTemplate()"></ng-container>
                                </div>
                            }
                        }
                    </div>
                }
            </div>
        }
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [
        DialogStyle,
        {
          provide: DIALOG_INSTANCE,
          useExisting: Dialog
        },
        {
          provide: PARENT_INSTANCE,
          useExisting: Dialog
        }
      ],
      hostDirectives: [Bind]
    }]
  }], () => [], {
    hostName: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hostName",
        required: false
      }]
    }],
    header: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "header",
        required: false
      }]
    }],
    draggable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "draggable",
        required: false
      }]
    }],
    resizable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "resizable",
        required: false
      }]
    }],
    contentStyle: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "contentStyle",
        required: false
      }]
    }],
    contentStyleClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "contentStyleClass",
        required: false
      }]
    }],
    modal: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "modal",
        required: false
      }]
    }],
    closeOnEscape: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeOnEscape",
        required: false
      }]
    }],
    dismissableMask: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dismissableMask",
        required: false
      }]
    }],
    rtl: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rtl",
        required: false
      }]
    }],
    closable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closable",
        required: false
      }]
    }],
    breakpoints: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "breakpoints",
        required: false
      }]
    }],
    styleClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "styleClass",
        required: false
      }]
    }],
    maskStyleClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maskStyleClass",
        required: false
      }]
    }],
    maskStyle: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maskStyle",
        required: false
      }]
    }],
    showHeader: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "showHeader",
        required: false
      }]
    }],
    blockScroll: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "blockScroll",
        required: false
      }]
    }],
    autoZIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "autoZIndex",
        required: false
      }]
    }],
    baseZIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "baseZIndex",
        required: false
      }]
    }],
    minX: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "minX",
        required: false
      }]
    }],
    minY: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "minY",
        required: false
      }]
    }],
    focusOnShow: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusOnShow",
        required: false
      }]
    }],
    maximizable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maximizable",
        required: false
      }]
    }],
    keepInViewport: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "keepInViewport",
        required: false
      }]
    }],
    focusTrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusTrap",
        required: false
      }]
    }],
    maskMotionOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maskMotionOptions",
        required: false
      }]
    }],
    motionOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "motionOptions",
        required: false
      }]
    }],
    closeIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeIcon",
        required: false
      }]
    }],
    closeAriaLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeAriaLabel",
        required: false
      }]
    }],
    closeTabindex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeTabindex",
        required: false
      }]
    }],
    minimizeIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "minimizeIcon",
        required: false
      }]
    }],
    maximizeIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maximizeIcon",
        required: false
      }]
    }],
    closeButtonProps: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeButtonProps",
        required: false
      }]
    }],
    maximizeButtonProps: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maximizeButtonProps",
        required: false
      }]
    }],
    visible: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "visible",
        required: false
      }]
    }, {
      type: Output,
      args: ["visibleChange"]
    }],
    style: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "style",
        required: false
      }]
    }],
    position: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "position",
        required: false
      }]
    }],
    role: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "role",
        required: false
      }]
    }],
    appendTo: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "appendTo",
        required: false
      }]
    }],
    onShow: [{
      type: Output,
      args: ["onShow"]
    }],
    onHide: [{
      type: Output,
      args: ["onHide"]
    }],
    onResizeInit: [{
      type: Output,
      args: ["onResizeInit"]
    }],
    onResizeEnd: [{
      type: Output,
      args: ["onResizeEnd"]
    }],
    onDragStart: [{
      type: Output,
      args: ["onDragStart"]
    }],
    onDragEnd: [{
      type: Output,
      args: ["onDragEnd"]
    }],
    onMaximize: [{
      type: Output,
      args: ["onMaximize"]
    }],
    headerViewChild: [{
      type: ViewChild,
      args: ["titlebar", { isSignal: true }]
    }],
    contentViewChild: [{
      type: ViewChild,
      args: ["content", { isSignal: true }]
    }],
    footerViewChild: [{
      type: ViewChild,
      args: ["footer", { isSignal: true }]
    }],
    headerTemplate: [{
      type: ContentChild,
      args: ["header", {
        descendants: false,
        isSignal: true
      }]
    }],
    contentTemplate: [{
      type: ContentChild,
      args: ["content", {
        descendants: false,
        isSignal: true
      }]
    }],
    footerTemplate: [{
      type: ContentChild,
      args: ["footer", {
        descendants: false,
        isSignal: true
      }]
    }],
    closeIconTemplate: [{
      type: ContentChild,
      args: ["closeicon", {
        descendants: false,
        isSignal: true
      }]
    }],
    maximizeIconTemplate: [{
      type: ContentChild,
      args: ["maximizeicon", {
        descendants: false,
        isSignal: true
      }]
    }],
    minimizeIconTemplate: [{
      type: ContentChild,
      args: ["minimizeicon", {
        descendants: false,
        isSignal: true
      }]
    }],
    headlessTemplate: [{
      type: ContentChild,
      args: ["headless", {
        descendants: false,
        isSignal: true
      }]
    }]
  });
})();
var DialogModule = class DialogModule2 {
  static \u0275fac = function DialogModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || DialogModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: DialogModule2,
    imports: [Dialog, SharedModule],
    exports: [Dialog, SharedModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Dialog, SharedModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogModule, [{
    type: NgModule,
    args: [{
      imports: [Dialog, SharedModule],
      exports: [Dialog, SharedModule]
    }]
  }], null, null);
})();

export {
  rt,
  be,
  zindexutils_default,
  BaseStyle,
  providePrimeNG,
  ICON_TEMPLATE,
  CoreIcon,
  Times,
  getShadowRoot,
  PARENT_INSTANCE,
  BaseComponent,
  Bind,
  BindModule,
  AutoFocus,
  ButtonDirective,
  MotionDirective,
  MotionModule,
  Dialog
};
//# debugId=fcc0cd05-54f3-5705-a444-3d8aa5af0c81
//# sourceMappingURL=chunk-EYEPYGZ5.js.map
