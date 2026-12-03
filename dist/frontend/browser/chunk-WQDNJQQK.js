import {
  NavbarComponent,
  SidebarComponent
} from "./chunk-J5Z2VIE7.js";
import {
  TaskService
} from "./chunk-NT55EZFW.js";
import {
  BaseComponent,
  BaseStyle,
  Bind,
  BindModule,
  Dialog
} from "./chunk-EYEPYGZ5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-J7F7AXT7.js";
import "./chunk-7YKP5DFM.js";
import {
  ConfirmationService,
  MessageService,
  SharedModule
} from "./chunk-MRFW7QM6.js";
import {
  AuthService,
  CommonModule,
  DatePipe,
  HttpClient,
  NgClass,
  environment,
  isPlatformBrowser
} from "./chunk-7ZAZZXYT.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  InjectionToken,
  Input,
  NgModule,
  Output,
  ViewEncapsulation,
  booleanAttribute,
  catchError,
  computed,
  delay,
  effect,
  inject,
  input,
  map,
  of,
  output,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MEIOYS3R.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-7PLCLRNK.js";

// node_modules/@kurkle/color/dist/color.esm.js
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */
function round(v) {
  return v + 0.5 | 0;
}
var lim = (v, l, h) => Math.max(Math.min(v, h), l);
function p2b(v) {
  return lim(round(v * 2.55), 0, 255);
}
function n2b(v) {
  return lim(round(v * 255), 0, 255);
}
function b2n(v) {
  return lim(round(v / 2.55) / 100, 0, 1);
}
function n2p(v) {
  return lim(round(v * 100), 0, 100);
}
var map$1 = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, a: 10, b: 11, c: 12, d: 13, e: 14, f: 15 };
var hex = [..."0123456789ABCDEF"];
var h1 = (b) => hex[b & 15];
var h2 = (b) => hex[(b & 240) >> 4] + hex[b & 15];
var eq = (b) => (b & 240) >> 4 === (b & 15);
var isShort = (v) => eq(v.r) && eq(v.g) && eq(v.b) && eq(v.a);
function hexParse(str) {
  var len = str.length;
  var ret;
  if (str[0] === "#") {
    if (len === 4 || len === 5) {
      ret = {
        r: 255 & map$1[str[1]] * 17,
        g: 255 & map$1[str[2]] * 17,
        b: 255 & map$1[str[3]] * 17,
        a: len === 5 ? map$1[str[4]] * 17 : 255
      };
    } else if (len === 7 || len === 9) {
      ret = {
        r: map$1[str[1]] << 4 | map$1[str[2]],
        g: map$1[str[3]] << 4 | map$1[str[4]],
        b: map$1[str[5]] << 4 | map$1[str[6]],
        a: len === 9 ? map$1[str[7]] << 4 | map$1[str[8]] : 255
      };
    }
  }
  return ret;
}
var alpha = (a, f) => a < 255 ? f(a) : "";
function hexString(v) {
  var f = isShort(v) ? h1 : h2;
  return v ? "#" + f(v.r) + f(v.g) + f(v.b) + alpha(v.a, f) : void 0;
}
var HUE_RE = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function hsl2rgbn(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n, k = (n + h / 30) % 12) => l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  return [f(0), f(8), f(4)];
}
function hsv2rgbn(h, s, v) {
  const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
  return [f(5), f(3), f(1)];
}
function hwb2rgbn(h, w, b) {
  const rgb = hsl2rgbn(h, 1, 0.5);
  let i;
  if (w + b > 1) {
    i = 1 / (w + b);
    w *= i;
    b *= i;
  }
  for (i = 0; i < 3; i++) {
    rgb[i] *= 1 - w - b;
    rgb[i] += w;
  }
  return rgb;
}
function hueValue(r, g, b, d, max) {
  if (r === max) {
    return (g - b) / d + (g < b ? 6 : 0);
  }
  if (g === max) {
    return (b - r) / d + 2;
  }
  return (r - g) / d + 4;
}
function rgb2hsl(v) {
  const range = 255;
  const r = v.r / range;
  const g = v.g / range;
  const b = v.b / range;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h, s, d;
  if (max !== min) {
    d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = hueValue(r, g, b, d, max);
    h = h * 60 + 0.5;
  }
  return [h | 0, s || 0, l];
}
function calln(f, a, b, c) {
  return (Array.isArray(a) ? f(a[0], a[1], a[2]) : f(a, b, c)).map(n2b);
}
function hsl2rgb(h, s, l) {
  return calln(hsl2rgbn, h, s, l);
}
function hwb2rgb(h, w, b) {
  return calln(hwb2rgbn, h, w, b);
}
function hsv2rgb(h, s, v) {
  return calln(hsv2rgbn, h, s, v);
}
function hue(h) {
  return (h % 360 + 360) % 360;
}
function hueParse(str) {
  const m = HUE_RE.exec(str);
  let a = 255;
  let v;
  if (!m) {
    return;
  }
  if (m[5] !== v) {
    a = m[6] ? p2b(+m[5]) : n2b(+m[5]);
  }
  const h = hue(+m[2]);
  const p1 = +m[3] / 100;
  const p2 = +m[4] / 100;
  if (m[1] === "hwb") {
    v = hwb2rgb(h, p1, p2);
  } else if (m[1] === "hsv") {
    v = hsv2rgb(h, p1, p2);
  } else {
    v = hsl2rgb(h, p1, p2);
  }
  return {
    r: v[0],
    g: v[1],
    b: v[2],
    a
  };
}
function rotate(v, deg) {
  var h = rgb2hsl(v);
  h[0] = hue(h[0] + deg);
  h = hsl2rgb(h);
  v.r = h[0];
  v.g = h[1];
  v.b = h[2];
}
function hslString(v) {
  if (!v) {
    return;
  }
  const a = rgb2hsl(v);
  const h = a[0];
  const s = n2p(a[1]);
  const l = n2p(a[2]);
  return v.a < 255 ? `hsla(${h}, ${s}%, ${l}%, ${b2n(v.a)})` : `hsl(${h}, ${s}%, ${l}%)`;
}
var map2 = {
  x: "dark",
  Z: "light",
  Y: "re",
  X: "blu",
  W: "gr",
  V: "medium",
  U: "slate",
  A: "ee",
  T: "ol",
  S: "or",
  B: "ra",
  C: "lateg",
  D: "ights",
  R: "in",
  Q: "turquois",
  E: "hi",
  P: "ro",
  O: "al",
  N: "le",
  M: "de",
  L: "yello",
  F: "en",
  K: "ch",
  G: "arks",
  H: "ea",
  I: "ightg",
  J: "wh"
};
var names$1 = {
  OiceXe: "f0f8ff",
  antiquewEte: "faebd7",
  aqua: "ffff",
  aquamarRe: "7fffd4",
  azuY: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "0",
  blanKedOmond: "ffebcd",
  Xe: "ff",
  XeviTet: "8a2be2",
  bPwn: "a52a2a",
  burlywood: "deb887",
  caMtXe: "5f9ea0",
  KartYuse: "7fff00",
  KocTate: "d2691e",
  cSO: "ff7f50",
  cSnflowerXe: "6495ed",
  cSnsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "ffff",
  xXe: "8b",
  xcyan: "8b8b",
  xgTMnPd: "b8860b",
  xWay: "a9a9a9",
  xgYF: "6400",
  xgYy: "a9a9a9",
  xkhaki: "bdb76b",
  xmagFta: "8b008b",
  xTivegYF: "556b2f",
  xSange: "ff8c00",
  xScEd: "9932cc",
  xYd: "8b0000",
  xsOmon: "e9967a",
  xsHgYF: "8fbc8f",
  xUXe: "483d8b",
  xUWay: "2f4f4f",
  xUgYy: "2f4f4f",
  xQe: "ced1",
  xviTet: "9400d3",
  dAppRk: "ff1493",
  dApskyXe: "bfff",
  dimWay: "696969",
  dimgYy: "696969",
  dodgerXe: "1e90ff",
  fiYbrick: "b22222",
  flSOwEte: "fffaf0",
  foYstWAn: "228b22",
  fuKsia: "ff00ff",
  gaRsbSo: "dcdcdc",
  ghostwEte: "f8f8ff",
  gTd: "ffd700",
  gTMnPd: "daa520",
  Way: "808080",
  gYF: "8000",
  gYFLw: "adff2f",
  gYy: "808080",
  honeyMw: "f0fff0",
  hotpRk: "ff69b4",
  RdianYd: "cd5c5c",
  Rdigo: "4b0082",
  ivSy: "fffff0",
  khaki: "f0e68c",
  lavFMr: "e6e6fa",
  lavFMrXsh: "fff0f5",
  lawngYF: "7cfc00",
  NmoncEffon: "fffacd",
  ZXe: "add8e6",
  ZcSO: "f08080",
  Zcyan: "e0ffff",
  ZgTMnPdLw: "fafad2",
  ZWay: "d3d3d3",
  ZgYF: "90ee90",
  ZgYy: "d3d3d3",
  ZpRk: "ffb6c1",
  ZsOmon: "ffa07a",
  ZsHgYF: "20b2aa",
  ZskyXe: "87cefa",
  ZUWay: "778899",
  ZUgYy: "778899",
  ZstAlXe: "b0c4de",
  ZLw: "ffffe0",
  lime: "ff00",
  limegYF: "32cd32",
  lRF: "faf0e6",
  magFta: "ff00ff",
  maPon: "800000",
  VaquamarRe: "66cdaa",
  VXe: "cd",
  VScEd: "ba55d3",
  VpurpN: "9370db",
  VsHgYF: "3cb371",
  VUXe: "7b68ee",
  VsprRggYF: "fa9a",
  VQe: "48d1cc",
  VviTetYd: "c71585",
  midnightXe: "191970",
  mRtcYam: "f5fffa",
  mistyPse: "ffe4e1",
  moccasR: "ffe4b5",
  navajowEte: "ffdead",
  navy: "80",
  Tdlace: "fdf5e6",
  Tive: "808000",
  TivedBb: "6b8e23",
  Sange: "ffa500",
  SangeYd: "ff4500",
  ScEd: "da70d6",
  pOegTMnPd: "eee8aa",
  pOegYF: "98fb98",
  pOeQe: "afeeee",
  pOeviTetYd: "db7093",
  papayawEp: "ffefd5",
  pHKpuff: "ffdab9",
  peru: "cd853f",
  pRk: "ffc0cb",
  plum: "dda0dd",
  powMrXe: "b0e0e6",
  purpN: "800080",
  YbeccapurpN: "663399",
  Yd: "ff0000",
  Psybrown: "bc8f8f",
  PyOXe: "4169e1",
  saddNbPwn: "8b4513",
  sOmon: "fa8072",
  sandybPwn: "f4a460",
  sHgYF: "2e8b57",
  sHshell: "fff5ee",
  siFna: "a0522d",
  silver: "c0c0c0",
  skyXe: "87ceeb",
  UXe: "6a5acd",
  UWay: "708090",
  UgYy: "708090",
  snow: "fffafa",
  sprRggYF: "ff7f",
  stAlXe: "4682b4",
  tan: "d2b48c",
  teO: "8080",
  tEstN: "d8bfd8",
  tomato: "ff6347",
  Qe: "40e0d0",
  viTet: "ee82ee",
  JHt: "f5deb3",
  wEte: "ffffff",
  wEtesmoke: "f5f5f5",
  Lw: "ffff00",
  LwgYF: "9acd32"
};
function unpack() {
  const unpacked = {};
  const keys = Object.keys(names$1);
  const tkeys = Object.keys(map2);
  let i, j, k, ok, nk;
  for (i = 0; i < keys.length; i++) {
    ok = nk = keys[i];
    for (j = 0; j < tkeys.length; j++) {
      k = tkeys[j];
      nk = nk.replace(k, map2[k]);
    }
    k = parseInt(names$1[ok], 16);
    unpacked[nk] = [k >> 16 & 255, k >> 8 & 255, k & 255];
  }
  return unpacked;
}
var names;
function nameParse(str) {
  if (!names) {
    names = unpack();
    names.transparent = [0, 0, 0, 0];
  }
  const a = names[str.toLowerCase()];
  return a && {
    r: a[0],
    g: a[1],
    b: a[2],
    a: a.length === 4 ? a[3] : 255
  };
}
var RGB_RE = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function rgbParse(str) {
  const m = RGB_RE.exec(str);
  let a = 255;
  let r, g, b;
  if (!m) {
    return;
  }
  if (m[7] !== r) {
    const v = +m[7];
    a = m[8] ? p2b(v) : lim(v * 255, 0, 255);
  }
  r = +m[1];
  g = +m[3];
  b = +m[5];
  r = 255 & (m[2] ? p2b(r) : lim(r, 0, 255));
  g = 255 & (m[4] ? p2b(g) : lim(g, 0, 255));
  b = 255 & (m[6] ? p2b(b) : lim(b, 0, 255));
  return {
    r,
    g,
    b,
    a
  };
}
function rgbString(v) {
  return v && (v.a < 255 ? `rgba(${v.r}, ${v.g}, ${v.b}, ${b2n(v.a)})` : `rgb(${v.r}, ${v.g}, ${v.b})`);
}
var to = (v) => v <= 31308e-7 ? v * 12.92 : Math.pow(v, 1 / 2.4) * 1.055 - 0.055;
var from = (v) => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
function interpolate(rgb1, rgb2, t) {
  const r = from(b2n(rgb1.r));
  const g = from(b2n(rgb1.g));
  const b = from(b2n(rgb1.b));
  return {
    r: n2b(to(r + t * (from(b2n(rgb2.r)) - r))),
    g: n2b(to(g + t * (from(b2n(rgb2.g)) - g))),
    b: n2b(to(b + t * (from(b2n(rgb2.b)) - b))),
    a: rgb1.a + t * (rgb2.a - rgb1.a)
  };
}
function modHSL(v, i, ratio) {
  if (v) {
    let tmp = rgb2hsl(v);
    tmp[i] = Math.max(0, Math.min(tmp[i] + tmp[i] * ratio, i === 0 ? 360 : 1));
    tmp = hsl2rgb(tmp);
    v.r = tmp[0];
    v.g = tmp[1];
    v.b = tmp[2];
  }
}
function clone(v, proto) {
  return v ? Object.assign(proto || {}, v) : v;
}
function fromObject(input2) {
  var v = { r: 0, g: 0, b: 0, a: 255 };
  if (Array.isArray(input2)) {
    if (input2.length >= 3) {
      v = { r: input2[0], g: input2[1], b: input2[2], a: 255 };
      if (input2.length > 3) {
        v.a = n2b(input2[3]);
      }
    }
  } else {
    v = clone(input2, { r: 0, g: 0, b: 0, a: 1 });
    v.a = n2b(v.a);
  }
  return v;
}
function functionParse(str) {
  if (str.charAt(0) === "r") {
    return rgbParse(str);
  }
  return hueParse(str);
}
var Color = class _Color {
  constructor(input2) {
    if (input2 instanceof _Color) {
      return input2;
    }
    const type = typeof input2;
    let v;
    if (type === "object") {
      v = fromObject(input2);
    } else if (type === "string") {
      v = hexParse(input2) || nameParse(input2) || functionParse(input2);
    }
    this._rgb = v;
    this._valid = !!v;
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var v = clone(this._rgb);
    if (v) {
      v.a = b2n(v.a);
    }
    return v;
  }
  set rgb(obj) {
    this._rgb = fromObject(obj);
  }
  rgbString() {
    return this._valid ? rgbString(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? hexString(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? hslString(this._rgb) : void 0;
  }
  mix(color2, weight) {
    if (color2) {
      const c1 = this.rgb;
      const c2 = color2.rgb;
      let w2;
      const p = weight === w2 ? 0.5 : weight;
      const w = 2 * p - 1;
      const a = c1.a - c2.a;
      const w1 = ((w * a === -1 ? w : (w + a) / (1 + w * a)) + 1) / 2;
      w2 = 1 - w1;
      c1.r = 255 & w1 * c1.r + w2 * c2.r + 0.5;
      c1.g = 255 & w1 * c1.g + w2 * c2.g + 0.5;
      c1.b = 255 & w1 * c1.b + w2 * c2.b + 0.5;
      c1.a = p * c1.a + (1 - p) * c2.a;
      this.rgb = c1;
    }
    return this;
  }
  interpolate(color2, t) {
    if (color2) {
      this._rgb = interpolate(this._rgb, color2._rgb, t);
    }
    return this;
  }
  clone() {
    return new _Color(this.rgb);
  }
  alpha(a) {
    this._rgb.a = n2b(a);
    return this;
  }
  clearer(ratio) {
    const rgb = this._rgb;
    rgb.a *= 1 - ratio;
    return this;
  }
  greyscale() {
    const rgb = this._rgb;
    const val = round(rgb.r * 0.3 + rgb.g * 0.59 + rgb.b * 0.11);
    rgb.r = rgb.g = rgb.b = val;
    return this;
  }
  opaquer(ratio) {
    const rgb = this._rgb;
    rgb.a *= 1 + ratio;
    return this;
  }
  negate() {
    const v = this._rgb;
    v.r = 255 - v.r;
    v.g = 255 - v.g;
    v.b = 255 - v.b;
    return this;
  }
  lighten(ratio) {
    modHSL(this._rgb, 2, ratio);
    return this;
  }
  darken(ratio) {
    modHSL(this._rgb, 2, -ratio);
    return this;
  }
  saturate(ratio) {
    modHSL(this._rgb, 1, ratio);
    return this;
  }
  desaturate(ratio) {
    modHSL(this._rgb, 1, -ratio);
    return this;
  }
  rotate(deg) {
    rotate(this._rgb, deg);
    return this;
  }
};

// node_modules/chart.js/dist/chunks/index.js
/*!
 * Chart.js v4.6.1
 * https://www.chartjs.org
 * (c) 2026 Chart.js Contributors
 * Released under the MIT License
 */
function noop() {
}
var uid = /* @__PURE__ */ (() => {
  let id = 0;
  return () => id++;
})();
function isNullOrUndef(value) {
  return value === null || value === void 0;
}
function isArray(value) {
  if (Array.isArray && Array.isArray(value)) {
    return true;
  }
  const type = Object.prototype.toString.call(value);
  if (type.slice(0, 7) === "[object" && type.slice(-6) === "Array]") {
    return true;
  }
  return false;
}
function isObject(value) {
  return value !== null && Object.prototype.toString.call(value) === "[object Object]";
}
function isNumberFinite(value) {
  return (typeof value === "number" || value instanceof Number) && isFinite(+value);
}
function finiteOrDefault(value, defaultValue) {
  return isNumberFinite(value) ? value : defaultValue;
}
function valueOrDefault(value, defaultValue) {
  return typeof value === "undefined" ? defaultValue : value;
}
var toPercentage = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 : +value / dimension;
var toDimension = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 * dimension : +value;
function callback(fn, args, thisArg) {
  if (fn && typeof fn.call === "function") {
    return fn.apply(thisArg, args);
  }
}
function each(loopable, fn, thisArg, reverse) {
  let i, len, keys;
  if (isArray(loopable)) {
    len = loopable.length;
    if (reverse) {
      for (i = len - 1; i >= 0; i--) {
        fn.call(thisArg, loopable[i], i);
      }
    } else {
      for (i = 0; i < len; i++) {
        fn.call(thisArg, loopable[i], i);
      }
    }
  } else if (isObject(loopable)) {
    keys = Object.keys(loopable);
    len = keys.length;
    for (i = 0; i < len; i++) {
      fn.call(thisArg, loopable[keys[i]], keys[i]);
    }
  }
}
function _elementsEqual(a0, a1) {
  let i, ilen, v0, v1;
  if (!a0 || !a1 || a0.length !== a1.length) {
    return false;
  }
  for (i = 0, ilen = a0.length; i < ilen; ++i) {
    v0 = a0[i];
    v1 = a1[i];
    if (v0.datasetIndex !== v1.datasetIndex || v0.index !== v1.index) {
      return false;
    }
  }
  return true;
}
function clone2(source) {
  if (isArray(source)) {
    return source.map(clone2);
  }
  if (isObject(source)) {
    const target = /* @__PURE__ */ Object.create(null);
    const keys = Object.keys(source);
    const klen = keys.length;
    let k = 0;
    for (; k < klen; ++k) {
      target[keys[k]] = clone2(source[keys[k]]);
    }
    return target;
  }
  return source;
}
function isValidKey(key) {
  return [
    "__proto__",
    "prototype",
    "constructor"
  ].indexOf(key) === -1;
}
function _merger(key, target, source, options) {
  if (!isValidKey(key)) {
    return;
  }
  const tval = target[key];
  const sval = source[key];
  if (isObject(tval) && isObject(sval)) {
    merge(tval, sval, options);
  } else {
    target[key] = clone2(sval);
  }
}
function merge(target, source, options) {
  const sources = isArray(source) ? source : [
    source
  ];
  const ilen = sources.length;
  if (!isObject(target)) {
    return target;
  }
  options = options || {};
  const merger = options.merger || _merger;
  let current;
  for (let i = 0; i < ilen; ++i) {
    current = sources[i];
    if (!isObject(current)) {
      continue;
    }
    const keys = Object.keys(current);
    for (let k = 0, klen = keys.length; k < klen; ++k) {
      merger(keys[k], target, current, options);
    }
  }
  return target;
}
function mergeIf(target, source) {
  return merge(target, source, {
    merger: _mergerIf
  });
}
function _mergerIf(key, target, source) {
  if (!isValidKey(key)) {
    return;
  }
  const tval = target[key];
  const sval = source[key];
  if (isObject(tval) && isObject(sval)) {
    mergeIf(tval, sval);
  } else if (!Object.prototype.hasOwnProperty.call(target, key)) {
    target[key] = clone2(sval);
  }
}
var keyResolvers = {
  // Chart.helpers.core resolveObjectKey should resolve empty key to root object
  "": (v) => v,
  // default resolvers
  x: (o) => o.x,
  y: (o) => o.y
};
function _splitKey(key) {
  const parts = key.split(".");
  const keys = [];
  let tmp = "";
  for (const part of parts) {
    tmp += part;
    if (tmp.endsWith("\\")) {
      tmp = tmp.slice(0, -1) + ".";
    } else {
      keys.push(tmp);
      tmp = "";
    }
  }
  return keys;
}
function _getKeyResolver(key) {
  const keys = _splitKey(key);
  return (obj) => {
    for (const k of keys) {
      if (k === "") {
        break;
      }
      obj = obj && obj[k];
    }
    return obj;
  };
}
function resolveObjectKey(obj, key) {
  const resolver = keyResolvers[key] || (keyResolvers[key] = _getKeyResolver(key));
  return resolver(obj);
}
function _capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
var defined = (value) => typeof value !== "undefined";
var isFunction = (value) => typeof value === "function";
var setsEqual = (a, b) => {
  if (a.size !== b.size) {
    return false;
  }
  for (const item of a) {
    if (!b.has(item)) {
      return false;
    }
  }
  return true;
};
function _isClickEvent(e) {
  return e.type === "mouseup" || e.type === "click" || e.type === "contextmenu";
}
var PI = Math.PI;
var TAU = 2 * PI;
var PITAU = TAU + PI;
var INFINITY = Number.POSITIVE_INFINITY;
var RAD_PER_DEG = PI / 180;
var HALF_PI = PI / 2;
var QUARTER_PI = PI / 4;
var TWO_THIRDS_PI = PI * 2 / 3;
var log10 = Math.log10;
var sign = Math.sign;
function almostEquals(x, y, epsilon) {
  return Math.abs(x - y) < epsilon;
}
function niceNum(range) {
  const roundedRange = Math.round(range);
  range = almostEquals(range, roundedRange, range / 1e3) ? roundedRange : range;
  const niceRange = Math.pow(10, Math.floor(log10(range)));
  const fraction = range / niceRange;
  const niceFraction = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return niceFraction * niceRange;
}
function _factorize(value) {
  const result = [];
  const sqrt = Math.sqrt(value);
  let i;
  for (i = 1; i < sqrt; i++) {
    if (value % i === 0) {
      result.push(i);
      result.push(value / i);
    }
  }
  if (sqrt === (sqrt | 0)) {
    result.push(sqrt);
  }
  result.sort((a, b) => a - b).pop();
  return result;
}
function isNonPrimitive(n) {
  return typeof n === "symbol" || typeof n === "object" && n !== null && !(Symbol.toPrimitive in n || "toString" in n || "valueOf" in n);
}
function isNumber(n) {
  return !isNonPrimitive(n) && !isNaN(parseFloat(n)) && isFinite(n);
}
function almostWhole(x, epsilon) {
  const rounded = Math.round(x);
  return rounded - epsilon <= x && rounded + epsilon >= x;
}
function _setMinAndMaxByKey(array, target, property) {
  let i, ilen, value;
  for (i = 0, ilen = array.length; i < ilen; i++) {
    value = array[i][property];
    if (!isNaN(value)) {
      target.min = Math.min(target.min, value);
      target.max = Math.max(target.max, value);
    }
  }
}
function toRadians(degrees) {
  return degrees * (PI / 180);
}
function toDegrees(radians) {
  return radians * (180 / PI);
}
function _decimalPlaces(x) {
  if (!isNumberFinite(x)) {
    return;
  }
  let e = 1;
  let p = 0;
  while (Math.round(x * e) / e !== x) {
    e *= 10;
    p++;
  }
  return p;
}
function getAngleFromPoint(centrePoint, anglePoint) {
  const distanceFromXCenter = anglePoint.x - centrePoint.x;
  const distanceFromYCenter = anglePoint.y - centrePoint.y;
  const radialDistanceFromCenter = Math.sqrt(distanceFromXCenter * distanceFromXCenter + distanceFromYCenter * distanceFromYCenter);
  let angle = Math.atan2(distanceFromYCenter, distanceFromXCenter);
  if (angle < -0.5 * PI) {
    angle += TAU;
  }
  return {
    angle,
    distance: radialDistanceFromCenter
  };
}
function distanceBetweenPoints(pt1, pt2) {
  return Math.sqrt(Math.pow(pt2.x - pt1.x, 2) + Math.pow(pt2.y - pt1.y, 2));
}
function _angleDiff(a, b) {
  return (a - b + PITAU) % TAU - PI;
}
function _normalizeAngle(a) {
  return (a % TAU + TAU) % TAU;
}
function _angleBetween(angle, start, end, sameAngleIsFullCircle) {
  const a = _normalizeAngle(angle);
  const s = _normalizeAngle(start);
  const e = _normalizeAngle(end);
  const angleToStart = _normalizeAngle(s - a);
  const angleToEnd = _normalizeAngle(e - a);
  const startToAngle = _normalizeAngle(a - s);
  const endToAngle = _normalizeAngle(a - e);
  return a === s || a === e || sameAngleIsFullCircle && s === e || angleToStart > angleToEnd && startToAngle < endToAngle;
}
function _limitValue(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function _int16Range(value) {
  return _limitValue(value, -32768, 32767);
}
function _isBetween(value, start, end, epsilon = 1e-6) {
  return value >= Math.min(start, end) - epsilon && value <= Math.max(start, end) + epsilon;
}
function _lookup(table, value, cmp) {
  cmp = cmp || ((index2) => table[index2] < value);
  let hi = table.length - 1;
  let lo = 0;
  let mid;
  while (hi - lo > 1) {
    mid = lo + hi >> 1;
    if (cmp(mid)) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return {
    lo,
    hi
  };
}
var _lookupByKey = (table, key, value, last) => _lookup(table, value, last ? (index2) => {
  const ti = table[index2][key];
  return ti < value || ti === value && table[index2 + 1][key] === value;
} : (index2) => table[index2][key] < value);
var _rlookupByKey = (table, key, value) => _lookup(table, value, (index2) => table[index2][key] >= value);
function _filterBetween(values, min, max) {
  let start = 0;
  let end = values.length;
  while (start < end && values[start] < min) {
    start++;
  }
  while (end > start && values[end - 1] > max) {
    end--;
  }
  return start > 0 || end < values.length ? values.slice(start, end) : values;
}
var arrayEvents = [
  "push",
  "pop",
  "shift",
  "splice",
  "unshift"
];
function listenArrayEvents(array, listener) {
  if (array._chartjs) {
    array._chartjs.listeners.push(listener);
    return;
  }
  Object.defineProperty(array, "_chartjs", {
    configurable: true,
    enumerable: false,
    value: {
      listeners: [
        listener
      ]
    }
  });
  arrayEvents.forEach((key) => {
    const method = "_onData" + _capitalize(key);
    const base = array[key];
    Object.defineProperty(array, key, {
      configurable: true,
      enumerable: false,
      value(...args) {
        const res = base.apply(this, args);
        array._chartjs.listeners.forEach((object) => {
          if (typeof object[method] === "function") {
            object[method](...args);
          }
        });
        return res;
      }
    });
  });
}
function unlistenArrayEvents(array, listener) {
  const stub = array._chartjs;
  if (!stub) {
    return;
  }
  const listeners = stub.listeners;
  const index2 = listeners.indexOf(listener);
  if (index2 !== -1) {
    listeners.splice(index2, 1);
  }
  if (listeners.length > 0) {
    return;
  }
  arrayEvents.forEach((key) => {
    delete array[key];
  });
  delete array._chartjs;
}
function _arrayUnique(items) {
  const set2 = new Set(items);
  if (set2.size === items.length) {
    return items;
  }
  return Array.from(set2);
}
var requestAnimFrame = (function() {
  if (typeof window === "undefined") {
    return function(callback2) {
      return callback2();
    };
  }
  return window.requestAnimationFrame;
})();
function throttled(fn, thisArg) {
  let argsToUse = [];
  let ticking = false;
  return function(...args) {
    argsToUse = args;
    if (!ticking) {
      ticking = true;
      requestAnimFrame.call(window, () => {
        ticking = false;
        fn.apply(thisArg, argsToUse);
      });
    }
  };
}
function debounce(fn, delay2) {
  let timeout;
  return function(...args) {
    if (delay2) {
      clearTimeout(timeout);
      timeout = setTimeout(fn, delay2, args);
    } else {
      fn.apply(this, args);
    }
    return delay2;
  };
}
var _toLeftRightCenter = (align) => align === "start" ? "left" : align === "end" ? "right" : "center";
var _alignStartEnd = (align, start, end) => align === "start" ? start : align === "end" ? end : (start + end) / 2;
var _textX = (align, left, right, rtl) => {
  const check = rtl ? "left" : "right";
  return align === check ? right : align === "center" ? (left + right) / 2 : left;
};
function _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled) {
  const pointCount = points.length;
  let start = 0;
  let count = pointCount;
  if (meta._sorted) {
    const { iScale, vScale, _parsed } = meta;
    const spanGaps = meta.dataset ? meta.dataset.options ? meta.dataset.options.spanGaps : null : null;
    const axis = iScale.axis;
    const { min, max, minDefined, maxDefined } = iScale.getUserBounds();
    if (minDefined) {
      start = Math.min(
        // @ts-expect-error Need to type _parsed
        _lookupByKey(_parsed, axis, min).lo,
        // @ts-expect-error Need to fix types on _lookupByKey
        animationsDisabled ? pointCount : _lookupByKey(points, axis, iScale.getPixelForValue(min)).lo
      );
      if (spanGaps) {
        const distanceToDefinedLo = _parsed.slice(0, start + 1).reverse().findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        start -= Math.max(0, distanceToDefinedLo);
      }
      start = _limitValue(start, 0, pointCount - 1);
    }
    if (maxDefined) {
      let end = Math.max(
        // @ts-expect-error Need to type _parsed
        _lookupByKey(_parsed, iScale.axis, max, true).hi + 1,
        // @ts-expect-error Need to fix types on _lookupByKey
        animationsDisabled ? 0 : _lookupByKey(points, axis, iScale.getPixelForValue(max), true).hi + 1
      );
      if (spanGaps) {
        const distanceToDefinedHi = _parsed.slice(end - 1).findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        end += Math.max(0, distanceToDefinedHi);
      }
      count = _limitValue(end, start, pointCount) - start;
    } else {
      count = pointCount - start;
    }
  }
  return {
    start,
    count
  };
}
function _scaleRangesChanged(meta) {
  const { xScale, yScale, _scaleRanges } = meta;
  const newRanges = {
    xmin: xScale.min,
    xmax: xScale.max,
    ymin: yScale.min,
    ymax: yScale.max
  };
  if (!_scaleRanges) {
    meta._scaleRanges = newRanges;
    return true;
  }
  const changed = _scaleRanges.xmin !== xScale.min || _scaleRanges.xmax !== xScale.max || _scaleRanges.ymin !== yScale.min || _scaleRanges.ymax !== yScale.max;
  Object.assign(_scaleRanges, newRanges);
  return changed;
}
var atEdge = (t) => t === 0 || t === 1;
var elasticIn = (t, s, p) => -(Math.pow(2, 10 * (t -= 1)) * Math.sin((t - s) * TAU / p));
var elasticOut = (t, s, p) => Math.pow(2, -10 * t) * Math.sin((t - s) * TAU / p) + 1;
var effects = {
  linear: (t) => t,
  easeInQuad: (t) => t * t,
  easeOutQuad: (t) => -t * (t - 2),
  easeInOutQuad: (t) => (t /= 0.5) < 1 ? 0.5 * t * t : -0.5 * (--t * (t - 2) - 1),
  easeInCubic: (t) => t * t * t,
  easeOutCubic: (t) => (t -= 1) * t * t + 1,
  easeInOutCubic: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t : 0.5 * ((t -= 2) * t * t + 2),
  easeInQuart: (t) => t * t * t * t,
  easeOutQuart: (t) => -((t -= 1) * t * t * t - 1),
  easeInOutQuart: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t * t : -0.5 * ((t -= 2) * t * t * t - 2),
  easeInQuint: (t) => t * t * t * t * t,
  easeOutQuint: (t) => (t -= 1) * t * t * t * t + 1,
  easeInOutQuint: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t * t * t : 0.5 * ((t -= 2) * t * t * t * t + 2),
  easeInSine: (t) => -Math.cos(t * HALF_PI) + 1,
  easeOutSine: (t) => Math.sin(t * HALF_PI),
  easeInOutSine: (t) => -0.5 * (Math.cos(PI * t) - 1),
  easeInExpo: (t) => t === 0 ? 0 : Math.pow(2, 10 * (t - 1)),
  easeOutExpo: (t) => t === 1 ? 1 : -Math.pow(2, -10 * t) + 1,
  easeInOutExpo: (t) => atEdge(t) ? t : t < 0.5 ? 0.5 * Math.pow(2, 10 * (t * 2 - 1)) : 0.5 * (-Math.pow(2, -10 * (t * 2 - 1)) + 2),
  easeInCirc: (t) => t >= 1 ? t : -(Math.sqrt(1 - t * t) - 1),
  easeOutCirc: (t) => Math.sqrt(1 - (t -= 1) * t),
  easeInOutCirc: (t) => (t /= 0.5) < 1 ? -0.5 * (Math.sqrt(1 - t * t) - 1) : 0.5 * (Math.sqrt(1 - (t -= 2) * t) + 1),
  easeInElastic: (t) => atEdge(t) ? t : elasticIn(t, 0.075, 0.3),
  easeOutElastic: (t) => atEdge(t) ? t : elasticOut(t, 0.075, 0.3),
  easeInOutElastic(t) {
    const s = 0.1125;
    const p = 0.45;
    return atEdge(t) ? t : t < 0.5 ? 0.5 * elasticIn(t * 2, s, p) : 0.5 + 0.5 * elasticOut(t * 2 - 1, s, p);
  },
  easeInBack(t) {
    const s = 1.70158;
    return t * t * ((s + 1) * t - s);
  },
  easeOutBack(t) {
    const s = 1.70158;
    return (t -= 1) * t * ((s + 1) * t + s) + 1;
  },
  easeInOutBack(t) {
    let s = 1.70158;
    if ((t /= 0.5) < 1) {
      return 0.5 * (t * t * (((s *= 1.525) + 1) * t - s));
    }
    return 0.5 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2);
  },
  easeInBounce: (t) => 1 - effects.easeOutBounce(1 - t),
  easeOutBounce(t) {
    const m = 7.5625;
    const d = 2.75;
    if (t < 1 / d) {
      return m * t * t;
    }
    if (t < 2 / d) {
      return m * (t -= 1.5 / d) * t + 0.75;
    }
    if (t < 2.5 / d) {
      return m * (t -= 2.25 / d) * t + 0.9375;
    }
    return m * (t -= 2.625 / d) * t + 0.984375;
  },
  easeInOutBounce: (t) => t < 0.5 ? effects.easeInBounce(t * 2) * 0.5 : effects.easeOutBounce(t * 2 - 1) * 0.5 + 0.5
};
function isPatternOrGradient(value) {
  if (value && typeof value === "object") {
    const type = value.toString();
    return type === "[object CanvasPattern]" || type === "[object CanvasGradient]";
  }
  return false;
}
function color(value) {
  return isPatternOrGradient(value) ? value : new Color(value);
}
function getHoverColor(value) {
  return isPatternOrGradient(value) ? value : new Color(value).saturate(0.5).darken(0.1).hexString();
}
var numbers = [
  "x",
  "y",
  "borderWidth",
  "radius",
  "tension"
];
var colors = [
  "color",
  "borderColor",
  "backgroundColor"
];
function applyAnimationsDefaults(defaults2) {
  defaults2.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0
  });
  defaults2.describe("animation", {
    _fallback: false,
    _indexable: false,
    _scriptable: (name) => name !== "onProgress" && name !== "onComplete" && name !== "fn"
  });
  defaults2.set("animations", {
    colors: {
      type: "color",
      properties: colors
    },
    numbers: {
      type: "number",
      properties: numbers
    }
  });
  defaults2.describe("animations", {
    _fallback: "animation"
  });
  defaults2.set("transitions", {
    active: {
      animation: {
        duration: 400
      }
    },
    resize: {
      animation: {
        duration: 0
      }
    },
    show: {
      animations: {
        colors: {
          from: "transparent"
        },
        visible: {
          type: "boolean",
          duration: 0
        }
      }
    },
    hide: {
      animations: {
        colors: {
          to: "transparent"
        },
        visible: {
          type: "boolean",
          easing: "linear",
          fn: (v) => v | 0
        }
      }
    }
  });
}
function applyLayoutsDefaults(defaults2) {
  defaults2.set("layout", {
    autoPadding: true,
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
var intlCache = /* @__PURE__ */ new Map();
function getNumberFormat(locale, options) {
  options = options || {};
  const cacheKey = locale + JSON.stringify(options);
  let formatter = intlCache.get(cacheKey);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    intlCache.set(cacheKey, formatter);
  }
  return formatter;
}
function formatNumber(num, locale, options) {
  return getNumberFormat(locale, options).format(num);
}
var formatters = {
  values(value) {
    return isArray(value) ? value : "" + value;
  },
  numeric(tickValue, index2, ticks) {
    if (tickValue === 0) {
      return "0";
    }
    const locale = this.chart.options.locale;
    let notation;
    let delta = tickValue;
    if (ticks.length > 1) {
      const maxTick = Math.max(Math.abs(ticks[0].value), Math.abs(ticks[ticks.length - 1].value));
      if (maxTick < 1e-4 || maxTick > 1e15) {
        notation = "scientific";
      }
      delta = calculateDelta(tickValue, ticks);
    }
    const logDelta = log10(Math.abs(delta));
    const numDecimal = isNaN(logDelta) ? 1 : Math.max(Math.min(-1 * Math.floor(logDelta), 20), 0);
    const options = {
      notation,
      minimumFractionDigits: numDecimal,
      maximumFractionDigits: numDecimal
    };
    Object.assign(options, this.options.ticks.format);
    return formatNumber(tickValue, locale, options);
  },
  logarithmic(tickValue, index2, ticks) {
    if (tickValue === 0) {
      return "0";
    }
    const remain = ticks[index2].significand || tickValue / Math.pow(10, Math.floor(log10(tickValue)));
    if ([
      1,
      2,
      3,
      5,
      10,
      15
    ].includes(remain) || index2 > 0.8 * ticks.length) {
      return formatters.numeric.call(this, tickValue, index2, ticks);
    }
    return "";
  }
};
function calculateDelta(tickValue, ticks) {
  let delta = ticks.length > 3 ? ticks[2].value - ticks[1].value : ticks[1].value - ticks[0].value;
  if (Math.abs(delta) >= 1 && tickValue !== Math.floor(tickValue)) {
    delta = tickValue - Math.floor(tickValue);
  }
  return delta;
}
var Ticks = {
  formatters
};
function applyScaleDefaults(defaults2) {
  defaults2.set("scale", {
    display: true,
    offset: false,
    reverse: false,
    beginAtZero: false,
    bounds: "ticks",
    clip: true,
    grace: 0,
    grid: {
      display: true,
      lineWidth: 1,
      drawOnChartArea: true,
      drawTicks: true,
      tickLength: 8,
      tickWidth: (_ctx, options) => options.lineWidth,
      tickColor: (_ctx, options) => options.color,
      offset: false
    },
    border: {
      display: true,
      dash: [],
      dashOffset: 0,
      width: 1
    },
    title: {
      display: false,
      text: "",
      padding: {
        top: 4,
        bottom: 4
      }
    },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: false,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: true,
      autoSkip: true,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: Ticks.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: false,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2
    }
  });
  defaults2.route("scale.ticks", "color", "", "color");
  defaults2.route("scale.grid", "color", "", "borderColor");
  defaults2.route("scale.border", "color", "", "borderColor");
  defaults2.route("scale.title", "color", "", "color");
  defaults2.describe("scale", {
    _fallback: false,
    _scriptable: (name) => !name.startsWith("before") && !name.startsWith("after") && name !== "callback" && name !== "parser",
    _indexable: (name) => name !== "borderDash" && name !== "tickBorderDash" && name !== "dash"
  });
  defaults2.describe("scales", {
    _fallback: "scale"
  });
  defaults2.describe("scale.ticks", {
    _scriptable: (name) => name !== "backdropPadding" && name !== "callback",
    _indexable: (name) => name !== "backdropPadding"
  });
}
var overrides = /* @__PURE__ */ Object.create(null);
var descriptors = /* @__PURE__ */ Object.create(null);
function getScope$1(node, key) {
  if (!key) {
    return node;
  }
  const keys = key.split(".");
  for (let i = 0, n = keys.length; i < n; ++i) {
    const k = keys[i];
    node = node[k] || (node[k] = /* @__PURE__ */ Object.create(null));
  }
  return node;
}
function set(root, scope, values) {
  if (typeof scope === "string") {
    return merge(getScope$1(root, scope), values);
  }
  return merge(getScope$1(root, ""), scope);
}
var Defaults = class {
  constructor(_descriptors2, _appliers) {
    this.animation = void 0;
    this.backgroundColor = "rgba(0,0,0,0.1)";
    this.borderColor = "rgba(0,0,0,0.1)";
    this.color = "#666";
    this.datasets = {};
    this.devicePixelRatio = (context) => context.chart.platform.getDevicePixelRatio();
    this.elements = {};
    this.events = [
      "mousemove",
      "mouseout",
      "click",
      "touchstart",
      "touchmove"
    ];
    this.font = {
      family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
      size: 12,
      style: "normal",
      lineHeight: 1.2,
      weight: null
    };
    this.hover = {};
    this.hoverBackgroundColor = (ctx, options) => getHoverColor(options.backgroundColor);
    this.hoverBorderColor = (ctx, options) => getHoverColor(options.borderColor);
    this.hoverColor = (ctx, options) => getHoverColor(options.color);
    this.indexAxis = "x";
    this.interaction = {
      mode: "nearest",
      intersect: true,
      includeInvisible: false
    };
    this.maintainAspectRatio = true;
    this.onHover = null;
    this.onClick = null;
    this.parsing = true;
    this.plugins = {};
    this.responsive = true;
    this.scale = void 0;
    this.scales = {};
    this.showLine = true;
    this.drawActiveElementsOnTop = true;
    this.describe(_descriptors2);
    this.apply(_appliers);
  }
  set(scope, values) {
    return set(this, scope, values);
  }
  get(scope) {
    return getScope$1(this, scope);
  }
  describe(scope, values) {
    return set(descriptors, scope, values);
  }
  override(scope, values) {
    return set(overrides, scope, values);
  }
  route(scope, name, targetScope, targetName) {
    const scopeObject = getScope$1(this, scope);
    const targetScopeObject = getScope$1(this, targetScope);
    const privateName = "_" + name;
    Object.defineProperties(scopeObject, {
      [privateName]: {
        value: scopeObject[name],
        writable: true
      },
      [name]: {
        enumerable: true,
        get() {
          const local = this[privateName];
          const target = targetScopeObject[targetName];
          if (isObject(local)) {
            return Object.assign({}, target, local);
          }
          return valueOrDefault(local, target);
        },
        set(value) {
          this[privateName] = value;
        }
      }
    });
  }
  apply(appliers) {
    appliers.forEach((apply) => apply(this));
  }
};
var defaults = /* @__PURE__ */ new Defaults({
  _scriptable: (name) => !name.startsWith("on"),
  _indexable: (name) => name !== "events",
  hover: {
    _fallback: "interaction"
  },
  interaction: {
    _scriptable: false,
    _indexable: false
  }
}, [
  applyAnimationsDefaults,
  applyLayoutsDefaults,
  applyScaleDefaults
]);
function toFontString(font) {
  if (!font || isNullOrUndef(font.size) || isNullOrUndef(font.family)) {
    return null;
  }
  return (font.style ? font.style + " " : "") + (font.weight ? font.weight + " " : "") + font.size + "px " + font.family;
}
function _measureText(ctx, data, gc, longest, string) {
  let textWidth = data[string];
  if (!textWidth) {
    textWidth = data[string] = ctx.measureText(string).width;
    gc.push(string);
  }
  if (textWidth > longest) {
    longest = textWidth;
  }
  return longest;
}
function _longestText(ctx, font, arrayOfThings, cache) {
  cache = cache || {};
  let data = cache.data = cache.data || {};
  let gc = cache.garbageCollect = cache.garbageCollect || [];
  if (cache.font !== font) {
    data = cache.data = {};
    gc = cache.garbageCollect = [];
    cache.font = font;
  }
  ctx.save();
  ctx.font = font;
  let longest = 0;
  const ilen = arrayOfThings.length;
  let i, j, jlen, thing, nestedThing;
  for (i = 0; i < ilen; i++) {
    thing = arrayOfThings[i];
    if (thing !== void 0 && thing !== null && !isArray(thing)) {
      longest = _measureText(ctx, data, gc, longest, thing);
    } else if (isArray(thing)) {
      for (j = 0, jlen = thing.length; j < jlen; j++) {
        nestedThing = thing[j];
        if (nestedThing !== void 0 && nestedThing !== null && !isArray(nestedThing)) {
          longest = _measureText(ctx, data, gc, longest, nestedThing);
        }
      }
    }
  }
  ctx.restore();
  const gcLen = gc.length / 2;
  if (gcLen > arrayOfThings.length) {
    for (i = 0; i < gcLen; i++) {
      delete data[gc[i]];
    }
    gc.splice(0, gcLen);
  }
  return longest;
}
function _alignPixel(chart, pixel, width) {
  const devicePixelRatio = chart.currentDevicePixelRatio;
  const halfWidth = width !== 0 ? Math.max(width / 2, 0.5) : 0;
  return Math.round((pixel - halfWidth) * devicePixelRatio) / devicePixelRatio + halfWidth;
}
function clearCanvas(canvas, ctx) {
  if (!ctx && !canvas) {
    return;
  }
  ctx = ctx || canvas.getContext("2d");
  ctx.save();
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}
function drawPoint(ctx, options, x, y) {
  drawPointLegend(ctx, options, x, y, null);
}
function drawPointLegend(ctx, options, x, y, w) {
  let type, xOffset, yOffset, size, cornerRadius, width, xOffsetW, yOffsetW;
  const style = options.pointStyle;
  const rotation = options.rotation;
  const radius = options.radius;
  let rad = (rotation || 0) * RAD_PER_DEG;
  if (style && typeof style === "object") {
    type = style.toString();
    if (type === "[object HTMLImageElement]" || type === "[object HTMLCanvasElement]") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rad);
      ctx.drawImage(style, -style.width / 2, -style.height / 2, style.width, style.height);
      ctx.restore();
      return;
    }
  }
  if (isNaN(radius) || radius <= 0) {
    return;
  }
  ctx.beginPath();
  switch (style) {
    // Default includes circle
    default:
      if (w) {
        ctx.ellipse(x, y, w / 2, radius, 0, 0, TAU);
      } else {
        ctx.arc(x, y, radius, 0, TAU);
      }
      ctx.closePath();
      break;
    case "triangle":
      width = w ? w / 2 : radius;
      ctx.moveTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      rad += TWO_THIRDS_PI;
      ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      rad += TWO_THIRDS_PI;
      ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      ctx.closePath();
      break;
    case "rectRounded":
      cornerRadius = radius * 0.516;
      size = radius - cornerRadius;
      xOffset = Math.cos(rad + QUARTER_PI) * size;
      xOffsetW = Math.cos(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
      yOffset = Math.sin(rad + QUARTER_PI) * size;
      yOffsetW = Math.sin(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
      ctx.arc(x - xOffsetW, y - yOffset, cornerRadius, rad - PI, rad - HALF_PI);
      ctx.arc(x + yOffsetW, y - xOffset, cornerRadius, rad - HALF_PI, rad);
      ctx.arc(x + xOffsetW, y + yOffset, cornerRadius, rad, rad + HALF_PI);
      ctx.arc(x - yOffsetW, y + xOffset, cornerRadius, rad + HALF_PI, rad + PI);
      ctx.closePath();
      break;
    case "rect":
      if (!rotation) {
        size = Math.SQRT1_2 * radius;
        width = w ? w / 2 : size;
        ctx.rect(x - width, y - size, 2 * width, 2 * size);
        break;
      }
      rad += QUARTER_PI;
    /* falls through */
    case "rectRot":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      ctx.closePath();
      break;
    case "crossRot":
      rad += QUARTER_PI;
    /* falls through */
    case "cross":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      break;
    case "star":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      rad += QUARTER_PI;
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      break;
    case "line":
      xOffset = w ? w / 2 : Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      ctx.moveTo(x - xOffset, y - yOffset);
      ctx.lineTo(x + xOffset, y + yOffset);
      break;
    case "dash":
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(rad) * (w ? w / 2 : radius), y + Math.sin(rad) * radius);
      break;
    case false:
      ctx.closePath();
      break;
  }
  ctx.fill();
  if (options.borderWidth > 0) {
    ctx.stroke();
  }
}
function _isPointInArea(point, area, margin) {
  margin = margin || 0.5;
  return !area || point && point.x > area.left - margin && point.x < area.right + margin && point.y > area.top - margin && point.y < area.bottom + margin;
}
function clipArea(ctx, area) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
  ctx.clip();
}
function unclipArea(ctx) {
  ctx.restore();
}
function _steppedLineTo(ctx, previous, target, flip, mode) {
  if (!previous) {
    return ctx.lineTo(target.x, target.y);
  }
  if (mode === "middle") {
    const midpoint = (previous.x + target.x) / 2;
    ctx.lineTo(midpoint, previous.y);
    ctx.lineTo(midpoint, target.y);
  } else if (mode === "after" !== !!flip) {
    ctx.lineTo(previous.x, target.y);
  } else {
    ctx.lineTo(target.x, previous.y);
  }
  ctx.lineTo(target.x, target.y);
}
function _bezierCurveTo(ctx, previous, target, flip) {
  if (!previous) {
    return ctx.lineTo(target.x, target.y);
  }
  ctx.bezierCurveTo(flip ? previous.cp1x : previous.cp2x, flip ? previous.cp1y : previous.cp2y, flip ? target.cp2x : target.cp1x, flip ? target.cp2y : target.cp1y, target.x, target.y);
}
function setRenderOpts(ctx, opts) {
  if (opts.translation) {
    ctx.translate(opts.translation[0], opts.translation[1]);
  }
  if (!isNullOrUndef(opts.rotation)) {
    ctx.rotate(opts.rotation);
  }
  if (opts.color) {
    ctx.fillStyle = opts.color;
  }
  if (opts.textAlign) {
    ctx.textAlign = opts.textAlign;
  }
  if (opts.textBaseline) {
    ctx.textBaseline = opts.textBaseline;
  }
}
function decorateText(ctx, x, y, line, opts) {
  if (opts.strikethrough || opts.underline) {
    const metrics = ctx.measureText(line);
    const left = x - metrics.actualBoundingBoxLeft;
    const right = x + metrics.actualBoundingBoxRight;
    const top = y - metrics.actualBoundingBoxAscent;
    const bottom = y + metrics.actualBoundingBoxDescent;
    const yDecoration = opts.strikethrough ? (top + bottom) / 2 : bottom;
    ctx.strokeStyle = ctx.fillStyle;
    ctx.beginPath();
    ctx.lineWidth = opts.decorationWidth || 2;
    ctx.moveTo(left, yDecoration);
    ctx.lineTo(right, yDecoration);
    ctx.stroke();
  }
}
function drawBackdrop(ctx, opts) {
  const oldColor = ctx.fillStyle;
  ctx.fillStyle = opts.color;
  ctx.fillRect(opts.left, opts.top, opts.width, opts.height);
  ctx.fillStyle = oldColor;
}
function renderText(ctx, text, x, y, font, opts = {}) {
  const lines = isArray(text) ? text : [
    text
  ];
  const stroke = opts.strokeWidth > 0 && opts.strokeColor !== "";
  let i, line;
  ctx.save();
  ctx.font = font.string;
  setRenderOpts(ctx, opts);
  for (i = 0; i < lines.length; ++i) {
    line = lines[i];
    if (opts.backdrop) {
      drawBackdrop(ctx, opts.backdrop);
    }
    if (stroke) {
      if (opts.strokeColor) {
        ctx.strokeStyle = opts.strokeColor;
      }
      if (!isNullOrUndef(opts.strokeWidth)) {
        ctx.lineWidth = opts.strokeWidth;
      }
      ctx.strokeText(line, x, y, opts.maxWidth);
    }
    ctx.fillText(line, x, y, opts.maxWidth);
    decorateText(ctx, x, y, line, opts);
    y += Number(font.lineHeight);
  }
  ctx.restore();
}
function addRoundedRectPath(ctx, rect) {
  const { x, y, w, h, radius } = rect;
  ctx.arc(x + radius.topLeft, y + radius.topLeft, radius.topLeft, 1.5 * PI, PI, true);
  ctx.lineTo(x, y + h - radius.bottomLeft);
  ctx.arc(x + radius.bottomLeft, y + h - radius.bottomLeft, radius.bottomLeft, PI, HALF_PI, true);
  ctx.lineTo(x + w - radius.bottomRight, y + h);
  ctx.arc(x + w - radius.bottomRight, y + h - radius.bottomRight, radius.bottomRight, HALF_PI, 0, true);
  ctx.lineTo(x + w, y + radius.topRight);
  ctx.arc(x + w - radius.topRight, y + radius.topRight, radius.topRight, 0, -HALF_PI, true);
  ctx.lineTo(x + radius.topLeft, y);
}
var LINE_HEIGHT = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/;
var FONT_STYLE = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function toLineHeight(value, size) {
  const matches = ("" + value).match(LINE_HEIGHT);
  if (!matches || matches[1] === "normal") {
    return size * 1.2;
  }
  value = +matches[2];
  switch (matches[3]) {
    case "px":
      return value;
    case "%":
      value /= 100;
      break;
  }
  return size * value;
}
var numberOrZero = (v) => +v || 0;
function _readValueToProps(value, props) {
  const ret = {};
  const objProps = isObject(props);
  const keys = objProps ? Object.keys(props) : props;
  const read = isObject(value) ? objProps ? (prop) => valueOrDefault(value[prop], value[props[prop]]) : (prop) => value[prop] : () => value;
  for (const prop of keys) {
    ret[prop] = numberOrZero(read(prop));
  }
  return ret;
}
function toTRBL(value) {
  return _readValueToProps(value, {
    top: "y",
    right: "x",
    bottom: "y",
    left: "x"
  });
}
function toTRBLCorners(value) {
  return _readValueToProps(value, [
    "topLeft",
    "topRight",
    "bottomLeft",
    "bottomRight"
  ]);
}
function toPadding(value) {
  const obj = toTRBL(value);
  obj.width = obj.left + obj.right;
  obj.height = obj.top + obj.bottom;
  return obj;
}
function toFont(options, fallback) {
  options = options || {};
  fallback = fallback || defaults.font;
  let size = valueOrDefault(options.size, fallback.size);
  if (typeof size === "string") {
    size = parseInt(size, 10);
  }
  let style = valueOrDefault(options.style, fallback.style);
  if (style && !("" + style).match(FONT_STYLE)) {
    console.warn('Invalid font style specified: "' + style + '"');
    style = void 0;
  }
  const font = {
    family: valueOrDefault(options.family, fallback.family),
    lineHeight: toLineHeight(valueOrDefault(options.lineHeight, fallback.lineHeight), size),
    size,
    style,
    weight: valueOrDefault(options.weight, fallback.weight),
    string: ""
  };
  font.string = toFontString(font);
  return font;
}
function resolve(inputs, context, index2, info) {
  let cacheable = true;
  let i, ilen, value;
  for (i = 0, ilen = inputs.length; i < ilen; ++i) {
    value = inputs[i];
    if (value === void 0) {
      continue;
    }
    if (context !== void 0 && typeof value === "function") {
      value = value(context);
      cacheable = false;
    }
    if (index2 !== void 0 && isArray(value)) {
      value = value[index2 % value.length];
      cacheable = false;
    }
    if (value !== void 0) {
      if (info && !cacheable) {
        info.cacheable = false;
      }
      return value;
    }
  }
}
function _addGrace(minmax, grace, beginAtZero) {
  const { min, max } = minmax;
  const change = toDimension(grace, (max - min) / 2);
  const keepZero = (value, add) => beginAtZero && value === 0 ? 0 : value + add;
  return {
    min: keepZero(min, -Math.abs(change)),
    max: keepZero(max, change)
  };
}
function createContext(parentContext, context) {
  return Object.assign(Object.create(parentContext), context);
}
function _createResolver(scopes, prefixes = [
  ""
], rootScopes, fallback, getTarget = () => scopes[0]) {
  const finalRootScopes = rootScopes || scopes;
  if (typeof fallback === "undefined") {
    fallback = _resolve("_fallback", scopes);
  }
  const cache = {
    [Symbol.toStringTag]: "Object",
    _cacheable: true,
    _scopes: scopes,
    _rootScopes: finalRootScopes,
    _fallback: fallback,
    _getTarget: getTarget,
    override: (scope) => _createResolver([
      scope,
      ...scopes
    ], prefixes, finalRootScopes, fallback)
  };
  return new Proxy(cache, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(target, prop) {
      delete target[prop];
      delete target._keys;
      delete scopes[0][prop];
      return true;
    },
    /**
    * A trap for getting property values.
    */
    get(target, prop) {
      return _cached(target, prop, () => _resolveWithPrefixes(prop, prefixes, scopes, target));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(target, prop) {
      return Reflect.getOwnPropertyDescriptor(target._scopes[0], prop);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(scopes[0]);
    },
    /**
    * A trap for the in operator.
    */
    has(target, prop) {
      return getKeysFromAllScopes(target).includes(prop);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys(target) {
      return getKeysFromAllScopes(target);
    },
    /**
    * A trap for setting property values.
    */
    set(target, prop, value) {
      const storage = target._storage || (target._storage = getTarget());
      target[prop] = storage[prop] = value;
      delete target._keys;
      return true;
    }
  });
}
function _attachContext(proxy, context, subProxy, descriptorDefaults) {
  const cache = {
    _cacheable: false,
    _proxy: proxy,
    _context: context,
    _subProxy: subProxy,
    _stack: /* @__PURE__ */ new Set(),
    _descriptors: _descriptors(proxy, descriptorDefaults),
    setContext: (ctx) => _attachContext(proxy, ctx, subProxy, descriptorDefaults),
    override: (scope) => _attachContext(proxy.override(scope), context, subProxy, descriptorDefaults)
  };
  return new Proxy(cache, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(target, prop) {
      delete target[prop];
      delete proxy[prop];
      return true;
    },
    /**
    * A trap for getting property values.
    */
    get(target, prop, receiver) {
      return _cached(target, prop, () => _resolveWithContext(target, prop, receiver));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(target, prop) {
      return target._descriptors.allKeys ? Reflect.has(proxy, prop) ? {
        enumerable: true,
        configurable: true
      } : void 0 : Reflect.getOwnPropertyDescriptor(proxy, prop);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(proxy);
    },
    /**
    * A trap for the in operator.
    */
    has(target, prop) {
      return Reflect.has(proxy, prop);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys() {
      return Reflect.ownKeys(proxy);
    },
    /**
    * A trap for setting property values.
    */
    set(target, prop, value) {
      proxy[prop] = value;
      delete target[prop];
      return true;
    }
  });
}
function _descriptors(proxy, defaults2 = {
  scriptable: true,
  indexable: true
}) {
  const { _scriptable = defaults2.scriptable, _indexable = defaults2.indexable, _allKeys = defaults2.allKeys } = proxy;
  return {
    allKeys: _allKeys,
    scriptable: _scriptable,
    indexable: _indexable,
    isScriptable: isFunction(_scriptable) ? _scriptable : () => _scriptable,
    isIndexable: isFunction(_indexable) ? _indexable : () => _indexable
  };
}
var readKey = (prefix, name) => prefix ? prefix + _capitalize(name) : name;
var needsSubResolver = (prop, value) => isObject(value) && prop !== "adapters" && (Object.getPrototypeOf(value) === null || value.constructor === Object);
function _cached(target, prop, resolve2) {
  if (Object.prototype.hasOwnProperty.call(target, prop) || prop === "constructor") {
    return target[prop];
  }
  const value = resolve2();
  target[prop] = value;
  return value;
}
function _resolveWithContext(target, prop, receiver) {
  const { _proxy, _context, _subProxy, _descriptors: descriptors2 } = target;
  let value = _proxy[prop];
  if (isFunction(value) && descriptors2.isScriptable(prop)) {
    value = _resolveScriptable(prop, value, target, receiver);
  }
  if (isArray(value) && value.length) {
    value = _resolveArray(prop, value, target, descriptors2.isIndexable);
  }
  if (needsSubResolver(prop, value)) {
    value = _attachContext(value, _context, _subProxy && _subProxy[prop], descriptors2);
  }
  return value;
}
function _resolveScriptable(prop, getValue, target, receiver) {
  const { _proxy, _context, _subProxy, _stack } = target;
  if (_stack.has(prop)) {
    throw new Error("Recursion detected: " + Array.from(_stack).join("->") + "->" + prop);
  }
  _stack.add(prop);
  let value = getValue(_context, _subProxy || receiver);
  _stack.delete(prop);
  if (needsSubResolver(prop, value)) {
    value = createSubResolver(_proxy._scopes, _proxy, prop, value);
  }
  return value;
}
function _resolveArray(prop, value, target, isIndexable) {
  const { _proxy, _context, _subProxy, _descriptors: descriptors2 } = target;
  if (typeof _context.index !== "undefined" && isIndexable(prop)) {
    return value[_context.index % value.length];
  } else if (isObject(value[0])) {
    const arr = value;
    const scopes = _proxy._scopes.filter((s) => s !== arr);
    value = [];
    for (const item of arr) {
      const resolver = createSubResolver(scopes, _proxy, prop, item);
      value.push(_attachContext(resolver, _context, _subProxy && _subProxy[prop], descriptors2));
    }
  }
  return value;
}
function resolveFallback(fallback, prop, value) {
  return isFunction(fallback) ? fallback(prop, value) : fallback;
}
var getScope = (key, parent) => key === true ? parent : typeof key === "string" ? resolveObjectKey(parent, key) : void 0;
function addScopes(set2, parentScopes, key, parentFallback, value) {
  for (const parent of parentScopes) {
    const scope = getScope(key, parent);
    if (scope) {
      set2.add(scope);
      const fallback = resolveFallback(scope._fallback, key, value);
      if (typeof fallback !== "undefined" && fallback !== key && fallback !== parentFallback) {
        return fallback;
      }
    } else if (scope === false && typeof parentFallback !== "undefined" && key !== parentFallback) {
      return null;
    }
  }
  return false;
}
function createSubResolver(parentScopes, resolver, prop, value) {
  const rootScopes = resolver._rootScopes;
  const fallback = resolveFallback(resolver._fallback, prop, value);
  const allScopes = [
    ...parentScopes,
    ...rootScopes
  ];
  const set2 = /* @__PURE__ */ new Set();
  set2.add(value);
  let key = addScopesFromKey(set2, allScopes, prop, fallback || prop, value);
  if (key === null) {
    return false;
  }
  if (typeof fallback !== "undefined" && fallback !== prop) {
    key = addScopesFromKey(set2, allScopes, fallback, key, value);
    if (key === null) {
      return false;
    }
  }
  return _createResolver(Array.from(set2), [
    ""
  ], rootScopes, fallback, () => subGetTarget(resolver, prop, value));
}
function addScopesFromKey(set2, allScopes, key, fallback, item) {
  while (key) {
    key = addScopes(set2, allScopes, key, fallback, item);
  }
  return key;
}
function subGetTarget(resolver, prop, value) {
  const parent = resolver._getTarget();
  if (!(prop in parent)) {
    parent[prop] = {};
  }
  const target = parent[prop];
  if (isArray(target) && isObject(value)) {
    return value;
  }
  return target || {};
}
function _resolveWithPrefixes(prop, prefixes, scopes, proxy) {
  let value;
  for (const prefix of prefixes) {
    value = _resolve(readKey(prefix, prop), scopes);
    if (typeof value !== "undefined") {
      return needsSubResolver(prop, value) ? createSubResolver(scopes, proxy, prop, value) : value;
    }
  }
}
function _resolve(key, scopes) {
  for (const scope of scopes) {
    if (!scope) {
      continue;
    }
    const value = scope[key];
    if (typeof value !== "undefined") {
      return value;
    }
  }
}
function getKeysFromAllScopes(target) {
  let keys = target._keys;
  if (!keys) {
    keys = target._keys = resolveKeysFromAllScopes(target._scopes);
  }
  return keys;
}
function resolveKeysFromAllScopes(scopes) {
  const set2 = /* @__PURE__ */ new Set();
  for (const scope of scopes) {
    for (const key of Object.keys(scope).filter((k) => !k.startsWith("_"))) {
      set2.add(key);
    }
  }
  return Array.from(set2);
}
function _parseObjectDataRadialScale(meta, data, start, count) {
  const { iScale } = meta;
  const { key = "r" } = this._parsing;
  const parsed = new Array(count);
  let i, ilen, index2, item;
  for (i = 0, ilen = count; i < ilen; ++i) {
    index2 = i + start;
    item = data[index2];
    parsed[i] = {
      r: iScale.parse(resolveObjectKey(item, key), index2)
    };
  }
  return parsed;
}
var EPSILON = Number.EPSILON || 1e-14;
var getPoint = (points, i) => i < points.length && !points[i].skip && points[i];
var getValueAxis = (indexAxis) => indexAxis === "x" ? "y" : "x";
function splineCurve(firstPoint, middlePoint, afterPoint, t) {
  const previous = firstPoint.skip ? middlePoint : firstPoint;
  const current = middlePoint;
  const next = afterPoint.skip ? middlePoint : afterPoint;
  const d01 = distanceBetweenPoints(current, previous);
  const d12 = distanceBetweenPoints(next, current);
  let s01 = d01 / (d01 + d12);
  let s12 = d12 / (d01 + d12);
  s01 = isNaN(s01) ? 0 : s01;
  s12 = isNaN(s12) ? 0 : s12;
  const fa = t * s01;
  const fb = t * s12;
  return {
    previous: {
      x: current.x - fa * (next.x - previous.x),
      y: current.y - fa * (next.y - previous.y)
    },
    next: {
      x: current.x + fb * (next.x - previous.x),
      y: current.y + fb * (next.y - previous.y)
    }
  };
}
function monotoneAdjust(points, deltaK, mK) {
  const pointsLen = points.length;
  let alphaK, betaK, tauK, squaredMagnitude, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (let i = 0; i < pointsLen - 1; ++i) {
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent || !pointAfter) {
      continue;
    }
    if (almostEquals(deltaK[i], 0, EPSILON)) {
      mK[i] = mK[i + 1] = 0;
      continue;
    }
    alphaK = mK[i] / deltaK[i];
    betaK = mK[i + 1] / deltaK[i];
    squaredMagnitude = Math.pow(alphaK, 2) + Math.pow(betaK, 2);
    if (squaredMagnitude <= 9) {
      continue;
    }
    tauK = 3 / Math.sqrt(squaredMagnitude);
    mK[i] = alphaK * tauK * deltaK[i];
    mK[i + 1] = betaK * tauK * deltaK[i];
  }
}
function monotoneCompute(points, mK, indexAxis = "x") {
  const valueAxis = getValueAxis(indexAxis);
  const pointsLen = points.length;
  let delta, pointBefore, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (let i = 0; i < pointsLen; ++i) {
    pointBefore = pointCurrent;
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent) {
      continue;
    }
    const iPixel = pointCurrent[indexAxis];
    const vPixel = pointCurrent[valueAxis];
    if (pointBefore) {
      delta = (iPixel - pointBefore[indexAxis]) / 3;
      pointCurrent[`cp1${indexAxis}`] = iPixel - delta;
      pointCurrent[`cp1${valueAxis}`] = vPixel - delta * mK[i];
    }
    if (pointAfter) {
      delta = (pointAfter[indexAxis] - iPixel) / 3;
      pointCurrent[`cp2${indexAxis}`] = iPixel + delta;
      pointCurrent[`cp2${valueAxis}`] = vPixel + delta * mK[i];
    }
  }
}
function splineCurveMonotone(points, indexAxis = "x") {
  const valueAxis = getValueAxis(indexAxis);
  const pointsLen = points.length;
  const deltaK = Array(pointsLen).fill(0);
  const mK = Array(pointsLen);
  let i, pointBefore, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (i = 0; i < pointsLen; ++i) {
    pointBefore = pointCurrent;
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent) {
      continue;
    }
    if (pointAfter) {
      const slopeDelta = pointAfter[indexAxis] - pointCurrent[indexAxis];
      deltaK[i] = slopeDelta !== 0 ? (pointAfter[valueAxis] - pointCurrent[valueAxis]) / slopeDelta : 0;
    }
    mK[i] = !pointBefore ? deltaK[i] : !pointAfter ? deltaK[i - 1] : sign(deltaK[i - 1]) !== sign(deltaK[i]) ? 0 : (deltaK[i - 1] + deltaK[i]) / 2;
  }
  monotoneAdjust(points, deltaK, mK);
  monotoneCompute(points, mK, indexAxis);
}
function capControlPoint(pt, min, max) {
  return Math.max(Math.min(pt, max), min);
}
function capBezierPoints(points, area) {
  let i, ilen, point, inArea, inAreaPrev;
  let inAreaNext = _isPointInArea(points[0], area);
  for (i = 0, ilen = points.length; i < ilen; ++i) {
    inAreaPrev = inArea;
    inArea = inAreaNext;
    inAreaNext = i < ilen - 1 && _isPointInArea(points[i + 1], area);
    if (!inArea) {
      continue;
    }
    point = points[i];
    if (inAreaPrev) {
      point.cp1x = capControlPoint(point.cp1x, area.left, area.right);
      point.cp1y = capControlPoint(point.cp1y, area.top, area.bottom);
    }
    if (inAreaNext) {
      point.cp2x = capControlPoint(point.cp2x, area.left, area.right);
      point.cp2y = capControlPoint(point.cp2y, area.top, area.bottom);
    }
  }
}
function _updateBezierControlPoints(points, options, area, loop, indexAxis) {
  let i, ilen, point, controlPoints;
  if (options.spanGaps) {
    points = points.filter((pt) => !pt.skip);
  }
  if (options.cubicInterpolationMode === "monotone") {
    splineCurveMonotone(points, indexAxis);
  } else {
    let prev = loop ? points[points.length - 1] : points[0];
    for (i = 0, ilen = points.length; i < ilen; ++i) {
      point = points[i];
      controlPoints = splineCurve(prev, point, points[Math.min(i + 1, ilen - (loop ? 0 : 1)) % ilen], options.tension);
      point.cp1x = controlPoints.previous.x;
      point.cp1y = controlPoints.previous.y;
      point.cp2x = controlPoints.next.x;
      point.cp2y = controlPoints.next.y;
      prev = point;
    }
  }
  if (options.capBezierPoints) {
    capBezierPoints(points, area);
  }
}
function _isDomSupported() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}
function _getParentNode(domNode) {
  let parent = domNode.parentNode;
  if (parent && parent.toString() === "[object ShadowRoot]") {
    parent = parent.host;
  }
  return parent;
}
function parseMaxStyle(styleValue, node, parentProperty) {
  let valueInPixels;
  if (typeof styleValue === "string") {
    valueInPixels = parseInt(styleValue, 10);
    if (styleValue.indexOf("%") !== -1) {
      valueInPixels = valueInPixels / 100 * node.parentNode[parentProperty];
    }
  } else {
    valueInPixels = styleValue;
  }
  return valueInPixels;
}
var getComputedStyle = (element) => element.ownerDocument.defaultView.getComputedStyle(element, null);
function getStyle(el, property) {
  return getComputedStyle(el).getPropertyValue(property);
}
var positions = [
  "top",
  "right",
  "bottom",
  "left"
];
function getPositionedStyle(styles, style, suffix) {
  const result = {};
  suffix = suffix ? "-" + suffix : "";
  for (let i = 0; i < 4; i++) {
    const pos = positions[i];
    result[pos] = parseFloat(styles[style + "-" + pos + suffix]) || 0;
  }
  result.width = result.left + result.right;
  result.height = result.top + result.bottom;
  return result;
}
var useOffsetPos = (x, y, target) => (x > 0 || y > 0) && (!target || !target.shadowRoot);
function getCanvasPosition(e, canvas) {
  const touches = e.touches;
  const source = touches && touches.length ? touches[0] : e;
  const { offsetX, offsetY } = source;
  let box = false;
  let x, y;
  if (useOffsetPos(offsetX, offsetY, e.target)) {
    x = offsetX;
    y = offsetY;
  } else {
    const rect = canvas.getBoundingClientRect();
    x = source.clientX - rect.left;
    y = source.clientY - rect.top;
    box = true;
  }
  return {
    x,
    y,
    box
  };
}
function getRelativePosition(event, chart) {
  if ("native" in event) {
    return event;
  }
  const { canvas, currentDevicePixelRatio } = chart;
  const style = getComputedStyle(canvas);
  const borderBox = style.boxSizing === "border-box";
  const paddings = getPositionedStyle(style, "padding");
  const borders = getPositionedStyle(style, "border", "width");
  const { x, y, box } = getCanvasPosition(event, canvas);
  const xOffset = paddings.left + (box && borders.left);
  const yOffset = paddings.top + (box && borders.top);
  let { width, height } = chart;
  if (borderBox) {
    width -= paddings.width + borders.width;
    height -= paddings.height + borders.height;
  }
  return {
    x: Math.round((x - xOffset) / width * canvas.width / currentDevicePixelRatio),
    y: Math.round((y - yOffset) / height * canvas.height / currentDevicePixelRatio)
  };
}
function getContainerSize(canvas, width, height) {
  let maxWidth, maxHeight;
  if (width === void 0 || height === void 0) {
    const container = canvas && _getParentNode(canvas);
    if (!container) {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
    } else {
      const rect = container.getBoundingClientRect();
      const containerStyle = getComputedStyle(container);
      const containerBorder = getPositionedStyle(containerStyle, "border", "width");
      const containerPadding = getPositionedStyle(containerStyle, "padding");
      width = rect.width - containerPadding.width - containerBorder.width;
      height = rect.height - containerPadding.height - containerBorder.height;
      maxWidth = parseMaxStyle(containerStyle.maxWidth, container, "clientWidth");
      maxHeight = parseMaxStyle(containerStyle.maxHeight, container, "clientHeight");
    }
  }
  return {
    width,
    height,
    maxWidth: maxWidth || INFINITY,
    maxHeight: maxHeight || INFINITY
  };
}
var round1 = (v) => Math.round(v * 10) / 10;
function getMaximumSize(canvas, bbWidth, bbHeight, aspectRatio) {
  const style = getComputedStyle(canvas);
  const margins = getPositionedStyle(style, "margin");
  const maxWidth = parseMaxStyle(style.maxWidth, canvas, "clientWidth") || INFINITY;
  const maxHeight = parseMaxStyle(style.maxHeight, canvas, "clientHeight") || INFINITY;
  const containerSize = getContainerSize(canvas, bbWidth, bbHeight);
  let { width, height } = containerSize;
  if (style.boxSizing === "content-box") {
    const borders = getPositionedStyle(style, "border", "width");
    const paddings = getPositionedStyle(style, "padding");
    width -= paddings.width + borders.width;
    height -= paddings.height + borders.height;
  }
  width = Math.max(0, width - margins.width);
  height = Math.max(0, aspectRatio ? width / aspectRatio : height - margins.height);
  width = round1(Math.min(width, maxWidth, containerSize.maxWidth));
  height = round1(Math.min(height, maxHeight, containerSize.maxHeight));
  if (width && !height) {
    height = round1(width / 2);
  }
  const maintainHeight = bbWidth !== void 0 || bbHeight !== void 0;
  if (maintainHeight && aspectRatio && containerSize.height && height > containerSize.height) {
    height = containerSize.height;
    width = round1(Math.floor(height * aspectRatio));
  }
  return {
    width,
    height
  };
}
function retinaScale(chart, forceRatio, forceStyle) {
  const pixelRatio = forceRatio || 1;
  const deviceHeight = round1(chart.height * pixelRatio);
  const deviceWidth = round1(chart.width * pixelRatio);
  chart.height = round1(chart.height);
  chart.width = round1(chart.width);
  const canvas = chart.canvas;
  if (canvas.style && (forceStyle || !canvas.style.height && !canvas.style.width)) {
    canvas.style.height = `${chart.height}px`;
    canvas.style.width = `${chart.width}px`;
  }
  const canvasHeight = Math.floor(deviceHeight);
  const canvasWidth = Math.floor(deviceWidth);
  if (chart.currentDevicePixelRatio !== pixelRatio || canvas.height !== canvasHeight || canvas.width !== canvasWidth) {
    chart.currentDevicePixelRatio = pixelRatio;
    canvas.height = canvasHeight;
    canvas.width = canvasWidth;
    chart.ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    return true;
  }
  return false;
}
var supportsEventListenerOptions = (function() {
  let passiveSupported = false;
  try {
    const options = {
      get passive() {
        passiveSupported = true;
        return false;
      }
    };
    if (_isDomSupported()) {
      window.addEventListener("test", null, options);
      window.removeEventListener("test", null, options);
    }
  } catch (e) {
  }
  return passiveSupported;
})();
function readUsedSize(element, property) {
  const value = getStyle(element, property);
  const matches = value && value.match(/^(\d+)(\.\d+)?px$/);
  return matches ? +matches[1] : void 0;
}
function _pointInLine(p1, p2, t, mode) {
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: p1.y + t * (p2.y - p1.y)
  };
}
function _steppedInterpolation(p1, p2, t, mode) {
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: mode === "middle" ? t < 0.5 ? p1.y : p2.y : mode === "after" ? t < 1 ? p1.y : p2.y : t > 0 ? p2.y : p1.y
  };
}
function _bezierInterpolation(p1, p2, t, mode) {
  const cp1 = {
    x: p1.cp2x,
    y: p1.cp2y
  };
  const cp2 = {
    x: p2.cp1x,
    y: p2.cp1y
  };
  const a = _pointInLine(p1, cp1, t);
  const b = _pointInLine(cp1, cp2, t);
  const c = _pointInLine(cp2, p2, t);
  const d = _pointInLine(a, b, t);
  const e = _pointInLine(b, c, t);
  return _pointInLine(d, e, t);
}
var getRightToLeftAdapter = function(rectX, width) {
  return {
    x(x) {
      return rectX + rectX + width - x;
    },
    setWidth(w) {
      width = w;
    },
    textAlign(align) {
      if (align === "center") {
        return align;
      }
      return align === "right" ? "left" : "right";
    },
    xPlus(x, value) {
      return x - value;
    },
    leftForLtr(x, itemWidth) {
      return x - itemWidth;
    }
  };
};
var getLeftToRightAdapter = function() {
  return {
    x(x) {
      return x;
    },
    setWidth(w) {
    },
    textAlign(align) {
      return align;
    },
    xPlus(x, value) {
      return x + value;
    },
    leftForLtr(x, _itemWidth) {
      return x;
    }
  };
};
function getRtlAdapter(rtl, rectX, width) {
  return rtl ? getRightToLeftAdapter(rectX, width) : getLeftToRightAdapter();
}
function overrideTextDirection(ctx, direction) {
  let style, original;
  if (direction === "ltr" || direction === "rtl") {
    style = ctx.canvas.style;
    original = [
      style.getPropertyValue("direction"),
      style.getPropertyPriority("direction")
    ];
    style.setProperty("direction", direction, "important");
    ctx.prevTextDirection = original;
  }
}
function restoreTextDirection(ctx, original) {
  if (original !== void 0) {
    delete ctx.prevTextDirection;
    ctx.canvas.style.setProperty("direction", original[0], original[1]);
  }
}
function propertyFn(property) {
  if (property === "angle") {
    return {
      between: _angleBetween,
      compare: _angleDiff,
      normalize: _normalizeAngle
    };
  }
  return {
    between: _isBetween,
    compare: (a, b) => a - b,
    normalize: (x) => x
  };
}
function normalizeSegment({ start, end, count, loop, style }) {
  return {
    start: start % count,
    end: end % count,
    loop: loop && (end - start + 1) % count === 0,
    style
  };
}
function getSegment(segment, points, bounds) {
  const { property, start: startBound, end: endBound } = bounds;
  const { between, normalize } = propertyFn(property);
  const count = points.length;
  let { start, end, loop } = segment;
  let i, ilen;
  if (loop) {
    start += count;
    end += count;
    for (i = 0, ilen = count; i < ilen; ++i) {
      if (!between(normalize(points[start % count][property]), startBound, endBound)) {
        break;
      }
      start--;
      end--;
    }
    start %= count;
    end %= count;
  }
  if (end < start) {
    end += count;
  }
  return {
    start,
    end,
    loop,
    style: segment.style
  };
}
function _boundSegment(segment, points, bounds) {
  if (!bounds) {
    return [
      segment
    ];
  }
  const { property, start: startBound, end: endBound } = bounds;
  const count = points.length;
  const { compare, between, normalize } = propertyFn(property);
  const { start, end, loop, style } = getSegment(segment, points, bounds);
  const result = [];
  let inside = false;
  let subStart = null;
  let value, point, prevValue;
  const startIsBefore = () => between(startBound, prevValue, value) && compare(startBound, prevValue) !== 0;
  const endIsBefore = () => compare(endBound, value) === 0 || between(endBound, prevValue, value);
  const shouldStart = () => inside || startIsBefore();
  const shouldStop = () => !inside || endIsBefore();
  for (let i = start, prev = start; i <= end; ++i) {
    point = points[i % count];
    if (point.skip) {
      continue;
    }
    value = normalize(point[property]);
    if (value === prevValue) {
      continue;
    }
    inside = between(value, startBound, endBound);
    if (subStart === null && shouldStart()) {
      subStart = compare(value, startBound) === 0 ? i : prev;
    }
    if (subStart !== null && shouldStop()) {
      result.push(normalizeSegment({
        start: subStart,
        end: i,
        loop,
        count,
        style
      }));
      subStart = null;
    }
    prev = i;
    prevValue = value;
  }
  if (subStart !== null) {
    result.push(normalizeSegment({
      start: subStart,
      end,
      loop,
      count,
      style
    }));
  }
  return result;
}
function _boundSegments(line, bounds) {
  const result = [];
  const segments = line.segments;
  for (let i = 0; i < segments.length; i++) {
    const sub = _boundSegment(segments[i], line.points, bounds);
    if (sub.length) {
      result.push(...sub);
    }
  }
  return result;
}
function findStartAndEnd(points, count, loop, spanGaps) {
  let start = 0;
  let end = count - 1;
  if (loop && !spanGaps) {
    while (start < count && !points[start].skip) {
      start++;
    }
  }
  while (start < count && points[start].skip) {
    start++;
  }
  start %= count;
  if (loop) {
    end += start;
  }
  while (end > start && points[end % count].skip) {
    end--;
  }
  end %= count;
  return {
    start,
    end
  };
}
function solidSegments(points, start, max, loop) {
  const count = points.length;
  const result = [];
  let last = start;
  let prev = points[start];
  let end;
  for (end = start + 1; end <= max; ++end) {
    const cur = points[end % count];
    if (cur.skip || cur.stop) {
      if (!prev.skip) {
        loop = false;
        result.push({
          start: start % count,
          end: (end - 1) % count,
          loop
        });
        start = last = cur.stop ? end : null;
      }
    } else {
      last = end;
      if (prev.skip) {
        start = end;
      }
    }
    prev = cur;
  }
  if (last !== null) {
    result.push({
      start: start % count,
      end: last % count,
      loop
    });
  }
  return result;
}
function _computeSegments(line, segmentOptions) {
  const points = line.points;
  const spanGaps = line.options.spanGaps;
  const count = points.length;
  if (!count) {
    return [];
  }
  const loop = !!line._loop;
  const { start, end } = findStartAndEnd(points, count, loop, spanGaps);
  if (spanGaps === true) {
    return splitByStyles(line, [
      {
        start,
        end,
        loop
      }
    ], points, segmentOptions);
  }
  const max = end < start ? end + count : end;
  const completeLoop = !!line._fullLoop && start === 0 && end === count - 1;
  return splitByStyles(line, solidSegments(points, start, max, completeLoop), points, segmentOptions);
}
function splitByStyles(line, segments, points, segmentOptions) {
  if (!segmentOptions || !segmentOptions.setContext || !points) {
    return segments;
  }
  return doSplitByStyles(line, segments, points, segmentOptions);
}
function doSplitByStyles(line, segments, points, segmentOptions) {
  const chartContext = line._chart.getContext();
  const baseStyle = readStyle(line.options);
  const { _datasetIndex: datasetIndex, options: { spanGaps } } = line;
  const count = points.length;
  const result = [];
  let prevStyle = baseStyle;
  let start = segments[0].start;
  let i = start;
  function addStyle(s, e, l, st) {
    const dir = spanGaps ? -1 : 1;
    if (s === e) {
      return;
    }
    s += count;
    while (points[s % count].skip) {
      s -= dir;
    }
    while (points[e % count].skip) {
      e += dir;
    }
    if (s % count !== e % count) {
      result.push({
        start: s % count,
        end: e % count,
        loop: l,
        style: st
      });
      prevStyle = st;
      start = e % count;
    }
  }
  for (const segment of segments) {
    start = spanGaps ? start : segment.start;
    let prev = points[start % count];
    let style;
    for (i = start + 1; i <= segment.end; i++) {
      const pt = points[i % count];
      style = readStyle(segmentOptions.setContext(createContext(chartContext, {
        type: "segment",
        p0: prev,
        p1: pt,
        p0DataIndex: (i - 1) % count,
        p1DataIndex: i % count,
        datasetIndex
      })));
      if (styleChanged(style, prevStyle)) {
        addStyle(start, i - 1, segment.loop, prevStyle);
      }
      prev = pt;
      prevStyle = style;
    }
    if (start < i - 1) {
      addStyle(start, i - 1, segment.loop, prevStyle);
    }
  }
  return result;
}
function readStyle(options) {
  return {
    backgroundColor: options.backgroundColor,
    borderCapStyle: options.borderCapStyle,
    borderDash: options.borderDash,
    borderDashOffset: options.borderDashOffset,
    borderJoinStyle: options.borderJoinStyle,
    borderWidth: options.borderWidth,
    borderColor: options.borderColor
  };
}
function styleChanged(style, prevStyle) {
  if (!prevStyle) {
    return false;
  }
  const cache = [];
  const replacer = function(key, value) {
    if (!isPatternOrGradient(value)) {
      return value;
    }
    if (!cache.includes(value)) {
      cache.push(value);
    }
    return cache.indexOf(value);
  };
  return JSON.stringify(style, replacer) !== JSON.stringify(prevStyle, replacer);
}
function getSizeForArea(scale, chartArea, field) {
  return scale.options.clip ? scale[field] : chartArea[field];
}
function getDatasetArea(meta, chartArea) {
  const { xScale, yScale } = meta;
  if (xScale && yScale) {
    return {
      left: getSizeForArea(xScale, chartArea, "left"),
      right: getSizeForArea(xScale, chartArea, "right"),
      top: getSizeForArea(yScale, chartArea, "top"),
      bottom: getSizeForArea(yScale, chartArea, "bottom")
    };
  }
  return chartArea;
}
function getDatasetClipArea(chart, meta) {
  const clip = meta._clip;
  if (clip.disabled) {
    return false;
  }
  const area = getDatasetArea(meta, chart.chartArea);
  return {
    left: clip.left === false ? 0 : area.left - (clip.left === true ? 0 : clip.left),
    right: clip.right === false ? chart.width : area.right + (clip.right === true ? 0 : clip.right),
    top: clip.top === false ? 0 : area.top - (clip.top === true ? 0 : clip.top),
    bottom: clip.bottom === false ? chart.height : area.bottom + (clip.bottom === true ? 0 : clip.bottom)
  };
}

// node_modules/chart.js/dist/chart.js
/*!
 * Chart.js v4.6.1
 * https://www.chartjs.org
 * (c) 2026 Chart.js Contributors
 * Released under the MIT License
 */
var Animator = class {
  constructor() {
    this._request = null;
    this._charts = /* @__PURE__ */ new Map();
    this._running = false;
    this._lastDate = void 0;
  }
  _notify(chart, anims, date, type) {
    const callbacks = anims.listeners[type];
    const numSteps = anims.duration;
    callbacks.forEach((fn) => fn({
      chart,
      initial: anims.initial,
      numSteps,
      currentStep: Math.min(date - anims.start, numSteps)
    }));
  }
  _refresh() {
    if (this._request) {
      return;
    }
    this._running = true;
    this._request = requestAnimFrame.call(window, () => {
      this._update();
      this._request = null;
      if (this._running) {
        this._refresh();
      }
    });
  }
  _update(date = Date.now()) {
    let remaining = 0;
    this._charts.forEach((anims, chart) => {
      if (!anims.running || !anims.items.length) {
        return;
      }
      const items = anims.items;
      let i = items.length - 1;
      let draw2 = false;
      let item;
      for (; i >= 0; --i) {
        item = items[i];
        if (item._active) {
          if (item._total > anims.duration) {
            anims.duration = item._total;
          }
          item.tick(date);
          draw2 = true;
        } else {
          items[i] = items[items.length - 1];
          items.pop();
        }
      }
      if (draw2) {
        chart.draw();
        this._notify(chart, anims, date, "progress");
      }
      if (!items.length) {
        anims.running = false;
        this._notify(chart, anims, date, "complete");
        anims.initial = false;
      }
      remaining += items.length;
    });
    this._lastDate = date;
    if (remaining === 0) {
      this._running = false;
    }
  }
  _getAnims(chart) {
    const charts = this._charts;
    let anims = charts.get(chart);
    if (!anims) {
      anims = {
        running: false,
        initial: true,
        items: [],
        listeners: {
          complete: [],
          progress: []
        }
      };
      charts.set(chart, anims);
    }
    return anims;
  }
  listen(chart, event, cb) {
    this._getAnims(chart).listeners[event].push(cb);
  }
  add(chart, items) {
    if (!items || !items.length) {
      return;
    }
    this._getAnims(chart).items.push(...items);
  }
  has(chart) {
    return this._getAnims(chart).items.length > 0;
  }
  start(chart) {
    const anims = this._charts.get(chart);
    if (!anims) {
      return;
    }
    anims.running = true;
    anims.start = Date.now();
    anims.duration = anims.items.reduce((acc, cur) => Math.max(acc, cur._duration), 0);
    this._refresh();
  }
  running(chart) {
    if (!this._running) {
      return false;
    }
    const anims = this._charts.get(chart);
    if (!anims || !anims.running || !anims.items.length) {
      return false;
    }
    return true;
  }
  stop(chart) {
    const anims = this._charts.get(chart);
    if (!anims || !anims.items.length) {
      return;
    }
    const items = anims.items;
    let i = items.length - 1;
    for (; i >= 0; --i) {
      items[i].cancel();
    }
    anims.items = [];
    this._notify(chart, anims, Date.now(), "complete");
  }
  remove(chart) {
    return this._charts.delete(chart);
  }
};
var animator = /* @__PURE__ */ new Animator();
var transparent = "transparent";
var interpolators = {
  boolean(from2, to2, factor) {
    return factor > 0.5 ? to2 : from2;
  },
  color(from2, to2, factor) {
    const c0 = color(from2 || transparent);
    const c1 = c0.valid && color(to2 || transparent);
    return c1 && c1.valid ? c1.mix(c0, factor).hexString() : to2;
  },
  number(from2, to2, factor) {
    return from2 + (to2 - from2) * factor;
  }
};
var Animation = class {
  constructor(cfg, target, prop, to2) {
    const currentValue = target[prop];
    to2 = resolve([
      cfg.to,
      to2,
      currentValue,
      cfg.from
    ]);
    const from2 = resolve([
      cfg.from,
      currentValue,
      to2
    ]);
    this._active = true;
    this._fn = cfg.fn || interpolators[cfg.type || typeof from2];
    this._easing = effects[cfg.easing] || effects.linear;
    this._start = Math.floor(Date.now() + (cfg.delay || 0));
    this._duration = this._total = Math.floor(cfg.duration);
    this._loop = !!cfg.loop;
    this._target = target;
    this._prop = prop;
    this._from = from2;
    this._to = to2;
    this._promises = void 0;
  }
  active() {
    return this._active;
  }
  update(cfg, to2, date) {
    if (this._active) {
      this._notify(false);
      const currentValue = this._target[this._prop];
      const elapsed = date - this._start;
      const remain = this._duration - elapsed;
      this._start = date;
      this._duration = Math.floor(Math.max(remain, cfg.duration));
      this._total += elapsed;
      this._loop = !!cfg.loop;
      this._to = resolve([
        cfg.to,
        to2,
        currentValue,
        cfg.from
      ]);
      this._from = resolve([
        cfg.from,
        currentValue,
        to2
      ]);
    }
  }
  cancel() {
    if (this._active) {
      this.tick(Date.now());
      this._active = false;
      this._notify(false);
    }
  }
  tick(date) {
    const elapsed = date - this._start;
    const duration = this._duration;
    const prop = this._prop;
    const from2 = this._from;
    const loop = this._loop;
    const to2 = this._to;
    let factor;
    this._active = from2 !== to2 && (loop || elapsed < duration);
    if (!this._active) {
      this._target[prop] = to2;
      this._notify(true);
      return;
    }
    if (elapsed < 0) {
      this._target[prop] = from2;
      return;
    }
    factor = elapsed / duration % 2;
    factor = loop && factor > 1 ? 2 - factor : factor;
    factor = this._easing(Math.min(1, Math.max(0, factor)));
    this._target[prop] = this._fn(from2, to2, factor);
  }
  wait() {
    const promises = this._promises || (this._promises = []);
    return new Promise((res, rej) => {
      promises.push({
        res,
        rej
      });
    });
  }
  _notify(resolved) {
    const method = resolved ? "res" : "rej";
    const promises = this._promises || [];
    for (let i = 0; i < promises.length; i++) {
      promises[i][method]();
    }
  }
};
var Animations = class {
  constructor(chart, config) {
    this._chart = chart;
    this._properties = /* @__PURE__ */ new Map();
    this.configure(config);
  }
  configure(config) {
    if (!isObject(config)) {
      return;
    }
    const animationOptions = Object.keys(defaults.animation);
    const animatedProps = this._properties;
    Object.getOwnPropertyNames(config).forEach((key) => {
      const cfg = config[key];
      if (!isObject(cfg)) {
        return;
      }
      const resolved = {};
      for (const option of animationOptions) {
        resolved[option] = cfg[option];
      }
      (isArray(cfg.properties) && cfg.properties || [
        key
      ]).forEach((prop) => {
        if (prop === key || !animatedProps.has(prop)) {
          animatedProps.set(prop, resolved);
        }
      });
    });
  }
  _animateOptions(target, values) {
    const newOptions = values.options;
    const options = resolveTargetOptions(target, newOptions);
    if (!options) {
      return [];
    }
    const animations = this._createAnimations(options, newOptions);
    if (newOptions.$shared) {
      awaitAll(target.options.$animations, newOptions).then(() => {
        target.options = newOptions;
      }, () => {
      });
    }
    return animations;
  }
  _createAnimations(target, values) {
    const animatedProps = this._properties;
    const animations = [];
    const running = target.$animations || (target.$animations = {});
    const props = Object.keys(values);
    const date = Date.now();
    let i;
    for (i = props.length - 1; i >= 0; --i) {
      const prop = props[i];
      if (prop.charAt(0) === "$") {
        continue;
      }
      if (prop === "options") {
        animations.push(...this._animateOptions(target, values));
        continue;
      }
      const value = values[prop];
      let animation = running[prop];
      const cfg = animatedProps.get(prop);
      if (animation) {
        if (cfg && animation.active()) {
          animation.update(cfg, value, date);
          continue;
        } else {
          animation.cancel();
        }
      }
      if (!cfg || !cfg.duration) {
        target[prop] = value;
        continue;
      }
      running[prop] = animation = new Animation(cfg, target, prop, value);
      animations.push(animation);
    }
    return animations;
  }
  update(target, values) {
    if (this._properties.size === 0) {
      Object.assign(target, values);
      return;
    }
    const animations = this._createAnimations(target, values);
    if (animations.length) {
      animator.add(this._chart, animations);
      return true;
    }
  }
};
function awaitAll(animations, properties) {
  const running = [];
  const keys = Object.keys(properties);
  for (let i = 0; i < keys.length; i++) {
    const anim = animations[keys[i]];
    if (anim && anim.active()) {
      running.push(anim.wait());
    }
  }
  return Promise.all(running);
}
function resolveTargetOptions(target, newOptions) {
  if (!newOptions) {
    return;
  }
  let options = target.options;
  if (!options) {
    target.options = newOptions;
    return;
  }
  if (options.$shared) {
    target.options = options = Object.assign({}, options, {
      $shared: false,
      $animations: {}
    });
  }
  return options;
}
function scaleClip(scale, allowedOverflow) {
  const opts = scale && scale.options || {};
  const reverse = opts.reverse;
  const min = opts.min === void 0 ? allowedOverflow : 0;
  const max = opts.max === void 0 ? allowedOverflow : 0;
  return {
    start: reverse ? max : min,
    end: reverse ? min : max
  };
}
function defaultClip(xScale, yScale, allowedOverflow) {
  if (allowedOverflow === false) {
    return false;
  }
  const x = scaleClip(xScale, allowedOverflow);
  const y = scaleClip(yScale, allowedOverflow);
  return {
    top: y.end,
    right: x.end,
    bottom: y.start,
    left: x.start
  };
}
function toClip(value) {
  let t, r, b, l;
  if (isObject(value)) {
    t = value.top;
    r = value.right;
    b = value.bottom;
    l = value.left;
  } else {
    t = r = b = l = value;
  }
  return {
    top: t,
    right: r,
    bottom: b,
    left: l,
    disabled: value === false
  };
}
function getSortedDatasetIndices(chart, filterVisible) {
  const keys = [];
  const metasets = chart._getSortedDatasetMetas(filterVisible);
  let i, ilen;
  for (i = 0, ilen = metasets.length; i < ilen; ++i) {
    keys.push(metasets[i].index);
  }
  return keys;
}
function applyStack(stack, value, dsIndex, options = {}) {
  const keys = stack.keys;
  const singleMode = options.mode === "single";
  let i, ilen, datasetIndex, otherValue;
  if (value === null) {
    return;
  }
  let found = false;
  for (i = 0, ilen = keys.length; i < ilen; ++i) {
    datasetIndex = +keys[i];
    if (datasetIndex === dsIndex) {
      found = true;
      if (options.all) {
        continue;
      }
      break;
    }
    otherValue = stack.values[datasetIndex];
    if (isNumberFinite(otherValue) && (singleMode || value === 0 || sign(value) === sign(otherValue))) {
      value += otherValue;
    }
  }
  if (!found && !options.all) {
    return 0;
  }
  return value;
}
function convertObjectDataToArray(data, meta) {
  const { iScale, vScale } = meta;
  const iAxisKey = iScale.axis === "x" ? "x" : "y";
  const vAxisKey = vScale.axis === "x" ? "x" : "y";
  const keys = Object.keys(data);
  const adata = new Array(keys.length);
  let i, ilen, key;
  for (i = 0, ilen = keys.length; i < ilen; ++i) {
    key = keys[i];
    adata[i] = {
      [iAxisKey]: key,
      [vAxisKey]: data[key]
    };
  }
  return adata;
}
function isStacked(scale, meta) {
  const stacked = scale && scale.options.stacked;
  return stacked || stacked === void 0 && meta.stack !== void 0;
}
function getStackKey(indexScale, valueScale, meta) {
  return `${indexScale.id}.${valueScale.id}.${meta.stack || meta.type}`;
}
function getUserBounds(scale) {
  const { min, max, minDefined, maxDefined } = scale.getUserBounds();
  return {
    min: minDefined ? min : Number.NEGATIVE_INFINITY,
    max: maxDefined ? max : Number.POSITIVE_INFINITY
  };
}
function getOrCreateStack(stacks, stackKey, indexValue) {
  const subStack = stacks[stackKey] || (stacks[stackKey] = {});
  return subStack[indexValue] || (subStack[indexValue] = {});
}
function getLastIndexInStack(stack, vScale, positive, type) {
  for (const meta of vScale.getMatchingVisibleMetas(type).reverse()) {
    const value = stack[meta.index];
    if (positive && value > 0 || !positive && value < 0) {
      return meta.index;
    }
  }
  return null;
}
function updateStacks(controller, parsed) {
  const { chart, _cachedMeta: meta } = controller;
  const stacks = chart._stacks || (chart._stacks = {});
  const { iScale, vScale, index: datasetIndex } = meta;
  const iAxis = iScale.axis;
  const vAxis = vScale.axis;
  const key = getStackKey(iScale, vScale, meta);
  const ilen = parsed.length;
  let stack;
  for (let i = 0; i < ilen; ++i) {
    const item = parsed[i];
    const { [iAxis]: index2, [vAxis]: value } = item;
    const itemStacks = item._stacks || (item._stacks = {});
    stack = itemStacks[vAxis] = getOrCreateStack(stacks, key, index2);
    stack[datasetIndex] = value;
    stack._top = getLastIndexInStack(stack, vScale, true, meta.type);
    stack._bottom = getLastIndexInStack(stack, vScale, false, meta.type);
    const visualValues = stack._visualValues || (stack._visualValues = {});
    visualValues[datasetIndex] = value;
  }
}
function getFirstScaleId(chart, axis) {
  const scales2 = chart.scales;
  return Object.keys(scales2).filter((key) => scales2[key].axis === axis).shift();
}
function createDatasetContext(parent, index2) {
  return createContext(parent, {
    active: false,
    dataset: void 0,
    datasetIndex: index2,
    index: index2,
    mode: "default",
    type: "dataset"
  });
}
function createDataContext(parent, index2, element) {
  return createContext(parent, {
    active: false,
    dataIndex: index2,
    parsed: void 0,
    raw: void 0,
    element,
    index: index2,
    mode: "default",
    type: "data"
  });
}
function clearStacks(meta, items) {
  const datasetIndex = meta.controller.index;
  const axis = meta.vScale && meta.vScale.axis;
  if (!axis) {
    return;
  }
  items = items || meta._parsed;
  for (const parsed of items) {
    const stacks = parsed._stacks;
    if (!stacks || stacks[axis] === void 0 || stacks[axis][datasetIndex] === void 0) {
      continue;
    }
    delete stacks[axis][datasetIndex];
    if (stacks[axis]._visualValues !== void 0 && stacks[axis]._visualValues[datasetIndex] !== void 0) {
      delete stacks[axis]._visualValues[datasetIndex];
    }
  }
}
var isDirectUpdateMode = (mode) => mode === "reset" || mode === "none";
var cloneIfNotShared = (cached, shared) => shared ? cached : Object.assign({}, cached);
var createStack = (canStack, meta, chart) => canStack && !meta.hidden && meta._stacked && {
  keys: getSortedDatasetIndices(chart, true),
  values: null
};
var DatasetController = class {
  static defaults = {};
  static datasetElementType = null;
  static dataElementType = null;
  constructor(chart, datasetIndex) {
    this.chart = chart;
    this._ctx = chart.ctx;
    this.index = datasetIndex;
    this._cachedDataOpts = {};
    this._cachedMeta = this.getMeta();
    this._type = this._cachedMeta.type;
    this.options = void 0;
    this._parsing = false;
    this._data = void 0;
    this._objectData = void 0;
    this._sharedOptions = void 0;
    this._drawStart = void 0;
    this._drawCount = void 0;
    this.enableOptionSharing = false;
    this.supportsDecimation = false;
    this.$context = void 0;
    this._syncList = [];
    this.datasetElementType = new.target.datasetElementType;
    this.dataElementType = new.target.dataElementType;
    this.initialize();
  }
  initialize() {
    const meta = this._cachedMeta;
    this.configure();
    this.linkScales();
    meta._stacked = isStacked(meta.vScale, meta);
    this.addElements();
    if (this.options.fill && !this.chart.isPluginEnabled("filler")) {
      console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
    }
  }
  updateIndex(datasetIndex) {
    if (this.index !== datasetIndex) {
      clearStacks(this._cachedMeta);
    }
    this.index = datasetIndex;
  }
  linkScales() {
    const chart = this.chart;
    const meta = this._cachedMeta;
    const dataset = this.getDataset();
    const chooseId = (axis, x, y, r) => axis === "x" ? x : axis === "r" ? r : y;
    const xid = meta.xAxisID = valueOrDefault(dataset.xAxisID, getFirstScaleId(chart, "x"));
    const yid = meta.yAxisID = valueOrDefault(dataset.yAxisID, getFirstScaleId(chart, "y"));
    const rid = meta.rAxisID = valueOrDefault(dataset.rAxisID, getFirstScaleId(chart, "r"));
    const indexAxis = meta.indexAxis;
    const iid = meta.iAxisID = chooseId(indexAxis, xid, yid, rid);
    const vid = meta.vAxisID = chooseId(indexAxis, yid, xid, rid);
    meta.xScale = this.getScaleForId(xid);
    meta.yScale = this.getScaleForId(yid);
    meta.rScale = this.getScaleForId(rid);
    meta.iScale = this.getScaleForId(iid);
    meta.vScale = this.getScaleForId(vid);
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(scaleID) {
    return this.chart.scales[scaleID];
  }
  _getOtherScale(scale) {
    const meta = this._cachedMeta;
    return scale === meta.iScale ? meta.vScale : meta.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const meta = this._cachedMeta;
    if (this._data) {
      unlistenArrayEvents(this._data, this);
    }
    if (meta._stacked) {
      clearStacks(meta);
    }
  }
  _dataCheck() {
    const dataset = this.getDataset();
    const data = dataset.data || (dataset.data = []);
    const _data = this._data;
    if (isObject(data)) {
      const meta = this._cachedMeta;
      this._data = convertObjectDataToArray(data, meta);
    } else if (_data !== data) {
      if (_data) {
        unlistenArrayEvents(_data, this);
        const meta = this._cachedMeta;
        clearStacks(meta);
        meta._parsed = [];
      }
      if (data && Object.isExtensible(data)) {
        listenArrayEvents(data, this);
      }
      this._syncList = [];
      this._data = data;
    }
  }
  addElements() {
    const meta = this._cachedMeta;
    this._dataCheck();
    if (this.datasetElementType) {
      meta.dataset = new this.datasetElementType();
    }
  }
  buildOrUpdateElements(resetNewElements) {
    const meta = this._cachedMeta;
    const dataset = this.getDataset();
    let stackChanged = false;
    this._dataCheck();
    const oldStacked = meta._stacked;
    meta._stacked = isStacked(meta.vScale, meta);
    if (meta.stack !== dataset.stack) {
      stackChanged = true;
      clearStacks(meta);
      meta.stack = dataset.stack;
    }
    this._resyncElements(resetNewElements);
    if (stackChanged || oldStacked !== meta._stacked) {
      updateStacks(this, meta._parsed);
      meta._stacked = isStacked(meta.vScale, meta);
    }
  }
  configure() {
    const config = this.chart.config;
    const scopeKeys = config.datasetScopeKeys(this._type);
    const scopes = config.getOptionScopes(this.getDataset(), scopeKeys, true);
    this.options = config.createResolver(scopes, this.getContext());
    this._parsing = this.options.parsing;
    this._cachedDataOpts = {};
  }
  parse(start, count) {
    const { _cachedMeta: meta, _data: data } = this;
    const { iScale, _stacked } = meta;
    const iAxis = iScale.axis;
    let sorted = start === 0 && count === data.length ? true : meta._sorted;
    let prev = start > 0 && meta._parsed[start - 1];
    let i, cur, parsed;
    if (this._parsing === false) {
      meta._parsed = data;
      meta._sorted = true;
      parsed = data;
    } else {
      if (isArray(data[start])) {
        parsed = this.parseArrayData(meta, data, start, count);
      } else if (isObject(data[start])) {
        parsed = this.parseObjectData(meta, data, start, count);
      } else {
        parsed = this.parsePrimitiveData(meta, data, start, count);
      }
      const isNotInOrderComparedToPrev = () => cur[iAxis] === null || prev && cur[iAxis] < prev[iAxis];
      for (i = 0; i < count; ++i) {
        meta._parsed[i + start] = cur = parsed[i];
        if (sorted) {
          if (isNotInOrderComparedToPrev()) {
            sorted = false;
          }
          prev = cur;
        }
      }
      meta._sorted = sorted;
    }
    if (_stacked) {
      updateStacks(this, parsed);
    }
  }
  parsePrimitiveData(meta, data, start, count) {
    const { iScale, vScale } = meta;
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const labels = iScale.getLabels();
    const singleScale = iScale === vScale;
    const parsed = new Array(count);
    let i, ilen, index2;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      parsed[i] = {
        [iAxis]: singleScale || iScale.parse(labels[index2], index2),
        [vAxis]: vScale.parse(data[index2], index2)
      };
    }
    return parsed;
  }
  parseArrayData(meta, data, start, count) {
    const { xScale, yScale } = meta;
    const parsed = new Array(count);
    let i, ilen, index2, item;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      item = data[index2];
      parsed[i] = {
        x: xScale.parse(item[0], index2),
        y: yScale.parse(item[1], index2)
      };
    }
    return parsed;
  }
  parseObjectData(meta, data, start, count) {
    const { xScale, yScale } = meta;
    const { xAxisKey = "x", yAxisKey = "y" } = this._parsing;
    const parsed = new Array(count);
    let i, ilen, index2, item;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      item = data[index2];
      parsed[i] = {
        x: xScale.parse(resolveObjectKey(item, xAxisKey), index2),
        y: yScale.parse(resolveObjectKey(item, yAxisKey), index2)
      };
    }
    return parsed;
  }
  getParsed(index2) {
    return this._cachedMeta._parsed[index2];
  }
  getDataElement(index2) {
    return this._cachedMeta.data[index2];
  }
  applyStack(scale, parsed, mode) {
    const chart = this.chart;
    const meta = this._cachedMeta;
    const value = parsed[scale.axis];
    const stack = {
      keys: getSortedDatasetIndices(chart, true),
      values: parsed._stacks[scale.axis]._visualValues
    };
    return applyStack(stack, value, meta.index, {
      mode
    });
  }
  updateRangeFromParsed(range, scale, parsed, stack) {
    const parsedValue = parsed[scale.axis];
    let value = parsedValue === null ? NaN : parsedValue;
    const values = stack && parsed._stacks[scale.axis];
    if (stack && values) {
      stack.values = values;
      value = applyStack(stack, parsedValue, this._cachedMeta.index);
    }
    range.min = Math.min(range.min, value);
    range.max = Math.max(range.max, value);
  }
  getMinMax(scale, canStack) {
    const meta = this._cachedMeta;
    const _parsed = meta._parsed;
    const sorted = meta._sorted && scale === meta.iScale;
    const ilen = _parsed.length;
    const otherScale = this._getOtherScale(scale);
    const stack = createStack(canStack, meta, this.chart);
    const range = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    };
    const { min: otherMin, max: otherMax } = getUserBounds(otherScale);
    let i, parsed;
    function _skip() {
      parsed = _parsed[i];
      const otherValue = parsed[otherScale.axis];
      return !isNumberFinite(parsed[scale.axis]) || otherMin > otherValue || otherMax < otherValue;
    }
    for (i = 0; i < ilen; ++i) {
      if (_skip()) {
        continue;
      }
      this.updateRangeFromParsed(range, scale, parsed, stack);
      if (sorted) {
        break;
      }
    }
    if (sorted) {
      for (i = ilen - 1; i >= 0; --i) {
        if (_skip()) {
          continue;
        }
        this.updateRangeFromParsed(range, scale, parsed, stack);
        break;
      }
    }
    return range;
  }
  getAllParsedValues(scale) {
    const parsed = this._cachedMeta._parsed;
    const values = [];
    let i, ilen, value;
    for (i = 0, ilen = parsed.length; i < ilen; ++i) {
      value = parsed[i][scale.axis];
      if (isNumberFinite(value)) {
        values.push(value);
      }
    }
    return values;
  }
  getMaxOverflow() {
    return false;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const iScale = meta.iScale;
    const vScale = meta.vScale;
    const parsed = this.getParsed(index2);
    return {
      label: iScale ? "" + iScale.getLabelForValue(parsed[iScale.axis]) : "",
      value: vScale ? "" + vScale.getLabelForValue(parsed[vScale.axis]) : ""
    };
  }
  _update(mode) {
    const meta = this._cachedMeta;
    this.update(mode || "default");
    meta._clip = toClip(valueOrDefault(this.options.clip, defaultClip(meta.xScale, meta.yScale, this.getMaxOverflow())));
  }
  update(mode) {
  }
  draw() {
    const ctx = this._ctx;
    const chart = this.chart;
    const meta = this._cachedMeta;
    const elements2 = meta.data || [];
    const area = chart.chartArea;
    const active = [];
    const start = this._drawStart || 0;
    const count = this._drawCount || elements2.length - start;
    const drawActiveElementsOnTop = this.options.drawActiveElementsOnTop;
    let i;
    if (meta.dataset) {
      meta.dataset.draw(ctx, area, start, count);
    }
    for (i = start; i < start + count; ++i) {
      const element = elements2[i];
      if (element.hidden) {
        continue;
      }
      if (element.active && drawActiveElementsOnTop) {
        active.push(element);
      } else {
        element.draw(ctx, area);
      }
    }
    for (i = 0; i < active.length; ++i) {
      active[i].draw(ctx, area);
    }
  }
  getStyle(index2, active) {
    const mode = active ? "active" : "default";
    return index2 === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(mode) : this.resolveDataElementOptions(index2 || 0, mode);
  }
  getContext(index2, active, mode) {
    const dataset = this.getDataset();
    let context;
    if (index2 >= 0 && index2 < this._cachedMeta.data.length) {
      const element = this._cachedMeta.data[index2];
      context = element.$context || (element.$context = createDataContext(this.getContext(), index2, element));
      context.parsed = this.getParsed(index2);
      context.raw = dataset.data[index2];
      context.index = context.dataIndex = index2;
    } else {
      context = this.$context || (this.$context = createDatasetContext(this.chart.getContext(), this.index));
      context.dataset = dataset;
      context.index = context.datasetIndex = this.index;
    }
    context.active = !!active;
    context.mode = mode;
    return context;
  }
  resolveDatasetElementOptions(mode) {
    return this._resolveElementOptions(this.datasetElementType.id, mode);
  }
  resolveDataElementOptions(index2, mode) {
    return this._resolveElementOptions(this.dataElementType.id, mode, index2);
  }
  _resolveElementOptions(elementType, mode = "default", index2) {
    const active = mode === "active";
    const cache = this._cachedDataOpts;
    const cacheKey = elementType + "-" + mode;
    const cached = cache[cacheKey];
    const sharing = this.enableOptionSharing && defined(index2);
    if (cached) {
      return cloneIfNotShared(cached, sharing);
    }
    const config = this.chart.config;
    const scopeKeys = config.datasetElementScopeKeys(this._type, elementType);
    const prefixes = active ? [
      `${elementType}Hover`,
      "hover",
      elementType,
      ""
    ] : [
      elementType,
      ""
    ];
    const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
    const names2 = Object.keys(defaults.elements[elementType]);
    const context = () => this.getContext(index2, active, mode);
    const values = config.resolveNamedOptions(scopes, names2, context, prefixes);
    if (values.$shared) {
      values.$shared = sharing;
      cache[cacheKey] = Object.freeze(cloneIfNotShared(values, sharing));
    }
    return values;
  }
  _resolveAnimations(index2, transition, active) {
    const chart = this.chart;
    const cache = this._cachedDataOpts;
    const cacheKey = `animation-${transition}`;
    const cached = cache[cacheKey];
    if (cached) {
      return cached;
    }
    let options;
    if (chart.options.animation !== false) {
      const config = this.chart.config;
      const scopeKeys = config.datasetAnimationScopeKeys(this._type, transition);
      const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
      options = config.createResolver(scopes, this.getContext(index2, active, transition));
    }
    const animations = new Animations(chart, options && options.animations);
    if (options && options._cacheable) {
      cache[cacheKey] = Object.freeze(animations);
    }
    return animations;
  }
  getSharedOptions(options) {
    if (!options.$shared) {
      return;
    }
    return this._sharedOptions || (this._sharedOptions = Object.assign({}, options));
  }
  includeOptions(mode, sharedOptions) {
    return !sharedOptions || isDirectUpdateMode(mode) || this.chart._animationsDisabled;
  }
  _getSharedOptions(start, mode) {
    const firstOpts = this.resolveDataElementOptions(start, mode);
    const previouslySharedOptions = this._sharedOptions;
    const sharedOptions = this.getSharedOptions(firstOpts);
    const includeOptions = this.includeOptions(mode, sharedOptions) || sharedOptions !== previouslySharedOptions;
    this.updateSharedOptions(sharedOptions, mode, firstOpts);
    return {
      sharedOptions,
      includeOptions
    };
  }
  updateElement(element, index2, properties, mode) {
    if (isDirectUpdateMode(mode)) {
      Object.assign(element, properties);
    } else {
      this._resolveAnimations(index2, mode).update(element, properties);
    }
  }
  updateSharedOptions(sharedOptions, mode, newOptions) {
    if (sharedOptions && !isDirectUpdateMode(mode)) {
      this._resolveAnimations(void 0, mode).update(sharedOptions, newOptions);
    }
  }
  _setStyle(element, index2, mode, active) {
    element.active = active;
    const options = this.getStyle(index2, active);
    this._resolveAnimations(index2, mode, active).update(element, {
      options: !active && this.getSharedOptions(options) || options
    });
  }
  removeHoverStyle(element, datasetIndex, index2) {
    this._setStyle(element, index2, "active", false);
  }
  setHoverStyle(element, datasetIndex, index2) {
    this._setStyle(element, index2, "active", true);
  }
  _removeDatasetHoverStyle() {
    const element = this._cachedMeta.dataset;
    if (element) {
      this._setStyle(element, void 0, "active", false);
    }
  }
  _setDatasetHoverStyle() {
    const element = this._cachedMeta.dataset;
    if (element) {
      this._setStyle(element, void 0, "active", true);
    }
  }
  _resyncElements(resetNewElements) {
    const data = this._data;
    const elements2 = this._cachedMeta.data;
    for (const [method, arg1, arg2] of this._syncList) {
      this[method](arg1, arg2);
    }
    this._syncList = [];
    const numMeta = elements2.length;
    const numData = data.length;
    const count = Math.min(numData, numMeta);
    if (count) {
      this.parse(0, count);
    }
    if (numData > numMeta) {
      this._insertElements(numMeta, numData - numMeta, resetNewElements);
    } else if (numData < numMeta) {
      this._removeElements(numData, numMeta - numData);
    }
  }
  _insertElements(start, count, resetNewElements = true) {
    const meta = this._cachedMeta;
    const data = meta.data;
    const end = start + count;
    let i;
    const move = (arr) => {
      arr.length += count;
      for (i = arr.length - 1; i >= end; i--) {
        arr[i] = arr[i - count];
      }
    };
    move(data);
    for (i = start; i < end; ++i) {
      data[i] = new this.dataElementType();
    }
    if (this._parsing) {
      move(meta._parsed);
    }
    this.parse(start, count);
    if (resetNewElements) {
      this.updateElements(data, start, count, "reset");
    }
  }
  updateElements(element, start, count, mode) {
  }
  _removeElements(start, count) {
    const meta = this._cachedMeta;
    if (this._parsing) {
      const removed = meta._parsed.splice(start, count);
      if (meta._stacked) {
        clearStacks(meta, removed);
      }
    }
    meta.data.splice(start, count);
  }
  _sync(args) {
    if (this._parsing) {
      this._syncList.push(args);
    } else {
      const [method, arg1, arg2] = args;
      this[method](arg1, arg2);
    }
    this.chart._dataChanges.push([
      this.index,
      ...args
    ]);
  }
  _onDataPush() {
    const count = arguments.length;
    this._sync([
      "_insertElements",
      this.getDataset().data.length - count,
      count
    ]);
  }
  _onDataPop() {
    this._sync([
      "_removeElements",
      this._cachedMeta.data.length - 1,
      1
    ]);
  }
  _onDataShift() {
    this._sync([
      "_removeElements",
      0,
      1
    ]);
  }
  _onDataSplice(start, count) {
    if (count) {
      this._sync([
        "_removeElements",
        start,
        count
      ]);
    }
    const newCount = arguments.length - 2;
    if (newCount) {
      this._sync([
        "_insertElements",
        start,
        newCount
      ]);
    }
  }
  _onDataUnshift() {
    this._sync([
      "_insertElements",
      0,
      arguments.length
    ]);
  }
};
function getAllScaleValues(scale, type) {
  if (!scale._cache.$bar) {
    const visibleMetas = scale.getMatchingVisibleMetas(type);
    let values = [];
    for (let i = 0, ilen = visibleMetas.length; i < ilen; i++) {
      values = values.concat(visibleMetas[i].controller.getAllParsedValues(scale));
    }
    scale._cache.$bar = _arrayUnique(values.sort((a, b) => a - b));
  }
  return scale._cache.$bar;
}
function computeMinSampleSize(meta) {
  const scale = meta.iScale;
  const values = getAllScaleValues(scale, meta.type);
  let min = scale._length;
  let i, ilen, curr, prev;
  const updateMinAndPrev = () => {
    if (curr === 32767 || curr === -32768) {
      return;
    }
    if (defined(prev)) {
      min = Math.min(min, Math.abs(curr - prev) || min);
    }
    prev = curr;
  };
  for (i = 0, ilen = values.length; i < ilen; ++i) {
    curr = scale.getPixelForValue(values[i]);
    updateMinAndPrev();
  }
  prev = void 0;
  for (i = 0, ilen = scale.ticks.length; i < ilen; ++i) {
    curr = scale.getPixelForTick(i);
    updateMinAndPrev();
  }
  return min;
}
function computeFitCategoryTraits(index2, ruler, options, stackCount) {
  const thickness = options.barThickness;
  let size, ratio;
  if (isNullOrUndef(thickness)) {
    size = ruler.min * options.categoryPercentage;
    ratio = options.barPercentage;
  } else {
    size = thickness * stackCount;
    ratio = 1;
  }
  return {
    chunk: size / stackCount,
    ratio,
    start: ruler.pixels[index2] - size / 2
  };
}
function computeFlexCategoryTraits(index2, ruler, options, stackCount) {
  const pixels = ruler.pixels;
  const curr = pixels[index2];
  let prev = index2 > 0 ? pixels[index2 - 1] : null;
  let next = index2 < pixels.length - 1 ? pixels[index2 + 1] : null;
  const percent = options.categoryPercentage;
  if (prev === null) {
    prev = curr - (next === null ? ruler.end - ruler.start : next - curr);
  }
  if (next === null) {
    next = curr + curr - prev;
  }
  const start = curr - (curr - Math.min(prev, next)) / 2 * percent;
  const size = Math.abs(next - prev) / 2 * percent;
  return {
    chunk: size / stackCount,
    ratio: options.barPercentage,
    start
  };
}
function parseFloatBar(entry, item, vScale, i) {
  const startValue = vScale.parse(entry[0], i);
  const endValue = vScale.parse(entry[1], i);
  const min = Math.min(startValue, endValue);
  const max = Math.max(startValue, endValue);
  let barStart = min;
  let barEnd = max;
  if (Math.abs(min) > Math.abs(max)) {
    barStart = max;
    barEnd = min;
  }
  item[vScale.axis] = barEnd;
  item._custom = {
    barStart,
    barEnd,
    start: startValue,
    end: endValue,
    min,
    max
  };
}
function parseValue(entry, item, vScale, i) {
  if (isArray(entry)) {
    parseFloatBar(entry, item, vScale, i);
  } else {
    item[vScale.axis] = vScale.parse(entry, i);
  }
  return item;
}
function parseArrayOrPrimitive(meta, data, start, count) {
  const iScale = meta.iScale;
  const vScale = meta.vScale;
  const labels = iScale.getLabels();
  const singleScale = iScale === vScale;
  const parsed = [];
  let i, ilen, item, entry;
  for (i = start, ilen = start + count; i < ilen; ++i) {
    entry = data[i];
    item = {};
    item[iScale.axis] = singleScale || iScale.parse(labels[i], i);
    parsed.push(parseValue(entry, item, vScale, i));
  }
  return parsed;
}
function isFloatBar(custom) {
  return custom && custom.barStart !== void 0 && custom.barEnd !== void 0;
}
function barSign(size, vScale, actualBase) {
  if (size !== 0) {
    return sign(size);
  }
  return (vScale.isHorizontal() ? 1 : -1) * (vScale.min >= actualBase ? 1 : -1);
}
function borderProps(properties) {
  let reverse, start, end, top, bottom;
  if (properties.horizontal) {
    reverse = properties.base > properties.x;
    start = "left";
    end = "right";
  } else {
    reverse = properties.base < properties.y;
    start = "bottom";
    end = "top";
  }
  if (reverse) {
    top = "end";
    bottom = "start";
  } else {
    top = "start";
    bottom = "end";
  }
  return {
    start,
    end,
    reverse,
    top,
    bottom
  };
}
function setBorderSkipped(properties, options, stack, index2) {
  let edge = options.borderSkipped;
  const res = {};
  if (!edge) {
    properties.borderSkipped = res;
    return;
  }
  if (edge === true) {
    properties.borderSkipped = {
      top: true,
      right: true,
      bottom: true,
      left: true
    };
    return;
  }
  const { start, end, reverse, top, bottom } = borderProps(properties);
  if (edge === "middle" && stack) {
    properties.enableBorderRadius = true;
    if ((stack._top || 0) === index2) {
      edge = top;
    } else if ((stack._bottom || 0) === index2) {
      edge = bottom;
    } else {
      res[parseEdge(bottom, start, end, reverse)] = true;
      edge = top;
    }
  }
  res[parseEdge(edge, start, end, reverse)] = true;
  properties.borderSkipped = res;
}
function parseEdge(edge, a, b, reverse) {
  if (reverse) {
    edge = swap(edge, a, b);
    edge = startEnd(edge, b, a);
  } else {
    edge = startEnd(edge, a, b);
  }
  return edge;
}
function swap(orig, v1, v2) {
  return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}
function startEnd(v, start, end) {
  return v === "start" ? start : v === "end" ? end : v;
}
function setInflateAmount(properties, { inflateAmount }, ratio) {
  properties.inflateAmount = inflateAmount === "auto" ? ratio === 1 ? 0.33 : 0 : inflateAmount;
}
var BarController = class extends DatasetController {
  static id = "bar";
  static defaults = {
    datasetElementType: false,
    dataElementType: "bar",
    categoryPercentage: 0.8,
    barPercentage: 0.9,
    grouped: true,
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "base",
          "width",
          "height"
        ]
      }
    }
  };
  static overrides = {
    scales: {
      _index_: {
        type: "category",
        offset: true,
        grid: {
          offset: true
        }
      },
      _value_: {
        type: "linear",
        beginAtZero: true
      }
    }
  };
  parsePrimitiveData(meta, data, start, count) {
    return parseArrayOrPrimitive(meta, data, start, count);
  }
  parseArrayData(meta, data, start, count) {
    return parseArrayOrPrimitive(meta, data, start, count);
  }
  parseObjectData(meta, data, start, count) {
    const { iScale, vScale } = meta;
    const { xAxisKey = "x", yAxisKey = "y" } = this._parsing;
    const iAxisKey = iScale.axis === "x" ? xAxisKey : yAxisKey;
    const vAxisKey = vScale.axis === "x" ? xAxisKey : yAxisKey;
    const parsed = [];
    let i, ilen, item, obj;
    for (i = start, ilen = start + count; i < ilen; ++i) {
      obj = data[i];
      item = {};
      item[iScale.axis] = iScale.parse(resolveObjectKey(obj, iAxisKey), i);
      parsed.push(parseValue(resolveObjectKey(obj, vAxisKey), item, vScale, i));
    }
    return parsed;
  }
  updateRangeFromParsed(range, scale, parsed, stack) {
    super.updateRangeFromParsed(range, scale, parsed, stack);
    const custom = parsed._custom;
    if (custom && scale === this._cachedMeta.vScale) {
      range.min = Math.min(range.min, custom.min);
      range.max = Math.max(range.max, custom.max);
    }
  }
  getMaxOverflow() {
    return 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const { iScale, vScale } = meta;
    const parsed = this.getParsed(index2);
    const custom = parsed._custom;
    const value = isFloatBar(custom) ? "[" + custom.start + ", " + custom.end + "]" : "" + vScale.getLabelForValue(parsed[vScale.axis]);
    return {
      label: "" + iScale.getLabelForValue(parsed[iScale.axis]),
      value
    };
  }
  initialize() {
    this.enableOptionSharing = true;
    super.initialize();
    const meta = this._cachedMeta;
    meta.stack = this.getDataset().stack;
  }
  update(mode) {
    const meta = this._cachedMeta;
    this.updateElements(meta.data, 0, meta.data.length, mode);
  }
  updateElements(bars, start, count, mode) {
    const reset = mode === "reset";
    const { index: index2, _cachedMeta: { vScale } } = this;
    const base = vScale.getBasePixel();
    const horizontal = vScale.isHorizontal();
    const ruler = this._getRuler();
    const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
    for (let i = start; i < start + count; i++) {
      const parsed = this.getParsed(i);
      const vpixels = reset || isNullOrUndef(parsed[vScale.axis]) ? {
        base,
        head: base
      } : this._calculateBarValuePixels(i);
      const ipixels = this._calculateBarIndexPixels(i, ruler);
      const stack = (parsed._stacks || {})[vScale.axis];
      const properties = {
        horizontal,
        base: vpixels.base,
        enableBorderRadius: !stack || isFloatBar(parsed._custom) || index2 === stack._top || index2 === stack._bottom,
        x: horizontal ? vpixels.head : ipixels.center,
        y: horizontal ? ipixels.center : vpixels.head,
        height: horizontal ? ipixels.size : Math.abs(vpixels.size),
        width: horizontal ? Math.abs(vpixels.size) : ipixels.size
      };
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, bars[i].active ? "active" : mode);
      }
      const options = properties.options || bars[i].options;
      setBorderSkipped(properties, options, stack, index2);
      setInflateAmount(properties, options, ruler.ratio);
      this.updateElement(bars[i], i, properties, mode);
    }
  }
  _getStacks(last, dataIndex) {
    const { iScale } = this._cachedMeta;
    const metasets = iScale.getMatchingVisibleMetas(this._type).filter((meta) => meta.controller.options.grouped);
    const stacked = iScale.options.stacked;
    const stacks = [];
    const currentParsed = this._cachedMeta.controller.getParsed(dataIndex);
    const iScaleValue = currentParsed && currentParsed[iScale.axis];
    const skipNull = (meta) => {
      const parsed = meta._parsed.find((item) => item[iScale.axis] === iScaleValue);
      const val = parsed && parsed[meta.vScale.axis];
      if (isNullOrUndef(val) || isNaN(val)) {
        return true;
      }
    };
    for (const meta of metasets) {
      if (dataIndex !== void 0 && skipNull(meta)) {
        continue;
      }
      if (stacked === false || stacks.indexOf(meta.stack) === -1 || stacked === void 0 && meta.stack === void 0) {
        stacks.push(meta.stack);
      }
      if (meta.index === last) {
        break;
      }
    }
    if (!stacks.length) {
      stacks.push(void 0);
    }
    return stacks;
  }
  _getStackCount(index2) {
    return this._getStacks(void 0, index2).length;
  }
  _getAxisCount() {
    return this._getAxis().length;
  }
  getFirstScaleIdForIndexAxis() {
    const scales2 = this.chart.scales;
    const indexScaleId = this.chart.options.indexAxis;
    return Object.keys(scales2).filter((key) => scales2[key].axis === indexScaleId).shift();
  }
  _getAxis() {
    const axis = {};
    const firstScaleAxisId = this.getFirstScaleIdForIndexAxis();
    for (const dataset of this.chart.data.datasets) {
      axis[valueOrDefault(this.chart.options.indexAxis === "x" ? dataset.xAxisID : dataset.yAxisID, firstScaleAxisId)] = true;
    }
    return Object.keys(axis);
  }
  _getStackIndex(datasetIndex, name, dataIndex) {
    const stacks = this._getStacks(datasetIndex, dataIndex);
    const index2 = name !== void 0 ? stacks.indexOf(name) : -1;
    return index2 === -1 ? stacks.length - 1 : index2;
  }
  _getRuler() {
    const opts = this.options;
    const meta = this._cachedMeta;
    const iScale = meta.iScale;
    const pixels = [];
    let i, ilen;
    for (i = 0, ilen = meta.data.length; i < ilen; ++i) {
      pixels.push(iScale.getPixelForValue(this.getParsed(i)[iScale.axis], i));
    }
    const barThickness = opts.barThickness;
    const min = barThickness || computeMinSampleSize(meta);
    return {
      min,
      pixels,
      start: iScale._startPixel,
      end: iScale._endPixel,
      stackCount: this._getStackCount(),
      scale: iScale,
      grouped: opts.grouped,
      ratio: barThickness ? 1 : opts.categoryPercentage * opts.barPercentage
    };
  }
  _calculateBarValuePixels(index2) {
    const { _cachedMeta: { vScale, _stacked, index: datasetIndex }, options: { base: baseValue, minBarLength } } = this;
    const actualBase = baseValue || 0;
    const parsed = this.getParsed(index2);
    const custom = parsed._custom;
    const floating = isFloatBar(custom);
    let value = parsed[vScale.axis];
    let start = 0;
    let length = _stacked ? this.applyStack(vScale, parsed, _stacked) : value;
    let head, size;
    if (length !== value) {
      start = length - value;
      length = value;
    }
    if (floating) {
      value = custom.barStart;
      length = custom.barEnd - custom.barStart;
      if (value !== 0 && sign(value) !== sign(custom.barEnd)) {
        start = 0;
      }
      start += value;
    }
    const startValue = !isNullOrUndef(baseValue) && !floating ? baseValue : start;
    let base = vScale.getPixelForValue(startValue);
    if (this.chart.getDataVisibility(index2)) {
      head = vScale.getPixelForValue(start + length);
    } else {
      head = base;
    }
    size = head - base;
    if (Math.abs(size) < minBarLength) {
      size = barSign(size, vScale, actualBase) * minBarLength;
      if (value === actualBase) {
        base -= size / 2;
      }
      const startPixel = vScale.getPixelForDecimal(0);
      const endPixel = vScale.getPixelForDecimal(1);
      const min = Math.min(startPixel, endPixel);
      const max = Math.max(startPixel, endPixel);
      base = Math.max(Math.min(base, max), min);
      head = base + size;
      if (_stacked && !floating) {
        parsed._stacks[vScale.axis]._visualValues[datasetIndex] = vScale.getValueForPixel(head) - vScale.getValueForPixel(base);
      }
    }
    if (base === vScale.getPixelForValue(actualBase)) {
      const halfGrid = sign(size) * vScale.getLineWidthForValue(actualBase) / 2;
      base += halfGrid;
      size -= halfGrid;
    }
    return {
      size,
      base,
      head,
      center: head + size / 2
    };
  }
  _calculateBarIndexPixels(index2, ruler) {
    const scale = ruler.scale;
    const options = this.options;
    const skipNull = options.skipNull;
    const maxBarThickness = valueOrDefault(options.maxBarThickness, Infinity);
    let center, size;
    const axisCount = this._getAxisCount();
    if (ruler.grouped) {
      const stackCount = skipNull ? this._getStackCount(index2) : ruler.stackCount;
      const range = options.barThickness === "flex" ? computeFlexCategoryTraits(index2, ruler, options, stackCount * axisCount) : computeFitCategoryTraits(index2, ruler, options, stackCount * axisCount);
      const axisID = this.chart.options.indexAxis === "x" ? this.getDataset().xAxisID : this.getDataset().yAxisID;
      const axisNumber = this._getAxis().indexOf(valueOrDefault(axisID, this.getFirstScaleIdForIndexAxis()));
      const stackIndex = this._getStackIndex(this.index, this._cachedMeta.stack, skipNull ? index2 : void 0) + axisNumber;
      center = range.start + range.chunk * stackIndex + range.chunk / 2;
      size = Math.min(maxBarThickness, range.chunk * range.ratio);
    } else {
      center = scale.getPixelForValue(this.getParsed(index2)[scale.axis], index2);
      size = Math.min(maxBarThickness, ruler.min * ruler.ratio);
    }
    return {
      base: center - size / 2,
      head: center + size / 2,
      center,
      size
    };
  }
  draw() {
    const meta = this._cachedMeta;
    const vScale = meta.vScale;
    const rects = meta.data;
    const ilen = rects.length;
    let i = 0;
    for (; i < ilen; ++i) {
      if (this.getParsed(i)[vScale.axis] !== null && !rects[i].hidden) {
        rects[i].draw(this._ctx);
      }
    }
  }
};
var BubbleController = class extends DatasetController {
  static id = "bubble";
  static defaults = {
    datasetElementType: false,
    dataElementType: "point",
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "borderWidth",
          "radius"
        ]
      }
    }
  };
  static overrides = {
    scales: {
      x: {
        type: "linear"
      },
      y: {
        type: "linear"
      }
    }
  };
  initialize() {
    this.enableOptionSharing = true;
    super.initialize();
  }
  parsePrimitiveData(meta, data, start, count) {
    const parsed = super.parsePrimitiveData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      parsed[i]._custom = this.resolveDataElementOptions(i + start).radius;
    }
    return parsed;
  }
  parseArrayData(meta, data, start, count) {
    const parsed = super.parseArrayData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      const item = data[start + i];
      parsed[i]._custom = valueOrDefault(item[2], this.resolveDataElementOptions(i + start).radius);
    }
    return parsed;
  }
  parseObjectData(meta, data, start, count) {
    const parsed = super.parseObjectData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      const item = data[start + i];
      parsed[i]._custom = valueOrDefault(item && item.r && +item.r, this.resolveDataElementOptions(i + start).radius);
    }
    return parsed;
  }
  getMaxOverflow() {
    const data = this._cachedMeta.data;
    let max = 0;
    for (let i = data.length - 1; i >= 0; --i) {
      max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
    }
    return max > 0 && max;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const labels = this.chart.data.labels || [];
    const { xScale, yScale } = meta;
    const parsed = this.getParsed(index2);
    const x = xScale.getLabelForValue(parsed.x);
    const y = yScale.getLabelForValue(parsed.y);
    const r = parsed._custom;
    return {
      label: labels[index2] || "",
      value: "(" + x + ", " + y + (r ? ", " + r : "") + ")"
    };
  }
  update(mode) {
    const points = this._cachedMeta.data;
    this.updateElements(points, 0, points.length, mode);
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const { iScale, vScale } = this._cachedMeta;
    const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    for (let i = start; i < start + count; i++) {
      const point = points[i];
      const parsed = !reset && this.getParsed(i);
      const properties = {};
      const iPixel = properties[iAxis] = reset ? iScale.getPixelForDecimal(0.5) : iScale.getPixelForValue(parsed[iAxis]);
      const vPixel = properties[vAxis] = reset ? vScale.getBasePixel() : vScale.getPixelForValue(parsed[vAxis]);
      properties.skip = isNaN(iPixel) || isNaN(vPixel);
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
        if (reset) {
          properties.options.radius = 0;
        }
      }
      this.updateElement(point, i, properties, mode);
    }
  }
  resolveDataElementOptions(index2, mode) {
    const parsed = this.getParsed(index2);
    let values = super.resolveDataElementOptions(index2, mode);
    if (values.$shared) {
      values = Object.assign({}, values, {
        $shared: false
      });
    }
    const radius = values.radius;
    if (mode !== "active") {
      values.radius = 0;
    }
    values.radius += valueOrDefault(parsed && parsed._custom, radius);
    return values;
  }
};
function getRatioAndOffset(rotation, circumference, cutout) {
  let ratioX = 1;
  let ratioY = 1;
  let offsetX = 0;
  let offsetY = 0;
  if (circumference < TAU) {
    const startAngle = rotation;
    const endAngle = startAngle + circumference;
    const startX = Math.cos(startAngle);
    const startY = Math.sin(startAngle);
    const endX = Math.cos(endAngle);
    const endY = Math.sin(endAngle);
    const calcMax = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? 1 : Math.max(a, a * cutout, b, b * cutout);
    const calcMin = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? -1 : Math.min(a, a * cutout, b, b * cutout);
    const maxX = calcMax(0, startX, endX);
    const maxY = calcMax(HALF_PI, startY, endY);
    const minX = calcMin(PI, startX, endX);
    const minY = calcMin(PI + HALF_PI, startY, endY);
    ratioX = (maxX - minX) / 2;
    ratioY = (maxY - minY) / 2;
    offsetX = -(maxX + minX) / 2;
    offsetY = -(maxY + minY) / 2;
  }
  return {
    ratioX,
    ratioY,
    offsetX,
    offsetY
  };
}
var DoughnutController = class extends DatasetController {
  static id = "doughnut";
  static defaults = {
    datasetElementType: false,
    dataElementType: "arc",
    animation: {
      animateRotate: true,
      animateScale: false
    },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "circumference",
          "endAngle",
          "innerRadius",
          "outerRadius",
          "startAngle",
          "x",
          "y",
          "offset",
          "borderWidth",
          "spacing"
        ]
      }
    },
    cutout: "50%",
    rotation: 0,
    circumference: 360,
    radius: "100%",
    spacing: 0,
    spacingMode: "angular",
    indexAxis: "r"
  };
  static descriptors = {
    _scriptable: (name) => name !== "spacing" && name !== "spacingMode",
    _indexable: (name) => name !== "spacing" && name !== "spacingMode" && !name.startsWith("borderDash") && !name.startsWith("hoverBorderDash")
  };
  static overrides = {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(chart) {
            const data = chart.data;
            const { labels: { pointStyle, textAlign, color: color2, useBorderRadius, borderRadius } } = chart.legend.options;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, i) => {
                const meta = chart.getDatasetMeta(0);
                const style = meta.controller.getStyle(i);
                return {
                  text: label,
                  fillStyle: style.backgroundColor,
                  fontColor: color2,
                  hidden: !chart.getDataVisibility(i),
                  lineDash: style.borderDash,
                  lineDashOffset: style.borderDashOffset,
                  lineJoin: style.borderJoinStyle,
                  lineWidth: style.borderWidth,
                  strokeStyle: style.borderColor,
                  textAlign,
                  pointStyle,
                  borderRadius: useBorderRadius && (borderRadius || style.borderRadius),
                  index: i
                };
              });
            }
            return [];
          }
        },
        onClick(e, legendItem, legend) {
          legend.chart.toggleDataVisibility(legendItem.index);
          legend.chart.update();
        }
      }
    }
  };
  constructor(chart, datasetIndex) {
    super(chart, datasetIndex);
    this.enableOptionSharing = true;
    this.innerRadius = void 0;
    this.outerRadius = void 0;
    this.offsetX = void 0;
    this.offsetY = void 0;
  }
  linkScales() {
  }
  parse(start, count) {
    const data = this.getDataset().data;
    const meta = this._cachedMeta;
    if (this._parsing === false) {
      meta._parsed = data;
    } else {
      let getter = (i2) => +data[i2];
      if (isObject(data[start])) {
        const { key = "value" } = this._parsing;
        getter = (i2) => +resolveObjectKey(data[i2], key);
      }
      let i, ilen;
      for (i = start, ilen = start + count; i < ilen; ++i) {
        meta._parsed[i] = getter(i);
      }
    }
  }
  _getRotation() {
    return toRadians(this.options.rotation - 90);
  }
  _getCircumference() {
    return toRadians(this.options.circumference);
  }
  _getRotationExtents() {
    let min = TAU;
    let max = -TAU;
    for (let i = 0; i < this.chart.data.datasets.length; ++i) {
      if (this.chart.isDatasetVisible(i) && this.chart.getDatasetMeta(i).type === this._type) {
        const controller = this.chart.getDatasetMeta(i).controller;
        const rotation = controller._getRotation();
        const circumference = controller._getCircumference();
        min = Math.min(min, rotation);
        max = Math.max(max, rotation + circumference);
      }
    }
    return {
      rotation: min,
      circumference: max - min
    };
  }
  update(mode) {
    const chart = this.chart;
    const { chartArea } = chart;
    const meta = this._cachedMeta;
    const arcs = meta.data;
    const spacing = this.getMaxBorderWidth() + this.getMaxOffset(arcs) + this.options.spacing;
    const maxSize = Math.max((Math.min(chartArea.width, chartArea.height) - spacing) / 2, 0);
    const cutout = Math.min(toPercentage(this.options.cutout, maxSize), 1);
    const chartWeight = this._getRingWeight(this.index);
    const { circumference, rotation } = this._getRotationExtents();
    const { ratioX, ratioY, offsetX, offsetY } = getRatioAndOffset(rotation, circumference, cutout);
    const maxWidth = (chartArea.width - spacing) / ratioX;
    const maxHeight = (chartArea.height - spacing) / ratioY;
    const maxRadius = Math.max(Math.min(maxWidth, maxHeight) / 2, 0);
    const outerRadius = toDimension(this.options.radius, maxRadius);
    const innerRadius = Math.max(outerRadius * cutout, 0);
    const radiusLength = (outerRadius - innerRadius) / this._getVisibleDatasetWeightTotal();
    this.offsetX = offsetX * outerRadius;
    this.offsetY = offsetY * outerRadius;
    meta.total = this.calculateTotal();
    this.outerRadius = outerRadius - radiusLength * this._getRingWeightOffset(this.index);
    this.innerRadius = Math.max(this.outerRadius - radiusLength * chartWeight, 0);
    this.updateElements(arcs, 0, arcs.length, mode);
  }
  _circumference(i, reset) {
    const opts = this.options;
    const meta = this._cachedMeta;
    const circumference = this._getCircumference();
    if (reset && opts.animation.animateRotate || !this.chart.getDataVisibility(i) || meta._parsed[i] === null || meta.data[i].hidden) {
      return 0;
    }
    return this.calculateCircumference(meta._parsed[i] * circumference / TAU);
  }
  updateElements(arcs, start, count, mode) {
    const reset = mode === "reset";
    const chart = this.chart;
    const chartArea = chart.chartArea;
    const opts = chart.options;
    const animationOpts = opts.animation;
    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = (chartArea.top + chartArea.bottom) / 2;
    const animateScale = reset && animationOpts.animateScale;
    const innerRadius = animateScale ? 0 : this.innerRadius;
    const outerRadius = animateScale ? 0 : this.outerRadius;
    const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
    let startAngle = this._getRotation();
    let i;
    for (i = 0; i < start; ++i) {
      startAngle += this._circumference(i, reset);
    }
    for (i = start; i < start + count; ++i) {
      const circumference = this._circumference(i, reset);
      const arc = arcs[i];
      const properties = {
        x: centerX + this.offsetX,
        y: centerY + this.offsetY,
        startAngle,
        endAngle: startAngle + circumference,
        circumference,
        outerRadius,
        innerRadius
      };
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, arc.active ? "active" : mode);
      }
      startAngle += circumference;
      this.updateElement(arc, i, properties, mode);
    }
  }
  calculateTotal() {
    const meta = this._cachedMeta;
    const metaData = meta.data;
    let total = 0;
    let i;
    for (i = 0; i < metaData.length; i++) {
      const value = meta._parsed[i];
      if (value !== null && !isNaN(value) && this.chart.getDataVisibility(i) && !metaData[i].hidden) {
        total += Math.abs(value);
      }
    }
    return total;
  }
  calculateCircumference(value) {
    const total = this._cachedMeta.total;
    if (total > 0 && !isNaN(value)) {
      return TAU * (Math.abs(value) / total);
    }
    return 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const chart = this.chart;
    const labels = chart.data.labels || [];
    const value = formatNumber(meta._parsed[index2], chart.options.locale);
    return {
      label: labels[index2] || "",
      value
    };
  }
  getMaxBorderWidth(arcs) {
    let max = 0;
    const chart = this.chart;
    let i, ilen, meta, controller, options;
    if (!arcs) {
      for (i = 0, ilen = chart.data.datasets.length; i < ilen; ++i) {
        if (chart.isDatasetVisible(i)) {
          meta = chart.getDatasetMeta(i);
          arcs = meta.data;
          controller = meta.controller;
          break;
        }
      }
    }
    if (!arcs) {
      return 0;
    }
    for (i = 0, ilen = arcs.length; i < ilen; ++i) {
      options = controller.resolveDataElementOptions(i);
      if (options.borderAlign !== "inner") {
        max = Math.max(max, options.borderWidth || 0, options.hoverBorderWidth || 0);
      }
    }
    return max;
  }
  getMaxOffset(arcs) {
    let max = 0;
    for (let i = 0, ilen = arcs.length; i < ilen; ++i) {
      const options = this.resolveDataElementOptions(i);
      max = Math.max(max, options.offset || 0, options.hoverOffset || 0);
    }
    return max;
  }
  _getRingWeightOffset(datasetIndex) {
    let ringWeightOffset = 0;
    for (let i = 0; i < datasetIndex; ++i) {
      if (this.chart.isDatasetVisible(i)) {
        ringWeightOffset += this._getRingWeight(i);
      }
    }
    return ringWeightOffset;
  }
  _getRingWeight(datasetIndex) {
    return Math.max(valueOrDefault(this.chart.data.datasets[datasetIndex].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
};
var LineController = class extends DatasetController {
  static id = "line";
  static defaults = {
    datasetElementType: "line",
    dataElementType: "point",
    showLine: true,
    spanGaps: false
  };
  static overrides = {
    scales: {
      _index_: {
        type: "category"
      },
      _value_: {
        type: "linear"
      }
    }
  };
  initialize() {
    this.enableOptionSharing = true;
    this.supportsDecimation = true;
    super.initialize();
  }
  update(mode) {
    const meta = this._cachedMeta;
    const { dataset: line, data: points = [], _dataset } = meta;
    const animationsDisabled = this.chart._animationsDisabled;
    let { start, count } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
    this._drawStart = start;
    this._drawCount = count;
    if (_scaleRangesChanged(meta)) {
      start = 0;
      count = points.length;
    }
    line._chart = this.chart;
    line._datasetIndex = this.index;
    line._decimated = !!_dataset._decimated;
    line.points = points;
    const options = this.resolveDatasetElementOptions(mode);
    if (!this.options.showLine) {
      options.borderWidth = 0;
    }
    options.segment = this.options.segment;
    this.updateElement(line, void 0, {
      animated: !animationsDisabled,
      options
    }, mode);
    this.updateElements(points, start, count, mode);
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const { iScale, vScale, _stacked, _dataset } = this._cachedMeta;
    const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const { spanGaps, segment } = this.options;
    const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
    const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
    const end = start + count;
    const pointsCount = points.length;
    let prevParsed = start > 0 && this.getParsed(start - 1);
    for (let i = 0; i < pointsCount; ++i) {
      const point = points[i];
      const properties = directUpdate ? point : {};
      if (i < start || i >= end) {
        properties.skip = true;
        continue;
      }
      const parsed = this.getParsed(i);
      const nullData = isNullOrUndef(parsed[vAxis]);
      const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
      const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
      properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
      properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
      if (segment) {
        properties.parsed = parsed;
        properties.raw = _dataset.data[i];
      }
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
      }
      if (!directUpdate) {
        this.updateElement(point, i, properties, mode);
      }
      prevParsed = parsed;
    }
  }
  getMaxOverflow() {
    const meta = this._cachedMeta;
    const dataset = meta.dataset;
    const border = dataset.options && dataset.options.borderWidth || 0;
    const data = meta.data || [];
    if (!data.length) {
      return border;
    }
    const firstPoint = data[0].size(this.resolveDataElementOptions(0));
    const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
    return Math.max(border, firstPoint, lastPoint) / 2;
  }
  draw() {
    const meta = this._cachedMeta;
    meta.dataset.updateControlPoints(this.chart.chartArea, meta.iScale.axis);
    super.draw();
  }
};
var PolarAreaController = class extends DatasetController {
  static id = "polarArea";
  static defaults = {
    dataElementType: "arc",
    animation: {
      animateRotate: true,
      animateScale: true
    },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "startAngle",
          "endAngle",
          "innerRadius",
          "outerRadius"
        ]
      }
    },
    indexAxis: "r",
    startAngle: 0,
    spacing: 0,
    spacingMode: "proportional"
  };
  static overrides = {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              const { labels: { pointStyle, color: color2 } } = chart.legend.options;
              return data.labels.map((label, i) => {
                const meta = chart.getDatasetMeta(0);
                const style = meta.controller.getStyle(i);
                return {
                  text: label,
                  fillStyle: style.backgroundColor,
                  strokeStyle: style.borderColor,
                  fontColor: color2,
                  lineWidth: style.borderWidth,
                  pointStyle,
                  hidden: !chart.getDataVisibility(i),
                  index: i
                };
              });
            }
            return [];
          }
        },
        onClick(e, legendItem, legend) {
          legend.chart.toggleDataVisibility(legendItem.index);
          legend.chart.update();
        }
      }
    },
    scales: {
      r: {
        type: "radialLinear",
        angleLines: {
          display: false
        },
        beginAtZero: true,
        grid: {
          circular: true
        },
        pointLabels: {
          display: false
        },
        startAngle: 0
      }
    }
  };
  constructor(chart, datasetIndex) {
    super(chart, datasetIndex);
    this.innerRadius = void 0;
    this.outerRadius = void 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const chart = this.chart;
    const labels = chart.data.labels || [];
    const value = formatNumber(meta._parsed[index2].r, chart.options.locale);
    return {
      label: labels[index2] || "",
      value
    };
  }
  parseObjectData(meta, data, start, count) {
    return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
  }
  update(mode) {
    const arcs = this._cachedMeta.data;
    this._updateRadius();
    this.updateElements(arcs, 0, arcs.length, mode);
  }
  getMinMax() {
    const meta = this._cachedMeta;
    const range = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    };
    meta.data.forEach((element, index2) => {
      const parsed = this.getParsed(index2).r;
      if (!isNaN(parsed) && this.chart.getDataVisibility(index2)) {
        if (parsed < range.min) {
          range.min = parsed;
        }
        if (parsed > range.max) {
          range.max = parsed;
        }
      }
    });
    return range;
  }
  _updateRadius() {
    const chart = this.chart;
    const chartArea = chart.chartArea;
    const opts = chart.options;
    const minSize = Math.min(chartArea.right - chartArea.left, chartArea.bottom - chartArea.top);
    const outerRadius = Math.max(minSize / 2, 0);
    const innerRadius = Math.max(opts.cutoutPercentage ? outerRadius / 100 * opts.cutoutPercentage : 1, 0);
    const radiusLength = (outerRadius - innerRadius) / chart.getVisibleDatasetCount();
    this.outerRadius = outerRadius - radiusLength * this.index;
    this.innerRadius = this.outerRadius - radiusLength;
  }
  updateElements(arcs, start, count, mode) {
    const reset = mode === "reset";
    const chart = this.chart;
    const opts = chart.options;
    const animationOpts = opts.animation;
    const scale = this._cachedMeta.rScale;
    const centerX = scale.xCenter;
    const centerY = scale.yCenter;
    const datasetStartAngle = scale.getIndexAngle(0) - 0.5 * PI;
    let angle = datasetStartAngle;
    let i;
    const defaultAngle = 360 / this.countVisibleElements();
    for (i = 0; i < start; ++i) {
      angle += this._computeAngle(i, mode, defaultAngle);
    }
    for (i = start; i < start + count; i++) {
      const arc = arcs[i];
      let startAngle = angle;
      let endAngle = angle + this._computeAngle(i, mode, defaultAngle);
      let outerRadius = chart.getDataVisibility(i) ? scale.getDistanceFromCenterForValue(this.getParsed(i).r) : 0;
      angle = endAngle;
      if (reset) {
        if (animationOpts.animateScale) {
          outerRadius = 0;
        }
        if (animationOpts.animateRotate) {
          startAngle = endAngle = datasetStartAngle;
        }
      }
      const properties = {
        x: centerX,
        y: centerY,
        innerRadius: 0,
        outerRadius,
        startAngle,
        endAngle,
        options: this.resolveDataElementOptions(i, arc.active ? "active" : mode)
      };
      if (properties.options.spacing === 0) {
        properties.options.spacing = this.options.spacing;
      }
      if (properties.options.spacingMode === "angular") {
        properties.options.spacingMode = this.options.spacingMode;
      }
      this.updateElement(arc, i, properties, mode);
    }
  }
  countVisibleElements() {
    const meta = this._cachedMeta;
    let count = 0;
    meta.data.forEach((element, index2) => {
      if (!isNaN(this.getParsed(index2).r) && this.chart.getDataVisibility(index2)) {
        count++;
      }
    });
    return count;
  }
  _computeAngle(index2, mode, defaultAngle) {
    return this.chart.getDataVisibility(index2) ? toRadians(this.resolveDataElementOptions(index2, mode).angle || defaultAngle) : 0;
  }
};
var PieController = class extends DoughnutController {
  static id = "pie";
  static defaults = {
    cutout: 0,
    rotation: 0,
    circumference: 360,
    radius: "100%"
  };
};
var RadarController = class extends DatasetController {
  static id = "radar";
  static defaults = {
    datasetElementType: "line",
    dataElementType: "point",
    indexAxis: "r",
    showLine: true,
    elements: {
      line: {
        fill: "start"
      }
    }
  };
  static overrides = {
    aspectRatio: 1,
    scales: {
      r: {
        type: "radialLinear"
      }
    }
  };
  getLabelAndValue(index2) {
    const vScale = this._cachedMeta.vScale;
    const parsed = this.getParsed(index2);
    return {
      label: vScale.getLabels()[index2],
      value: "" + vScale.getLabelForValue(parsed[vScale.axis])
    };
  }
  parseObjectData(meta, data, start, count) {
    return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
  }
  update(mode) {
    const meta = this._cachedMeta;
    const line = meta.dataset;
    const points = meta.data || [];
    const labels = meta.iScale.getLabels();
    line.points = points;
    if (mode !== "resize") {
      const options = this.resolveDatasetElementOptions(mode);
      if (!this.options.showLine) {
        options.borderWidth = 0;
      }
      const properties = {
        _loop: true,
        _fullLoop: labels.length === points.length,
        options
      };
      this.updateElement(line, void 0, properties, mode);
    }
    this.updateElements(points, 0, points.length, mode);
  }
  updateElements(points, start, count, mode) {
    const scale = this._cachedMeta.rScale;
    const reset = mode === "reset";
    for (let i = start; i < start + count; i++) {
      const point = points[i];
      const options = this.resolveDataElementOptions(i, point.active ? "active" : mode);
      const pointPosition = scale.getPointPositionForValue(i, this.getParsed(i).r);
      const x = reset ? scale.xCenter : pointPosition.x;
      const y = reset ? scale.yCenter : pointPosition.y;
      const properties = {
        x,
        y,
        angle: pointPosition.angle,
        skip: isNaN(x) || isNaN(y),
        options
      };
      this.updateElement(point, i, properties, mode);
    }
  }
};
var ScatterController = class extends DatasetController {
  static id = "scatter";
  static defaults = {
    datasetElementType: false,
    dataElementType: "point",
    showLine: false,
    fill: false
  };
  static overrides = {
    interaction: {
      mode: "point"
    },
    scales: {
      x: {
        type: "linear"
      },
      y: {
        type: "linear"
      }
    }
  };
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const labels = this.chart.data.labels || [];
    const { xScale, yScale } = meta;
    const parsed = this.getParsed(index2);
    const x = xScale.getLabelForValue(parsed.x);
    const y = yScale.getLabelForValue(parsed.y);
    return {
      label: labels[index2] || "",
      value: "(" + x + ", " + y + ")"
    };
  }
  update(mode) {
    const meta = this._cachedMeta;
    const { data: points = [] } = meta;
    const animationsDisabled = this.chart._animationsDisabled;
    let { start, count } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
    this._drawStart = start;
    this._drawCount = count;
    if (_scaleRangesChanged(meta)) {
      start = 0;
      count = points.length;
    }
    if (this.options.showLine) {
      if (!this.datasetElementType) {
        this.addElements();
      }
      const { dataset: line, _dataset } = meta;
      line._chart = this.chart;
      line._datasetIndex = this.index;
      line._decimated = !!_dataset._decimated;
      line.points = points;
      const options = this.resolveDatasetElementOptions(mode);
      options.segment = this.options.segment;
      this.updateElement(line, void 0, {
        animated: !animationsDisabled,
        options
      }, mode);
    } else if (this.datasetElementType) {
      delete meta.dataset;
      this.datasetElementType = false;
    }
    this.updateElements(points, start, count, mode);
  }
  addElements() {
    const { showLine } = this.options;
    if (!this.datasetElementType && showLine) {
      this.datasetElementType = this.chart.registry.getElement("line");
    }
    super.addElements();
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const { iScale, vScale, _stacked, _dataset } = this._cachedMeta;
    const firstOpts = this.resolveDataElementOptions(start, mode);
    const sharedOptions = this.getSharedOptions(firstOpts);
    const includeOptions = this.includeOptions(mode, sharedOptions);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const { spanGaps, segment } = this.options;
    const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
    const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
    let prevParsed = start > 0 && this.getParsed(start - 1);
    for (let i = start; i < start + count; ++i) {
      const point = points[i];
      const parsed = this.getParsed(i);
      const properties = directUpdate ? point : {};
      const nullData = isNullOrUndef(parsed[vAxis]);
      const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
      const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
      properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
      properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
      if (segment) {
        properties.parsed = parsed;
        properties.raw = _dataset.data[i];
      }
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
      }
      if (!directUpdate) {
        this.updateElement(point, i, properties, mode);
      }
      prevParsed = parsed;
    }
    this.updateSharedOptions(sharedOptions, mode, firstOpts);
  }
  getMaxOverflow() {
    const meta = this._cachedMeta;
    const data = meta.data || [];
    if (!this.options.showLine) {
      let max = 0;
      for (let i = data.length - 1; i >= 0; --i) {
        max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
      }
      return max > 0 && max;
    }
    const dataset = meta.dataset;
    const border = dataset.options && dataset.options.borderWidth || 0;
    if (!data.length) {
      return border;
    }
    const firstPoint = data[0].size(this.resolveDataElementOptions(0));
    const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
    return Math.max(border, firstPoint, lastPoint) / 2;
  }
};
var controllers = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BarController,
  BubbleController,
  DoughnutController,
  LineController,
  PieController,
  PolarAreaController,
  RadarController,
  ScatterController
});
function abstract() {
  throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
}
var DateAdapterBase = class _DateAdapterBase {
  /**
  * Override default date adapter methods.
  * Accepts type parameter to define options type.
  * @example
  * Chart._adapters._date.override<{myAdapterOption: string}>({
  *   init() {
  *     console.log(this.options.myAdapterOption);
  *   }
  * })
  */
  static override(members) {
    Object.assign(_DateAdapterBase.prototype, members);
  }
  options;
  constructor(options) {
    this.options = options || {};
  }
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  init() {
  }
  formats() {
    return abstract();
  }
  parse() {
    return abstract();
  }
  format() {
    return abstract();
  }
  add() {
    return abstract();
  }
  diff() {
    return abstract();
  }
  startOf() {
    return abstract();
  }
  endOf() {
    return abstract();
  }
};
var adapters = {
  _date: DateAdapterBase
};
function binarySearch(metaset, axis, value, intersect) {
  const { controller, data, _sorted } = metaset;
  const iScale = controller._cachedMeta.iScale;
  const spanGaps = metaset.dataset ? metaset.dataset.options ? metaset.dataset.options.spanGaps : null : null;
  if (iScale && axis === iScale.axis && axis !== "r" && _sorted && data.length) {
    const lookupMethod = iScale._reversePixels ? _rlookupByKey : _lookupByKey;
    if (!intersect) {
      const result = lookupMethod(data, axis, value);
      if (spanGaps) {
        const { vScale } = controller._cachedMeta;
        const { _parsed } = metaset;
        const distanceToDefinedLo = _parsed.slice(0, result.lo + 1).reverse().findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        result.lo -= Math.max(0, distanceToDefinedLo);
        const distanceToDefinedHi = _parsed.slice(result.hi).findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        result.hi += Math.max(0, distanceToDefinedHi);
      }
      return result;
    } else if (controller._sharedOptions) {
      const el = data[0];
      const range = typeof el.getRange === "function" && el.getRange(axis);
      if (range) {
        const start = lookupMethod(data, axis, value - range);
        const end = lookupMethod(data, axis, value + range);
        return {
          lo: start.lo,
          hi: end.hi
        };
      }
    }
  }
  return {
    lo: 0,
    hi: data.length - 1
  };
}
function evaluateInteractionItems(chart, axis, position, handler, intersect) {
  const metasets = chart.getSortedVisibleDatasetMetas();
  const value = position[axis];
  for (let i = 0, ilen = metasets.length; i < ilen; ++i) {
    const { index: index2, data } = metasets[i];
    const { lo, hi } = binarySearch(metasets[i], axis, value, intersect);
    for (let j = lo; j <= hi; ++j) {
      const element = data[j];
      if (!element.skip) {
        handler(element, index2, j);
      }
    }
  }
}
function getDistanceMetricForAxis(axis) {
  const useX = axis.indexOf("x") !== -1;
  const useY = axis.indexOf("y") !== -1;
  return function(pt1, pt2) {
    const deltaX = useX ? Math.abs(pt1.x - pt2.x) : 0;
    const deltaY = useY ? Math.abs(pt1.y - pt2.y) : 0;
    return Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
  };
}
function getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) {
  const items = [];
  if (!includeInvisible && !chart.isPointInArea(position)) {
    return items;
  }
  const evaluationFunc = function(element, datasetIndex, index2) {
    if (!includeInvisible && !_isPointInArea(element, chart.chartArea, 0)) {
      return;
    }
    if (element.inRange(position.x, position.y, useFinalPosition)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  };
  evaluateInteractionItems(chart, axis, position, evaluationFunc, true);
  return items;
}
function getNearestRadialItems(chart, position, axis, useFinalPosition) {
  let items = [];
  function evaluationFunc(element, datasetIndex, index2) {
    const { startAngle, endAngle } = element.getProps([
      "startAngle",
      "endAngle"
    ], useFinalPosition);
    const { angle } = getAngleFromPoint(element, {
      x: position.x,
      y: position.y
    });
    if (_angleBetween(angle, startAngle, endAngle)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  }
  evaluateInteractionItems(chart, axis, position, evaluationFunc);
  return items;
}
function getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
  let items = [];
  const distanceMetric = getDistanceMetricForAxis(axis);
  let minDistance = Number.POSITIVE_INFINITY;
  function evaluationFunc(element, datasetIndex, index2) {
    const inRange2 = element.inRange(position.x, position.y, useFinalPosition);
    if (intersect && !inRange2) {
      return;
    }
    const center = element.getCenterPoint(useFinalPosition);
    const pointInArea = !!includeInvisible || chart.isPointInArea(center);
    if (!pointInArea && !inRange2) {
      return;
    }
    const distance = distanceMetric(position, center);
    if (distance < minDistance) {
      items = [
        {
          element,
          datasetIndex,
          index: index2
        }
      ];
      minDistance = distance;
    } else if (distance === minDistance) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  }
  evaluateInteractionItems(chart, axis, position, evaluationFunc);
  return items;
}
function getNearestItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
  if (!includeInvisible && !chart.isPointInArea(position)) {
    return [];
  }
  return axis === "r" && !intersect ? getNearestRadialItems(chart, position, axis, useFinalPosition) : getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible);
}
function getAxisItems(chart, position, axis, intersect, useFinalPosition) {
  const items = [];
  const rangeMethod = axis === "x" ? "inXRange" : "inYRange";
  let intersectsItem = false;
  evaluateInteractionItems(chart, axis, position, (element, datasetIndex, index2) => {
    if (element[rangeMethod] && element[rangeMethod](position[axis], useFinalPosition)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
      intersectsItem = intersectsItem || element.inRange(position.x, position.y, useFinalPosition);
    }
  });
  if (intersect && !intersectsItem) {
    return [];
  }
  return items;
}
var Interaction = {
  evaluateInteractionItems,
  modes: {
    index(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "x";
      const includeInvisible = options.includeInvisible || false;
      const items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
      const elements2 = [];
      if (!items.length) {
        return [];
      }
      chart.getSortedVisibleDatasetMetas().forEach((meta) => {
        const index2 = items[0].index;
        const element = meta.data[index2];
        if (element && !element.skip) {
          elements2.push({
            element,
            datasetIndex: meta.index,
            index: index2
          });
        }
      });
      return elements2;
    },
    dataset(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      let items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
      if (items.length > 0) {
        const datasetIndex = items[0].datasetIndex;
        const data = chart.getDatasetMeta(datasetIndex).data;
        items = [];
        for (let i = 0; i < data.length; ++i) {
          items.push({
            element: data[i],
            datasetIndex,
            index: i
          });
        }
      }
      return items;
    },
    point(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      return getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible);
    },
    nearest(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      return getNearestItems(chart, position, axis, options.intersect, useFinalPosition, includeInvisible);
    },
    x(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      return getAxisItems(chart, position, "x", options.intersect, useFinalPosition);
    },
    y(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      return getAxisItems(chart, position, "y", options.intersect, useFinalPosition);
    }
  }
};
var STATIC_POSITIONS = [
  "left",
  "top",
  "right",
  "bottom"
];
function filterByPosition(array, position) {
  return array.filter((v) => v.pos === position);
}
function filterDynamicPositionByAxis(array, axis) {
  return array.filter((v) => STATIC_POSITIONS.indexOf(v.pos) === -1 && v.box.axis === axis);
}
function sortByWeight(array, reverse) {
  return array.sort((a, b) => {
    const v0 = reverse ? b : a;
    const v1 = reverse ? a : b;
    return v0.weight === v1.weight ? v0.index - v1.index : v0.weight - v1.weight;
  });
}
function wrapBoxes(boxes) {
  const layoutBoxes = [];
  let i, ilen, box, pos, stack, stackWeight;
  for (i = 0, ilen = (boxes || []).length; i < ilen; ++i) {
    box = boxes[i];
    ({ position: pos, options: { stack, stackWeight = 1 } } = box);
    layoutBoxes.push({
      index: i,
      box,
      pos,
      horizontal: box.isHorizontal(),
      weight: box.weight,
      stack: stack && pos + stack,
      stackWeight
    });
  }
  return layoutBoxes;
}
function buildStacks(layouts2) {
  const stacks = {};
  for (const wrap of layouts2) {
    const { stack, pos, stackWeight } = wrap;
    if (!stack || !STATIC_POSITIONS.includes(pos)) {
      continue;
    }
    const _stack = stacks[stack] || (stacks[stack] = {
      count: 0,
      placed: 0,
      weight: 0,
      size: 0
    });
    _stack.count++;
    _stack.weight += stackWeight;
  }
  return stacks;
}
function setLayoutDims(layouts2, params) {
  const stacks = buildStacks(layouts2);
  const { vBoxMaxWidth, hBoxMaxHeight } = params;
  let i, ilen, layout;
  for (i = 0, ilen = layouts2.length; i < ilen; ++i) {
    layout = layouts2[i];
    const { fullSize } = layout.box;
    const stack = stacks[layout.stack];
    const factor = stack && layout.stackWeight / stack.weight;
    if (layout.horizontal) {
      layout.width = factor ? factor * vBoxMaxWidth : fullSize && params.availableWidth;
      layout.height = hBoxMaxHeight;
    } else {
      layout.width = vBoxMaxWidth;
      layout.height = factor ? factor * hBoxMaxHeight : fullSize && params.availableHeight;
    }
  }
  return stacks;
}
function buildLayoutBoxes(boxes) {
  const layoutBoxes = wrapBoxes(boxes);
  const fullSize = sortByWeight(layoutBoxes.filter((wrap) => wrap.box.fullSize), true);
  const left = sortByWeight(filterByPosition(layoutBoxes, "left"), true);
  const right = sortByWeight(filterByPosition(layoutBoxes, "right"));
  const top = sortByWeight(filterByPosition(layoutBoxes, "top"), true);
  const bottom = sortByWeight(filterByPosition(layoutBoxes, "bottom"));
  const centerHorizontal = filterDynamicPositionByAxis(layoutBoxes, "x");
  const centerVertical = filterDynamicPositionByAxis(layoutBoxes, "y");
  return {
    fullSize,
    leftAndTop: left.concat(top),
    rightAndBottom: right.concat(centerVertical).concat(bottom).concat(centerHorizontal),
    chartArea: filterByPosition(layoutBoxes, "chartArea"),
    vertical: left.concat(right).concat(centerVertical),
    horizontal: top.concat(bottom).concat(centerHorizontal)
  };
}
function getCombinedMax(maxPadding, chartArea, a, b) {
  return Math.max(maxPadding[a], chartArea[a]) + Math.max(maxPadding[b], chartArea[b]);
}
function updateMaxPadding(maxPadding, boxPadding) {
  maxPadding.top = Math.max(maxPadding.top, boxPadding.top);
  maxPadding.left = Math.max(maxPadding.left, boxPadding.left);
  maxPadding.bottom = Math.max(maxPadding.bottom, boxPadding.bottom);
  maxPadding.right = Math.max(maxPadding.right, boxPadding.right);
}
function updateDims(chartArea, params, layout, stacks) {
  const { pos, box } = layout;
  const maxPadding = chartArea.maxPadding;
  if (!isObject(pos)) {
    if (layout.size) {
      chartArea[pos] -= layout.size;
    }
    const stack = stacks[layout.stack] || {
      size: 0,
      count: 1
    };
    stack.size = Math.max(stack.size, layout.horizontal ? box.height : box.width);
    layout.size = stack.size / stack.count;
    chartArea[pos] += layout.size;
  }
  if (box.getPadding) {
    updateMaxPadding(maxPadding, box.getPadding());
  }
  const newWidth = Math.max(0, params.outerWidth - getCombinedMax(maxPadding, chartArea, "left", "right"));
  const newHeight = Math.max(0, params.outerHeight - getCombinedMax(maxPadding, chartArea, "top", "bottom"));
  const widthChanged = newWidth !== chartArea.w;
  const heightChanged = newHeight !== chartArea.h;
  chartArea.w = newWidth;
  chartArea.h = newHeight;
  return layout.horizontal ? {
    same: widthChanged,
    other: heightChanged
  } : {
    same: heightChanged,
    other: widthChanged
  };
}
function handleMaxPadding(chartArea) {
  const maxPadding = chartArea.maxPadding;
  function updatePos(pos) {
    const change = Math.max(maxPadding[pos] - chartArea[pos], 0);
    chartArea[pos] += change;
    return change;
  }
  chartArea.y += updatePos("top");
  chartArea.x += updatePos("left");
  updatePos("right");
  updatePos("bottom");
}
function getMargins(horizontal, chartArea) {
  const maxPadding = chartArea.maxPadding;
  function marginForPositions(positions2) {
    const margin = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    };
    positions2.forEach((pos) => {
      margin[pos] = Math.max(chartArea[pos], maxPadding[pos]);
    });
    return margin;
  }
  return horizontal ? marginForPositions([
    "left",
    "right"
  ]) : marginForPositions([
    "top",
    "bottom"
  ]);
}
function fitBoxes(boxes, chartArea, params, stacks) {
  const refitBoxes = [];
  let i, ilen, layout, box, refit, changed;
  for (i = 0, ilen = boxes.length, refit = 0; i < ilen; ++i) {
    layout = boxes[i];
    box = layout.box;
    box.update(layout.width || chartArea.w, layout.height || chartArea.h, getMargins(layout.horizontal, chartArea));
    const { same, other } = updateDims(chartArea, params, layout, stacks);
    refit |= same && refitBoxes.length;
    changed = changed || other;
    if (!box.fullSize) {
      refitBoxes.push(layout);
    }
  }
  return refit && fitBoxes(refitBoxes, chartArea, params, stacks) || changed;
}
function setBoxDims(box, left, top, width, height) {
  box.top = top;
  box.left = left;
  box.right = left + width;
  box.bottom = top + height;
  box.width = width;
  box.height = height;
}
function placeBoxes(boxes, chartArea, params, stacks) {
  const userPadding = params.padding;
  let { x, y } = chartArea;
  for (const layout of boxes) {
    const box = layout.box;
    const stack = stacks[layout.stack] || {
      count: 1,
      placed: 0,
      weight: 1
    };
    const weight = layout.stackWeight / stack.weight || 1;
    if (layout.horizontal) {
      const width = chartArea.w * weight;
      const height = stack.size || box.height;
      if (defined(stack.start)) {
        y = stack.start;
      }
      if (box.fullSize) {
        setBoxDims(box, userPadding.left, y, params.outerWidth - userPadding.right - userPadding.left, height);
      } else {
        setBoxDims(box, chartArea.left + stack.placed, y, width, height);
      }
      stack.start = y;
      stack.placed += width;
      y = box.bottom;
    } else {
      const height = chartArea.h * weight;
      const width = stack.size || box.width;
      if (defined(stack.start)) {
        x = stack.start;
      }
      if (box.fullSize) {
        setBoxDims(box, x, userPadding.top, width, params.outerHeight - userPadding.bottom - userPadding.top);
      } else {
        setBoxDims(box, x, chartArea.top + stack.placed, width, height);
      }
      stack.start = x;
      stack.placed += height;
      x = box.right;
    }
  }
  chartArea.x = x;
  chartArea.y = y;
}
var layouts = {
  addBox(chart, item) {
    if (!chart.boxes) {
      chart.boxes = [];
    }
    item.fullSize = item.fullSize || false;
    item.position = item.position || "top";
    item.weight = item.weight || 0;
    item._layers = item._layers || function() {
      return [
        {
          z: 0,
          draw(chartArea) {
            item.draw(chartArea);
          }
        }
      ];
    };
    chart.boxes.push(item);
  },
  removeBox(chart, layoutItem) {
    const index2 = chart.boxes ? chart.boxes.indexOf(layoutItem) : -1;
    if (index2 !== -1) {
      chart.boxes.splice(index2, 1);
    }
  },
  configure(chart, item, options) {
    item.fullSize = options.fullSize;
    item.position = options.position;
    item.weight = options.weight;
  },
  update(chart, width, height, minPadding) {
    if (!chart) {
      return;
    }
    const padding = toPadding(chart.options.layout.padding);
    const availableWidth = Math.max(width - padding.width, 0);
    const availableHeight = Math.max(height - padding.height, 0);
    const boxes = buildLayoutBoxes(chart.boxes);
    const verticalBoxes = boxes.vertical;
    const horizontalBoxes = boxes.horizontal;
    each(chart.boxes, (box) => {
      if (typeof box.beforeLayout === "function") {
        box.beforeLayout();
      }
    });
    const visibleVerticalBoxCount = verticalBoxes.reduce((total, wrap) => wrap.box.options && wrap.box.options.display === false ? total : total + 1, 0) || 1;
    const params = Object.freeze({
      outerWidth: width,
      outerHeight: height,
      padding,
      availableWidth,
      availableHeight,
      vBoxMaxWidth: availableWidth / 2 / visibleVerticalBoxCount,
      hBoxMaxHeight: availableHeight / 2
    });
    const maxPadding = Object.assign({}, padding);
    updateMaxPadding(maxPadding, toPadding(minPadding));
    const chartArea = Object.assign({
      maxPadding,
      w: availableWidth,
      h: availableHeight,
      x: padding.left,
      y: padding.top
    }, padding);
    const stacks = setLayoutDims(verticalBoxes.concat(horizontalBoxes), params);
    fitBoxes(boxes.fullSize, chartArea, params, stacks);
    fitBoxes(verticalBoxes, chartArea, params, stacks);
    if (fitBoxes(horizontalBoxes, chartArea, params, stacks)) {
      fitBoxes(verticalBoxes, chartArea, params, stacks);
    }
    handleMaxPadding(chartArea);
    placeBoxes(boxes.leftAndTop, chartArea, params, stacks);
    chartArea.x += chartArea.w;
    chartArea.y += chartArea.h;
    placeBoxes(boxes.rightAndBottom, chartArea, params, stacks);
    chart.chartArea = {
      left: chartArea.left,
      top: chartArea.top,
      right: chartArea.left + chartArea.w,
      bottom: chartArea.top + chartArea.h,
      height: chartArea.h,
      width: chartArea.w
    };
    each(boxes.chartArea, (layout) => {
      const box = layout.box;
      Object.assign(box, chart.chartArea);
      box.update(chartArea.w, chartArea.h, {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0
      });
    });
  }
};
var BasePlatform = class {
  acquireContext(canvas, aspectRatio) {
  }
  releaseContext(context) {
    return false;
  }
  addEventListener(chart, type, listener) {
  }
  removeEventListener(chart, type, listener) {
  }
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(element, width, height, aspectRatio) {
    width = Math.max(0, width || element.width);
    height = height || element.height;
    return {
      width,
      height: Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height)
    };
  }
  isAttached(canvas) {
    return true;
  }
  updateConfig(config) {
  }
};
var BasicPlatform = class extends BasePlatform {
  acquireContext(item) {
    return item && item.getContext && item.getContext("2d") || null;
  }
  updateConfig(config) {
    config.options.animation = false;
  }
};
var EXPANDO_KEY = "$chartjs";
var EVENT_TYPES = {
  touchstart: "mousedown",
  touchmove: "mousemove",
  touchend: "mouseup",
  pointerenter: "mouseenter",
  pointerdown: "mousedown",
  pointermove: "mousemove",
  pointerup: "mouseup",
  pointerleave: "mouseout",
  pointerout: "mouseout"
};
var isNullOrEmpty = (value) => value === null || value === "";
function initCanvas(canvas, aspectRatio) {
  const style = canvas.style;
  const renderHeight = canvas.getAttribute("height");
  const renderWidth = canvas.getAttribute("width");
  canvas[EXPANDO_KEY] = {
    initial: {
      height: renderHeight,
      width: renderWidth,
      style: {
        display: style.display,
        height: style.height,
        width: style.width
      }
    }
  };
  style.display = style.display || "block";
  style.boxSizing = style.boxSizing || "border-box";
  if (isNullOrEmpty(renderWidth)) {
    const displayWidth = readUsedSize(canvas, "width");
    if (displayWidth !== void 0) {
      canvas.width = displayWidth;
    }
  }
  if (isNullOrEmpty(renderHeight)) {
    if (canvas.style.height === "") {
      canvas.height = canvas.width / (aspectRatio || 2);
    } else {
      const displayHeight = readUsedSize(canvas, "height");
      if (displayHeight !== void 0) {
        canvas.height = displayHeight;
      }
    }
  }
  return canvas;
}
var eventListenerOptions = supportsEventListenerOptions ? {
  passive: true
} : false;
function addListener(node, type, listener) {
  if (node) {
    node.addEventListener(type, listener, eventListenerOptions);
  }
}
function removeListener(chart, type, listener) {
  if (chart && chart.canvas) {
    chart.canvas.removeEventListener(type, listener, eventListenerOptions);
  }
}
function fromNativeEvent(event, chart) {
  const type = EVENT_TYPES[event.type] || event.type;
  const { x, y } = getRelativePosition(event, chart);
  return {
    type,
    chart,
    native: event,
    x: x !== void 0 ? x : null,
    y: y !== void 0 ? y : null
  };
}
function nodeListContains(nodeList, canvas) {
  for (const node of nodeList) {
    if (node === canvas || node.contains(canvas)) {
      return true;
    }
  }
}
function createAttachObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const observer = new MutationObserver((entries) => {
    let trigger = false;
    for (const entry of entries) {
      trigger = trigger || nodeListContains(entry.addedNodes, canvas);
      trigger = trigger && !nodeListContains(entry.removedNodes, canvas);
    }
    if (trigger) {
      listener();
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true
  });
  return observer;
}
function createDetachObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const observer = new MutationObserver((entries) => {
    let trigger = false;
    for (const entry of entries) {
      trigger = trigger || nodeListContains(entry.removedNodes, canvas);
      trigger = trigger && !nodeListContains(entry.addedNodes, canvas);
    }
    if (trigger) {
      listener();
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true
  });
  return observer;
}
var drpListeningCharts = /* @__PURE__ */ new Map();
var oldDevicePixelRatio = 0;
function onWindowResize() {
  const dpr = window.devicePixelRatio;
  if (dpr === oldDevicePixelRatio) {
    return;
  }
  oldDevicePixelRatio = dpr;
  drpListeningCharts.forEach((resize, chart) => {
    if (chart.currentDevicePixelRatio !== dpr) {
      resize();
    }
  });
}
function listenDevicePixelRatioChanges(chart, resize) {
  if (!drpListeningCharts.size) {
    window.addEventListener("resize", onWindowResize);
  }
  drpListeningCharts.set(chart, resize);
}
function unlistenDevicePixelRatioChanges(chart) {
  drpListeningCharts.delete(chart);
  if (!drpListeningCharts.size) {
    window.removeEventListener("resize", onWindowResize);
  }
}
function createResizeObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const container = canvas && _getParentNode(canvas);
  if (!container) {
    return;
  }
  const resize = throttled((width, height) => {
    const w = container.clientWidth;
    listener(width, height);
    if (w < container.clientWidth) {
      listener();
    }
  }, window);
  const observer = new ResizeObserver((entries) => {
    const entry = entries[0];
    const width = entry.contentRect.width;
    const height = entry.contentRect.height;
    if (width === 0 && height === 0) {
      return;
    }
    resize(width, height);
  });
  observer.observe(container);
  listenDevicePixelRatioChanges(chart, resize);
  return observer;
}
function releaseObserver(chart, type, observer) {
  if (observer) {
    observer.disconnect();
  }
  if (type === "resize") {
    unlistenDevicePixelRatioChanges(chart);
  }
}
function createProxyAndListen(chart, type, listener) {
  const canvas = chart.canvas;
  const proxy = throttled((event) => {
    if (chart.ctx !== null) {
      listener(fromNativeEvent(event, chart));
    }
  }, chart);
  addListener(canvas, type, proxy);
  return proxy;
}
var DomPlatform = class extends BasePlatform {
  acquireContext(canvas, aspectRatio) {
    const context = canvas && canvas.getContext && canvas.getContext("2d");
    if (context && context.canvas === canvas) {
      initCanvas(canvas, aspectRatio);
      return context;
    }
    return null;
  }
  releaseContext(context) {
    const canvas = context.canvas;
    if (!canvas[EXPANDO_KEY]) {
      return false;
    }
    const initial = canvas[EXPANDO_KEY].initial;
    [
      "height",
      "width"
    ].forEach((prop) => {
      const value = initial[prop];
      if (isNullOrUndef(value)) {
        canvas.removeAttribute(prop);
      } else {
        canvas.setAttribute(prop, value);
      }
    });
    const style = initial.style || {};
    Object.keys(style).forEach((key) => {
      canvas.style[key] = style[key];
    });
    canvas.width = canvas.width;
    delete canvas[EXPANDO_KEY];
    return true;
  }
  addEventListener(chart, type, listener) {
    this.removeEventListener(chart, type);
    const proxies = chart.$proxies || (chart.$proxies = {});
    const handlers = {
      attach: createAttachObserver,
      detach: createDetachObserver,
      resize: createResizeObserver
    };
    const handler = handlers[type] || createProxyAndListen;
    proxies[type] = handler(chart, type, listener);
  }
  removeEventListener(chart, type) {
    const proxies = chart.$proxies || (chart.$proxies = {});
    const proxy = proxies[type];
    if (!proxy) {
      return;
    }
    const handlers = {
      attach: releaseObserver,
      detach: releaseObserver,
      resize: releaseObserver
    };
    const handler = handlers[type] || removeListener;
    handler(chart, type, proxy);
    proxies[type] = void 0;
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(canvas, width, height, aspectRatio) {
    return getMaximumSize(canvas, width, height, aspectRatio);
  }
  isAttached(canvas) {
    const container = canvas && _getParentNode(canvas);
    return !!(container && container.isConnected);
  }
};
function _detectPlatform(canvas) {
  if (!_isDomSupported() || typeof OffscreenCanvas !== "undefined" && canvas instanceof OffscreenCanvas) {
    return BasicPlatform;
  }
  return DomPlatform;
}
var Element = class {
  static defaults = {};
  static defaultRoutes = void 0;
  x;
  y;
  active = false;
  options;
  $animations;
  tooltipPosition(useFinalPosition) {
    const { x, y } = this.getProps([
      "x",
      "y"
    ], useFinalPosition);
    return {
      x,
      y
    };
  }
  hasValue() {
    return isNumber(this.x) && isNumber(this.y);
  }
  getProps(props, final) {
    const anims = this.$animations;
    if (!final || !anims) {
      return this;
    }
    const ret = {};
    props.forEach((prop) => {
      ret[prop] = anims[prop] && anims[prop].active() ? anims[prop]._to : this[prop];
    });
    return ret;
  }
};
function autoSkip(scale, ticks) {
  const tickOpts = scale.options.ticks;
  const determinedMaxTicks = determineMaxTicks(scale);
  const ticksLimit = Math.min(tickOpts.maxTicksLimit || determinedMaxTicks, determinedMaxTicks);
  const majorIndices = tickOpts.major.enabled ? getMajorIndices(ticks) : [];
  const numMajorIndices = majorIndices.length;
  const first = majorIndices[0];
  const last = majorIndices[numMajorIndices - 1];
  const newTicks = [];
  if (numMajorIndices > ticksLimit) {
    skipMajors(ticks, newTicks, majorIndices, numMajorIndices / ticksLimit);
    return newTicks;
  }
  const spacing = calculateSpacing(majorIndices, ticks, ticksLimit);
  if (numMajorIndices > 0) {
    let i, ilen;
    const avgMajorSpacing = numMajorIndices > 1 ? Math.round((last - first) / (numMajorIndices - 1)) : null;
    skip(ticks, newTicks, spacing, isNullOrUndef(avgMajorSpacing) ? 0 : first - avgMajorSpacing, first);
    for (i = 0, ilen = numMajorIndices - 1; i < ilen; i++) {
      skip(ticks, newTicks, spacing, majorIndices[i], majorIndices[i + 1]);
    }
    skip(ticks, newTicks, spacing, last, isNullOrUndef(avgMajorSpacing) ? ticks.length : last + avgMajorSpacing);
    return newTicks;
  }
  skip(ticks, newTicks, spacing);
  return newTicks;
}
function determineMaxTicks(scale) {
  const offset = scale.options.offset;
  const tickLength = scale._tickSize();
  const maxScale = scale._length / tickLength + (offset ? 0 : 1);
  const maxChart = scale._maxLength / tickLength;
  return Math.floor(Math.min(maxScale, maxChart));
}
function calculateSpacing(majorIndices, ticks, ticksLimit) {
  const evenMajorSpacing = getEvenSpacing(majorIndices);
  const spacing = ticks.length / ticksLimit;
  if (!evenMajorSpacing) {
    return Math.max(spacing, 1);
  }
  const factors = _factorize(evenMajorSpacing);
  for (let i = 0, ilen = factors.length - 1; i < ilen; i++) {
    const factor = factors[i];
    if (factor > spacing) {
      return factor;
    }
  }
  return Math.max(spacing, 1);
}
function getMajorIndices(ticks) {
  const result = [];
  let i, ilen;
  for (i = 0, ilen = ticks.length; i < ilen; i++) {
    if (ticks[i].major) {
      result.push(i);
    }
  }
  return result;
}
function skipMajors(ticks, newTicks, majorIndices, spacing) {
  let count = 0;
  let next = majorIndices[0];
  let i;
  spacing = Math.ceil(spacing);
  for (i = 0; i < ticks.length; i++) {
    if (i === next) {
      newTicks.push(ticks[i]);
      count++;
      next = majorIndices[count * spacing];
    }
  }
}
function skip(ticks, newTicks, spacing, majorStart, majorEnd) {
  const start = valueOrDefault(majorStart, 0);
  const end = Math.min(valueOrDefault(majorEnd, ticks.length), ticks.length);
  let count = 0;
  let length, i, next;
  spacing = Math.ceil(spacing);
  if (majorEnd) {
    length = majorEnd - majorStart;
    spacing = length / Math.floor(length / spacing);
  }
  next = start;
  while (next < 0) {
    count++;
    next = Math.round(start + count * spacing);
  }
  for (i = Math.max(start, 0); i < end; i++) {
    if (i === next) {
      newTicks.push(ticks[i]);
      count++;
      next = Math.round(start + count * spacing);
    }
  }
}
function getEvenSpacing(arr) {
  const len = arr.length;
  let i, diff;
  if (len < 2) {
    return false;
  }
  for (diff = arr[0], i = 1; i < len; ++i) {
    if (arr[i] - arr[i - 1] !== diff) {
      return false;
    }
  }
  return diff;
}
var reverseAlign = (align) => align === "left" ? "right" : align === "right" ? "left" : align;
var offsetFromEdge = (scale, edge, offset) => edge === "top" || edge === "left" ? scale[edge] + offset : scale[edge] - offset;
var getTicksLimit = (ticksLength, maxTicksLimit) => Math.min(maxTicksLimit || ticksLength, ticksLength);
function sample(arr, numItems) {
  const result = [];
  const increment = arr.length / numItems;
  const len = arr.length;
  let i = 0;
  for (; i < len; i += increment) {
    result.push(arr[Math.floor(i)]);
  }
  return result;
}
function getPixelForGridLine(scale, index2, offsetGridLines) {
  const length = scale.ticks.length;
  const validIndex2 = Math.min(index2, length - 1);
  const start = scale._startPixel;
  const end = scale._endPixel;
  const epsilon = 1e-6;
  let lineValue = scale.getPixelForTick(validIndex2);
  let offset;
  if (offsetGridLines) {
    if (length === 1) {
      offset = Math.max(lineValue - start, end - lineValue);
    } else if (index2 === 0) {
      offset = (scale.getPixelForTick(1) - lineValue) / 2;
    } else {
      offset = (lineValue - scale.getPixelForTick(validIndex2 - 1)) / 2;
    }
    lineValue += validIndex2 < index2 ? offset : -offset;
    if (lineValue < start - epsilon || lineValue > end + epsilon) {
      return;
    }
  }
  return lineValue;
}
function garbageCollect(caches, length) {
  each(caches, (cache) => {
    const gc = cache.gc;
    const gcLen = gc.length / 2;
    let i;
    if (gcLen > length) {
      for (i = 0; i < gcLen; ++i) {
        delete cache.data[gc[i]];
      }
      gc.splice(0, gcLen);
    }
  });
}
function getTickMarkLength(options) {
  return options.drawTicks ? options.tickLength : 0;
}
function getTitleHeight(options, fallback) {
  if (!options.display) {
    return 0;
  }
  const font = toFont(options.font, fallback);
  const padding = toPadding(options.padding);
  const lines = isArray(options.text) ? options.text.length : 1;
  return lines * font.lineHeight + padding.height;
}
function createScaleContext(parent, scale) {
  return createContext(parent, {
    scale,
    type: "scale"
  });
}
function createTickContext(parent, index2, tick) {
  return createContext(parent, {
    tick,
    index: index2,
    type: "tick"
  });
}
function titleAlign(align, position, reverse) {
  let ret = _toLeftRightCenter(align);
  if (reverse && position !== "right" || !reverse && position === "right") {
    ret = reverseAlign(ret);
  }
  return ret;
}
function titleArgs(scale, offset, position, align) {
  const { top, left, bottom, right, chart } = scale;
  const { chartArea, scales: scales2 } = chart;
  let rotation = 0;
  let maxWidth, titleX, titleY;
  const height = bottom - top;
  const width = right - left;
  if (scale.isHorizontal()) {
    titleX = _alignStartEnd(align, left, right);
    if (isObject(position)) {
      const positionAxisID = Object.keys(position)[0];
      const value = position[positionAxisID];
      titleY = scales2[positionAxisID].getPixelForValue(value) + height - offset;
    } else if (position === "center") {
      titleY = (chartArea.bottom + chartArea.top) / 2 + height - offset;
    } else {
      titleY = offsetFromEdge(scale, position, offset);
    }
    maxWidth = right - left;
  } else {
    if (isObject(position)) {
      const positionAxisID = Object.keys(position)[0];
      const value = position[positionAxisID];
      titleX = scales2[positionAxisID].getPixelForValue(value) - width + offset;
    } else if (position === "center") {
      titleX = (chartArea.left + chartArea.right) / 2 - width + offset;
    } else {
      titleX = offsetFromEdge(scale, position, offset);
    }
    titleY = _alignStartEnd(align, bottom, top);
    rotation = position === "left" ? -HALF_PI : HALF_PI;
  }
  return {
    titleX,
    titleY,
    maxWidth,
    rotation
  };
}
var Scale = class _Scale extends Element {
  constructor(cfg) {
    super();
    this.id = cfg.id;
    this.type = cfg.type;
    this.options = void 0;
    this.ctx = cfg.ctx;
    this.chart = cfg.chart;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.width = void 0;
    this.height = void 0;
    this._margins = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    };
    this.maxWidth = void 0;
    this.maxHeight = void 0;
    this.paddingTop = void 0;
    this.paddingBottom = void 0;
    this.paddingLeft = void 0;
    this.paddingRight = void 0;
    this.axis = void 0;
    this.labelRotation = void 0;
    this.min = void 0;
    this.max = void 0;
    this._range = void 0;
    this.ticks = [];
    this._gridLineItems = null;
    this._labelItems = null;
    this._labelSizes = null;
    this._length = 0;
    this._maxLength = 0;
    this._longestTextCache = {};
    this._startPixel = void 0;
    this._endPixel = void 0;
    this._reversePixels = false;
    this._userMax = void 0;
    this._userMin = void 0;
    this._suggestedMax = void 0;
    this._suggestedMin = void 0;
    this._ticksLength = 0;
    this._borderValue = 0;
    this._cache = {};
    this._dataLimitsCached = false;
    this.$context = void 0;
  }
  init(options) {
    this.options = options.setContext(this.getContext());
    this.axis = options.axis;
    this._userMin = this.parse(options.min);
    this._userMax = this.parse(options.max);
    this._suggestedMin = this.parse(options.suggestedMin);
    this._suggestedMax = this.parse(options.suggestedMax);
  }
  parse(raw, index2) {
    return raw;
  }
  getUserBounds() {
    let { _userMin, _userMax, _suggestedMin, _suggestedMax } = this;
    _userMin = finiteOrDefault(_userMin, Number.POSITIVE_INFINITY);
    _userMax = finiteOrDefault(_userMax, Number.NEGATIVE_INFINITY);
    _suggestedMin = finiteOrDefault(_suggestedMin, Number.POSITIVE_INFINITY);
    _suggestedMax = finiteOrDefault(_suggestedMax, Number.NEGATIVE_INFINITY);
    return {
      min: finiteOrDefault(_userMin, _suggestedMin),
      max: finiteOrDefault(_userMax, _suggestedMax),
      minDefined: isNumberFinite(_userMin),
      maxDefined: isNumberFinite(_userMax)
    };
  }
  getMinMax(canStack) {
    let { min, max, minDefined, maxDefined } = this.getUserBounds();
    let range;
    if (minDefined && maxDefined) {
      return {
        min,
        max
      };
    }
    const metas = this.getMatchingVisibleMetas();
    for (let i = 0, ilen = metas.length; i < ilen; ++i) {
      range = metas[i].controller.getMinMax(this, canStack);
      if (!minDefined) {
        min = Math.min(min, range.min);
      }
      if (!maxDefined) {
        max = Math.max(max, range.max);
      }
    }
    min = maxDefined && min > max ? max : min;
    max = minDefined && min > max ? min : max;
    return {
      min: finiteOrDefault(min, finiteOrDefault(max, min)),
      max: finiteOrDefault(max, finiteOrDefault(min, max))
    };
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const data = this.chart.data;
    return this.options.labels || (this.isHorizontal() ? data.xLabels : data.yLabels) || data.labels || [];
  }
  getLabelItems(chartArea = this.chart.chartArea) {
    const items = this._labelItems || (this._labelItems = this._computeLabelItems(chartArea));
    return items;
  }
  beforeLayout() {
    this._cache = {};
    this._dataLimitsCached = false;
  }
  beforeUpdate() {
    callback(this.options.beforeUpdate, [
      this
    ]);
  }
  update(maxWidth, maxHeight, margins) {
    const { beginAtZero, grace, ticks: tickOpts } = this.options;
    const sampleSize = tickOpts.sampleSize;
    this.beforeUpdate();
    this.maxWidth = maxWidth;
    this.maxHeight = maxHeight;
    this._margins = margins = Object.assign({
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, margins);
    this.ticks = null;
    this._labelSizes = null;
    this._gridLineItems = null;
    this._labelItems = null;
    this.beforeSetDimensions();
    this.setDimensions();
    this.afterSetDimensions();
    this._maxLength = this.isHorizontal() ? this.width + margins.left + margins.right : this.height + margins.top + margins.bottom;
    if (!this._dataLimitsCached) {
      this.beforeDataLimits();
      this.determineDataLimits();
      this.afterDataLimits();
      this._range = _addGrace(this, grace, beginAtZero);
      this._dataLimitsCached = true;
    }
    this.beforeBuildTicks();
    this.ticks = this.buildTicks() || [];
    this.afterBuildTicks();
    const samplingEnabled = sampleSize < this.ticks.length;
    this._convertTicksToLabels(samplingEnabled ? sample(this.ticks, sampleSize) : this.ticks);
    this.configure();
    this.beforeCalculateLabelRotation();
    this.calculateLabelRotation();
    this.afterCalculateLabelRotation();
    if (tickOpts.display && (tickOpts.autoSkip || tickOpts.source === "auto")) {
      this.ticks = autoSkip(this, this.ticks);
      this._labelSizes = null;
      this.afterAutoSkip();
    }
    if (samplingEnabled) {
      this._convertTicksToLabels(this.ticks);
    }
    this.beforeFit();
    this.fit();
    this.afterFit();
    this.afterUpdate();
  }
  configure() {
    let reversePixels = this.options.reverse;
    let startPixel, endPixel;
    if (this.isHorizontal()) {
      startPixel = this.left;
      endPixel = this.right;
    } else {
      startPixel = this.top;
      endPixel = this.bottom;
      reversePixels = !reversePixels;
    }
    this._startPixel = startPixel;
    this._endPixel = endPixel;
    this._reversePixels = reversePixels;
    this._length = endPixel - startPixel;
    this._alignToPixels = this.options.alignToPixels;
  }
  afterUpdate() {
    callback(this.options.afterUpdate, [
      this
    ]);
  }
  beforeSetDimensions() {
    callback(this.options.beforeSetDimensions, [
      this
    ]);
  }
  setDimensions() {
    if (this.isHorizontal()) {
      this.width = this.maxWidth;
      this.left = 0;
      this.right = this.width;
    } else {
      this.height = this.maxHeight;
      this.top = 0;
      this.bottom = this.height;
    }
    this.paddingLeft = 0;
    this.paddingTop = 0;
    this.paddingRight = 0;
    this.paddingBottom = 0;
  }
  afterSetDimensions() {
    callback(this.options.afterSetDimensions, [
      this
    ]);
  }
  _callHooks(name) {
    this.chart.notifyPlugins(name, this.getContext());
    callback(this.options[name], [
      this
    ]);
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {
  }
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    callback(this.options.beforeTickToLabelConversion, [
      this
    ]);
  }
  generateTickLabels(ticks) {
    const tickOpts = this.options.ticks;
    let i, ilen, tick;
    for (i = 0, ilen = ticks.length; i < ilen; i++) {
      tick = ticks[i];
      tick.label = callback(tickOpts.callback, [
        tick.value,
        i,
        ticks
      ], this);
    }
  }
  afterTickToLabelConversion() {
    callback(this.options.afterTickToLabelConversion, [
      this
    ]);
  }
  beforeCalculateLabelRotation() {
    callback(this.options.beforeCalculateLabelRotation, [
      this
    ]);
  }
  calculateLabelRotation() {
    const options = this.options;
    const tickOpts = options.ticks;
    const numTicks = getTicksLimit(this.ticks.length, options.ticks.maxTicksLimit);
    const minRotation = tickOpts.minRotation || 0;
    const maxRotation = tickOpts.maxRotation;
    let labelRotation = minRotation;
    let tickWidth, maxHeight, maxLabelDiagonal;
    if (!this._isVisible() || !tickOpts.display || minRotation >= maxRotation || numTicks <= 1 || !this.isHorizontal()) {
      this.labelRotation = minRotation;
      return;
    }
    const labelSizes = this._getLabelSizes();
    const maxLabelWidth = labelSizes.widest.width;
    const maxLabelHeight = labelSizes.highest.height;
    const maxWidth = _limitValue(this.chart.width - maxLabelWidth, 0, this.maxWidth);
    tickWidth = options.offset ? this.maxWidth / numTicks : maxWidth / (numTicks - 1);
    if (maxLabelWidth + 6 > tickWidth) {
      tickWidth = maxWidth / (numTicks - (options.offset ? 0.5 : 1));
      maxHeight = this.maxHeight - getTickMarkLength(options.grid) - tickOpts.padding - getTitleHeight(options.title, this.chart.options.font);
      maxLabelDiagonal = Math.sqrt(maxLabelWidth * maxLabelWidth + maxLabelHeight * maxLabelHeight);
      labelRotation = toDegrees(Math.min(Math.asin(_limitValue((labelSizes.highest.height + 6) / tickWidth, -1, 1)), Math.asin(_limitValue(maxHeight / maxLabelDiagonal, -1, 1)) - Math.asin(_limitValue(maxLabelHeight / maxLabelDiagonal, -1, 1))));
      labelRotation = Math.max(minRotation, Math.min(maxRotation, labelRotation));
    }
    this.labelRotation = labelRotation;
  }
  afterCalculateLabelRotation() {
    callback(this.options.afterCalculateLabelRotation, [
      this
    ]);
  }
  afterAutoSkip() {
  }
  beforeFit() {
    callback(this.options.beforeFit, [
      this
    ]);
  }
  fit() {
    const minSize = {
      width: 0,
      height: 0
    };
    const { chart, options: { ticks: tickOpts, title: titleOpts, grid: gridOpts } } = this;
    const display = this._isVisible();
    const isHorizontal = this.isHorizontal();
    if (display) {
      const titleHeight = getTitleHeight(titleOpts, chart.options.font);
      if (isHorizontal) {
        minSize.width = this.maxWidth;
        minSize.height = getTickMarkLength(gridOpts) + titleHeight;
      } else {
        minSize.height = this.maxHeight;
        minSize.width = getTickMarkLength(gridOpts) + titleHeight;
      }
      if (tickOpts.display && this.ticks.length) {
        const { first, last, widest, highest } = this._getLabelSizes();
        const tickPadding = tickOpts.padding * 2;
        const angleRadians = toRadians(this.labelRotation);
        const cos = Math.cos(angleRadians);
        const sin = Math.sin(angleRadians);
        if (isHorizontal) {
          const labelHeight = tickOpts.mirror ? 0 : sin * widest.width + cos * highest.height;
          minSize.height = Math.min(this.maxHeight, minSize.height + labelHeight + tickPadding);
        } else {
          const labelWidth = tickOpts.mirror ? 0 : cos * widest.width + sin * highest.height;
          minSize.width = Math.min(this.maxWidth, minSize.width + labelWidth + tickPadding);
        }
        this._calculatePadding(first, last, sin, cos);
      }
    }
    this._handleMargins();
    if (isHorizontal) {
      this.width = this._length = chart.width - this._margins.left - this._margins.right;
      this.height = minSize.height;
    } else {
      this.width = minSize.width;
      this.height = this._length = chart.height - this._margins.top - this._margins.bottom;
    }
  }
  _calculatePadding(first, last, sin, cos) {
    const { ticks: { align, padding }, position } = this.options;
    const isRotated = this.labelRotation !== 0;
    const labelsBelowTicks = position !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const offsetLeft = this.getPixelForTick(0) - this.left;
      const offsetRight = this.right - this.getPixelForTick(this.ticks.length - 1);
      let paddingLeft = 0;
      let paddingRight = 0;
      if (isRotated) {
        if (labelsBelowTicks) {
          paddingLeft = cos * first.width;
          paddingRight = sin * last.height;
        } else {
          paddingLeft = sin * first.height;
          paddingRight = cos * last.width;
        }
      } else if (align === "start") {
        paddingRight = last.width;
      } else if (align === "end") {
        paddingLeft = first.width;
      } else if (align !== "inner") {
        paddingLeft = first.width / 2;
        paddingRight = last.width / 2;
      }
      this.paddingLeft = Math.max((paddingLeft - offsetLeft + padding) * this.width / (this.width - offsetLeft), 0);
      this.paddingRight = Math.max((paddingRight - offsetRight + padding) * this.width / (this.width - offsetRight), 0);
    } else {
      let paddingTop = last.height / 2;
      let paddingBottom = first.height / 2;
      if (align === "start") {
        paddingTop = 0;
        paddingBottom = first.height;
      } else if (align === "end") {
        paddingTop = last.height;
        paddingBottom = 0;
      }
      this.paddingTop = paddingTop + padding;
      this.paddingBottom = paddingBottom + padding;
    }
  }
  _handleMargins() {
    if (this._margins) {
      this._margins.left = Math.max(this.paddingLeft, this._margins.left);
      this._margins.top = Math.max(this.paddingTop, this._margins.top);
      this._margins.right = Math.max(this.paddingRight, this._margins.right);
      this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom);
    }
  }
  afterFit() {
    callback(this.options.afterFit, [
      this
    ]);
  }
  isHorizontal() {
    const { axis, position } = this.options;
    return position === "top" || position === "bottom" || axis === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(ticks) {
    this.beforeTickToLabelConversion();
    this.generateTickLabels(ticks);
    let i, ilen;
    for (i = 0, ilen = ticks.length; i < ilen; i++) {
      if (isNullOrUndef(ticks[i].label)) {
        ticks.splice(i, 1);
        ilen--;
        i--;
      }
    }
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let labelSizes = this._labelSizes;
    if (!labelSizes) {
      const sampleSize = this.options.ticks.sampleSize;
      let ticks = this.ticks;
      if (sampleSize < ticks.length) {
        ticks = sample(ticks, sampleSize);
      }
      this._labelSizes = labelSizes = this._computeLabelSizes(ticks, ticks.length, this.options.ticks.maxTicksLimit);
    }
    return labelSizes;
  }
  _computeLabelSizes(ticks, length, maxTicksLimit) {
    const { ctx, _longestTextCache: caches } = this;
    const widths = [];
    const heights = [];
    const increment = Math.floor(length / getTicksLimit(length, maxTicksLimit));
    let widestLabelSize = 0;
    let highestLabelSize = 0;
    let i, j, jlen, label, tickFont, fontString, cache, lineHeight, width, height, nestedLabel;
    for (i = 0; i < length; i += increment) {
      label = ticks[i].label;
      tickFont = this._resolveTickFontOptions(i);
      ctx.font = fontString = tickFont.string;
      cache = caches[fontString] = caches[fontString] || {
        data: {},
        gc: []
      };
      lineHeight = tickFont.lineHeight;
      width = height = 0;
      if (!isNullOrUndef(label) && !isArray(label)) {
        width = _measureText(ctx, cache.data, cache.gc, width, label);
        height = lineHeight;
      } else if (isArray(label)) {
        for (j = 0, jlen = label.length; j < jlen; ++j) {
          nestedLabel = label[j];
          if (!isNullOrUndef(nestedLabel) && !isArray(nestedLabel)) {
            width = _measureText(ctx, cache.data, cache.gc, width, nestedLabel);
            height += lineHeight;
          }
        }
      }
      widths.push(width);
      heights.push(height);
      widestLabelSize = Math.max(width, widestLabelSize);
      highestLabelSize = Math.max(height, highestLabelSize);
    }
    garbageCollect(caches, length);
    const widest = widths.indexOf(widestLabelSize);
    const highest = heights.indexOf(highestLabelSize);
    const valueAt = (idx) => ({
      width: widths[idx] || 0,
      height: heights[idx] || 0
    });
    return {
      first: valueAt(0),
      last: valueAt(length - 1),
      widest: valueAt(widest),
      highest: valueAt(highest),
      widths,
      heights
    };
  }
  getLabelForValue(value) {
    return value;
  }
  getPixelForValue(value, index2) {
    return NaN;
  }
  getValueForPixel(pixel) {
  }
  getPixelForTick(index2) {
    const ticks = this.ticks;
    if (index2 < 0 || index2 > ticks.length - 1) {
      return null;
    }
    return this.getPixelForValue(ticks[index2].value);
  }
  getPixelForDecimal(decimal) {
    if (this._reversePixels) {
      decimal = 1 - decimal;
    }
    const pixel = this._startPixel + decimal * this._length;
    return _int16Range(this._alignToPixels ? _alignPixel(this.chart, pixel, 0) : pixel);
  }
  getDecimalForPixel(pixel) {
    const decimal = (pixel - this._startPixel) / this._length;
    return this._reversePixels ? 1 - decimal : decimal;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const { min, max } = this;
    return min < 0 && max < 0 ? max : min > 0 && max > 0 ? min : 0;
  }
  getContext(index2) {
    const ticks = this.ticks || [];
    if (index2 >= 0 && index2 < ticks.length) {
      const tick = ticks[index2];
      return tick.$context || (tick.$context = createTickContext(this.getContext(), index2, tick));
    }
    return this.$context || (this.$context = createScaleContext(this.chart.getContext(), this));
  }
  _tickSize() {
    const optionTicks = this.options.ticks;
    const rot = toRadians(this.labelRotation);
    const cos = Math.abs(Math.cos(rot));
    const sin = Math.abs(Math.sin(rot));
    const labelSizes = this._getLabelSizes();
    const padding = optionTicks.autoSkipPadding || 0;
    const w = labelSizes ? labelSizes.widest.width + padding : 0;
    const h = labelSizes ? labelSizes.highest.height + padding : 0;
    return this.isHorizontal() ? h * cos > w * sin ? w / cos : h / sin : h * sin < w * cos ? h / cos : w / sin;
  }
  _isVisible() {
    const display = this.options.display;
    if (display !== "auto") {
      return !!display;
    }
    return this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(chartArea) {
    const axis = this.axis;
    const chart = this.chart;
    const options = this.options;
    const { grid, position, border } = options;
    const offset = grid.offset;
    const isHorizontal = this.isHorizontal();
    const ticks = this.ticks;
    const ticksLength = ticks.length + (offset ? 1 : 0);
    const tl = getTickMarkLength(grid);
    const items = [];
    const borderOpts = border.setContext(this.getContext());
    const axisWidth = borderOpts.display ? borderOpts.width : 0;
    const axisHalfWidth = axisWidth / 2;
    const alignBorderValue = function(pixel) {
      return _alignPixel(chart, pixel, axisWidth);
    };
    let borderValue, i, lineValue, alignedLineValue;
    let tx1, ty1, tx2, ty2, x1, y1, x2, y2;
    if (position === "top") {
      borderValue = alignBorderValue(this.bottom);
      ty1 = this.bottom - tl;
      ty2 = borderValue - axisHalfWidth;
      y1 = alignBorderValue(chartArea.top) + axisHalfWidth;
      y2 = chartArea.bottom;
    } else if (position === "bottom") {
      borderValue = alignBorderValue(this.top);
      y1 = chartArea.top;
      y2 = alignBorderValue(chartArea.bottom) - axisHalfWidth;
      ty1 = borderValue + axisHalfWidth;
      ty2 = this.top + tl;
    } else if (position === "left") {
      borderValue = alignBorderValue(this.right);
      tx1 = this.right - tl;
      tx2 = borderValue - axisHalfWidth;
      x1 = alignBorderValue(chartArea.left) + axisHalfWidth;
      x2 = chartArea.right;
    } else if (position === "right") {
      borderValue = alignBorderValue(this.left);
      x1 = chartArea.left;
      x2 = alignBorderValue(chartArea.right) - axisHalfWidth;
      tx1 = borderValue + axisHalfWidth;
      tx2 = this.left + tl;
    } else if (axis === "x") {
      if (position === "center") {
        borderValue = alignBorderValue((chartArea.top + chartArea.bottom) / 2 + 0.5);
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
      }
      y1 = chartArea.top;
      y2 = chartArea.bottom;
      ty1 = borderValue + axisHalfWidth;
      ty2 = ty1 + tl;
    } else if (axis === "y") {
      if (position === "center") {
        borderValue = alignBorderValue((chartArea.left + chartArea.right) / 2);
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
      }
      tx1 = borderValue - axisHalfWidth;
      tx2 = tx1 - tl;
      x1 = chartArea.left;
      x2 = chartArea.right;
    }
    const limit = valueOrDefault(options.ticks.maxTicksLimit, ticksLength);
    const step = Math.max(1, Math.ceil(ticksLength / limit));
    for (i = 0; i < ticksLength; i += step) {
      const context = this.getContext(i);
      const optsAtIndex = grid.setContext(context);
      const optsAtIndexBorder = border.setContext(context);
      const lineWidth = optsAtIndex.lineWidth;
      const lineColor = optsAtIndex.color;
      const borderDash = optsAtIndexBorder.dash || [];
      const borderDashOffset = optsAtIndexBorder.dashOffset;
      const tickWidth = optsAtIndex.tickWidth;
      const tickColor = optsAtIndex.tickColor;
      const tickBorderDash = optsAtIndex.tickBorderDash || [];
      const tickBorderDashOffset = optsAtIndex.tickBorderDashOffset;
      lineValue = getPixelForGridLine(this, i, offset);
      if (lineValue === void 0) {
        continue;
      }
      alignedLineValue = _alignPixel(chart, lineValue, lineWidth);
      if (isHorizontal) {
        tx1 = tx2 = x1 = x2 = alignedLineValue;
      } else {
        ty1 = ty2 = y1 = y2 = alignedLineValue;
      }
      items.push({
        tx1,
        ty1,
        tx2,
        ty2,
        x1,
        y1,
        x2,
        y2,
        width: lineWidth,
        color: lineColor,
        borderDash,
        borderDashOffset,
        tickWidth,
        tickColor,
        tickBorderDash,
        tickBorderDashOffset
      });
    }
    this._ticksLength = ticksLength;
    this._borderValue = borderValue;
    return items;
  }
  _computeLabelItems(chartArea) {
    const axis = this.axis;
    const options = this.options;
    const { position, ticks: optionTicks } = options;
    const isHorizontal = this.isHorizontal();
    const ticks = this.ticks;
    const { align, crossAlign, padding, mirror } = optionTicks;
    const tl = getTickMarkLength(options.grid);
    const tickAndPadding = tl + padding;
    const hTickAndPadding = mirror ? -padding : tickAndPadding;
    const rotation = -toRadians(this.labelRotation);
    const items = [];
    let i, ilen, tick, label, x, y, textAlign, pixel, font, lineHeight, lineCount, textOffset;
    let textBaseline = "middle";
    if (position === "top") {
      y = this.bottom - hTickAndPadding;
      textAlign = this._getXAxisLabelAlignment();
    } else if (position === "bottom") {
      y = this.top + hTickAndPadding;
      textAlign = this._getXAxisLabelAlignment();
    } else if (position === "left") {
      const ret = this._getYAxisLabelAlignment(tl);
      textAlign = ret.textAlign;
      x = ret.x;
    } else if (position === "right") {
      const ret = this._getYAxisLabelAlignment(tl);
      textAlign = ret.textAlign;
      x = ret.x;
    } else if (axis === "x") {
      if (position === "center") {
        y = (chartArea.top + chartArea.bottom) / 2 + tickAndPadding;
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        y = this.chart.scales[positionAxisID].getPixelForValue(value) + tickAndPadding;
      }
      textAlign = this._getXAxisLabelAlignment();
    } else if (axis === "y") {
      if (position === "center") {
        x = (chartArea.left + chartArea.right) / 2 - tickAndPadding;
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        x = this.chart.scales[positionAxisID].getPixelForValue(value);
      }
      textAlign = this._getYAxisLabelAlignment(tl).textAlign;
    }
    if (axis === "y") {
      if (align === "start") {
        textBaseline = "top";
      } else if (align === "end") {
        textBaseline = "bottom";
      }
    }
    const labelSizes = this._getLabelSizes();
    for (i = 0, ilen = ticks.length; i < ilen; ++i) {
      tick = ticks[i];
      label = tick.label;
      const optsAtIndex = optionTicks.setContext(this.getContext(i));
      pixel = this.getPixelForTick(i) + optionTicks.labelOffset;
      font = this._resolveTickFontOptions(i);
      lineHeight = font.lineHeight;
      lineCount = isArray(label) ? label.length : 1;
      const halfCount = lineCount / 2;
      const color2 = optsAtIndex.color;
      const strokeColor = optsAtIndex.textStrokeColor;
      const strokeWidth = optsAtIndex.textStrokeWidth;
      let tickTextAlign = textAlign;
      if (isHorizontal) {
        x = pixel;
        if (textAlign === "inner") {
          if (i === ilen - 1) {
            tickTextAlign = !this.options.reverse ? "right" : "left";
          } else if (i === 0) {
            tickTextAlign = !this.options.reverse ? "left" : "right";
          } else {
            tickTextAlign = "center";
          }
        }
        if (position === "top") {
          if (crossAlign === "near" || rotation !== 0) {
            textOffset = -lineCount * lineHeight + lineHeight / 2;
          } else if (crossAlign === "center") {
            textOffset = -labelSizes.highest.height / 2 - halfCount * lineHeight + lineHeight;
          } else {
            textOffset = -labelSizes.highest.height + lineHeight / 2;
          }
        } else {
          if (crossAlign === "near" || rotation !== 0) {
            textOffset = lineHeight / 2;
          } else if (crossAlign === "center") {
            textOffset = labelSizes.highest.height / 2 - halfCount * lineHeight;
          } else {
            textOffset = labelSizes.highest.height - lineCount * lineHeight;
          }
        }
        if (mirror) {
          textOffset *= -1;
        }
        if (rotation !== 0 && !optsAtIndex.showLabelBackdrop) {
          x += lineHeight / 2 * Math.sin(rotation);
        }
      } else {
        y = pixel;
        textOffset = (1 - lineCount) * lineHeight / 2;
      }
      let backdrop;
      if (optsAtIndex.showLabelBackdrop) {
        const labelPadding = toPadding(optsAtIndex.backdropPadding);
        const height = labelSizes.heights[i];
        const width = labelSizes.widths[i];
        let top = textOffset - labelPadding.top;
        let left = 0 - labelPadding.left;
        switch (textBaseline) {
          case "middle":
            top -= height / 2;
            break;
          case "bottom":
            top -= height;
            break;
        }
        switch (textAlign) {
          case "center":
            left -= width / 2;
            break;
          case "right":
            left -= width;
            break;
          case "inner":
            if (i === ilen - 1) {
              left -= width;
            } else if (i > 0) {
              left -= width / 2;
            }
            break;
        }
        backdrop = {
          left,
          top,
          width: width + labelPadding.width,
          height: height + labelPadding.height,
          color: optsAtIndex.backdropColor
        };
      }
      items.push({
        label,
        font,
        textOffset,
        options: {
          rotation,
          color: color2,
          strokeColor,
          strokeWidth,
          textAlign: tickTextAlign,
          textBaseline,
          translation: [
            x,
            y
          ],
          backdrop
        }
      });
    }
    return items;
  }
  _getXAxisLabelAlignment() {
    const { position, ticks } = this.options;
    const rotation = -toRadians(this.labelRotation);
    if (rotation) {
      return position === "top" ? "left" : "right";
    }
    let align = "center";
    if (ticks.align === "start") {
      align = "left";
    } else if (ticks.align === "end") {
      align = "right";
    } else if (ticks.align === "inner") {
      align = "inner";
    }
    return align;
  }
  _getYAxisLabelAlignment(tl) {
    const { position, ticks: { crossAlign, mirror, padding } } = this.options;
    const labelSizes = this._getLabelSizes();
    const tickAndPadding = tl + padding;
    const widest = labelSizes.widest.width;
    let textAlign;
    let x;
    if (position === "left") {
      if (mirror) {
        x = this.right + padding;
        if (crossAlign === "near") {
          textAlign = "left";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x += widest / 2;
        } else {
          textAlign = "right";
          x += widest;
        }
      } else {
        x = this.right - tickAndPadding;
        if (crossAlign === "near") {
          textAlign = "right";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x -= widest / 2;
        } else {
          textAlign = "left";
          x = this.left;
        }
      }
    } else if (position === "right") {
      if (mirror) {
        x = this.left + padding;
        if (crossAlign === "near") {
          textAlign = "right";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x -= widest / 2;
        } else {
          textAlign = "left";
          x -= widest;
        }
      } else {
        x = this.left + tickAndPadding;
        if (crossAlign === "near") {
          textAlign = "left";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x += widest / 2;
        } else {
          textAlign = "right";
          x = this.right;
        }
      }
    } else {
      textAlign = "right";
    }
    return {
      textAlign,
      x
    };
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror) {
      return;
    }
    const chart = this.chart;
    const position = this.options.position;
    if (position === "left" || position === "right") {
      return {
        top: 0,
        left: this.left,
        bottom: chart.height,
        right: this.right
      };
    }
    if (position === "top" || position === "bottom") {
      return {
        top: this.top,
        left: 0,
        bottom: this.bottom,
        right: chart.width
      };
    }
  }
  drawBackground() {
    const { ctx, options: { backgroundColor }, left, top, width, height } = this;
    if (backgroundColor) {
      ctx.save();
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(left, top, width, height);
      ctx.restore();
    }
  }
  getLineWidthForValue(value) {
    const grid = this.options.grid;
    if (!this._isVisible() || !grid.display) {
      return 0;
    }
    const ticks = this.ticks;
    const index2 = ticks.findIndex((t) => t.value === value);
    if (index2 >= 0) {
      const opts = grid.setContext(this.getContext(index2));
      return opts.lineWidth;
    }
    return 0;
  }
  drawGrid(chartArea) {
    const grid = this.options.grid;
    const ctx = this.ctx;
    const items = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(chartArea));
    let i, ilen;
    const drawLine = (p1, p2, style) => {
      if (!style.width || !style.color) {
        return;
      }
      ctx.save();
      ctx.lineWidth = style.width;
      ctx.strokeStyle = style.color;
      ctx.setLineDash(style.borderDash || []);
      ctx.lineDashOffset = style.borderDashOffset;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.restore();
    };
    if (grid.display) {
      for (i = 0, ilen = items.length; i < ilen; ++i) {
        const item = items[i];
        if (grid.drawOnChartArea) {
          drawLine({
            x: item.x1,
            y: item.y1
          }, {
            x: item.x2,
            y: item.y2
          }, item);
        }
        if (grid.drawTicks) {
          drawLine({
            x: item.tx1,
            y: item.ty1
          }, {
            x: item.tx2,
            y: item.ty2
          }, {
            color: item.tickColor,
            width: item.tickWidth,
            borderDash: item.tickBorderDash,
            borderDashOffset: item.tickBorderDashOffset
          });
        }
      }
    }
  }
  drawBorder() {
    const { chart, ctx, options: { border, grid } } = this;
    const borderOpts = border.setContext(this.getContext());
    const axisWidth = border.display ? borderOpts.width : 0;
    if (!axisWidth) {
      return;
    }
    const lastLineWidth = grid.setContext(this.getContext(0)).lineWidth;
    const borderValue = this._borderValue;
    let x1, x2, y1, y2;
    if (this.isHorizontal()) {
      x1 = _alignPixel(chart, this.left, axisWidth) - axisWidth / 2;
      x2 = _alignPixel(chart, this.right, lastLineWidth) + lastLineWidth / 2;
      y1 = y2 = borderValue;
    } else {
      y1 = _alignPixel(chart, this.top, axisWidth) - axisWidth / 2;
      y2 = _alignPixel(chart, this.bottom, lastLineWidth) + lastLineWidth / 2;
      x1 = x2 = borderValue;
    }
    ctx.save();
    ctx.lineWidth = borderOpts.width;
    ctx.strokeStyle = borderOpts.color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  drawLabels(chartArea) {
    const optionTicks = this.options.ticks;
    if (!optionTicks.display) {
      return;
    }
    const ctx = this.ctx;
    const area = this._computeLabelArea();
    if (area) {
      clipArea(ctx, area);
    }
    const items = this.getLabelItems(chartArea);
    for (const item of items) {
      const renderTextOptions = item.options;
      const tickFont = item.font;
      const label = item.label;
      const y = item.textOffset;
      renderText(ctx, label, 0, y, tickFont, renderTextOptions);
    }
    if (area) {
      unclipArea(ctx);
    }
  }
  drawTitle() {
    const { ctx, options: { position, title, reverse } } = this;
    if (!title.display) {
      return;
    }
    const font = toFont(title.font);
    const padding = toPadding(title.padding);
    const align = title.align;
    let offset = font.lineHeight / 2;
    if (position === "bottom" || position === "center" || isObject(position)) {
      offset += padding.bottom;
      if (isArray(title.text)) {
        offset += font.lineHeight * (title.text.length - 1);
      }
    } else {
      offset += padding.top;
    }
    const { titleX, titleY, maxWidth, rotation } = titleArgs(this, offset, position, align);
    renderText(ctx, title.text, 0, 0, font, {
      color: title.color,
      maxWidth,
      rotation,
      textAlign: titleAlign(align, position, reverse),
      textBaseline: "middle",
      translation: [
        titleX,
        titleY
      ],
      strokeColor: title.strokeColor,
      strokeWidth: title.strokeWidth
    });
  }
  draw(chartArea) {
    if (!this._isVisible()) {
      return;
    }
    this.drawBackground();
    this.drawGrid(chartArea);
    this.drawBorder();
    this.drawTitle();
    this.drawLabels(chartArea);
  }
  _layers() {
    const opts = this.options;
    const tz = opts.ticks && opts.ticks.z || 0;
    const gz = valueOrDefault(opts.grid && opts.grid.z, -1);
    const bz = valueOrDefault(opts.border && opts.border.z, 0);
    if (!this._isVisible() || this.draw !== _Scale.prototype.draw) {
      return [
        {
          z: tz,
          draw: (chartArea) => {
            this.draw(chartArea);
          }
        }
      ];
    }
    return [
      {
        z: gz,
        draw: (chartArea) => {
          this.drawBackground();
          this.drawGrid(chartArea);
          this.drawTitle();
        }
      },
      {
        z: bz,
        draw: () => {
          this.drawBorder();
        }
      },
      {
        z: tz,
        draw: (chartArea) => {
          this.drawLabels(chartArea);
        }
      }
    ];
  }
  getMatchingVisibleMetas(type) {
    const metas = this.chart.getSortedVisibleDatasetMetas();
    const axisID = this.axis + "AxisID";
    const result = [];
    let i, ilen;
    for (i = 0, ilen = metas.length; i < ilen; ++i) {
      const meta = metas[i];
      if (meta[axisID] === this.id && (!type || meta.type === type)) {
        result.push(meta);
      }
    }
    return result;
  }
  _resolveTickFontOptions(index2) {
    const opts = this.options.ticks.setContext(this.getContext(index2));
    return toFont(opts.font);
  }
  _maxDigits() {
    const fontSize = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / fontSize;
  }
};
var TypedRegistry = class {
  constructor(type, scope, override) {
    this.type = type;
    this.scope = scope;
    this.override = override;
    this.items = /* @__PURE__ */ Object.create(null);
  }
  isForType(type) {
    return Object.prototype.isPrototypeOf.call(this.type.prototype, type.prototype);
  }
  register(item) {
    const proto = Object.getPrototypeOf(item);
    let parentScope;
    if (isIChartComponent(proto)) {
      parentScope = this.register(proto);
    }
    const items = this.items;
    const id = item.id;
    const scope = this.scope + "." + id;
    if (!id) {
      throw new Error("class does not have id: " + item);
    }
    if (id in items) {
      return scope;
    }
    items[id] = item;
    registerDefaults(item, scope, parentScope);
    if (this.override) {
      defaults.override(item.id, item.overrides);
    }
    return scope;
  }
  get(id) {
    return this.items[id];
  }
  unregister(item) {
    const items = this.items;
    const id = item.id;
    const scope = this.scope;
    if (id in items) {
      delete items[id];
    }
    if (scope && id in defaults[scope]) {
      delete defaults[scope][id];
      if (this.override) {
        delete overrides[id];
      }
    }
  }
};
function registerDefaults(item, scope, parentScope) {
  const itemDefaults = merge(/* @__PURE__ */ Object.create(null), [
    parentScope ? defaults.get(parentScope) : {},
    defaults.get(scope),
    item.defaults
  ]);
  defaults.set(scope, itemDefaults);
  if (item.defaultRoutes) {
    routeDefaults(scope, item.defaultRoutes);
  }
  if (item.descriptors) {
    defaults.describe(scope, item.descriptors);
  }
}
function routeDefaults(scope, routes) {
  Object.keys(routes).forEach((property) => {
    const propertyParts = property.split(".");
    const sourceName = propertyParts.pop();
    const sourceScope = [
      scope
    ].concat(propertyParts).join(".");
    const parts = routes[property].split(".");
    const targetName = parts.pop();
    const targetScope = parts.join(".");
    defaults.route(sourceScope, sourceName, targetScope, targetName);
  });
}
function isIChartComponent(proto) {
  return "id" in proto && "defaults" in proto;
}
var Registry = class {
  constructor() {
    this.controllers = new TypedRegistry(DatasetController, "datasets", true);
    this.elements = new TypedRegistry(Element, "elements");
    this.plugins = new TypedRegistry(Object, "plugins");
    this.scales = new TypedRegistry(Scale, "scales");
    this._typedRegistries = [
      this.controllers,
      this.scales,
      this.elements
    ];
  }
  add(...args) {
    this._each("register", args);
  }
  remove(...args) {
    this._each("unregister", args);
  }
  addControllers(...args) {
    this._each("register", args, this.controllers);
  }
  addElements(...args) {
    this._each("register", args, this.elements);
  }
  addPlugins(...args) {
    this._each("register", args, this.plugins);
  }
  addScales(...args) {
    this._each("register", args, this.scales);
  }
  getController(id) {
    return this._get(id, this.controllers, "controller");
  }
  getElement(id) {
    return this._get(id, this.elements, "element");
  }
  getPlugin(id) {
    return this._get(id, this.plugins, "plugin");
  }
  getScale(id) {
    return this._get(id, this.scales, "scale");
  }
  removeControllers(...args) {
    this._each("unregister", args, this.controllers);
  }
  removeElements(...args) {
    this._each("unregister", args, this.elements);
  }
  removePlugins(...args) {
    this._each("unregister", args, this.plugins);
  }
  removeScales(...args) {
    this._each("unregister", args, this.scales);
  }
  _each(method, args, typedRegistry) {
    [
      ...args
    ].forEach((arg) => {
      const reg = typedRegistry || this._getRegistryForType(arg);
      if (typedRegistry || reg.isForType(arg) || reg === this.plugins && arg.id) {
        this._exec(method, reg, arg);
      } else {
        each(arg, (item) => {
          const itemReg = typedRegistry || this._getRegistryForType(item);
          this._exec(method, itemReg, item);
        });
      }
    });
  }
  _exec(method, registry2, component) {
    const camelMethod = _capitalize(method);
    callback(component["before" + camelMethod], [], component);
    registry2[method](component);
    callback(component["after" + camelMethod], [], component);
  }
  _getRegistryForType(type) {
    for (let i = 0; i < this._typedRegistries.length; i++) {
      const reg = this._typedRegistries[i];
      if (reg.isForType(type)) {
        return reg;
      }
    }
    return this.plugins;
  }
  _get(id, typedRegistry, type) {
    const item = typedRegistry.get(id);
    if (item === void 0) {
      throw new Error('"' + id + '" is not a registered ' + type + ".");
    }
    return item;
  }
};
var registry = /* @__PURE__ */ new Registry();
var PluginService = class {
  constructor() {
    this._init = void 0;
  }
  notify(chart, hook, args, filter) {
    if (hook === "beforeInit") {
      this._init = this._createDescriptors(chart, true);
      this._notify(this._init, chart, "install");
    }
    if (this._init === void 0) {
      return;
    }
    const descriptors2 = filter ? this._descriptors(chart).filter(filter) : this._descriptors(chart);
    const result = this._notify(descriptors2, chart, hook, args);
    if (hook === "afterDestroy") {
      this._notify(descriptors2, chart, "stop");
      this._notify(this._init, chart, "uninstall");
      this._init = void 0;
    }
    return result;
  }
  _notify(descriptors2, chart, hook, args) {
    args = args || {};
    for (const descriptor of descriptors2) {
      const plugin = descriptor.plugin;
      const method = plugin[hook];
      const params = [
        chart,
        args,
        descriptor.options
      ];
      if (callback(method, params, plugin) === false && args.cancelable) {
        return false;
      }
    }
    return true;
  }
  invalidate() {
    if (!isNullOrUndef(this._cache)) {
      this._oldCache = this._cache;
      this._cache = void 0;
    }
  }
  _descriptors(chart) {
    if (this._cache) {
      return this._cache;
    }
    const descriptors2 = this._cache = this._createDescriptors(chart);
    this._notifyStateChanges(chart);
    return descriptors2;
  }
  _createDescriptors(chart, all) {
    const config = chart && chart.config;
    const options = valueOrDefault(config.options && config.options.plugins, {});
    const plugins2 = allPlugins(config);
    return options === false && !all ? [] : createDescriptors(chart, plugins2, options, all);
  }
  _notifyStateChanges(chart) {
    const previousDescriptors = this._oldCache || [];
    const descriptors2 = this._cache;
    const diff = (a, b) => a.filter((x) => !b.some((y) => x.plugin.id === y.plugin.id));
    this._notify(diff(previousDescriptors, descriptors2), chart, "stop");
    this._notify(diff(descriptors2, previousDescriptors), chart, "start");
  }
};
function allPlugins(config) {
  const localIds = {};
  const plugins2 = [];
  const keys = Object.keys(registry.plugins.items);
  for (let i = 0; i < keys.length; i++) {
    plugins2.push(registry.getPlugin(keys[i]));
  }
  const local = config.plugins || [];
  for (let i = 0; i < local.length; i++) {
    const plugin = local[i];
    if (plugins2.indexOf(plugin) === -1) {
      plugins2.push(plugin);
      localIds[plugin.id] = true;
    }
  }
  return {
    plugins: plugins2,
    localIds
  };
}
function getOpts(options, all) {
  if (!all && options === false) {
    return null;
  }
  if (options === true) {
    return {};
  }
  return options;
}
function createDescriptors(chart, { plugins: plugins2, localIds }, options, all) {
  const result = [];
  const context = chart.getContext();
  for (const plugin of plugins2) {
    const id = plugin.id;
    const opts = getOpts(options[id], all);
    if (opts === null) {
      continue;
    }
    result.push({
      plugin,
      options: pluginOpts(chart.config, {
        plugin,
        local: localIds[id]
      }, opts, context)
    });
  }
  return result;
}
function pluginOpts(config, { plugin, local }, opts, context) {
  const keys = config.pluginScopeKeys(plugin);
  const scopes = config.getOptionScopes(opts, keys);
  if (local && plugin.defaults) {
    scopes.push(plugin.defaults);
  }
  return config.createResolver(scopes, context, [
    ""
  ], {
    scriptable: false,
    indexable: false,
    allKeys: true
  });
}
function getIndexAxis(type, options) {
  const datasetDefaults = defaults.datasets[type] || {};
  const datasetOptions = (options.datasets || {})[type] || {};
  return datasetOptions.indexAxis || options.indexAxis || datasetDefaults.indexAxis || "x";
}
function getAxisFromDefaultScaleID(id, indexAxis) {
  let axis = id;
  if (id === "_index_") {
    axis = indexAxis;
  } else if (id === "_value_") {
    axis = indexAxis === "x" ? "y" : "x";
  }
  return axis;
}
function getDefaultScaleIDFromAxis(axis, indexAxis) {
  return axis === indexAxis ? "_index_" : "_value_";
}
function idMatchesAxis(id) {
  if (id === "x" || id === "y" || id === "r") {
    return id;
  }
}
function axisFromPosition(position) {
  if (position === "top" || position === "bottom") {
    return "x";
  }
  if (position === "left" || position === "right") {
    return "y";
  }
}
function determineAxis(id, ...scaleOptions) {
  if (idMatchesAxis(id)) {
    return id;
  }
  for (const opts of scaleOptions) {
    const axis = opts.axis || axisFromPosition(opts.position) || id.length > 1 && idMatchesAxis(id[0].toLowerCase());
    if (axis) {
      return axis;
    }
  }
  throw new Error(`Cannot determine type of '${id}' axis. Please provide 'axis' or 'position' option.`);
}
function getAxisFromDataset(id, axis, dataset) {
  if (dataset[axis + "AxisID"] === id) {
    return {
      axis
    };
  }
}
function retrieveAxisFromDatasets(id, config) {
  if (config.data && config.data.datasets) {
    const boundDs = config.data.datasets.filter((d) => d.xAxisID === id || d.yAxisID === id);
    if (boundDs.length) {
      return getAxisFromDataset(id, "x", boundDs[0]) || getAxisFromDataset(id, "y", boundDs[0]);
    }
  }
  return {};
}
function mergeScaleConfig(config, options) {
  const chartDefaults = overrides[config.type] || {
    scales: {}
  };
  const configScales = options.scales || {};
  const chartIndexAxis = getIndexAxis(config.type, options);
  const scales2 = /* @__PURE__ */ Object.create(null);
  Object.keys(configScales).forEach((id) => {
    const scaleConf = configScales[id];
    if (!isObject(scaleConf)) {
      return console.error(`Invalid scale configuration for scale: ${id}`);
    }
    if (scaleConf._proxy) {
      return console.warn(`Ignoring resolver passed as options for scale: ${id}`);
    }
    const axis = determineAxis(id, scaleConf, retrieveAxisFromDatasets(id, config), defaults.scales[scaleConf.type]);
    const defaultId = getDefaultScaleIDFromAxis(axis, chartIndexAxis);
    const defaultScaleOptions = chartDefaults.scales || {};
    scales2[id] = mergeIf(/* @__PURE__ */ Object.create(null), [
      {
        axis
      },
      scaleConf,
      defaultScaleOptions[axis],
      defaultScaleOptions[defaultId]
    ]);
  });
  config.data.datasets.forEach((dataset) => {
    const type = dataset.type || config.type;
    const indexAxis = dataset.indexAxis || getIndexAxis(type, options);
    const datasetDefaults = overrides[type] || {};
    const defaultScaleOptions = datasetDefaults.scales || {};
    Object.keys(defaultScaleOptions).forEach((defaultID) => {
      const axis = getAxisFromDefaultScaleID(defaultID, indexAxis);
      const id = dataset[axis + "AxisID"] || axis;
      scales2[id] = scales2[id] || /* @__PURE__ */ Object.create(null);
      mergeIf(scales2[id], [
        {
          axis
        },
        configScales[id],
        defaultScaleOptions[defaultID]
      ]);
    });
  });
  Object.keys(scales2).forEach((key) => {
    const scale = scales2[key];
    mergeIf(scale, [
      defaults.scales[scale.type],
      defaults.scale
    ]);
  });
  return scales2;
}
function initOptions(config) {
  const options = config.options || (config.options = {});
  options.plugins = valueOrDefault(options.plugins, {});
  options.scales = mergeScaleConfig(config, options);
}
function initData(data) {
  data = data || {};
  data.datasets = data.datasets || [];
  data.labels = data.labels || [];
  return data;
}
function initConfig(config) {
  config = config || {};
  config.data = initData(config.data);
  initOptions(config);
  return config;
}
var keyCache = /* @__PURE__ */ new Map();
var keysCached = /* @__PURE__ */ new Set();
function cachedKeys(cacheKey, generate) {
  let keys = keyCache.get(cacheKey);
  if (!keys) {
    keys = generate();
    keyCache.set(cacheKey, keys);
    keysCached.add(keys);
  }
  return keys;
}
var addIfFound = (set2, obj, key) => {
  const opts = resolveObjectKey(obj, key);
  if (opts !== void 0) {
    set2.add(opts);
  }
};
var Config = class {
  constructor(config) {
    this._config = initConfig(config);
    this._scopeCache = /* @__PURE__ */ new Map();
    this._resolverCache = /* @__PURE__ */ new Map();
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(type) {
    this._config.type = type;
  }
  get data() {
    return this._config.data;
  }
  set data(data) {
    this._config.data = initData(data);
  }
  get options() {
    return this._config.options;
  }
  set options(options) {
    this._config.options = options;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const config = this._config;
    this.clearCache();
    initOptions(config);
  }
  clearCache() {
    this._scopeCache.clear();
    this._resolverCache.clear();
  }
  datasetScopeKeys(datasetType) {
    return cachedKeys(datasetType, () => [
      [
        `datasets.${datasetType}`,
        ""
      ]
    ]);
  }
  datasetAnimationScopeKeys(datasetType, transition) {
    return cachedKeys(`${datasetType}.transition.${transition}`, () => [
      [
        `datasets.${datasetType}.transitions.${transition}`,
        `transitions.${transition}`
      ],
      [
        `datasets.${datasetType}`,
        ""
      ]
    ]);
  }
  datasetElementScopeKeys(datasetType, elementType) {
    return cachedKeys(`${datasetType}-${elementType}`, () => [
      [
        `datasets.${datasetType}.elements.${elementType}`,
        `datasets.${datasetType}`,
        `elements.${elementType}`,
        ""
      ]
    ]);
  }
  pluginScopeKeys(plugin) {
    const id = plugin.id;
    const type = this.type;
    return cachedKeys(`${type}-plugin-${id}`, () => [
      [
        `plugins.${id}`,
        ...plugin.additionalOptionScopes || []
      ]
    ]);
  }
  _cachedScopes(mainScope, resetCache) {
    const _scopeCache = this._scopeCache;
    let cache = _scopeCache.get(mainScope);
    if (!cache || resetCache) {
      cache = /* @__PURE__ */ new Map();
      _scopeCache.set(mainScope, cache);
    }
    return cache;
  }
  getOptionScopes(mainScope, keyLists, resetCache) {
    const { options, type } = this;
    const cache = this._cachedScopes(mainScope, resetCache);
    const cached = cache.get(keyLists);
    if (cached) {
      return cached;
    }
    const scopes = /* @__PURE__ */ new Set();
    keyLists.forEach((keys) => {
      if (mainScope) {
        scopes.add(mainScope);
        keys.forEach((key) => addIfFound(scopes, mainScope, key));
      }
      keys.forEach((key) => addIfFound(scopes, options, key));
      keys.forEach((key) => addIfFound(scopes, overrides[type] || {}, key));
      keys.forEach((key) => addIfFound(scopes, defaults, key));
      keys.forEach((key) => addIfFound(scopes, descriptors, key));
    });
    const array = Array.from(scopes);
    if (array.length === 0) {
      array.push(/* @__PURE__ */ Object.create(null));
    }
    if (keysCached.has(keyLists)) {
      cache.set(keyLists, array);
    }
    return array;
  }
  chartOptionScopes() {
    const { options, type } = this;
    return [
      options,
      overrides[type] || {},
      defaults.datasets[type] || {},
      {
        type
      },
      defaults,
      descriptors
    ];
  }
  resolveNamedOptions(scopes, names2, context, prefixes = [
    ""
  ]) {
    const result = {
      $shared: true
    };
    const { resolver, subPrefixes } = getResolver(this._resolverCache, scopes, prefixes);
    let options = resolver;
    if (needContext(resolver, names2)) {
      result.$shared = false;
      context = isFunction(context) ? context() : context;
      const subResolver = this.createResolver(scopes, context, subPrefixes);
      options = _attachContext(resolver, context, subResolver);
    }
    for (const prop of names2) {
      result[prop] = options[prop];
    }
    return result;
  }
  createResolver(scopes, context, prefixes = [
    ""
  ], descriptorDefaults) {
    const { resolver } = getResolver(this._resolverCache, scopes, prefixes);
    return isObject(context) ? _attachContext(resolver, context, void 0, descriptorDefaults) : resolver;
  }
};
function getResolver(resolverCache, scopes, prefixes) {
  let cache = resolverCache.get(scopes);
  if (!cache) {
    cache = /* @__PURE__ */ new Map();
    resolverCache.set(scopes, cache);
  }
  const cacheKey = prefixes.join();
  let cached = cache.get(cacheKey);
  if (!cached) {
    const resolver = _createResolver(scopes, prefixes);
    cached = {
      resolver,
      subPrefixes: prefixes.filter((p) => !p.toLowerCase().includes("hover"))
    };
    cache.set(cacheKey, cached);
  }
  return cached;
}
var hasFunction = (value) => isObject(value) && Object.getOwnPropertyNames(value).some((key) => isFunction(value[key]));
function needContext(proxy, names2) {
  const { isScriptable, isIndexable } = _descriptors(proxy);
  for (const prop of names2) {
    const scriptable = isScriptable(prop);
    const indexable = isIndexable(prop);
    const value = (indexable || scriptable) && proxy[prop];
    if (scriptable && (isFunction(value) || hasFunction(value)) || indexable && isArray(value)) {
      return true;
    }
  }
  return false;
}
var version = "4.6.1";
var KNOWN_POSITIONS = [
  "top",
  "bottom",
  "left",
  "right",
  "chartArea"
];
function positionIsHorizontal(position, axis) {
  return position === "top" || position === "bottom" || KNOWN_POSITIONS.indexOf(position) === -1 && axis === "x";
}
function compare2Level(l1, l2) {
  return function(a, b) {
    return a[l1] === b[l1] ? a[l2] - b[l2] : a[l1] - b[l1];
  };
}
function onAnimationsComplete(context) {
  const chart = context.chart;
  const animationOptions = chart.options.animation;
  chart.notifyPlugins("afterRender");
  callback(animationOptions && animationOptions.onComplete, [
    context
  ], chart);
}
function onAnimationProgress(context) {
  const chart = context.chart;
  const animationOptions = chart.options.animation;
  callback(animationOptions && animationOptions.onProgress, [
    context
  ], chart);
}
function getCanvas(item) {
  if (_isDomSupported() && typeof item === "string") {
    item = document.getElementById(item);
  } else if (item && item.length) {
    item = item[0];
  }
  if (item && item.canvas) {
    item = item.canvas;
  }
  return item;
}
var instances = {};
var getChart = (key) => {
  const canvas = getCanvas(key);
  return Object.values(instances).filter((c) => c.canvas === canvas).pop();
};
function moveNumericKeys(obj, start, move) {
  const keys = Object.keys(obj);
  for (const key of keys) {
    const intKey = +key;
    if (intKey >= start) {
      const value = obj[key];
      delete obj[key];
      if (move > 0 || intKey > start) {
        obj[intKey + move] = value;
      }
    }
  }
}
function determineLastEvent(e, lastEvent, inChartArea, isClick) {
  if (!inChartArea || e.type === "mouseout") {
    return null;
  }
  if (isClick) {
    return lastEvent;
  }
  return e;
}
var Chart = class {
  static defaults = defaults;
  static instances = instances;
  static overrides = overrides;
  static registry = registry;
  static version = version;
  static getChart = getChart;
  static register(...items) {
    registry.add(...items);
    invalidatePlugins();
  }
  static unregister(...items) {
    registry.remove(...items);
    invalidatePlugins();
  }
  constructor(item, userConfig) {
    const config = this.config = new Config(userConfig);
    const initialCanvas = getCanvas(item);
    const existingChart = getChart(initialCanvas);
    if (existingChart) {
      throw new Error("Canvas is already in use. Chart with ID '" + existingChart.id + "' must be destroyed before the canvas with ID '" + existingChart.canvas.id + "' can be reused.");
    }
    const options = config.createResolver(config.chartOptionScopes(), this.getContext());
    this.platform = new (config.platform || _detectPlatform(initialCanvas))();
    this.platform.updateConfig(config);
    const context = this.platform.acquireContext(initialCanvas, options.aspectRatio);
    const canvas = context && context.canvas;
    const height = canvas && canvas.height;
    const width = canvas && canvas.width;
    this.id = uid();
    this.ctx = context;
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    this._options = options;
    this._aspectRatio = this.aspectRatio;
    this._layers = [];
    this._metasets = [];
    this._stacks = void 0;
    this.boxes = [];
    this.currentDevicePixelRatio = void 0;
    this.chartArea = void 0;
    this._active = [];
    this._lastEvent = void 0;
    this._listeners = {};
    this._responsiveListeners = void 0;
    this._sortedMetasets = [];
    this.scales = {};
    this._plugins = new PluginService();
    this.$proxies = {};
    this._hiddenIndices = {};
    this.attached = false;
    this._animationsDisabled = void 0;
    this.$context = void 0;
    this._doResize = debounce((mode) => this.update(mode), options.resizeDelay || 0);
    this._dataChanges = [];
    instances[this.id] = this;
    if (!context || !canvas) {
      console.error("Failed to create chart: can't acquire context from the given item");
      return;
    }
    animator.listen(this, "complete", onAnimationsComplete);
    animator.listen(this, "progress", onAnimationProgress);
    this._initialize();
    if (this.attached) {
      this.update();
    }
  }
  get aspectRatio() {
    const { options: { aspectRatio, maintainAspectRatio }, width, height, _aspectRatio } = this;
    if (!isNullOrUndef(aspectRatio)) {
      return aspectRatio;
    }
    if (maintainAspectRatio && _aspectRatio) {
      return _aspectRatio;
    }
    return height ? width / height : null;
  }
  get data() {
    return this.config.data;
  }
  set data(data) {
    this.config.data = data;
  }
  get options() {
    return this._options;
  }
  set options(options) {
    this.config.options = options;
  }
  get registry() {
    return registry;
  }
  _initialize() {
    this.notifyPlugins("beforeInit");
    if (this.options.responsive) {
      this.resize();
    } else {
      retinaScale(this, this.options.devicePixelRatio);
    }
    this.bindEvents();
    this.notifyPlugins("afterInit");
    return this;
  }
  clear() {
    clearCanvas(this.canvas, this.ctx);
    return this;
  }
  stop() {
    animator.stop(this);
    return this;
  }
  resize(width, height) {
    if (!animator.running(this)) {
      this._resize(width, height);
    } else {
      this._resizeBeforeDraw = {
        width,
        height
      };
    }
  }
  _resize(width, height) {
    const options = this.options;
    const canvas = this.canvas;
    const aspectRatio = options.maintainAspectRatio && this.aspectRatio;
    const newSize = this.platform.getMaximumSize(canvas, width, height, aspectRatio);
    const newRatio = options.devicePixelRatio || this.platform.getDevicePixelRatio();
    const mode = this.width ? "resize" : "attach";
    this.width = newSize.width;
    this.height = newSize.height;
    this._aspectRatio = this.aspectRatio;
    if (!retinaScale(this, newRatio, true)) {
      return;
    }
    this.notifyPlugins("resize", {
      size: newSize
    });
    callback(options.onResize, [
      this,
      newSize
    ], this);
    if (this.attached) {
      if (this._doResize(mode)) {
        this.render();
      }
    }
  }
  ensureScalesHaveIDs() {
    const options = this.options;
    const scalesOptions = options.scales || {};
    each(scalesOptions, (axisOptions, axisID) => {
      axisOptions.id = axisID;
    });
  }
  buildOrUpdateScales() {
    const options = this.options;
    const scaleOpts = options.scales;
    const scales2 = this.scales;
    const updated = Object.keys(scales2).reduce((obj, id) => {
      obj[id] = false;
      return obj;
    }, {});
    let items = [];
    if (scaleOpts) {
      items = items.concat(Object.keys(scaleOpts).map((id) => {
        const scaleOptions = scaleOpts[id];
        const axis = determineAxis(id, scaleOptions);
        const isRadial = axis === "r";
        const isHorizontal = axis === "x";
        return {
          options: scaleOptions,
          dposition: isRadial ? "chartArea" : isHorizontal ? "bottom" : "left",
          dtype: isRadial ? "radialLinear" : isHorizontal ? "category" : "linear"
        };
      }));
    }
    each(items, (item) => {
      const scaleOptions = item.options;
      const id = scaleOptions.id;
      const axis = determineAxis(id, scaleOptions);
      const scaleType = valueOrDefault(scaleOptions.type, item.dtype);
      if (scaleOptions.position === void 0 || positionIsHorizontal(scaleOptions.position, axis) !== positionIsHorizontal(item.dposition)) {
        scaleOptions.position = item.dposition;
      }
      updated[id] = true;
      let scale = null;
      if (id in scales2 && scales2[id].type === scaleType) {
        scale = scales2[id];
      } else {
        const scaleClass = registry.getScale(scaleType);
        scale = new scaleClass({
          id,
          type: scaleType,
          ctx: this.ctx,
          chart: this
        });
        scales2[scale.id] = scale;
      }
      scale.init(scaleOptions, options);
    });
    each(updated, (hasUpdated, id) => {
      if (!hasUpdated) {
        delete scales2[id];
      }
    });
    each(scales2, (scale) => {
      layouts.configure(this, scale, scale.options);
      layouts.addBox(this, scale);
    });
  }
  _updateMetasets() {
    const metasets = this._metasets;
    const numData = this.data.datasets.length;
    const numMeta = metasets.length;
    metasets.sort((a, b) => a.index - b.index);
    if (numMeta > numData) {
      for (let i = numData; i < numMeta; ++i) {
        this._destroyDatasetMeta(i);
      }
      metasets.splice(numData, numMeta - numData);
    }
    this._sortedMetasets = metasets.slice(0).sort(compare2Level("order", "index"));
  }
  _removeUnreferencedMetasets() {
    const { _metasets: metasets, data: { datasets } } = this;
    if (metasets.length > datasets.length) {
      delete this._stacks;
    }
    metasets.forEach((meta, index2) => {
      if (datasets.filter((x) => x === meta._dataset).length === 0) {
        this._destroyDatasetMeta(index2);
      }
    });
  }
  buildOrUpdateControllers() {
    const newControllers = [];
    const datasets = this.data.datasets;
    let i, ilen;
    this._removeUnreferencedMetasets();
    for (i = 0, ilen = datasets.length; i < ilen; i++) {
      const dataset = datasets[i];
      let meta = this.getDatasetMeta(i);
      const type = dataset.type || this.config.type;
      if (meta.type && meta.type !== type) {
        this._destroyDatasetMeta(i);
        meta = this.getDatasetMeta(i);
      }
      meta.type = type;
      meta.indexAxis = dataset.indexAxis || getIndexAxis(type, this.options);
      meta.order = dataset.order || 0;
      meta.index = i;
      meta.label = "" + dataset.label;
      meta.visible = this.isDatasetVisible(i);
      if (meta.controller) {
        meta.controller.updateIndex(i);
        meta.controller.linkScales();
      } else {
        const ControllerClass = registry.getController(type);
        const { datasetElementType, dataElementType } = defaults.datasets[type];
        Object.assign(ControllerClass, {
          dataElementType: registry.getElement(dataElementType),
          datasetElementType: datasetElementType && registry.getElement(datasetElementType)
        });
        meta.controller = new ControllerClass(this, i);
        newControllers.push(meta.controller);
      }
    }
    this._updateMetasets();
    return newControllers;
  }
  _resetElements() {
    each(this.data.datasets, (dataset, datasetIndex) => {
      this.getDatasetMeta(datasetIndex).controller.reset();
    }, this);
  }
  reset() {
    this._resetElements();
    this.notifyPlugins("reset");
  }
  update(mode) {
    const config = this.config;
    config.update();
    const options = this._options = config.createResolver(config.chartOptionScopes(), this.getContext());
    const animsDisabled = this._animationsDisabled = !options.animation;
    this._updateScales();
    this._checkEventBindings();
    this._updateHiddenIndices();
    this._plugins.invalidate();
    if (this.notifyPlugins("beforeUpdate", {
      mode,
      cancelable: true
    }) === false) {
      return;
    }
    const newControllers = this.buildOrUpdateControllers();
    this.notifyPlugins("beforeElementsUpdate");
    let minPadding = 0;
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; i++) {
      const { controller } = this.getDatasetMeta(i);
      const reset = !animsDisabled && newControllers.indexOf(controller) === -1;
      controller.buildOrUpdateElements(reset);
      minPadding = Math.max(+controller.getMaxOverflow(), minPadding);
    }
    minPadding = this._minPadding = options.layout.autoPadding ? minPadding : 0;
    this._updateLayout(minPadding);
    if (!animsDisabled) {
      each(newControllers, (controller) => {
        controller.reset();
      });
    }
    this._updateDatasets(mode);
    this.notifyPlugins("afterUpdate", {
      mode
    });
    this._layers.sort(compare2Level("z", "_idx"));
    const { _active, _lastEvent } = this;
    if (_lastEvent) {
      this._eventHandler(_lastEvent, true);
    } else if (_active.length) {
      this._updateHoverStyles(_active, _active, true);
    }
    this.render();
  }
  _updateScales() {
    each(this.scales, (scale) => {
      layouts.removeBox(this, scale);
    });
    this.ensureScalesHaveIDs();
    this.buildOrUpdateScales();
  }
  _checkEventBindings() {
    const options = this.options;
    const existingEvents = new Set(Object.keys(this._listeners));
    const newEvents = new Set(options.events);
    if (!setsEqual(existingEvents, newEvents) || !!this._responsiveListeners !== options.responsive) {
      this.unbindEvents();
      this.bindEvents();
    }
  }
  _updateHiddenIndices() {
    const { _hiddenIndices } = this;
    const changes = this._getUniformDataChanges() || [];
    for (const { method, start, count } of changes) {
      const move = method === "_removeElements" ? -count : count;
      moveNumericKeys(_hiddenIndices, start, move);
    }
  }
  _getUniformDataChanges() {
    const _dataChanges = this._dataChanges;
    if (!_dataChanges || !_dataChanges.length) {
      return;
    }
    this._dataChanges = [];
    const datasetCount = this.data.datasets.length;
    const makeSet = (idx) => new Set(_dataChanges.filter((c) => c[0] === idx).map((c, i) => i + "," + c.splice(1).join(",")));
    const changeSet = makeSet(0);
    for (let i = 1; i < datasetCount; i++) {
      if (!setsEqual(changeSet, makeSet(i))) {
        return;
      }
    }
    return Array.from(changeSet).map((c) => c.split(",")).map((a) => ({
      method: a[1],
      start: +a[2],
      count: +a[3]
    }));
  }
  _updateLayout(minPadding) {
    if (this.notifyPlugins("beforeLayout", {
      cancelable: true
    }) === false) {
      return;
    }
    layouts.update(this, this.width, this.height, minPadding);
    const area = this.chartArea;
    const noArea = area.width <= 0 || area.height <= 0;
    this._layers = [];
    each(this.boxes, (box) => {
      if (noArea && box.position === "chartArea") {
        return;
      }
      if (box.configure) {
        box.configure();
      }
      this._layers.push(...box._layers());
    }, this);
    this._layers.forEach((item, index2) => {
      item._idx = index2;
    });
    this.notifyPlugins("afterLayout");
  }
  _updateDatasets(mode) {
    if (this.notifyPlugins("beforeDatasetsUpdate", {
      mode,
      cancelable: true
    }) === false) {
      return;
    }
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this.getDatasetMeta(i).controller.configure();
    }
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this._updateDataset(i, isFunction(mode) ? mode({
        datasetIndex: i
      }) : mode);
    }
    this.notifyPlugins("afterDatasetsUpdate", {
      mode
    });
  }
  _updateDataset(index2, mode) {
    const meta = this.getDatasetMeta(index2);
    const args = {
      meta,
      index: index2,
      mode,
      cancelable: true
    };
    if (this.notifyPlugins("beforeDatasetUpdate", args) === false) {
      return;
    }
    meta.controller._update(mode);
    args.cancelable = false;
    this.notifyPlugins("afterDatasetUpdate", args);
  }
  render() {
    if (this.notifyPlugins("beforeRender", {
      cancelable: true
    }) === false) {
      return;
    }
    if (animator.has(this)) {
      if (this.attached && !animator.running(this)) {
        animator.start(this);
      }
    } else {
      this.draw();
      onAnimationsComplete({
        chart: this
      });
    }
  }
  draw() {
    let i;
    if (this._resizeBeforeDraw) {
      const { width, height } = this._resizeBeforeDraw;
      this._resizeBeforeDraw = null;
      this._resize(width, height);
    }
    this.clear();
    if (this.width <= 0 || this.height <= 0) {
      return;
    }
    if (this.notifyPlugins("beforeDraw", {
      cancelable: true
    }) === false) {
      return;
    }
    const layers = this._layers;
    for (i = 0; i < layers.length && layers[i].z <= 0; ++i) {
      layers[i].draw(this.chartArea);
    }
    this._drawDatasets();
    for (; i < layers.length; ++i) {
      layers[i].draw(this.chartArea);
    }
    this.notifyPlugins("afterDraw");
  }
  _getSortedDatasetMetas(filterVisible) {
    const metasets = this._sortedMetasets;
    const result = [];
    let i, ilen;
    for (i = 0, ilen = metasets.length; i < ilen; ++i) {
      const meta = metasets[i];
      if (!filterVisible || meta.visible) {
        result.push(meta);
      }
    }
    return result;
  }
  getSortedVisibleDatasetMetas() {
    return this._getSortedDatasetMetas(true);
  }
  _drawDatasets() {
    if (this.notifyPlugins("beforeDatasetsDraw", {
      cancelable: true
    }) === false) {
      return;
    }
    const metasets = this.getSortedVisibleDatasetMetas();
    for (let i = metasets.length - 1; i >= 0; --i) {
      this._drawDataset(metasets[i]);
    }
    this.notifyPlugins("afterDatasetsDraw");
  }
  _drawDataset(meta) {
    const ctx = this.ctx;
    const args = {
      meta,
      index: meta.index,
      cancelable: true
    };
    const clip = getDatasetClipArea(this, meta);
    if (this.notifyPlugins("beforeDatasetDraw", args) === false) {
      return;
    }
    if (clip) {
      clipArea(ctx, clip);
    }
    meta.controller.draw();
    if (clip) {
      unclipArea(ctx);
    }
    args.cancelable = false;
    this.notifyPlugins("afterDatasetDraw", args);
  }
  isPointInArea(point) {
    return _isPointInArea(point, this.chartArea, this._minPadding);
  }
  getElementsAtEventForMode(e, mode, options, useFinalPosition) {
    const method = Interaction.modes[mode];
    if (typeof method === "function") {
      return method(this, e, options, useFinalPosition);
    }
    return [];
  }
  getDatasetMeta(datasetIndex) {
    const dataset = this.data.datasets[datasetIndex];
    const metasets = this._metasets;
    let meta = metasets.filter((x) => x && x._dataset === dataset).pop();
    if (!meta) {
      meta = {
        type: null,
        data: [],
        dataset: null,
        controller: null,
        hidden: null,
        xAxisID: null,
        yAxisID: null,
        order: dataset && dataset.order || 0,
        index: datasetIndex,
        _dataset: dataset,
        _parsed: [],
        _sorted: false
      };
      metasets.push(meta);
    }
    return meta;
  }
  getContext() {
    return this.$context || (this.$context = createContext(null, {
      chart: this,
      type: "chart"
    }));
  }
  getVisibleDatasetCount() {
    return this.getSortedVisibleDatasetMetas().length;
  }
  isDatasetVisible(datasetIndex) {
    const dataset = this.data.datasets[datasetIndex];
    if (!dataset) {
      return false;
    }
    const meta = this.getDatasetMeta(datasetIndex);
    return typeof meta.hidden === "boolean" ? !meta.hidden : !dataset.hidden;
  }
  setDatasetVisibility(datasetIndex, visible) {
    const meta = this.getDatasetMeta(datasetIndex);
    meta.hidden = !visible;
  }
  toggleDataVisibility(index2) {
    this._hiddenIndices[index2] = !this._hiddenIndices[index2];
  }
  getDataVisibility(index2) {
    return !this._hiddenIndices[index2];
  }
  _updateVisibility(datasetIndex, dataIndex, visible) {
    const mode = visible ? "show" : "hide";
    const meta = this.getDatasetMeta(datasetIndex);
    const anims = meta.controller._resolveAnimations(void 0, mode);
    if (defined(dataIndex)) {
      meta.data[dataIndex].hidden = !visible;
      this.update();
    } else {
      this.setDatasetVisibility(datasetIndex, visible);
      anims.update(meta, {
        visible
      });
      this.update((ctx) => ctx.datasetIndex === datasetIndex ? mode : void 0);
    }
  }
  hide(datasetIndex, dataIndex) {
    this._updateVisibility(datasetIndex, dataIndex, false);
  }
  show(datasetIndex, dataIndex) {
    this._updateVisibility(datasetIndex, dataIndex, true);
  }
  _destroyDatasetMeta(datasetIndex) {
    const meta = this._metasets[datasetIndex];
    if (meta && meta.controller) {
      meta.controller._destroy();
    }
    delete this._metasets[datasetIndex];
  }
  _stop() {
    let i, ilen;
    this.stop();
    animator.remove(this);
    for (i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this._destroyDatasetMeta(i);
    }
  }
  destroy() {
    this.notifyPlugins("beforeDestroy");
    const { canvas, ctx } = this;
    this._stop();
    this.config.clearCache();
    if (canvas) {
      this.unbindEvents();
      clearCanvas(canvas, ctx);
      this.platform.releaseContext(ctx);
      this.canvas = null;
      this.ctx = null;
    }
    delete instances[this.id];
    this.notifyPlugins("afterDestroy");
  }
  toBase64Image(...args) {
    return this.canvas.toDataURL(...args);
  }
  bindEvents() {
    this.bindUserEvents();
    if (this.options.responsive) {
      this.bindResponsiveEvents();
    } else {
      this.attached = true;
    }
  }
  bindUserEvents() {
    const listeners = this._listeners;
    const platform = this.platform;
    const _add = (type, listener2) => {
      platform.addEventListener(this, type, listener2);
      listeners[type] = listener2;
    };
    const listener = (e, x, y) => {
      e.offsetX = x;
      e.offsetY = y;
      this._eventHandler(e);
    };
    each(this.options.events, (type) => _add(type, listener));
  }
  bindResponsiveEvents() {
    if (!this._responsiveListeners) {
      this._responsiveListeners = {};
    }
    const listeners = this._responsiveListeners;
    const platform = this.platform;
    const _add = (type, listener2) => {
      platform.addEventListener(this, type, listener2);
      listeners[type] = listener2;
    };
    const _remove = (type, listener2) => {
      if (listeners[type]) {
        platform.removeEventListener(this, type, listener2);
        delete listeners[type];
      }
    };
    const listener = (width, height) => {
      if (this.canvas) {
        this.resize(width, height);
      }
    };
    let detached;
    const attached = () => {
      _remove("attach", attached);
      this.attached = true;
      this.resize();
      _add("resize", listener);
      _add("detach", detached);
    };
    detached = () => {
      this.attached = false;
      _remove("resize", listener);
      this._stop();
      this._resize(0, 0);
      _add("attach", attached);
    };
    if (platform.isAttached(this.canvas)) {
      attached();
    } else {
      detached();
    }
  }
  unbindEvents() {
    each(this._listeners, (listener, type) => {
      this.platform.removeEventListener(this, type, listener);
    });
    this._listeners = {};
    each(this._responsiveListeners, (listener, type) => {
      this.platform.removeEventListener(this, type, listener);
    });
    this._responsiveListeners = void 0;
  }
  updateHoverStyle(items, mode, enabled) {
    const prefix = enabled ? "set" : "remove";
    let meta, item, i, ilen;
    if (mode === "dataset") {
      meta = this.getDatasetMeta(items[0].datasetIndex);
      meta.controller["_" + prefix + "DatasetHoverStyle"]();
    }
    for (i = 0, ilen = items.length; i < ilen; ++i) {
      item = items[i];
      const controller = item && this.getDatasetMeta(item.datasetIndex).controller;
      if (controller) {
        controller[prefix + "HoverStyle"](item.element, item.datasetIndex, item.index);
      }
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(activeElements) {
    const lastActive = this._active || [];
    const active = activeElements.map(({ datasetIndex, index: index2 }) => {
      const meta = this.getDatasetMeta(datasetIndex);
      if (!meta) {
        throw new Error("No dataset found at index " + datasetIndex);
      }
      return {
        datasetIndex,
        element: meta.data[index2],
        index: index2
      };
    });
    const changed = !_elementsEqual(active, lastActive);
    if (changed) {
      this._active = active;
      this._lastEvent = null;
      this._updateHoverStyles(active, lastActive);
    }
  }
  notifyPlugins(hook, args, filter) {
    return this._plugins.notify(this, hook, args, filter);
  }
  isPluginEnabled(pluginId) {
    return this._plugins._cache.filter((p) => p.plugin.id === pluginId).length === 1;
  }
  _updateHoverStyles(active, lastActive, replay) {
    const hoverOptions = this.options.hover;
    const diff = (a, b) => a.filter((x) => !b.some((y) => x.datasetIndex === y.datasetIndex && x.index === y.index));
    const deactivated = diff(lastActive, active);
    const activated = replay ? active : diff(active, lastActive);
    if (deactivated.length) {
      this.updateHoverStyle(deactivated, hoverOptions.mode, false);
    }
    if (activated.length && hoverOptions.mode) {
      this.updateHoverStyle(activated, hoverOptions.mode, true);
    }
  }
  _eventHandler(e, replay) {
    const args = {
      event: e,
      replay,
      cancelable: true,
      inChartArea: this.isPointInArea(e)
    };
    const eventFilter = (plugin) => (plugin.options.events || this.options.events).includes(e.native.type);
    if (this.notifyPlugins("beforeEvent", args, eventFilter) === false) {
      return;
    }
    const changed = this._handleEvent(e, replay, args.inChartArea);
    args.cancelable = false;
    this.notifyPlugins("afterEvent", args, eventFilter);
    if (changed || args.changed) {
      this.render();
    }
    return this;
  }
  _handleEvent(e, replay, inChartArea) {
    const { _active: lastActive = [], options } = this;
    const useFinalPosition = replay;
    const active = this._getActiveElements(e, lastActive, inChartArea, useFinalPosition);
    const isClick = _isClickEvent(e);
    const lastEvent = determineLastEvent(e, this._lastEvent, inChartArea, isClick);
    if (inChartArea) {
      this._lastEvent = null;
      callback(options.onHover, [
        e,
        active,
        this
      ], this);
      if (isClick) {
        callback(options.onClick, [
          e,
          active,
          this
        ], this);
      }
    }
    const changed = !_elementsEqual(active, lastActive);
    if (changed || replay) {
      this._active = active;
      this._updateHoverStyles(active, lastActive, replay);
    }
    this._lastEvent = lastEvent;
    return changed;
  }
  _getActiveElements(e, lastActive, inChartArea, useFinalPosition) {
    if (e.type === "mouseout") {
      return [];
    }
    if (!inChartArea) {
      return lastActive;
    }
    const hoverOptions = this.options.hover;
    return this.getElementsAtEventForMode(e, hoverOptions.mode, hoverOptions, useFinalPosition);
  }
};
function invalidatePlugins() {
  return each(Chart.instances, (chart) => chart._plugins.invalidate());
}
function clipSelf(ctx, element, endAngle) {
  const { startAngle, x, y, outerRadius, innerRadius, options } = element;
  const { borderWidth, borderJoinStyle } = options;
  const outerAngleClip = Math.min(borderWidth / outerRadius, _normalizeAngle(startAngle - endAngle));
  ctx.beginPath();
  ctx.arc(x, y, outerRadius - borderWidth / 2, startAngle + outerAngleClip / 2, endAngle - outerAngleClip / 2);
  if (innerRadius > 0) {
    const innerAngleClip = Math.min(borderWidth / innerRadius, _normalizeAngle(startAngle - endAngle));
    ctx.arc(x, y, innerRadius + borderWidth / 2, endAngle - innerAngleClip / 2, startAngle + innerAngleClip / 2, true);
  } else {
    const clipWidth = Math.min(borderWidth / 2, outerRadius * _normalizeAngle(startAngle - endAngle));
    if (borderJoinStyle === "round") {
      ctx.arc(x, y, clipWidth, endAngle - PI / 2, startAngle + PI / 2, true);
    } else if (borderJoinStyle === "bevel") {
      const r = 2 * clipWidth * clipWidth;
      const endX = -r * Math.cos(endAngle + PI / 2) + x;
      const endY = -r * Math.sin(endAngle + PI / 2) + y;
      const startX = r * Math.cos(startAngle + PI / 2) + x;
      const startY = r * Math.sin(startAngle + PI / 2) + y;
      ctx.lineTo(endX, endY);
      ctx.lineTo(startX, startY);
    }
  }
  ctx.closePath();
  ctx.moveTo(0, 0);
  ctx.rect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.clip("evenodd");
}
function clipArc(ctx, element, endAngle) {
  const { startAngle, pixelMargin, x, y, outerRadius, innerRadius } = element;
  let angleMargin = pixelMargin / outerRadius;
  ctx.beginPath();
  ctx.arc(x, y, outerRadius, startAngle - angleMargin, endAngle + angleMargin);
  if (innerRadius > pixelMargin) {
    angleMargin = pixelMargin / innerRadius;
    ctx.arc(x, y, innerRadius, endAngle + angleMargin, startAngle - angleMargin, true);
  } else {
    ctx.arc(x, y, pixelMargin, endAngle + HALF_PI, startAngle - HALF_PI);
  }
  ctx.closePath();
  ctx.clip();
}
function toRadiusCorners(value) {
  return _readValueToProps(value, [
    "outerStart",
    "outerEnd",
    "innerStart",
    "innerEnd"
  ]);
}
function parseBorderRadius$1(arc, innerRadius, outerRadius, angleDelta) {
  const o = toRadiusCorners(arc.options.borderRadius);
  const halfThickness = (outerRadius - innerRadius) / 2;
  const innerLimit = Math.min(halfThickness, angleDelta * innerRadius / 2);
  const computeOuterLimit = (val) => {
    const outerArcLimit = (outerRadius - Math.min(halfThickness, val)) * angleDelta / 2;
    return _limitValue(val, 0, Math.min(halfThickness, outerArcLimit));
  };
  return {
    outerStart: computeOuterLimit(o.outerStart),
    outerEnd: computeOuterLimit(o.outerEnd),
    innerStart: _limitValue(o.innerStart, 0, innerLimit),
    innerEnd: _limitValue(o.innerEnd, 0, innerLimit)
  };
}
function rThetaToXY(r, theta, x, y) {
  return {
    x: x + r * Math.cos(theta),
    y: y + r * Math.sin(theta)
  };
}
function pathFullCircle(ctx, element, offset, spacing) {
  const { x, y, startAngle: start, pixelMargin, innerRadius: innerR } = element;
  const outerRadius = Math.max(element.outerRadius + spacing + offset - pixelMargin, 0);
  const innerRadius = innerR > 0 ? innerR + spacing + offset + pixelMargin : 0;
  ctx.beginPath();
  ctx.arc(x, y, outerRadius, start, start + TAU);
  if (innerRadius > 0) {
    ctx.moveTo(x + Math.cos(start) * innerRadius, y + Math.sin(start) * innerRadius);
    ctx.arc(x, y, innerRadius, start + TAU, start, true);
  }
  ctx.closePath();
}
function pathArc(ctx, element, offset, spacing, end, circular) {
  const { x, y, startAngle: start, pixelMargin, innerRadius: innerR } = element;
  const { spacingMode = "angular" } = element.options;
  const alpha2 = end - start;
  if (circular && element.options.selfJoin && Math.abs(alpha2) >= TAU - 1e-4) {
    pathFullCircle(ctx, element, offset, spacing);
    return;
  }
  const outerRadius = Math.max(element.outerRadius + spacing + offset - pixelMargin, 0);
  let innerRadius = innerR > 0 ? innerR + spacing + offset + pixelMargin : 0;
  let outerSpacingOffset = 0;
  let innerSpacingOffset = 0;
  const beta = outerRadius > 0 ? Math.max(1e-3, alpha2 * outerRadius - offset / PI) / outerRadius : 1e-3;
  const angleOffset = (alpha2 - beta) / 2;
  if (spacing) {
    const noSpacingInnerRadius = innerR > 0 ? innerR - spacing : 0;
    const noSpacingOuterRadius = outerRadius > 0 ? outerRadius - spacing : 0;
    const avgNoSpacingRadius = (noSpacingInnerRadius + noSpacingOuterRadius) / 2;
    const proportionalOffset = (() => {
      const adjustedAngle = avgNoSpacingRadius !== 0 ? alpha2 * avgNoSpacingRadius / (avgNoSpacingRadius + spacing) : alpha2;
      return (alpha2 - adjustedAngle) / 2;
    })();
    const angularOffset = avgNoSpacingRadius > 0 ? Math.asin(Math.min(1, spacing / avgNoSpacingRadius)) : 0;
    const maxOffset = Math.max(0, beta / 2 - 1e-3);
    const maxOffsetSin = Math.sin(maxOffset);
    if (spacingMode === "parallel") {
      if (innerRadius === 0 && maxOffsetSin > 0) {
        const minInnerRadius = spacing / maxOffsetSin;
        const maxInnerRadius = Math.max(0, outerRadius - 1e-3);
        innerRadius = Math.min(minInnerRadius, maxInnerRadius);
      }
      const maxParallelSpacing = Math.min(outerRadius > 0 ? outerRadius * maxOffsetSin : Number.POSITIVE_INFINITY, innerRadius > 0 ? innerRadius * maxOffsetSin : Number.POSITIVE_INFINITY);
      const parallelSpacing = Math.min(spacing, maxParallelSpacing);
      outerSpacingOffset = outerRadius > 0 ? Math.asin(Math.min(1, parallelSpacing / outerRadius)) : Math.min(maxOffset, angularOffset);
      innerSpacingOffset = innerRadius > 0 ? Math.asin(Math.min(1, parallelSpacing / innerRadius)) : outerSpacingOffset;
    } else if (spacingMode === "proportional") {
      outerSpacingOffset = Math.min(maxOffset, proportionalOffset);
      innerSpacingOffset = Math.min(maxOffset, proportionalOffset);
    } else {
      outerSpacingOffset = Math.min(maxOffset, angularOffset);
      innerSpacingOffset = Math.min(maxOffset, angularOffset);
    }
  }
  const outerStartAngle = start + angleOffset + outerSpacingOffset;
  const outerEndAngle = end - angleOffset - outerSpacingOffset;
  const innerStartAngle = start + angleOffset + innerSpacingOffset;
  const innerEndAngle = end - angleOffset - innerSpacingOffset;
  const angleDelta = Math.min(outerEndAngle - outerStartAngle, innerEndAngle - innerStartAngle);
  const { outerStart, outerEnd, innerStart, innerEnd } = parseBorderRadius$1(element, innerRadius, outerRadius, angleDelta);
  const outerStartAdjustedRadius = outerRadius - outerStart;
  const outerEndAdjustedRadius = outerRadius - outerEnd;
  const outerStartAdjustedAngle = outerStartAngle + outerStart / outerStartAdjustedRadius;
  const outerEndAdjustedAngle = outerEndAngle - outerEnd / outerEndAdjustedRadius;
  const innerStartAdjustedRadius = innerRadius + innerStart;
  const innerEndAdjustedRadius = innerRadius + innerEnd;
  const innerStartAdjustedAngle = innerStartAngle + innerStart / innerStartAdjustedRadius;
  const innerEndAdjustedAngle = innerEndAngle - innerEnd / innerEndAdjustedRadius;
  ctx.beginPath();
  if (circular) {
    const outerMidAdjustedAngle = (outerStartAdjustedAngle + outerEndAdjustedAngle) / 2;
    ctx.arc(x, y, outerRadius, outerStartAdjustedAngle, outerMidAdjustedAngle);
    ctx.arc(x, y, outerRadius, outerMidAdjustedAngle, outerEndAdjustedAngle);
    if (outerEnd > 0) {
      const pCenter = rThetaToXY(outerEndAdjustedRadius, outerEndAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, outerEnd, outerEndAdjustedAngle, outerEndAngle + HALF_PI);
    }
    const p4 = rThetaToXY(innerEndAdjustedRadius, innerEndAngle, x, y);
    ctx.lineTo(p4.x, p4.y);
    if (innerEnd > 0) {
      const pCenter = rThetaToXY(innerEndAdjustedRadius, innerEndAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, innerEnd, innerEndAngle + HALF_PI, innerEndAdjustedAngle + Math.PI);
    }
    const innerMidAdjustedAngle = (innerEndAngle - innerEnd / innerRadius + (innerStartAngle + innerStart / innerRadius)) / 2;
    ctx.arc(x, y, innerRadius, innerEndAngle - innerEnd / innerRadius, innerMidAdjustedAngle, true);
    ctx.arc(x, y, innerRadius, innerMidAdjustedAngle, innerStartAngle + innerStart / innerRadius, true);
    if (innerStart > 0) {
      const pCenter = rThetaToXY(innerStartAdjustedRadius, innerStartAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, innerStart, innerStartAdjustedAngle + Math.PI, innerStartAngle - HALF_PI);
    }
    const p8 = rThetaToXY(outerStartAdjustedRadius, outerStartAngle, x, y);
    ctx.lineTo(p8.x, p8.y);
    if (outerStart > 0) {
      const pCenter = rThetaToXY(outerStartAdjustedRadius, outerStartAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, outerStart, outerStartAngle - HALF_PI, outerStartAdjustedAngle);
    }
  } else {
    ctx.moveTo(x, y);
    const outerStartX = Math.cos(outerStartAdjustedAngle) * outerRadius + x;
    const outerStartY = Math.sin(outerStartAdjustedAngle) * outerRadius + y;
    ctx.lineTo(outerStartX, outerStartY);
    const outerEndX = Math.cos(outerEndAdjustedAngle) * outerRadius + x;
    const outerEndY = Math.sin(outerEndAdjustedAngle) * outerRadius + y;
    ctx.lineTo(outerEndX, outerEndY);
  }
  ctx.closePath();
}
function drawArc(ctx, element, offset, spacing, circular) {
  const { fullCircles, startAngle, circumference } = element;
  let endAngle = element.endAngle;
  if (fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    for (let i = 0; i < fullCircles; ++i) {
      ctx.fill();
    }
    if (!isNaN(circumference)) {
      endAngle = startAngle + (circumference % TAU || TAU);
    }
  }
  pathArc(ctx, element, offset, spacing, endAngle, circular);
  ctx.fill();
  return endAngle;
}
function drawBorder(ctx, element, offset, spacing, circular) {
  const { fullCircles, startAngle, circumference, options } = element;
  const { borderWidth, borderJoinStyle, borderDash, borderDashOffset, borderRadius } = options;
  const inner = options.borderAlign === "inner";
  if (!borderWidth) {
    return;
  }
  ctx.setLineDash(borderDash || []);
  ctx.lineDashOffset = borderDashOffset;
  if (inner) {
    ctx.lineWidth = borderWidth * 2;
    ctx.lineJoin = borderJoinStyle || "round";
  } else {
    ctx.lineWidth = borderWidth;
    ctx.lineJoin = borderJoinStyle || "bevel";
  }
  let endAngle = element.endAngle;
  const isFullCircle = Math.abs(endAngle - startAngle) >= TAU - 1e-4;
  if (fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    for (let i = 0; i < fullCircles; ++i) {
      ctx.stroke();
    }
    if (!isNaN(circumference)) {
      endAngle = startAngle + (circumference % TAU || TAU);
    }
  }
  if (inner) {
    clipArc(ctx, element, endAngle);
  }
  const skipSelfClip = isFullCircle && element.innerRadius > 0;
  if (!skipSelfClip && options.selfJoin && endAngle - startAngle >= PI && borderRadius === 0 && borderJoinStyle !== "miter") {
    clipSelf(ctx, element, endAngle);
  }
  if (!fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    ctx.stroke();
  }
}
var ArcElement = class extends Element {
  static id = "arc";
  static defaults = {
    borderAlign: "center",
    borderColor: "#fff",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: void 0,
    borderRadius: 0,
    borderWidth: 2,
    offset: 0,
    spacing: 0,
    spacingMode: "angular",
    angle: void 0,
    circular: true,
    selfJoin: false
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor"
  };
  static descriptors = {
    _scriptable: true,
    _indexable: (name) => name !== "borderDash"
  };
  circumference;
  endAngle;
  fullCircles;
  innerRadius;
  outerRadius;
  pixelMargin;
  startAngle;
  circular;
  constructor(cfg) {
    super();
    this.options = void 0;
    this.circumference = void 0;
    this.startAngle = void 0;
    this.endAngle = void 0;
    this.innerRadius = void 0;
    this.outerRadius = void 0;
    this.pixelMargin = 0;
    this.fullCircles = 0;
    this.circular = false;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  inRange(chartX, chartY, useFinalPosition) {
    const point = this.getProps([
      "x",
      "y"
    ], useFinalPosition);
    const { angle, distance } = getAngleFromPoint(point, {
      x: chartX,
      y: chartY
    });
    const { startAngle, endAngle, innerRadius, outerRadius, circumference } = this.getProps([
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius",
      "circumference"
    ], useFinalPosition);
    const rAdjust = (this.options.spacing + this.options.borderWidth) / 2;
    const _circumference = valueOrDefault(circumference, endAngle - startAngle);
    const nonZeroBetween = _angleBetween(angle, startAngle, endAngle) && startAngle !== endAngle;
    const betweenAngles = _circumference >= TAU || nonZeroBetween;
    const withinRadius = _isBetween(distance, innerRadius + rAdjust, outerRadius + rAdjust);
    return betweenAngles && withinRadius;
  }
  getCenterPoint(useFinalPosition) {
    const { x, y, startAngle, endAngle, innerRadius, outerRadius } = this.getProps([
      "x",
      "y",
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius"
    ], useFinalPosition);
    const { offset, spacing } = this.options;
    const halfAngle = (startAngle + endAngle) / 2;
    const halfRadius = (innerRadius + outerRadius + spacing + offset) / 2;
    return {
      x: x + Math.cos(halfAngle) * halfRadius,
      y: y + Math.sin(halfAngle) * halfRadius
    };
  }
  tooltipPosition(useFinalPosition) {
    return this.getCenterPoint(useFinalPosition);
  }
  draw(ctx) {
    const { options, circumference } = this;
    const offset = (options.offset || 0) / 4;
    const spacing = (options.spacing || 0) / 2;
    const circular = options.circular;
    this.pixelMargin = options.borderAlign === "inner" ? 0.33 : 0;
    this.fullCircles = circumference > TAU ? Math.floor(circumference / TAU) : 0;
    if (circumference === 0 || this.innerRadius < 0 || this.outerRadius < 0) {
      return;
    }
    ctx.save();
    const halfAngle = (this.startAngle + this.endAngle) / 2;
    ctx.translate(Math.cos(halfAngle) * offset, Math.sin(halfAngle) * offset);
    const fix = 1 - Math.sin(Math.min(PI, circumference || 0));
    const radiusOffset = offset * fix;
    ctx.fillStyle = options.backgroundColor;
    ctx.strokeStyle = options.borderColor;
    drawArc(ctx, this, radiusOffset, spacing, circular);
    drawBorder(ctx, this, radiusOffset, spacing, circular);
    ctx.restore();
  }
};
function setStyle(ctx, options, style = options) {
  ctx.lineCap = valueOrDefault(style.borderCapStyle, options.borderCapStyle);
  ctx.setLineDash(valueOrDefault(style.borderDash, options.borderDash));
  ctx.lineDashOffset = valueOrDefault(style.borderDashOffset, options.borderDashOffset);
  ctx.lineJoin = valueOrDefault(style.borderJoinStyle, options.borderJoinStyle);
  ctx.lineWidth = valueOrDefault(style.borderWidth, options.borderWidth);
  ctx.strokeStyle = valueOrDefault(style.borderColor, options.borderColor);
}
function lineTo(ctx, previous, target) {
  ctx.lineTo(target.x, target.y);
}
function getLineMethod(options) {
  if (options.stepped) {
    return _steppedLineTo;
  }
  if (options.tension || options.cubicInterpolationMode === "monotone") {
    return _bezierCurveTo;
  }
  return lineTo;
}
function pathVars(points, segment, params = {}) {
  const count = points.length;
  const { start: paramsStart = 0, end: paramsEnd = count - 1 } = params;
  const { start: segmentStart, end: segmentEnd } = segment;
  const start = Math.max(paramsStart, segmentStart);
  const end = Math.min(paramsEnd, segmentEnd);
  const outside = paramsStart < segmentStart && paramsEnd < segmentStart || paramsStart > segmentEnd && paramsEnd > segmentEnd;
  return {
    count,
    start,
    loop: segment.loop,
    ilen: end < start && !outside ? count + end - start : end - start
  };
}
function pathSegment(ctx, line, segment, params) {
  const { points, options } = line;
  const { count, start, loop, ilen } = pathVars(points, segment, params);
  const lineMethod = getLineMethod(options);
  let { move = true, reverse } = params || {};
  let i, point, prev;
  for (i = 0; i <= ilen; ++i) {
    point = points[(start + (reverse ? ilen - i : i)) % count];
    if (point.skip) {
      continue;
    } else if (move) {
      ctx.moveTo(point.x, point.y);
      move = false;
    } else {
      lineMethod(ctx, prev, point, reverse, options.stepped);
    }
    prev = point;
  }
  if (loop) {
    point = points[(start + (reverse ? ilen : 0)) % count];
    lineMethod(ctx, prev, point, reverse, options.stepped);
  }
  return !!loop;
}
function fastPathSegment(ctx, line, segment, params) {
  const points = line.points;
  const { count, start, ilen } = pathVars(points, segment, params);
  const { move = true, reverse } = params || {};
  let avgX = 0;
  let countX = 0;
  let i, point, prevX, minY, maxY, lastY;
  const pointIndex = (index2) => (start + (reverse ? ilen - index2 : index2)) % count;
  const drawX = () => {
    if (minY !== maxY) {
      ctx.lineTo(avgX, maxY);
      ctx.lineTo(avgX, minY);
      ctx.lineTo(avgX, lastY);
    }
  };
  if (move) {
    point = points[pointIndex(0)];
    ctx.moveTo(point.x, point.y);
  }
  for (i = 0; i <= ilen; ++i) {
    point = points[pointIndex(i)];
    if (point.skip) {
      continue;
    }
    const x = point.x;
    const y = point.y;
    const truncX = x | 0;
    if (truncX === prevX) {
      if (y < minY) {
        minY = y;
      } else if (y > maxY) {
        maxY = y;
      }
      avgX = (countX * avgX + x) / ++countX;
    } else {
      drawX();
      ctx.lineTo(x, y);
      prevX = truncX;
      countX = 0;
      minY = maxY = y;
    }
    lastY = y;
  }
  drawX();
}
function _getSegmentMethod(line) {
  const opts = line.options;
  const borderDash = opts.borderDash && opts.borderDash.length;
  const useFastPath = !line._decimated && !line._loop && !opts.tension && opts.cubicInterpolationMode !== "monotone" && !opts.stepped && !borderDash;
  return useFastPath ? fastPathSegment : pathSegment;
}
function _getInterpolationMethod(options) {
  if (options.stepped) {
    return _steppedInterpolation;
  }
  if (options.tension || options.cubicInterpolationMode === "monotone") {
    return _bezierInterpolation;
  }
  return _pointInLine;
}
function strokePathWithCache(ctx, line, start, count) {
  let path = line._path;
  if (!path) {
    path = line._path = new Path2D();
    if (line.path(path, start, count)) {
      path.closePath();
    }
  }
  setStyle(ctx, line.options);
  ctx.stroke(path);
}
function strokePathDirect(ctx, line, start, count) {
  const { segments, options } = line;
  const segmentMethod = _getSegmentMethod(line);
  for (const segment of segments) {
    setStyle(ctx, options, segment.style);
    ctx.beginPath();
    if (segmentMethod(ctx, line, segment, {
      start,
      end: start + count - 1
    })) {
      ctx.closePath();
    }
    ctx.stroke();
  }
}
var usePath2D = typeof Path2D === "function";
function draw(ctx, line, start, count) {
  if (usePath2D && !line.options.segment) {
    strokePathWithCache(ctx, line, start, count);
  } else {
    strokePathDirect(ctx, line, start, count);
  }
}
var LineElement = class extends Element {
  static id = "line";
  static defaults = {
    borderCapStyle: "butt",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: "miter",
    borderWidth: 3,
    capBezierPoints: true,
    cubicInterpolationMode: "default",
    fill: false,
    spanGaps: false,
    stepped: false,
    tension: 0
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  static descriptors = {
    _scriptable: true,
    _indexable: (name) => name !== "borderDash" && name !== "fill"
  };
  constructor(cfg) {
    super();
    this.animated = true;
    this.options = void 0;
    this._chart = void 0;
    this._loop = void 0;
    this._fullLoop = void 0;
    this._path = void 0;
    this._points = void 0;
    this._segments = void 0;
    this._decimated = false;
    this._pointsUpdated = false;
    this._datasetIndex = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  updateControlPoints(chartArea, indexAxis) {
    const options = this.options;
    if ((options.tension || options.cubicInterpolationMode === "monotone") && !options.stepped && !this._pointsUpdated) {
      const loop = options.spanGaps ? this._loop : this._fullLoop;
      _updateBezierControlPoints(this._points, options, chartArea, loop, indexAxis);
      this._pointsUpdated = true;
    }
  }
  set points(points) {
    this._points = points;
    delete this._segments;
    delete this._path;
    this._pointsUpdated = false;
  }
  get points() {
    return this._points;
  }
  get segments() {
    return this._segments || (this._segments = _computeSegments(this, this.options.segment));
  }
  first() {
    const segments = this.segments;
    const points = this.points;
    return segments.length && points[segments[0].start];
  }
  last() {
    const segments = this.segments;
    const points = this.points;
    const count = segments.length;
    return count && points[segments[count - 1].end];
  }
  interpolate(point, property) {
    const options = this.options;
    const value = point[property];
    const points = this.points;
    const segments = _boundSegments(this, {
      property,
      start: value,
      end: value
    });
    if (!segments.length) {
      return;
    }
    const result = [];
    const _interpolate = _getInterpolationMethod(options);
    let i, ilen;
    for (i = 0, ilen = segments.length; i < ilen; ++i) {
      const { start, end } = segments[i];
      const p1 = points[start];
      const p2 = points[end];
      if (p1 === p2) {
        result.push(p1);
        continue;
      }
      const t = Math.abs((value - p1[property]) / (p2[property] - p1[property]));
      const interpolated = _interpolate(p1, p2, t, options.stepped);
      interpolated[property] = point[property];
      result.push(interpolated);
    }
    return result.length === 1 ? result[0] : result;
  }
  pathSegment(ctx, segment, params) {
    const segmentMethod = _getSegmentMethod(this);
    return segmentMethod(ctx, this, segment, params);
  }
  path(ctx, start, count) {
    const segments = this.segments;
    const segmentMethod = _getSegmentMethod(this);
    let loop = this._loop;
    start = start || 0;
    count = count || this.points.length - start;
    for (const segment of segments) {
      loop &= segmentMethod(ctx, this, segment, {
        start,
        end: start + count - 1
      });
    }
    return !!loop;
  }
  draw(ctx, chartArea, start, count) {
    const options = this.options || {};
    const points = this.points || [];
    if (points.length && options.borderWidth) {
      ctx.save();
      draw(ctx, this, start, count);
      ctx.restore();
    }
    if (this.animated) {
      this._pointsUpdated = false;
      this._path = void 0;
    }
  }
};
function inRange$1(el, pos, axis, useFinalPosition) {
  const options = el.options;
  const { [axis]: value } = el.getProps([
    axis
  ], useFinalPosition);
  return Math.abs(pos - value) < options.radius + options.hitRadius;
}
var PointElement = class extends Element {
  static id = "point";
  parsed;
  skip;
  stop;
  /**
  * @type {any}
  */
  static defaults = {
    borderWidth: 1,
    hitRadius: 1,
    hoverBorderWidth: 1,
    hoverRadius: 4,
    pointStyle: "circle",
    radius: 3,
    rotation: 0
  };
  /**
  * @type {any}
  */
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  constructor(cfg) {
    super();
    this.options = void 0;
    this.parsed = void 0;
    this.skip = void 0;
    this.stop = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  inRange(mouseX, mouseY, useFinalPosition) {
    const options = this.options;
    const { x, y } = this.getProps([
      "x",
      "y"
    ], useFinalPosition);
    return Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2) < Math.pow(options.hitRadius + options.radius, 2);
  }
  inXRange(mouseX, useFinalPosition) {
    return inRange$1(this, mouseX, "x", useFinalPosition);
  }
  inYRange(mouseY, useFinalPosition) {
    return inRange$1(this, mouseY, "y", useFinalPosition);
  }
  getCenterPoint(useFinalPosition) {
    const { x, y } = this.getProps([
      "x",
      "y"
    ], useFinalPosition);
    return {
      x,
      y
    };
  }
  size(options) {
    options = options || this.options || {};
    let radius = options.radius || 0;
    radius = Math.max(radius, radius && options.hoverRadius || 0);
    const borderWidth = radius && options.borderWidth || 0;
    return (radius + borderWidth) * 2;
  }
  draw(ctx, area) {
    const options = this.options;
    if (this.skip || options.radius < 0.1 || !_isPointInArea(this, area, this.size(options) / 2)) {
      return;
    }
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth;
    ctx.fillStyle = options.backgroundColor;
    drawPoint(ctx, options, this.x, this.y);
  }
  getRange() {
    const options = this.options || {};
    return options.radius + options.hitRadius;
  }
};
function getBarBounds(bar, useFinalPosition) {
  const { x, y, base, width, height } = bar.getProps([
    "x",
    "y",
    "base",
    "width",
    "height"
  ], useFinalPosition);
  let left, right, top, bottom, half;
  if (bar.horizontal) {
    half = height / 2;
    left = Math.min(x, base);
    right = Math.max(x, base);
    top = y - half;
    bottom = y + half;
  } else {
    half = width / 2;
    left = x - half;
    right = x + half;
    top = Math.min(y, base);
    bottom = Math.max(y, base);
  }
  return {
    left,
    top,
    right,
    bottom
  };
}
function skipOrLimit(skip2, value, min, max) {
  return skip2 ? 0 : _limitValue(value, min, max);
}
function parseBorderWidth(bar, maxW, maxH) {
  const value = bar.options.borderWidth;
  const skip2 = bar.borderSkipped;
  const o = toTRBL(value);
  return {
    t: skipOrLimit(skip2.top, o.top, 0, maxH),
    r: skipOrLimit(skip2.right, o.right, 0, maxW),
    b: skipOrLimit(skip2.bottom, o.bottom, 0, maxH),
    l: skipOrLimit(skip2.left, o.left, 0, maxW)
  };
}
function parseBorderRadius(bar, maxW, maxH) {
  const { enableBorderRadius } = bar.getProps([
    "enableBorderRadius"
  ]);
  const value = bar.options.borderRadius;
  const o = toTRBLCorners(value);
  const maxR = Math.min(maxW, maxH);
  const skip2 = bar.borderSkipped;
  const enableBorder = enableBorderRadius || isObject(value);
  return {
    topLeft: skipOrLimit(!enableBorder || skip2.top || skip2.left, o.topLeft, 0, maxR),
    topRight: skipOrLimit(!enableBorder || skip2.top || skip2.right, o.topRight, 0, maxR),
    bottomLeft: skipOrLimit(!enableBorder || skip2.bottom || skip2.left, o.bottomLeft, 0, maxR),
    bottomRight: skipOrLimit(!enableBorder || skip2.bottom || skip2.right, o.bottomRight, 0, maxR)
  };
}
function boundingRects(bar) {
  const bounds = getBarBounds(bar);
  const width = bounds.right - bounds.left;
  const height = bounds.bottom - bounds.top;
  const border = parseBorderWidth(bar, width / 2, height / 2);
  const radius = parseBorderRadius(bar, width / 2, height / 2);
  return {
    outer: {
      x: bounds.left,
      y: bounds.top,
      w: width,
      h: height,
      radius
    },
    inner: {
      x: bounds.left + border.l,
      y: bounds.top + border.t,
      w: width - border.l - border.r,
      h: height - border.t - border.b,
      radius: {
        topLeft: Math.max(0, radius.topLeft - Math.max(border.t, border.l)),
        topRight: Math.max(0, radius.topRight - Math.max(border.t, border.r)),
        bottomLeft: Math.max(0, radius.bottomLeft - Math.max(border.b, border.l)),
        bottomRight: Math.max(0, radius.bottomRight - Math.max(border.b, border.r))
      }
    }
  };
}
function inRange(bar, x, y, useFinalPosition) {
  const skipX = x === null;
  const skipY = y === null;
  const skipBoth = skipX && skipY;
  const bounds = bar && !skipBoth && getBarBounds(bar, useFinalPosition);
  return bounds && (skipX || _isBetween(x, bounds.left, bounds.right)) && (skipY || _isBetween(y, bounds.top, bounds.bottom));
}
function hasRadius(radius) {
  return radius.topLeft || radius.topRight || radius.bottomLeft || radius.bottomRight;
}
function addNormalRectPath(ctx, rect) {
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
}
function inflateRect(rect, amount, refRect = {}) {
  const x = rect.x !== refRect.x ? -amount : 0;
  const y = rect.y !== refRect.y ? -amount : 0;
  const w = (rect.x + rect.w !== refRect.x + refRect.w ? amount : 0) - x;
  const h = (rect.y + rect.h !== refRect.y + refRect.h ? amount : 0) - y;
  return {
    x: rect.x + x,
    y: rect.y + y,
    w: rect.w + w,
    h: rect.h + h,
    radius: rect.radius
  };
}
var BarElement = class extends Element {
  static id = "bar";
  static defaults = {
    borderSkipped: "start",
    borderWidth: 0,
    borderRadius: 0,
    inflateAmount: "auto",
    pointStyle: void 0
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  constructor(cfg) {
    super();
    this.options = void 0;
    this.horizontal = void 0;
    this.base = void 0;
    this.width = void 0;
    this.height = void 0;
    this.inflateAmount = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  draw(ctx) {
    const { inflateAmount, options: { borderColor, backgroundColor } } = this;
    const { inner, outer } = boundingRects(this);
    const addRectPath = hasRadius(outer.radius) ? addRoundedRectPath : addNormalRectPath;
    ctx.save();
    if (outer.w !== inner.w || outer.h !== inner.h) {
      ctx.beginPath();
      addRectPath(ctx, inflateRect(outer, inflateAmount, inner));
      ctx.clip();
      addRectPath(ctx, inflateRect(inner, -inflateAmount, outer));
      ctx.fillStyle = borderColor;
      ctx.fill("evenodd");
    }
    ctx.beginPath();
    addRectPath(ctx, inflateRect(inner, inflateAmount));
    ctx.fillStyle = backgroundColor;
    ctx.fill();
    ctx.restore();
  }
  inRange(mouseX, mouseY, useFinalPosition) {
    return inRange(this, mouseX, mouseY, useFinalPosition);
  }
  inXRange(mouseX, useFinalPosition) {
    return inRange(this, mouseX, null, useFinalPosition);
  }
  inYRange(mouseY, useFinalPosition) {
    return inRange(this, null, mouseY, useFinalPosition);
  }
  getCenterPoint(useFinalPosition) {
    const { x, y, base, horizontal } = this.getProps([
      "x",
      "y",
      "base",
      "horizontal"
    ], useFinalPosition);
    return {
      x: horizontal ? (x + base) / 2 : x,
      y: horizontal ? y : (y + base) / 2
    };
  }
  getRange(axis) {
    return axis === "x" ? this.width / 2 : this.height / 2;
  }
};
var elements = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcElement,
  BarElement,
  LineElement,
  PointElement
});
var BORDER_COLORS = [
  "rgb(54, 162, 235)",
  "rgb(255, 99, 132)",
  "rgb(255, 159, 64)",
  "rgb(255, 205, 86)",
  "rgb(75, 192, 192)",
  "rgb(153, 102, 255)",
  "rgb(201, 203, 207)"
  // grey
];
var BACKGROUND_COLORS = /* @__PURE__ */ BORDER_COLORS.map((color2) => color2.replace("rgb(", "rgba(").replace(")", ", 0.5)"));
function getBorderColor(i) {
  return BORDER_COLORS[i % BORDER_COLORS.length];
}
function getBackgroundColor(i) {
  return BACKGROUND_COLORS[i % BACKGROUND_COLORS.length];
}
function colorizeDefaultDataset(dataset, i) {
  dataset.borderColor = getBorderColor(i);
  dataset.backgroundColor = getBackgroundColor(i);
  return ++i;
}
function colorizeDoughnutDataset(dataset, i) {
  dataset.backgroundColor = dataset.data.map(() => getBorderColor(i++));
  return i;
}
function colorizePolarAreaDataset(dataset, i) {
  dataset.backgroundColor = dataset.data.map(() => getBackgroundColor(i++));
  return i;
}
function getColorizer(chart) {
  let i = 0;
  return (dataset, datasetIndex) => {
    const controller = chart.getDatasetMeta(datasetIndex).controller;
    if (controller instanceof DoughnutController) {
      i = colorizeDoughnutDataset(dataset, i);
    } else if (controller instanceof PolarAreaController) {
      i = colorizePolarAreaDataset(dataset, i);
    } else if (controller) {
      i = colorizeDefaultDataset(dataset, i);
    }
  };
}
function containsColorsDefinitions(descriptors2) {
  let k;
  for (k in descriptors2) {
    if (descriptors2[k].borderColor || descriptors2[k].backgroundColor) {
      return true;
    }
  }
  return false;
}
function containsColorsDefinition(descriptor) {
  return descriptor && (descriptor.borderColor || descriptor.backgroundColor);
}
function containsDefaultColorsDefenitions() {
  return defaults.borderColor !== "rgba(0,0,0,0.1)" || defaults.backgroundColor !== "rgba(0,0,0,0.1)";
}
var plugin_colors = {
  id: "colors",
  defaults: {
    enabled: true,
    forceOverride: false
  },
  beforeLayout(chart, _args, options) {
    if (!options.enabled) {
      return;
    }
    const { data: { datasets }, options: chartOptions } = chart.config;
    const { elements: elements2 } = chartOptions;
    const containsColorDefenition = containsColorsDefinitions(datasets) || containsColorsDefinition(chartOptions) || elements2 && containsColorsDefinitions(elements2) || containsDefaultColorsDefenitions();
    if (!options.forceOverride && containsColorDefenition) {
      return;
    }
    const colorizer = getColorizer(chart);
    datasets.forEach(colorizer);
  }
};
function lttbDecimation(data, start, count, availableWidth, options) {
  const samples = options.samples || availableWidth;
  if (samples >= count) {
    return data.slice(start, start + count);
  }
  const decimated = [];
  const bucketWidth = (count - 2) / (samples - 2);
  let sampledIndex = 0;
  const endIndex = start + count - 1;
  let a = start;
  let i, maxAreaPoint, maxArea, area, nextA;
  decimated[sampledIndex++] = data[a];
  for (i = 0; i < samples - 2; i++) {
    let avgX = 0;
    let avgY = 0;
    let j;
    const avgRangeStart = Math.floor((i + 1) * bucketWidth) + 1 + start;
    const avgRangeEnd = Math.min(Math.floor((i + 2) * bucketWidth) + 1, count) + start;
    const avgRangeLength = avgRangeEnd - avgRangeStart;
    for (j = avgRangeStart; j < avgRangeEnd; j++) {
      avgX += data[j].x;
      avgY += data[j].y;
    }
    avgX /= avgRangeLength;
    avgY /= avgRangeLength;
    const rangeOffs = Math.floor(i * bucketWidth) + 1 + start;
    const rangeTo = Math.min(Math.floor((i + 1) * bucketWidth) + 1, count) + start;
    const { x: pointAx, y: pointAy } = data[a];
    maxArea = area = -1;
    for (j = rangeOffs; j < rangeTo; j++) {
      area = 0.5 * Math.abs((pointAx - avgX) * (data[j].y - pointAy) - (pointAx - data[j].x) * (avgY - pointAy));
      if (area > maxArea) {
        maxArea = area;
        maxAreaPoint = data[j];
        nextA = j;
      }
    }
    decimated[sampledIndex++] = maxAreaPoint;
    a = nextA;
  }
  decimated[sampledIndex++] = data[endIndex];
  return decimated;
}
function minMaxDecimation(data, start, count, availableWidth) {
  let avgX = 0;
  let countX = 0;
  let i, point, x, y, prevX, minIndex, maxIndex, startIndex, minY, maxY;
  const decimated = [];
  const endIndex = start + count - 1;
  const xMin = data[start].x;
  const xMax = data[endIndex].x;
  const dx = xMax - xMin;
  for (i = start; i < start + count; ++i) {
    point = data[i];
    x = (point.x - xMin) / dx * availableWidth;
    y = point.y;
    const truncX = x | 0;
    if (truncX === prevX) {
      if (y < minY) {
        minY = y;
        minIndex = i;
      } else if (y > maxY) {
        maxY = y;
        maxIndex = i;
      }
      avgX = (countX * avgX + point.x) / ++countX;
    } else {
      const lastIndex = i - 1;
      if (!isNullOrUndef(minIndex) && !isNullOrUndef(maxIndex)) {
        const intermediateIndex1 = Math.min(minIndex, maxIndex);
        const intermediateIndex2 = Math.max(minIndex, maxIndex);
        if (intermediateIndex1 !== startIndex && intermediateIndex1 !== lastIndex) {
          decimated.push(__spreadProps(__spreadValues({}, data[intermediateIndex1]), {
            x: avgX
          }));
        }
        if (intermediateIndex2 !== startIndex && intermediateIndex2 !== lastIndex) {
          decimated.push(__spreadProps(__spreadValues({}, data[intermediateIndex2]), {
            x: avgX
          }));
        }
      }
      if (i > 0 && lastIndex !== startIndex) {
        decimated.push(data[lastIndex]);
      }
      decimated.push(point);
      prevX = truncX;
      countX = 0;
      minY = maxY = y;
      minIndex = maxIndex = startIndex = i;
    }
  }
  return decimated;
}
function cleanDecimatedDataset(dataset) {
  if (dataset._decimated) {
    const data = dataset._data;
    delete dataset._decimated;
    delete dataset._data;
    Object.defineProperty(dataset, "data", {
      configurable: true,
      enumerable: true,
      writable: true,
      value: data
    });
  }
}
function cleanDecimatedData(chart) {
  chart.data.datasets.forEach((dataset) => {
    cleanDecimatedDataset(dataset);
  });
}
function getStartAndCountOfVisiblePointsSimplified(meta, points) {
  const pointCount = points.length;
  let start = 0;
  let count;
  const { iScale } = meta;
  const { min, max, minDefined, maxDefined } = iScale.getUserBounds();
  if (minDefined) {
    start = _limitValue(_lookupByKey(points, iScale.axis, min).lo, 0, pointCount - 1);
  }
  if (maxDefined) {
    count = _limitValue(_lookupByKey(points, iScale.axis, max).hi + 1, start, pointCount) - start;
  } else {
    count = pointCount - start;
  }
  return {
    start,
    count
  };
}
var plugin_decimation = {
  id: "decimation",
  defaults: {
    algorithm: "min-max",
    enabled: false
  },
  beforeElementsUpdate: (chart, args, options) => {
    if (!options.enabled) {
      cleanDecimatedData(chart);
      return;
    }
    const availableWidth = chart.width;
    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const { _data, indexAxis } = dataset;
      const meta = chart.getDatasetMeta(datasetIndex);
      const data = _data || dataset.data;
      if (resolve([
        indexAxis,
        chart.options.indexAxis
      ]) === "y") {
        return;
      }
      if (!meta.controller.supportsDecimation) {
        return;
      }
      const xAxis = chart.scales[meta.xAxisID];
      if (xAxis.type !== "linear" && xAxis.type !== "time") {
        return;
      }
      if (chart.options.parsing) {
        return;
      }
      let { start, count } = getStartAndCountOfVisiblePointsSimplified(meta, data);
      const threshold = options.threshold || 4 * availableWidth;
      if (count <= threshold) {
        cleanDecimatedDataset(dataset);
        return;
      }
      if (isNullOrUndef(_data)) {
        dataset._data = data;
        delete dataset.data;
        Object.defineProperty(dataset, "data", {
          configurable: true,
          enumerable: true,
          get: function() {
            return this._decimated;
          },
          set: function(d) {
            this._data = d;
          }
        });
      }
      let decimated;
      switch (options.algorithm) {
        case "lttb":
          decimated = lttbDecimation(data, start, count, availableWidth, options);
          break;
        case "min-max":
          decimated = minMaxDecimation(data, start, count, availableWidth);
          break;
        default:
          throw new Error(`Unsupported decimation algorithm '${options.algorithm}'`);
      }
      dataset._decimated = decimated;
    });
  },
  destroy(chart) {
    cleanDecimatedData(chart);
  }
};
function _segments(line, target, property) {
  const segments = line.segments;
  const points = line.points;
  const tpoints = target.points;
  const parts = [];
  for (const segment of segments) {
    let { start, end } = segment;
    end = _findSegmentEnd(start, end, points);
    const bounds = _getBounds(property, points[start], points[end], segment.loop);
    if (!target.segments) {
      parts.push({
        source: segment,
        target: bounds,
        start: points[start],
        end: points[end]
      });
      continue;
    }
    const targetSegments = _boundSegments(target, bounds);
    for (const tgt of targetSegments) {
      const subBounds = _getBounds(property, tpoints[tgt.start], tpoints[tgt.end], tgt.loop);
      const fillSources = _boundSegment(segment, points, subBounds);
      for (const fillSource of fillSources) {
        parts.push({
          source: fillSource,
          target: tgt,
          start: {
            [property]: _getEdge(bounds, subBounds, "start", Math.max)
          },
          end: {
            [property]: _getEdge(bounds, subBounds, "end", Math.min)
          }
        });
      }
    }
  }
  return parts;
}
function _getBounds(property, first, last, loop) {
  if (loop) {
    return;
  }
  let start = first[property];
  let end = last[property];
  if (property === "angle") {
    start = _normalizeAngle(start);
    end = _normalizeAngle(end);
  }
  return {
    property,
    start,
    end
  };
}
function _pointsFromSegments(boundary, line) {
  const { x = null, y = null } = boundary || {};
  const linePoints = line.points;
  const points = [];
  line.segments.forEach(({ start, end }) => {
    end = _findSegmentEnd(start, end, linePoints);
    const first = linePoints[start];
    const last = linePoints[end];
    if (y !== null) {
      points.push({
        x: first.x,
        y
      });
      points.push({
        x: last.x,
        y
      });
    } else if (x !== null) {
      points.push({
        x,
        y: first.y
      });
      points.push({
        x,
        y: last.y
      });
    }
  });
  return points;
}
function _findSegmentEnd(start, end, points) {
  for (; end > start; end--) {
    const point = points[end];
    if (!isNaN(point.x) && !isNaN(point.y)) {
      break;
    }
  }
  return end;
}
function _getEdge(a, b, prop, fn) {
  if (a && b) {
    return fn(a[prop], b[prop]);
  }
  return a ? a[prop] : b ? b[prop] : 0;
}
function _createBoundaryLine(boundary, line) {
  let points = [];
  let _loop = false;
  if (isArray(boundary)) {
    _loop = true;
    points = boundary;
  } else {
    points = _pointsFromSegments(boundary, line);
  }
  return points.length ? new LineElement({
    points,
    options: {
      tension: 0
    },
    _loop,
    _fullLoop: _loop
  }) : null;
}
function _shouldApplyFill(source) {
  return source && source.fill !== false;
}
function _resolveTarget(sources, index2, propagate) {
  const source = sources[index2];
  let fill2 = source.fill;
  const visited = [
    index2
  ];
  let target;
  if (!propagate) {
    return fill2;
  }
  while (fill2 !== false && visited.indexOf(fill2) === -1) {
    if (!isNumberFinite(fill2)) {
      return fill2;
    }
    target = sources[fill2];
    if (!target) {
      return false;
    }
    if (target.visible) {
      return fill2;
    }
    visited.push(fill2);
    fill2 = target.fill;
  }
  return false;
}
function _decodeFill(line, index2, count) {
  const fill2 = parseFillOption(line);
  if (isObject(fill2)) {
    return isNaN(fill2.value) ? false : fill2;
  }
  let target = parseFloat(fill2);
  if (isNumberFinite(target) && Math.floor(target) === target) {
    return decodeTargetIndex(fill2[0], index2, target, count);
  }
  return [
    "origin",
    "start",
    "end",
    "stack",
    "shape"
  ].indexOf(fill2) >= 0 && fill2;
}
function decodeTargetIndex(firstCh, index2, target, count) {
  if (firstCh === "-" || firstCh === "+") {
    target = index2 + target;
  }
  if (target === index2 || target < 0 || target >= count) {
    return false;
  }
  return target;
}
function _getTargetPixel(fill2, scale) {
  let pixel = null;
  if (fill2 === "start") {
    pixel = scale.bottom;
  } else if (fill2 === "end") {
    pixel = scale.top;
  } else if (isObject(fill2)) {
    pixel = scale.getPixelForValue(fill2.value);
  } else if (scale.getBasePixel) {
    pixel = scale.getBasePixel();
  }
  return pixel;
}
function _getTargetValue(fill2, scale, startValue) {
  let value;
  if (fill2 === "start") {
    value = startValue;
  } else if (fill2 === "end") {
    value = scale.options.reverse ? scale.min : scale.max;
  } else if (isObject(fill2)) {
    value = fill2.value;
  } else {
    value = scale.getBaseValue();
  }
  return value;
}
function parseFillOption(line) {
  const options = line.options;
  const fillOption = options.fill;
  let fill2 = valueOrDefault(fillOption && fillOption.target, fillOption);
  if (fill2 === void 0) {
    fill2 = !!options.backgroundColor;
  }
  if (fill2 === false || fill2 === null) {
    return false;
  }
  if (fill2 === true) {
    return "origin";
  }
  return fill2;
}
function _buildStackLine(source) {
  const { scale, index: index2, line } = source;
  const points = [];
  const segments = line.segments;
  const sourcePoints = line.points;
  const linesBelow = getLinesBelow(scale, index2);
  linesBelow.push(_createBoundaryLine({
    x: null,
    y: scale.bottom
  }, line));
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    for (let j = segment.start; j <= segment.end; j++) {
      addPointsBelow(points, sourcePoints[j], linesBelow);
    }
  }
  return new LineElement({
    points,
    options: {}
  });
}
function getLinesBelow(scale, index2) {
  const below = [];
  const metas = scale.getMatchingVisibleMetas("line");
  for (let i = 0; i < metas.length; i++) {
    const meta = metas[i];
    if (meta.index === index2) {
      break;
    }
    if (!meta.hidden) {
      below.unshift(meta.dataset);
    }
  }
  return below;
}
function addPointsBelow(points, sourcePoint, linesBelow) {
  const postponed = [];
  for (let j = 0; j < linesBelow.length; j++) {
    const line = linesBelow[j];
    const { first, last, point } = findPoint(line, sourcePoint, "x");
    if (!point || first && last) {
      continue;
    }
    if (first) {
      postponed.unshift(point);
    } else {
      points.push(point);
      if (!last) {
        break;
      }
    }
  }
  points.push(...postponed);
}
function findPoint(line, sourcePoint, property) {
  const point = line.interpolate(sourcePoint, property);
  if (!point) {
    return {};
  }
  const pointValue = point[property];
  const segments = line.segments;
  const linePoints = line.points;
  let first = false;
  let last = false;
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    const firstValue = linePoints[segment.start][property];
    const lastValue = linePoints[segment.end][property];
    if (_isBetween(pointValue, firstValue, lastValue)) {
      first = pointValue === firstValue;
      last = pointValue === lastValue;
      break;
    }
  }
  return {
    first,
    last,
    point
  };
}
var simpleArc = class {
  constructor(opts) {
    this.x = opts.x;
    this.y = opts.y;
    this.radius = opts.radius;
  }
  pathSegment(ctx, bounds, opts) {
    const { x, y, radius } = this;
    bounds = bounds || {
      start: 0,
      end: TAU
    };
    ctx.arc(x, y, radius, bounds.end, bounds.start, true);
    return !opts.bounds;
  }
  interpolate(point) {
    const { x, y, radius } = this;
    const angle = point.angle;
    return {
      x: x + Math.cos(angle) * radius,
      y: y + Math.sin(angle) * radius,
      angle
    };
  }
};
function _getTarget(source) {
  const { chart, fill: fill2, line } = source;
  if (isNumberFinite(fill2)) {
    return getLineByIndex(chart, fill2);
  }
  if (fill2 === "stack") {
    return _buildStackLine(source);
  }
  if (fill2 === "shape") {
    return true;
  }
  const boundary = computeBoundary(source);
  if (boundary instanceof simpleArc) {
    return boundary;
  }
  return _createBoundaryLine(boundary, line);
}
function getLineByIndex(chart, index2) {
  const meta = chart.getDatasetMeta(index2);
  const visible = meta && chart.isDatasetVisible(index2);
  return visible ? meta.dataset : null;
}
function computeBoundary(source) {
  const scale = source.scale || {};
  if (scale.getPointPositionForValue) {
    return computeCircularBoundary(source);
  }
  return computeLinearBoundary(source);
}
function computeLinearBoundary(source) {
  const { scale = {}, fill: fill2 } = source;
  const pixel = _getTargetPixel(fill2, scale);
  if (isNumberFinite(pixel)) {
    const horizontal = scale.isHorizontal();
    return {
      x: horizontal ? pixel : null,
      y: horizontal ? null : pixel
    };
  }
  return null;
}
function computeCircularBoundary(source) {
  const { scale, fill: fill2 } = source;
  const options = scale.options;
  const length = scale.getLabels().length;
  const start = options.reverse ? scale.max : scale.min;
  const value = _getTargetValue(fill2, scale, start);
  const target = [];
  if (options.grid.circular) {
    const center = scale.getPointPositionForValue(0, start);
    return new simpleArc({
      x: center.x,
      y: center.y,
      radius: scale.getDistanceFromCenterForValue(value)
    });
  }
  for (let i = 0; i < length; ++i) {
    target.push(scale.getPointPositionForValue(i, value));
  }
  return target;
}
function _drawfill(ctx, source, area) {
  const target = _getTarget(source);
  const { chart, index: index2, line, scale, axis } = source;
  const lineOpts = line.options;
  const fillOption = lineOpts.fill;
  const color2 = lineOpts.backgroundColor;
  const { above = color2, below = color2 } = fillOption || {};
  const meta = chart.getDatasetMeta(index2);
  const clip = getDatasetClipArea(chart, meta);
  if (target && line.points.length) {
    clipArea(ctx, clipToIndexBounds(area, meta.iScale));
    doFill(ctx, {
      line,
      target,
      above,
      below,
      area,
      scale,
      axis,
      clip
    });
    unclipArea(ctx);
  }
}
function clipToIndexBounds(area, iScale) {
  if (!iScale || iScale.getPointPositionForValue) {
    return area;
  }
  const p1 = iScale.getPixelForValue(iScale.min);
  const p2 = iScale.getPixelForValue(iScale.max);
  const lo = Math.min(p1, p2);
  const hi = Math.max(p1, p2);
  return iScale.isHorizontal() ? __spreadProps(__spreadValues({}, area), {
    left: Math.max(area.left, lo),
    right: Math.min(area.right, hi)
  }) : __spreadProps(__spreadValues({}, area), {
    top: Math.max(area.top, lo),
    bottom: Math.min(area.bottom, hi)
  });
}
function doFill(ctx, cfg) {
  const { line, target, above, below, area, scale, clip } = cfg;
  const property = line._loop ? "angle" : cfg.axis;
  ctx.save();
  let fillColor = below;
  if (below !== above) {
    if (property === "x") {
      clipVertical(ctx, target, area.top);
      fill(ctx, {
        line,
        target,
        color: above,
        scale,
        property,
        clip
      });
      ctx.restore();
      ctx.save();
      clipVertical(ctx, target, area.bottom);
    } else if (property === "y") {
      clipHorizontal(ctx, target, area.left);
      fill(ctx, {
        line,
        target,
        color: below,
        scale,
        property,
        clip
      });
      ctx.restore();
      ctx.save();
      clipHorizontal(ctx, target, area.right);
      fillColor = above;
    }
  }
  fill(ctx, {
    line,
    target,
    color: fillColor,
    scale,
    property,
    clip
  });
  ctx.restore();
}
function clipVertical(ctx, target, clipY) {
  const { segments, points } = target;
  let first = true;
  let lineLoop = false;
  ctx.beginPath();
  for (const segment of segments) {
    const { start, end } = segment;
    const firstPoint = points[start];
    const lastPoint = points[_findSegmentEnd(start, end, points)];
    if (first) {
      ctx.moveTo(firstPoint.x, firstPoint.y);
      first = false;
    } else {
      ctx.lineTo(firstPoint.x, clipY);
      ctx.lineTo(firstPoint.x, firstPoint.y);
    }
    lineLoop = !!target.pathSegment(ctx, segment, {
      move: lineLoop
    });
    if (lineLoop) {
      ctx.closePath();
    } else {
      ctx.lineTo(lastPoint.x, clipY);
    }
  }
  ctx.lineTo(target.first().x, clipY);
  ctx.closePath();
  ctx.clip();
}
function clipHorizontal(ctx, target, clipX) {
  const { segments, points } = target;
  let first = true;
  let lineLoop = false;
  ctx.beginPath();
  for (const segment of segments) {
    const { start, end } = segment;
    const firstPoint = points[start];
    const lastPoint = points[_findSegmentEnd(start, end, points)];
    if (first) {
      ctx.moveTo(firstPoint.x, firstPoint.y);
      first = false;
    } else {
      ctx.lineTo(clipX, firstPoint.y);
      ctx.lineTo(firstPoint.x, firstPoint.y);
    }
    lineLoop = !!target.pathSegment(ctx, segment, {
      move: lineLoop
    });
    if (lineLoop) {
      ctx.closePath();
    } else {
      ctx.lineTo(clipX, lastPoint.y);
    }
  }
  ctx.lineTo(clipX, target.first().y);
  ctx.closePath();
  ctx.clip();
}
function fill(ctx, cfg) {
  const { line, target, property, color: color2, scale, clip } = cfg;
  const segments = _segments(line, target, property);
  for (const { source: src, target: tgt, start, end } of segments) {
    const { style: { backgroundColor = color2 } = {} } = src;
    const notShape = target !== true;
    ctx.save();
    ctx.fillStyle = backgroundColor;
    clipBounds(ctx, scale, clip, notShape && _getBounds(property, start, end));
    ctx.beginPath();
    const lineLoop = !!line.pathSegment(ctx, src);
    let loop;
    if (notShape) {
      if (lineLoop) {
        ctx.closePath();
      } else {
        interpolatedLineTo(ctx, target, end, property);
      }
      const targetLoop = !!target.pathSegment(ctx, tgt, {
        move: lineLoop,
        reverse: true
      });
      loop = lineLoop && targetLoop;
      if (!loop) {
        interpolatedLineTo(ctx, target, start, property);
      }
    }
    ctx.closePath();
    ctx.fill(loop ? "evenodd" : "nonzero");
    ctx.restore();
  }
}
function clipBounds(ctx, scale, clip, bounds) {
  const chartArea = scale.chart.chartArea;
  const { property, start, end } = bounds || {};
  if (property === "x" || property === "y") {
    let left, top, right, bottom;
    if (property === "x") {
      left = start;
      top = chartArea.top;
      right = end;
      bottom = chartArea.bottom;
    } else {
      left = chartArea.left;
      top = start;
      right = chartArea.right;
      bottom = end;
    }
    ctx.beginPath();
    if (clip) {
      left = Math.max(left, clip.left);
      right = Math.min(right, clip.right);
      top = Math.max(top, clip.top);
      bottom = Math.min(bottom, clip.bottom);
    }
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
  }
}
function interpolatedLineTo(ctx, target, point, property) {
  const interpolatedPoint = target.interpolate(point, property);
  if (interpolatedPoint) {
    ctx.lineTo(interpolatedPoint.x, interpolatedPoint.y);
  }
}
var index = {
  id: "filler",
  afterDatasetsUpdate(chart, _args, options) {
    const count = (chart.data.datasets || []).length;
    const sources = [];
    let meta, i, line, source;
    for (i = 0; i < count; ++i) {
      meta = chart.getDatasetMeta(i);
      line = meta.dataset;
      source = null;
      if (line && line.options && line instanceof LineElement) {
        source = {
          visible: chart.isDatasetVisible(i),
          index: i,
          fill: _decodeFill(line, i, count),
          chart,
          axis: meta.controller.options.indexAxis,
          scale: meta.vScale,
          line
        };
      }
      meta.$filler = source;
      sources.push(source);
    }
    for (i = 0; i < count; ++i) {
      source = sources[i];
      if (!source || source.fill === false) {
        continue;
      }
      source.fill = _resolveTarget(sources, i, options.propagate);
    }
  },
  beforeDraw(chart, _args, options) {
    const draw2 = options.drawTime === "beforeDraw";
    const metasets = chart.getSortedVisibleDatasetMetas();
    const area = chart.chartArea;
    for (let i = metasets.length - 1; i >= 0; --i) {
      const source = metasets[i].$filler;
      if (!source) {
        continue;
      }
      source.line.updateControlPoints(area, source.axis);
      if (draw2 && source.fill) {
        _drawfill(chart.ctx, source, area);
      }
    }
  },
  beforeDatasetsDraw(chart, _args, options) {
    if (options.drawTime !== "beforeDatasetsDraw") {
      return;
    }
    const metasets = chart.getSortedVisibleDatasetMetas();
    for (let i = metasets.length - 1; i >= 0; --i) {
      const source = metasets[i].$filler;
      if (_shouldApplyFill(source)) {
        _drawfill(chart.ctx, source, chart.chartArea);
      }
    }
  },
  beforeDatasetDraw(chart, args, options) {
    const source = args.meta.$filler;
    if (!_shouldApplyFill(source) || options.drawTime !== "beforeDatasetDraw") {
      return;
    }
    _drawfill(chart.ctx, source, chart.chartArea);
  },
  defaults: {
    propagate: true,
    drawTime: "beforeDatasetDraw"
  }
};
var getBoxSize = (labelOpts, fontSize) => {
  let { boxHeight = fontSize, boxWidth = fontSize } = labelOpts;
  if (labelOpts.usePointStyle) {
    boxHeight = Math.min(boxHeight, fontSize);
    boxWidth = labelOpts.pointStyleWidth || Math.min(boxWidth, fontSize);
  }
  return {
    boxWidth,
    boxHeight,
    itemHeight: Math.max(fontSize, boxHeight)
  };
};
var itemsEqual = (a, b) => a !== null && b !== null && a.datasetIndex === b.datasetIndex && a.index === b.index;
var Legend = class extends Element {
  constructor(config) {
    super();
    this._added = false;
    this.legendHitBoxes = [];
    this._hoveredItem = null;
    this.doughnutMode = false;
    this.chart = config.chart;
    this.options = config.options;
    this.ctx = config.ctx;
    this.legendItems = void 0;
    this.columnSizes = void 0;
    this.lineWidths = void 0;
    this.maxHeight = void 0;
    this.maxWidth = void 0;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.height = void 0;
    this.width = void 0;
    this._margins = void 0;
    this.position = void 0;
    this.weight = void 0;
    this.fullSize = void 0;
  }
  update(maxWidth, maxHeight, margins) {
    this.maxWidth = maxWidth;
    this.maxHeight = maxHeight;
    this._margins = margins;
    this.setDimensions();
    this.buildLabels();
    this.fit();
  }
  setDimensions() {
    if (this.isHorizontal()) {
      this.width = this.maxWidth;
      this.left = this._margins.left;
      this.right = this.width;
    } else {
      this.height = this.maxHeight;
      this.top = this._margins.top;
      this.bottom = this.height;
    }
  }
  buildLabels() {
    const labelOpts = this.options.labels || {};
    let legendItems = callback(labelOpts.generateLabels, [
      this.chart
    ], this) || [];
    if (labelOpts.filter) {
      legendItems = legendItems.filter((item) => labelOpts.filter(item, this.chart.data));
    }
    if (labelOpts.sort) {
      legendItems = legendItems.sort((a, b) => labelOpts.sort(a, b, this.chart.data));
    }
    if (this.options.reverse) {
      legendItems.reverse();
    }
    this.legendItems = legendItems;
  }
  fit() {
    const { options, ctx } = this;
    if (!options.display) {
      this.width = this.height = 0;
      return;
    }
    const labelOpts = options.labels;
    const labelFont = toFont(labelOpts.font);
    const fontSize = labelFont.size;
    const titleHeight = this._computeTitleHeight();
    const { boxWidth, itemHeight } = getBoxSize(labelOpts, fontSize);
    let width, height;
    ctx.font = labelFont.string;
    if (this.isHorizontal()) {
      width = this.maxWidth;
      height = this._fitRows(titleHeight, fontSize, boxWidth, itemHeight) + 10;
    } else {
      height = this.maxHeight;
      width = this._fitCols(titleHeight, labelFont, boxWidth, itemHeight) + 10;
    }
    this.width = Math.min(width, options.maxWidth || this.maxWidth);
    this.height = Math.min(height, options.maxHeight || this.maxHeight);
  }
  _fitRows(titleHeight, fontSize, boxWidth, itemHeight) {
    const { ctx, maxWidth, options: { labels: { padding } } } = this;
    const hitboxes = this.legendHitBoxes = [];
    const lineWidths = this.lineWidths = [
      0
    ];
    const lineHeight = itemHeight + padding;
    let totalHeight = titleHeight;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    let row = -1;
    let top = -lineHeight;
    this.legendItems.forEach((legendItem, i) => {
      const itemWidth = boxWidth + fontSize / 2 + ctx.measureText(legendItem.text).width;
      if (i === 0 || lineWidths[lineWidths.length - 1] + itemWidth + 2 * padding > maxWidth) {
        totalHeight += lineHeight;
        lineWidths[lineWidths.length - (i > 0 ? 0 : 1)] = 0;
        top += lineHeight;
        row++;
      }
      hitboxes[i] = {
        left: 0,
        top,
        row,
        width: itemWidth,
        height: itemHeight
      };
      lineWidths[lineWidths.length - 1] += itemWidth + padding;
    });
    return totalHeight;
  }
  _fitCols(titleHeight, labelFont, boxWidth, _itemHeight) {
    const { ctx, maxHeight, options: { labels: { padding } } } = this;
    const hitboxes = this.legendHitBoxes = [];
    const columnSizes = this.columnSizes = [];
    const heightLimit = maxHeight - titleHeight;
    let totalWidth = padding;
    let currentColWidth = 0;
    let currentColHeight = 0;
    let left = 0;
    let col = 0;
    this.legendItems.forEach((legendItem, i) => {
      const { itemWidth, itemHeight } = calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight);
      if (i > 0 && currentColHeight + itemHeight + 2 * padding > heightLimit) {
        totalWidth += currentColWidth + padding;
        columnSizes.push({
          width: currentColWidth,
          height: currentColHeight
        });
        left += currentColWidth + padding;
        col++;
        currentColWidth = currentColHeight = 0;
      }
      hitboxes[i] = {
        left,
        top: currentColHeight,
        col,
        width: itemWidth,
        height: itemHeight
      };
      currentColWidth = Math.max(currentColWidth, itemWidth);
      currentColHeight += itemHeight + padding;
    });
    totalWidth += currentColWidth;
    columnSizes.push({
      width: currentColWidth,
      height: currentColHeight
    });
    return totalWidth;
  }
  adjustHitBoxes() {
    if (!this.options.display) {
      return;
    }
    const titleHeight = this._computeTitleHeight();
    const { legendHitBoxes: hitboxes, options: { align, labels: { padding }, rtl } } = this;
    const rtlHelper = getRtlAdapter(rtl, this.left, this.width);
    if (this.isHorizontal()) {
      let row = 0;
      let left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
      for (const hitbox of hitboxes) {
        if (row !== hitbox.row) {
          row = hitbox.row;
          left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
        }
        hitbox.top += this.top + titleHeight + padding;
        hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(left), hitbox.width);
        left += hitbox.width + padding;
      }
    } else {
      let col = 0;
      let top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
      for (const hitbox of hitboxes) {
        if (hitbox.col !== col) {
          col = hitbox.col;
          top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
        }
        hitbox.top = top;
        hitbox.left += this.left + padding;
        hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(hitbox.left), hitbox.width);
        top += hitbox.height + padding;
      }
    }
  }
  isHorizontal() {
    return this.options.position === "top" || this.options.position === "bottom";
  }
  draw() {
    if (this.options.display) {
      const ctx = this.ctx;
      clipArea(ctx, this);
      this._draw();
      unclipArea(ctx);
    }
  }
  _draw() {
    const { options: opts, columnSizes, lineWidths, ctx } = this;
    const { align, labels: labelOpts } = opts;
    const defaultColor = defaults.color;
    const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
    const labelFont = toFont(labelOpts.font);
    const { padding } = labelOpts;
    const fontSize = labelFont.size;
    const halfFontSize = fontSize / 2;
    let cursor;
    this.drawTitle();
    ctx.textAlign = rtlHelper.textAlign("left");
    ctx.textBaseline = "middle";
    ctx.lineWidth = 0.5;
    ctx.font = labelFont.string;
    const { boxWidth, boxHeight, itemHeight } = getBoxSize(labelOpts, fontSize);
    const drawLegendBox = function(x, y, legendItem) {
      if (isNaN(boxWidth) || boxWidth <= 0 || isNaN(boxHeight) || boxHeight < 0) {
        return;
      }
      ctx.save();
      const lineWidth = valueOrDefault(legendItem.lineWidth, 1);
      ctx.fillStyle = valueOrDefault(legendItem.fillStyle, defaultColor);
      ctx.lineCap = valueOrDefault(legendItem.lineCap, "butt");
      ctx.lineDashOffset = valueOrDefault(legendItem.lineDashOffset, 0);
      ctx.lineJoin = valueOrDefault(legendItem.lineJoin, "miter");
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = valueOrDefault(legendItem.strokeStyle, defaultColor);
      ctx.setLineDash(valueOrDefault(legendItem.lineDash, []));
      if (labelOpts.usePointStyle) {
        const drawOptions = {
          radius: boxHeight * Math.SQRT2 / 2,
          pointStyle: legendItem.pointStyle,
          rotation: legendItem.rotation,
          borderWidth: lineWidth
        };
        const centerX = rtlHelper.xPlus(x, boxWidth / 2);
        const centerY = y + halfFontSize;
        drawPointLegend(ctx, drawOptions, centerX, centerY, labelOpts.pointStyleWidth && boxWidth);
      } else {
        const yBoxTop = y + Math.max((fontSize - boxHeight) / 2, 0);
        const xBoxLeft = rtlHelper.leftForLtr(x, boxWidth);
        const borderRadius = toTRBLCorners(legendItem.borderRadius);
        ctx.beginPath();
        if (Object.values(borderRadius).some((v) => v !== 0)) {
          addRoundedRectPath(ctx, {
            x: xBoxLeft,
            y: yBoxTop,
            w: boxWidth,
            h: boxHeight,
            radius: borderRadius
          });
        } else {
          ctx.rect(xBoxLeft, yBoxTop, boxWidth, boxHeight);
        }
        ctx.fill();
        if (lineWidth !== 0) {
          ctx.stroke();
        }
      }
      ctx.restore();
    };
    const fillText = function(x, y, legendItem) {
      renderText(ctx, legendItem.text, x, y + itemHeight / 2, labelFont, {
        strikethrough: legendItem.hidden,
        textAlign: rtlHelper.textAlign(legendItem.textAlign)
      });
    };
    const isHorizontal = this.isHorizontal();
    const titleHeight = this._computeTitleHeight();
    if (isHorizontal) {
      cursor = {
        x: _alignStartEnd(align, this.left + padding, this.right - lineWidths[0]),
        y: this.top + padding + titleHeight,
        line: 0
      };
    } else {
      cursor = {
        x: this.left + padding,
        y: _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[0].height),
        line: 0
      };
    }
    overrideTextDirection(this.ctx, opts.textDirection);
    const lineHeight = itemHeight + padding;
    this.legendItems.forEach((legendItem, i) => {
      ctx.strokeStyle = legendItem.fontColor;
      ctx.fillStyle = legendItem.fontColor;
      const textWidth = ctx.measureText(legendItem.text).width;
      const textAlign = rtlHelper.textAlign(legendItem.textAlign || (legendItem.textAlign = labelOpts.textAlign));
      const width = boxWidth + halfFontSize + textWidth;
      let x = cursor.x;
      let y = cursor.y;
      rtlHelper.setWidth(this.width);
      if (isHorizontal) {
        if (i > 0 && x + width + padding > this.right) {
          y = cursor.y += lineHeight;
          cursor.line++;
          x = cursor.x = _alignStartEnd(align, this.left + padding, this.right - lineWidths[cursor.line]);
        }
      } else if (i > 0 && y + lineHeight > this.bottom) {
        x = cursor.x = x + columnSizes[cursor.line].width + padding;
        cursor.line++;
        y = cursor.y = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[cursor.line].height);
      }
      const realX = rtlHelper.x(x);
      drawLegendBox(realX, y, legendItem);
      x = _textX(textAlign, x + boxWidth + halfFontSize, isHorizontal ? x + width : this.right, opts.rtl);
      fillText(rtlHelper.x(x), y, legendItem);
      if (isHorizontal) {
        cursor.x += width + padding;
      } else if (typeof legendItem.text !== "string") {
        const fontLineHeight = labelFont.lineHeight;
        cursor.y += calculateLegendItemHeight(legendItem, fontLineHeight) + padding;
      } else {
        cursor.y += lineHeight;
      }
    });
    restoreTextDirection(this.ctx, opts.textDirection);
  }
  drawTitle() {
    const opts = this.options;
    const titleOpts = opts.title;
    const titleFont = toFont(titleOpts.font);
    const titlePadding = toPadding(titleOpts.padding);
    if (!titleOpts.display) {
      return;
    }
    const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
    const ctx = this.ctx;
    const position = titleOpts.position;
    const halfFontSize = titleFont.size / 2;
    const topPaddingPlusHalfFontSize = titlePadding.top + halfFontSize;
    let y;
    let left = this.left;
    let maxWidth = this.width;
    if (this.isHorizontal()) {
      maxWidth = Math.max(...this.lineWidths);
      y = this.top + topPaddingPlusHalfFontSize;
      left = _alignStartEnd(opts.align, left, this.right - maxWidth);
    } else {
      const maxHeight = this.columnSizes.reduce((acc, size) => Math.max(acc, size.height), 0);
      y = topPaddingPlusHalfFontSize + _alignStartEnd(opts.align, this.top, this.bottom - maxHeight - opts.labels.padding - this._computeTitleHeight());
    }
    const x = _alignStartEnd(position, left, left + maxWidth);
    ctx.textAlign = rtlHelper.textAlign(_toLeftRightCenter(position));
    ctx.textBaseline = "middle";
    ctx.strokeStyle = titleOpts.color;
    ctx.fillStyle = titleOpts.color;
    ctx.font = titleFont.string;
    renderText(ctx, titleOpts.text, x, y, titleFont);
  }
  _computeTitleHeight() {
    const titleOpts = this.options.title;
    const titleFont = toFont(titleOpts.font);
    const titlePadding = toPadding(titleOpts.padding);
    return titleOpts.display ? titleFont.lineHeight + titlePadding.height : 0;
  }
  _getLegendItemAt(x, y) {
    let i, hitBox, lh;
    if (_isBetween(x, this.left, this.right) && _isBetween(y, this.top, this.bottom)) {
      lh = this.legendHitBoxes;
      for (i = 0; i < lh.length; ++i) {
        hitBox = lh[i];
        if (_isBetween(x, hitBox.left, hitBox.left + hitBox.width) && _isBetween(y, hitBox.top, hitBox.top + hitBox.height)) {
          return this.legendItems[i];
        }
      }
    }
    return null;
  }
  handleEvent(e) {
    const opts = this.options;
    if (!isListened(e.type, opts)) {
      return;
    }
    const hoveredItem = this._getLegendItemAt(e.x, e.y);
    if (e.type === "mousemove" || e.type === "mouseout") {
      const previous = this._hoveredItem;
      const sameItem = itemsEqual(previous, hoveredItem);
      if (previous && !sameItem) {
        callback(opts.onLeave, [
          e,
          previous,
          this
        ], this);
      }
      this._hoveredItem = hoveredItem;
      if (hoveredItem && !sameItem) {
        callback(opts.onHover, [
          e,
          hoveredItem,
          this
        ], this);
      }
    } else if (hoveredItem) {
      callback(opts.onClick, [
        e,
        hoveredItem,
        this
      ], this);
    }
  }
};
function calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight) {
  const itemWidth = calculateItemWidth(legendItem, boxWidth, labelFont, ctx);
  const itemHeight = calculateItemHeight(_itemHeight, legendItem, labelFont.lineHeight);
  return {
    itemWidth,
    itemHeight
  };
}
function calculateItemWidth(legendItem, boxWidth, labelFont, ctx) {
  let legendItemText = legendItem.text;
  if (legendItemText && typeof legendItemText !== "string") {
    legendItemText = legendItemText.reduce((a, b) => a.length > b.length ? a : b);
  }
  return boxWidth + labelFont.size / 2 + ctx.measureText(legendItemText).width;
}
function calculateItemHeight(_itemHeight, legendItem, fontLineHeight) {
  let itemHeight = _itemHeight;
  if (typeof legendItem.text !== "string") {
    itemHeight = calculateLegendItemHeight(legendItem, fontLineHeight);
  }
  return itemHeight;
}
function calculateLegendItemHeight(legendItem, fontLineHeight) {
  const labelHeight = legendItem.text ? legendItem.text.length : 0;
  return fontLineHeight * labelHeight;
}
function isListened(type, opts) {
  if ((type === "mousemove" || type === "mouseout") && (opts.onHover || opts.onLeave)) {
    return true;
  }
  if (opts.onClick && (type === "click" || type === "mouseup")) {
    return true;
  }
  return false;
}
var plugin_legend = {
  id: "legend",
  _element: Legend,
  start(chart, _args, options) {
    const legend = chart.legend = new Legend({
      ctx: chart.ctx,
      options,
      chart
    });
    layouts.configure(chart, legend, options);
    layouts.addBox(chart, legend);
  },
  stop(chart) {
    layouts.removeBox(chart, chart.legend);
    delete chart.legend;
  },
  beforeUpdate(chart, _args, options) {
    const legend = chart.legend;
    layouts.configure(chart, legend, options);
    legend.options = options;
  },
  afterUpdate(chart) {
    const legend = chart.legend;
    legend.buildLabels();
    legend.adjustHitBoxes();
  },
  afterEvent(chart, args) {
    if (!args.replay) {
      chart.legend.handleEvent(args.event);
    }
  },
  defaults: {
    display: true,
    position: "top",
    align: "center",
    fullSize: true,
    reverse: false,
    weight: 1e3,
    onClick(e, legendItem, legend) {
      const index2 = legendItem.datasetIndex;
      const ci = legend.chart;
      if (ci.isDatasetVisible(index2)) {
        ci.hide(index2);
        legendItem.hidden = true;
      } else {
        ci.show(index2);
        legendItem.hidden = false;
      }
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (ctx) => ctx.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(chart) {
        const datasets = chart.data.datasets;
        const { labels: { usePointStyle, pointStyle, textAlign, color: color2, useBorderRadius, borderRadius } } = chart.legend.options;
        return chart._getSortedDatasetMetas().map((meta) => {
          const style = meta.controller.getStyle(usePointStyle ? 0 : void 0);
          const borderWidth = toPadding(style.borderWidth);
          return {
            text: datasets[meta.index].label,
            fillStyle: style.backgroundColor,
            fontColor: color2,
            hidden: !meta.visible,
            lineCap: style.borderCapStyle,
            lineDash: style.borderDash,
            lineDashOffset: style.borderDashOffset,
            lineJoin: style.borderJoinStyle,
            lineWidth: (borderWidth.width + borderWidth.height) / 4,
            strokeStyle: style.borderColor,
            pointStyle: pointStyle || style.pointStyle,
            rotation: style.rotation,
            textAlign: textAlign || style.textAlign,
            borderRadius: useBorderRadius && (borderRadius || style.borderRadius),
            datasetIndex: meta.index
          };
        }, this);
      }
    },
    title: {
      color: (ctx) => ctx.chart.options.color,
      display: false,
      position: "center",
      text: ""
    }
  },
  descriptors: {
    _scriptable: (name) => !name.startsWith("on"),
    labels: {
      _scriptable: (name) => ![
        "generateLabels",
        "filter",
        "sort"
      ].includes(name)
    }
  }
};
var Title = class extends Element {
  constructor(config) {
    super();
    this.chart = config.chart;
    this.options = config.options;
    this.ctx = config.ctx;
    this._padding = void 0;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.width = void 0;
    this.height = void 0;
    this.position = void 0;
    this.weight = void 0;
    this.fullSize = void 0;
  }
  update(maxWidth, maxHeight) {
    const opts = this.options;
    this.left = 0;
    this.top = 0;
    if (!opts.display) {
      this.width = this.height = this.right = this.bottom = 0;
      return;
    }
    this.width = this.right = maxWidth;
    this.height = this.bottom = maxHeight;
    const lineCount = isArray(opts.text) ? opts.text.length : 1;
    this._padding = toPadding(opts.padding);
    const textSize = lineCount * toFont(opts.font).lineHeight + this._padding.height;
    if (this.isHorizontal()) {
      this.height = textSize;
    } else {
      this.width = textSize;
    }
  }
  isHorizontal() {
    const pos = this.options.position;
    return pos === "top" || pos === "bottom";
  }
  _drawArgs(offset) {
    const { top, left, bottom, right, options } = this;
    const align = options.align;
    let rotation = 0;
    let maxWidth, titleX, titleY;
    if (this.isHorizontal()) {
      titleX = _alignStartEnd(align, left, right);
      titleY = top + offset;
      maxWidth = right - left;
    } else {
      if (options.position === "left") {
        titleX = left + offset;
        titleY = _alignStartEnd(align, bottom, top);
        rotation = PI * -0.5;
      } else {
        titleX = right - offset;
        titleY = _alignStartEnd(align, top, bottom);
        rotation = PI * 0.5;
      }
      maxWidth = bottom - top;
    }
    return {
      titleX,
      titleY,
      maxWidth,
      rotation
    };
  }
  draw() {
    const ctx = this.ctx;
    const opts = this.options;
    if (!opts.display) {
      return;
    }
    const fontOpts = toFont(opts.font);
    const lineHeight = fontOpts.lineHeight;
    const offset = lineHeight / 2 + this._padding.top;
    const { titleX, titleY, maxWidth, rotation } = this._drawArgs(offset);
    renderText(ctx, opts.text, 0, 0, fontOpts, {
      color: opts.color,
      maxWidth,
      rotation,
      textAlign: _toLeftRightCenter(opts.align),
      textBaseline: "middle",
      translation: [
        titleX,
        titleY
      ]
    });
  }
};
function createTitle(chart, titleOpts) {
  const title = new Title({
    ctx: chart.ctx,
    options: titleOpts,
    chart
  });
  layouts.configure(chart, title, titleOpts);
  layouts.addBox(chart, title);
  chart.titleBlock = title;
}
var plugin_title = {
  id: "title",
  _element: Title,
  start(chart, _args, options) {
    createTitle(chart, options);
  },
  stop(chart) {
    const titleBlock = chart.titleBlock;
    layouts.removeBox(chart, titleBlock);
    delete chart.titleBlock;
  },
  beforeUpdate(chart, _args, options) {
    const title = chart.titleBlock;
    layouts.configure(chart, title, options);
    title.options = options;
  },
  defaults: {
    align: "center",
    display: false,
    font: {
      weight: "bold"
    },
    fullSize: true,
    padding: 10,
    position: "top",
    text: "",
    weight: 2e3
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: true,
    _indexable: false
  }
};
var map3 = /* @__PURE__ */ new WeakMap();
var plugin_subtitle = {
  id: "subtitle",
  start(chart, _args, options) {
    const title = new Title({
      ctx: chart.ctx,
      options,
      chart
    });
    layouts.configure(chart, title, options);
    layouts.addBox(chart, title);
    map3.set(chart, title);
  },
  stop(chart) {
    layouts.removeBox(chart, map3.get(chart));
    map3.delete(chart);
  },
  beforeUpdate(chart, _args, options) {
    const title = map3.get(chart);
    layouts.configure(chart, title, options);
    title.options = options;
  },
  defaults: {
    align: "center",
    display: false,
    font: {
      weight: "normal"
    },
    fullSize: true,
    padding: 0,
    position: "top",
    text: "",
    weight: 1500
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: true,
    _indexable: false
  }
};
var positioners = {
  average(items) {
    if (!items.length) {
      return false;
    }
    let i, len;
    let xSet = /* @__PURE__ */ new Set();
    let y = 0;
    let count = 0;
    for (i = 0, len = items.length; i < len; ++i) {
      const el = items[i].element;
      if (el && el.hasValue()) {
        const pos = el.tooltipPosition();
        xSet.add(pos.x);
        y += pos.y;
        ++count;
      }
    }
    if (count === 0 || xSet.size === 0) {
      return false;
    }
    const xAverage = [
      ...xSet
    ].reduce((a, b) => a + b) / xSet.size;
    return {
      x: xAverage,
      y: y / count
    };
  },
  nearest(items, eventPosition) {
    if (!items.length) {
      return false;
    }
    let x = eventPosition.x;
    let y = eventPosition.y;
    let minDistance = Number.POSITIVE_INFINITY;
    let i, len, nearestElement;
    for (i = 0, len = items.length; i < len; ++i) {
      const el = items[i].element;
      if (el && el.hasValue()) {
        const center = el.getCenterPoint();
        const d = distanceBetweenPoints(eventPosition, center);
        if (d < minDistance) {
          minDistance = d;
          nearestElement = el;
        }
      }
    }
    if (nearestElement) {
      const tp = nearestElement.tooltipPosition();
      x = tp.x;
      y = tp.y;
    }
    return {
      x,
      y
    };
  }
};
function pushOrConcat(base, toPush) {
  if (toPush) {
    if (isArray(toPush)) {
      Array.prototype.push.apply(base, toPush);
    } else {
      base.push(toPush);
    }
  }
  return base;
}
function splitNewlines(str) {
  if ((typeof str === "string" || str instanceof String) && str.indexOf("\n") > -1) {
    return str.split("\n");
  }
  return str;
}
function createTooltipItem(chart, item) {
  const { element, datasetIndex, index: index2 } = item;
  const controller = chart.getDatasetMeta(datasetIndex).controller;
  const { label, value } = controller.getLabelAndValue(index2);
  return {
    chart,
    label,
    parsed: controller.getParsed(index2),
    raw: chart.data.datasets[datasetIndex].data[index2],
    formattedValue: value,
    dataset: controller.getDataset(),
    dataIndex: index2,
    datasetIndex,
    element
  };
}
function getTooltipSize(tooltip, options) {
  const ctx = tooltip.chart.ctx;
  const { body, footer, title } = tooltip;
  const { boxWidth, boxHeight } = options;
  const bodyFont = toFont(options.bodyFont);
  const titleFont = toFont(options.titleFont);
  const footerFont = toFont(options.footerFont);
  const titleLineCount = title.length;
  const footerLineCount = footer.length;
  const bodyLineItemCount = body.length;
  const padding = toPadding(options.padding);
  let height = padding.height;
  let width = 0;
  let combinedBodyLength = body.reduce((count, bodyItem) => count + bodyItem.before.length + bodyItem.lines.length + bodyItem.after.length, 0);
  combinedBodyLength += tooltip.beforeBody.length + tooltip.afterBody.length;
  if (titleLineCount) {
    height += titleLineCount * titleFont.lineHeight + (titleLineCount - 1) * options.titleSpacing + options.titleMarginBottom;
  }
  if (combinedBodyLength) {
    const bodyLineHeight = options.displayColors ? Math.max(boxHeight, bodyFont.lineHeight) : bodyFont.lineHeight;
    height += bodyLineItemCount * bodyLineHeight + (combinedBodyLength - bodyLineItemCount) * bodyFont.lineHeight + (combinedBodyLength - 1) * options.bodySpacing;
  }
  if (footerLineCount) {
    height += options.footerMarginTop + footerLineCount * footerFont.lineHeight + (footerLineCount - 1) * options.footerSpacing;
  }
  let widthPadding = 0;
  const maxLineWidth = function(line) {
    width = Math.max(width, ctx.measureText(line).width + widthPadding);
  };
  ctx.save();
  ctx.font = titleFont.string;
  each(tooltip.title, maxLineWidth);
  ctx.font = bodyFont.string;
  each(tooltip.beforeBody.concat(tooltip.afterBody), maxLineWidth);
  widthPadding = options.displayColors ? boxWidth + 2 + options.boxPadding : 0;
  each(body, (bodyItem) => {
    each(bodyItem.before, maxLineWidth);
    each(bodyItem.lines, maxLineWidth);
    each(bodyItem.after, maxLineWidth);
  });
  widthPadding = 0;
  ctx.font = footerFont.string;
  each(tooltip.footer, maxLineWidth);
  ctx.restore();
  width += padding.width;
  return {
    width,
    height
  };
}
function determineYAlign(chart, size) {
  const { y, height } = size;
  if (y < height / 2) {
    return "top";
  } else if (y > chart.height - height / 2) {
    return "bottom";
  }
  return "center";
}
function doesNotFitWithAlign(xAlign, chart, options, size) {
  const { x, width } = size;
  const caret = options.caretSize + options.caretPadding;
  if (xAlign === "left" && x + width + caret > chart.width) {
    return true;
  }
  if (xAlign === "right" && x - width - caret < 0) {
    return true;
  }
}
function determineXAlign(chart, options, size, yAlign) {
  const { x, width } = size;
  const { width: chartWidth, chartArea: { left, right } } = chart;
  let xAlign = "center";
  if (yAlign === "center") {
    xAlign = x <= (left + right) / 2 ? "left" : "right";
  } else if (x <= width / 2) {
    xAlign = "left";
  } else if (x >= chartWidth - width / 2) {
    xAlign = "right";
  }
  if (doesNotFitWithAlign(xAlign, chart, options, size)) {
    xAlign = "center";
  }
  return xAlign;
}
function determineAlignment(chart, options, size) {
  const yAlign = size.yAlign || options.yAlign || determineYAlign(chart, size);
  return {
    xAlign: size.xAlign || options.xAlign || determineXAlign(chart, options, size, yAlign),
    yAlign
  };
}
function alignX(size, xAlign) {
  let { x, width } = size;
  if (xAlign === "right") {
    x -= width;
  } else if (xAlign === "center") {
    x -= width / 2;
  }
  return x;
}
function alignY(size, yAlign, paddingAndSize) {
  let { y, height } = size;
  if (yAlign === "top") {
    y += paddingAndSize;
  } else if (yAlign === "bottom") {
    y -= height + paddingAndSize;
  } else {
    y -= height / 2;
  }
  return y;
}
function getBackgroundPoint(options, size, alignment, chart) {
  const { caretSize, caretPadding, cornerRadius } = options;
  const { xAlign, yAlign } = alignment;
  const paddingAndSize = caretSize + caretPadding;
  const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(cornerRadius);
  let x = alignX(size, xAlign);
  const y = alignY(size, yAlign, paddingAndSize);
  if (yAlign === "center") {
    if (xAlign === "left") {
      x += paddingAndSize;
    } else if (xAlign === "right") {
      x -= paddingAndSize;
    }
  } else if (xAlign === "left") {
    x -= Math.max(topLeft, bottomLeft) + caretSize;
  } else if (xAlign === "right") {
    x += Math.max(topRight, bottomRight) + caretSize;
  }
  return {
    x: _limitValue(x, 0, chart.width - size.width),
    y: _limitValue(y, 0, chart.height - size.height)
  };
}
function getAlignedX(tooltip, align, options) {
  const padding = toPadding(options.padding);
  return align === "center" ? tooltip.x + tooltip.width / 2 : align === "right" ? tooltip.x + tooltip.width - padding.right : tooltip.x + padding.left;
}
function getBeforeAfterBodyLines(callback2) {
  return pushOrConcat([], splitNewlines(callback2));
}
function createTooltipContext(parent, tooltip, tooltipItems) {
  return createContext(parent, {
    tooltip,
    tooltipItems,
    type: "tooltip"
  });
}
function overrideCallbacks(callbacks, context) {
  const override = context && context.dataset && context.dataset.tooltip && context.dataset.tooltip.callbacks;
  return override ? callbacks.override(override) : callbacks;
}
var defaultCallbacks = {
  beforeTitle: noop,
  title(tooltipItems) {
    if (tooltipItems.length > 0) {
      const item = tooltipItems[0];
      const labels = item.chart.data.labels;
      const labelCount = labels ? labels.length : 0;
      if (this && this.options && this.options.mode === "dataset") {
        return item.dataset.label || "";
      } else if (item.label) {
        return item.label;
      } else if (labelCount > 0 && item.dataIndex < labelCount) {
        return labels[item.dataIndex];
      }
    }
    return "";
  },
  afterTitle: noop,
  beforeBody: noop,
  beforeLabel: noop,
  label(tooltipItem) {
    if (this && this.options && this.options.mode === "dataset") {
      return tooltipItem.label + ": " + tooltipItem.formattedValue || tooltipItem.formattedValue;
    }
    let label = tooltipItem.dataset.label || "";
    if (label) {
      label += ": ";
    }
    const value = tooltipItem.formattedValue;
    if (!isNullOrUndef(value)) {
      label += value;
    }
    return label;
  },
  labelColor(tooltipItem) {
    const meta = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex);
    const options = meta.controller.getStyle(tooltipItem.dataIndex);
    return {
      borderColor: options.borderColor,
      backgroundColor: options.backgroundColor,
      borderWidth: options.borderWidth,
      borderDash: options.borderDash,
      borderDashOffset: options.borderDashOffset,
      borderRadius: 0
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(tooltipItem) {
    const meta = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex);
    const options = meta.controller.getStyle(tooltipItem.dataIndex);
    return {
      pointStyle: options.pointStyle,
      rotation: options.rotation
    };
  },
  afterLabel: noop,
  afterBody: noop,
  beforeFooter: noop,
  footer: noop,
  afterFooter: noop
};
function invokeCallbackWithFallback(callbacks, name, ctx, arg) {
  const result = callbacks[name].call(ctx, arg);
  if (typeof result === "undefined") {
    return defaultCallbacks[name].call(ctx, arg);
  }
  return result;
}
var Tooltip = class extends Element {
  static positioners = positioners;
  constructor(config) {
    super();
    this.opacity = 0;
    this._active = [];
    this._eventPosition = void 0;
    this._size = void 0;
    this._cachedAnimations = void 0;
    this._tooltipItems = [];
    this.$animations = void 0;
    this.$context = void 0;
    this.chart = config.chart;
    this.options = config.options;
    this.dataPoints = void 0;
    this.title = void 0;
    this.beforeBody = void 0;
    this.body = void 0;
    this.afterBody = void 0;
    this.footer = void 0;
    this.xAlign = void 0;
    this.yAlign = void 0;
    this.x = void 0;
    this.y = void 0;
    this.height = void 0;
    this.width = void 0;
    this.caretX = void 0;
    this.caretY = void 0;
    this.labelColors = void 0;
    this.labelPointStyles = void 0;
    this.labelTextColors = void 0;
  }
  initialize(options) {
    this.options = options;
    this._cachedAnimations = void 0;
    this.$context = void 0;
  }
  _resolveAnimations() {
    const cached = this._cachedAnimations;
    if (cached) {
      return cached;
    }
    const chart = this.chart;
    const options = this.options.setContext(this.getContext());
    const opts = options.enabled && chart.options.animation && options.animations;
    const animations = new Animations(this.chart, opts);
    if (opts._cacheable) {
      this._cachedAnimations = Object.freeze(animations);
    }
    return animations;
  }
  getContext() {
    return this.$context || (this.$context = createTooltipContext(this.chart.getContext(), this, this._tooltipItems));
  }
  getTitle(context, options) {
    const { callbacks } = options;
    const beforeTitle = invokeCallbackWithFallback(callbacks, "beforeTitle", this, context);
    const title = invokeCallbackWithFallback(callbacks, "title", this, context);
    const afterTitle = invokeCallbackWithFallback(callbacks, "afterTitle", this, context);
    let lines = [];
    lines = pushOrConcat(lines, splitNewlines(beforeTitle));
    lines = pushOrConcat(lines, splitNewlines(title));
    lines = pushOrConcat(lines, splitNewlines(afterTitle));
    return lines;
  }
  getBeforeBody(tooltipItems, options) {
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "beforeBody", this, tooltipItems));
  }
  getBody(tooltipItems, options) {
    const { callbacks } = options;
    const bodyItems = [];
    each(tooltipItems, (context) => {
      const bodyItem = {
        before: [],
        lines: [],
        after: []
      };
      const scoped = overrideCallbacks(callbacks, context);
      pushOrConcat(bodyItem.before, splitNewlines(invokeCallbackWithFallback(scoped, "beforeLabel", this, context)));
      pushOrConcat(bodyItem.lines, invokeCallbackWithFallback(scoped, "label", this, context));
      pushOrConcat(bodyItem.after, splitNewlines(invokeCallbackWithFallback(scoped, "afterLabel", this, context)));
      bodyItems.push(bodyItem);
    });
    return bodyItems;
  }
  getAfterBody(tooltipItems, options) {
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "afterBody", this, tooltipItems));
  }
  getFooter(tooltipItems, options) {
    const { callbacks } = options;
    const beforeFooter = invokeCallbackWithFallback(callbacks, "beforeFooter", this, tooltipItems);
    const footer = invokeCallbackWithFallback(callbacks, "footer", this, tooltipItems);
    const afterFooter = invokeCallbackWithFallback(callbacks, "afterFooter", this, tooltipItems);
    let lines = [];
    lines = pushOrConcat(lines, splitNewlines(beforeFooter));
    lines = pushOrConcat(lines, splitNewlines(footer));
    lines = pushOrConcat(lines, splitNewlines(afterFooter));
    return lines;
  }
  _createItems(options) {
    const active = this._active;
    const data = this.chart.data;
    const labelColors = [];
    const labelPointStyles = [];
    const labelTextColors = [];
    let tooltipItems = [];
    let i, len;
    for (i = 0, len = active.length; i < len; ++i) {
      tooltipItems.push(createTooltipItem(this.chart, active[i]));
    }
    if (options.filter) {
      tooltipItems = tooltipItems.filter((element, index2, array) => options.filter(element, index2, array, data));
    }
    if (options.itemSort) {
      tooltipItems = tooltipItems.sort((a, b) => options.itemSort(a, b, data));
    }
    each(tooltipItems, (context) => {
      const scoped = overrideCallbacks(options.callbacks, context);
      labelColors.push(invokeCallbackWithFallback(scoped, "labelColor", this, context));
      labelPointStyles.push(invokeCallbackWithFallback(scoped, "labelPointStyle", this, context));
      labelTextColors.push(invokeCallbackWithFallback(scoped, "labelTextColor", this, context));
    });
    this.labelColors = labelColors;
    this.labelPointStyles = labelPointStyles;
    this.labelTextColors = labelTextColors;
    this.dataPoints = tooltipItems;
    return tooltipItems;
  }
  update(changed, replay) {
    const options = this.options.setContext(this.getContext());
    const active = this._active;
    let properties;
    let tooltipItems = [];
    if (!active.length) {
      if (this.opacity !== 0) {
        properties = {
          opacity: 0
        };
      }
    } else {
      const position = positioners[options.position].call(this, active, this._eventPosition);
      tooltipItems = this._createItems(options);
      this.title = this.getTitle(tooltipItems, options);
      this.beforeBody = this.getBeforeBody(tooltipItems, options);
      this.body = this.getBody(tooltipItems, options);
      this.afterBody = this.getAfterBody(tooltipItems, options);
      this.footer = this.getFooter(tooltipItems, options);
      const size = this._size = getTooltipSize(this, options);
      const positionAndSize = Object.assign({}, position, size);
      const alignment = determineAlignment(this.chart, options, positionAndSize);
      const backgroundPoint = getBackgroundPoint(options, positionAndSize, alignment, this.chart);
      this.xAlign = alignment.xAlign;
      this.yAlign = alignment.yAlign;
      properties = {
        opacity: 1,
        x: backgroundPoint.x,
        y: backgroundPoint.y,
        width: size.width,
        height: size.height,
        caretX: position.x,
        caretY: position.y
      };
    }
    this._tooltipItems = tooltipItems;
    this.$context = void 0;
    if (properties) {
      this._resolveAnimations().update(this, properties);
    }
    if (changed && options.external) {
      options.external.call(this, {
        chart: this.chart,
        tooltip: this,
        replay
      });
    }
  }
  drawCaret(tooltipPoint, ctx, size, options) {
    const caretPosition = this.getCaretPosition(tooltipPoint, size, options);
    ctx.lineTo(caretPosition.x1, caretPosition.y1);
    ctx.lineTo(caretPosition.x2, caretPosition.y2);
    ctx.lineTo(caretPosition.x3, caretPosition.y3);
  }
  getCaretPosition(tooltipPoint, size, options) {
    const { xAlign, yAlign } = this;
    const { caretSize, cornerRadius } = options;
    const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(cornerRadius);
    const { x: ptX, y: ptY } = tooltipPoint;
    const { width, height } = size;
    let x1, x2, x3, y1, y2, y3;
    if (yAlign === "center") {
      y2 = ptY + height / 2;
      if (xAlign === "left") {
        x1 = ptX;
        x2 = x1 - caretSize;
        y1 = y2 + caretSize;
        y3 = y2 - caretSize;
      } else {
        x1 = ptX + width;
        x2 = x1 + caretSize;
        y1 = y2 - caretSize;
        y3 = y2 + caretSize;
      }
      x3 = x1;
    } else {
      if (xAlign === "left") {
        x2 = ptX + Math.max(topLeft, bottomLeft) + caretSize;
      } else if (xAlign === "right") {
        x2 = ptX + width - Math.max(topRight, bottomRight) - caretSize;
      } else {
        x2 = this.caretX;
      }
      if (yAlign === "top") {
        y1 = ptY;
        y2 = y1 - caretSize;
        x1 = x2 - caretSize;
        x3 = x2 + caretSize;
      } else {
        y1 = ptY + height;
        y2 = y1 + caretSize;
        x1 = x2 + caretSize;
        x3 = x2 - caretSize;
      }
      y3 = y1;
    }
    return {
      x1,
      x2,
      x3,
      y1,
      y2,
      y3
    };
  }
  drawTitle(pt, ctx, options) {
    const title = this.title;
    const length = title.length;
    let titleFont, titleSpacing, i;
    if (length) {
      const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
      pt.x = getAlignedX(this, options.titleAlign, options);
      ctx.textAlign = rtlHelper.textAlign(options.titleAlign);
      ctx.textBaseline = "middle";
      titleFont = toFont(options.titleFont);
      titleSpacing = options.titleSpacing;
      ctx.fillStyle = options.titleColor;
      ctx.font = titleFont.string;
      for (i = 0; i < length; ++i) {
        ctx.fillText(title[i], rtlHelper.x(pt.x), pt.y + titleFont.lineHeight / 2);
        pt.y += titleFont.lineHeight + titleSpacing;
        if (i + 1 === length) {
          pt.y += options.titleMarginBottom - titleSpacing;
        }
      }
    }
  }
  _drawColorBox(ctx, pt, i, rtlHelper, options) {
    const labelColor = this.labelColors[i];
    const labelPointStyle = this.labelPointStyles[i];
    const { boxHeight, boxWidth } = options;
    const bodyFont = toFont(options.bodyFont);
    const colorX = getAlignedX(this, "left", options);
    const rtlColorX = rtlHelper.x(colorX);
    const yOffSet = boxHeight < bodyFont.lineHeight ? (bodyFont.lineHeight - boxHeight) / 2 : 0;
    const colorY = pt.y + yOffSet;
    if (options.usePointStyle) {
      const drawOptions = {
        radius: Math.min(boxWidth, boxHeight) / 2,
        pointStyle: labelPointStyle.pointStyle,
        rotation: labelPointStyle.rotation,
        borderWidth: 1
      };
      const centerX = rtlHelper.leftForLtr(rtlColorX, boxWidth) + boxWidth / 2;
      const centerY = colorY + boxHeight / 2;
      ctx.strokeStyle = options.multiKeyBackground;
      ctx.fillStyle = options.multiKeyBackground;
      drawPoint(ctx, drawOptions, centerX, centerY);
      ctx.strokeStyle = labelColor.borderColor;
      ctx.fillStyle = labelColor.backgroundColor;
      drawPoint(ctx, drawOptions, centerX, centerY);
    } else {
      ctx.lineWidth = isObject(labelColor.borderWidth) ? Math.max(...Object.values(labelColor.borderWidth)) : labelColor.borderWidth || 1;
      ctx.strokeStyle = labelColor.borderColor;
      ctx.setLineDash(labelColor.borderDash || []);
      ctx.lineDashOffset = labelColor.borderDashOffset || 0;
      const outerX = rtlHelper.leftForLtr(rtlColorX, boxWidth);
      const innerX = rtlHelper.leftForLtr(rtlHelper.xPlus(rtlColorX, 1), boxWidth - 2);
      const borderRadius = toTRBLCorners(labelColor.borderRadius);
      if (Object.values(borderRadius).some((v) => v !== 0)) {
        ctx.beginPath();
        ctx.fillStyle = options.multiKeyBackground;
        addRoundedRectPath(ctx, {
          x: outerX,
          y: colorY,
          w: boxWidth,
          h: boxHeight,
          radius: borderRadius
        });
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = labelColor.backgroundColor;
        ctx.beginPath();
        addRoundedRectPath(ctx, {
          x: innerX,
          y: colorY + 1,
          w: boxWidth - 2,
          h: boxHeight - 2,
          radius: borderRadius
        });
        ctx.fill();
      } else {
        ctx.fillStyle = options.multiKeyBackground;
        ctx.fillRect(outerX, colorY, boxWidth, boxHeight);
        ctx.strokeRect(outerX, colorY, boxWidth, boxHeight);
        ctx.fillStyle = labelColor.backgroundColor;
        ctx.fillRect(innerX, colorY + 1, boxWidth - 2, boxHeight - 2);
      }
    }
    ctx.fillStyle = this.labelTextColors[i];
  }
  drawBody(pt, ctx, options) {
    const { body } = this;
    const { bodySpacing, bodyAlign, displayColors, boxHeight, boxWidth, boxPadding } = options;
    const bodyFont = toFont(options.bodyFont);
    let bodyLineHeight = bodyFont.lineHeight;
    let xLinePadding = 0;
    const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
    const fillLineOfText = function(line) {
      ctx.fillText(line, rtlHelper.x(pt.x + xLinePadding), pt.y + bodyLineHeight / 2);
      pt.y += bodyLineHeight + bodySpacing;
    };
    const bodyAlignForCalculation = rtlHelper.textAlign(bodyAlign);
    let bodyItem, textColor, lines, i, j, ilen, jlen;
    ctx.textAlign = bodyAlign;
    ctx.textBaseline = "middle";
    ctx.font = bodyFont.string;
    pt.x = getAlignedX(this, bodyAlignForCalculation, options);
    ctx.fillStyle = options.bodyColor;
    each(this.beforeBody, fillLineOfText);
    xLinePadding = displayColors && bodyAlignForCalculation !== "right" ? bodyAlign === "center" ? boxWidth / 2 + boxPadding : boxWidth + 2 + boxPadding : 0;
    for (i = 0, ilen = body.length; i < ilen; ++i) {
      bodyItem = body[i];
      textColor = this.labelTextColors[i];
      ctx.fillStyle = textColor;
      each(bodyItem.before, fillLineOfText);
      lines = bodyItem.lines;
      if (displayColors && lines.length) {
        this._drawColorBox(ctx, pt, i, rtlHelper, options);
        bodyLineHeight = Math.max(bodyFont.lineHeight, boxHeight);
      }
      for (j = 0, jlen = lines.length; j < jlen; ++j) {
        fillLineOfText(lines[j]);
        bodyLineHeight = bodyFont.lineHeight;
      }
      each(bodyItem.after, fillLineOfText);
    }
    xLinePadding = 0;
    bodyLineHeight = bodyFont.lineHeight;
    each(this.afterBody, fillLineOfText);
    pt.y -= bodySpacing;
  }
  drawFooter(pt, ctx, options) {
    const footer = this.footer;
    const length = footer.length;
    let footerFont, i;
    if (length) {
      const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
      pt.x = getAlignedX(this, options.footerAlign, options);
      pt.y += options.footerMarginTop;
      ctx.textAlign = rtlHelper.textAlign(options.footerAlign);
      ctx.textBaseline = "middle";
      footerFont = toFont(options.footerFont);
      ctx.fillStyle = options.footerColor;
      ctx.font = footerFont.string;
      for (i = 0; i < length; ++i) {
        ctx.fillText(footer[i], rtlHelper.x(pt.x), pt.y + footerFont.lineHeight / 2);
        pt.y += footerFont.lineHeight + options.footerSpacing;
      }
    }
  }
  drawBackground(pt, ctx, tooltipSize, options) {
    const { xAlign, yAlign } = this;
    const { x, y } = pt;
    const { width, height } = tooltipSize;
    const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(options.cornerRadius);
    ctx.fillStyle = options.backgroundColor;
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth;
    ctx.beginPath();
    ctx.moveTo(x + topLeft, y);
    if (yAlign === "top") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + width - topRight, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + topRight);
    if (yAlign === "center" && xAlign === "right") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + width, y + height - bottomRight);
    ctx.quadraticCurveTo(x + width, y + height, x + width - bottomRight, y + height);
    if (yAlign === "bottom") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + bottomLeft, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - bottomLeft);
    if (yAlign === "center" && xAlign === "left") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x, y + topLeft);
    ctx.quadraticCurveTo(x, y, x + topLeft, y);
    ctx.closePath();
    ctx.fill();
    if (options.borderWidth > 0) {
      ctx.stroke();
    }
  }
  _updateAnimationTarget(options) {
    const chart = this.chart;
    const anims = this.$animations;
    const animX = anims && anims.x;
    const animY = anims && anims.y;
    if (animX || animY) {
      const position = positioners[options.position].call(this, this._active, this._eventPosition);
      if (!position) {
        return;
      }
      const size = this._size = getTooltipSize(this, options);
      const positionAndSize = Object.assign({}, position, this._size);
      const alignment = determineAlignment(chart, options, positionAndSize);
      const point = getBackgroundPoint(options, positionAndSize, alignment, chart);
      if (animX._to !== point.x || animY._to !== point.y) {
        this.xAlign = alignment.xAlign;
        this.yAlign = alignment.yAlign;
        this.width = size.width;
        this.height = size.height;
        this.caretX = position.x;
        this.caretY = position.y;
        this._resolveAnimations().update(this, point);
      }
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(ctx) {
    const options = this.options.setContext(this.getContext());
    let opacity = this.opacity;
    if (!opacity) {
      return;
    }
    this._updateAnimationTarget(options);
    const tooltipSize = {
      width: this.width,
      height: this.height
    };
    const pt = {
      x: this.x,
      y: this.y
    };
    opacity = Math.abs(opacity) < 1e-3 ? 0 : opacity;
    const padding = toPadding(options.padding);
    const hasTooltipContent = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
    if (options.enabled && hasTooltipContent) {
      ctx.save();
      ctx.globalAlpha = opacity;
      this.drawBackground(pt, ctx, tooltipSize, options);
      overrideTextDirection(ctx, options.textDirection);
      pt.y += padding.top;
      this.drawTitle(pt, ctx, options);
      this.drawBody(pt, ctx, options);
      this.drawFooter(pt, ctx, options);
      restoreTextDirection(ctx, options.textDirection);
      ctx.restore();
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(activeElements, eventPosition) {
    const lastActive = this._active;
    const active = activeElements.map(({ datasetIndex, index: index2 }) => {
      const meta = this.chart.getDatasetMeta(datasetIndex);
      if (!meta) {
        throw new Error("Cannot find a dataset at index " + datasetIndex);
      }
      return {
        datasetIndex,
        element: meta.data[index2],
        index: index2
      };
    });
    const changed = !_elementsEqual(lastActive, active);
    const positionChanged = this._positionChanged(active, eventPosition);
    if (changed || positionChanged) {
      this._active = active;
      this._eventPosition = eventPosition;
      this._ignoreReplayEvents = true;
      this.update(true);
    }
  }
  handleEvent(e, replay, inChartArea = true) {
    if (replay && this._ignoreReplayEvents) {
      return false;
    }
    this._ignoreReplayEvents = false;
    const options = this.options;
    const lastActive = this._active || [];
    const active = this._getActiveElements(e, lastActive, replay, inChartArea);
    const positionChanged = this._positionChanged(active, e);
    const changed = replay || !_elementsEqual(active, lastActive) || positionChanged;
    if (changed) {
      this._active = active;
      if (options.enabled || options.external) {
        this._eventPosition = {
          x: e.x,
          y: e.y
        };
        this.update(true, replay);
      }
    }
    return changed;
  }
  _getActiveElements(e, lastActive, replay, inChartArea) {
    const options = this.options;
    if (e.type === "mouseout") {
      return [];
    }
    if (!inChartArea) {
      return lastActive.filter((i) => this.chart.data.datasets[i.datasetIndex] && this.chart.getDatasetMeta(i.datasetIndex).controller.getParsed(i.index) !== void 0);
    }
    const active = this.chart.getElementsAtEventForMode(e, options.mode, options, replay);
    if (options.reverse) {
      active.reverse();
    }
    return active;
  }
  _positionChanged(active, e) {
    const { caretX, caretY, options } = this;
    const position = positioners[options.position].call(this, active, e);
    return position !== false && (caretX !== position.x || caretY !== position.y);
  }
};
var plugin_tooltip = {
  id: "tooltip",
  _element: Tooltip,
  positioners,
  afterInit(chart, _args, options) {
    if (options) {
      chart.tooltip = new Tooltip({
        chart,
        options
      });
    }
  },
  beforeUpdate(chart, _args, options) {
    if (chart.tooltip) {
      chart.tooltip.initialize(options);
    }
  },
  reset(chart, _args, options) {
    if (chart.tooltip) {
      chart.tooltip.initialize(options);
    }
  },
  afterDraw(chart) {
    const tooltip = chart.tooltip;
    if (tooltip && tooltip._willRender()) {
      const args = {
        tooltip
      };
      if (chart.notifyPlugins("beforeTooltipDraw", __spreadProps(__spreadValues({}, args), {
        cancelable: true
      })) === false) {
        return;
      }
      tooltip.draw(chart.ctx);
      chart.notifyPlugins("afterTooltipDraw", args);
    }
  },
  afterEvent(chart, args) {
    if (chart.tooltip) {
      const useFinalPosition = args.replay;
      if (chart.tooltip.handleEvent(args.event, useFinalPosition, args.inChartArea)) {
        args.changed = true;
      }
    }
  },
  defaults: {
    enabled: true,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: {
      weight: "bold"
    },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: {
      weight: "bold"
    },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (ctx, opts) => opts.bodyFont.size,
    boxWidth: (ctx, opts) => opts.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: true,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: {
      duration: 400,
      easing: "easeOutQuart"
    },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "width",
          "height",
          "caretX",
          "caretY"
        ]
      },
      opacity: {
        easing: "linear",
        duration: 200
      }
    },
    callbacks: defaultCallbacks
  },
  defaultRoutes: {
    bodyFont: "font",
    footerFont: "font",
    titleFont: "font"
  },
  descriptors: {
    _scriptable: (name) => name !== "filter" && name !== "itemSort" && name !== "external",
    _indexable: false,
    callbacks: {
      _scriptable: false,
      _indexable: false
    },
    animation: {
      _fallback: false
    },
    animations: {
      _fallback: "animation"
    }
  },
  additionalOptionScopes: [
    "interaction"
  ]
};
var plugins = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  Colors: plugin_colors,
  Decimation: plugin_decimation,
  Filler: index,
  Legend: plugin_legend,
  SubTitle: plugin_subtitle,
  Title: plugin_title,
  Tooltip: plugin_tooltip
});
var addIfString = (labels, raw, index2, addedLabels) => {
  if (typeof raw === "string") {
    index2 = labels.push(raw) - 1;
    addedLabels.unshift({
      index: index2,
      label: raw
    });
  } else if (isNaN(raw)) {
    index2 = null;
  }
  return index2;
};
function findOrAddLabel(labels, raw, index2, addedLabels) {
  const first = labels.indexOf(raw);
  if (first === -1) {
    return addIfString(labels, raw, index2, addedLabels);
  }
  const last = labels.lastIndexOf(raw);
  return first !== last ? index2 : first;
}
var validIndex = (index2, max) => index2 === null ? null : _limitValue(Math.round(index2), 0, max);
function _getLabelForValue(value) {
  const labels = this.getLabels();
  if (value >= 0 && value < labels.length) {
    return labels[value];
  }
  return value;
}
var CategoryScale = class extends Scale {
  static id = "category";
  static defaults = {
    ticks: {
      callback: _getLabelForValue
    }
  };
  constructor(cfg) {
    super(cfg);
    this._startValue = void 0;
    this._valueRange = 0;
    this._addedLabels = [];
  }
  init(scaleOptions) {
    const added = this._addedLabels;
    if (added.length) {
      const labels = this.getLabels();
      for (const { index: index2, label } of added) {
        if (labels[index2] === label) {
          labels.splice(index2, 1);
        }
      }
      this._addedLabels = [];
    }
    super.init(scaleOptions);
  }
  parse(raw, index2) {
    if (isNullOrUndef(raw)) {
      return null;
    }
    const labels = this.getLabels();
    index2 = isFinite(index2) && labels[index2] === raw ? index2 : findOrAddLabel(labels, raw, valueOrDefault(index2, raw), this._addedLabels);
    return validIndex(index2, labels.length - 1);
  }
  determineDataLimits() {
    const { minDefined, maxDefined } = this.getUserBounds();
    let { min, max } = this.getMinMax(true);
    if (this.options.bounds === "ticks") {
      if (!minDefined) {
        min = 0;
      }
      if (!maxDefined) {
        max = this.getLabels().length - 1;
      }
    }
    this.min = min;
    this.max = max;
  }
  buildTicks() {
    const min = this.min;
    const max = this.max;
    const offset = this.options.offset;
    const ticks = [];
    let labels = this.getLabels();
    labels = min === 0 && max === labels.length - 1 ? labels : labels.slice(min, max + 1);
    this._valueRange = Math.max(labels.length - (offset ? 0 : 1), 1);
    this._startValue = this.min - (offset ? 0.5 : 0);
    for (let value = min; value <= max; value++) {
      ticks.push({
        value
      });
    }
    return ticks;
  }
  getLabelForValue(value) {
    return _getLabelForValue.call(this, value);
  }
  configure() {
    super.configure();
    if (!this.isHorizontal()) {
      this._reversePixels = !this._reversePixels;
    }
  }
  getPixelForValue(value) {
    if (typeof value !== "number") {
      value = this.parse(value);
    }
    return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
  }
  getPixelForTick(index2) {
    const ticks = this.ticks;
    if (index2 < 0 || index2 > ticks.length - 1) {
      return null;
    }
    return this.getPixelForValue(ticks[index2].value);
  }
  getValueForPixel(pixel) {
    return Math.round(this._startValue + this.getDecimalForPixel(pixel) * this._valueRange);
  }
  getBasePixel() {
    return this.bottom;
  }
};
function generateTicks$1(generationOptions, dataRange) {
  const ticks = [];
  const MIN_SPACING = 1e-14;
  const { bounds, step, min, max, precision, count, maxTicks, maxDigits, includeBounds } = generationOptions;
  const unit = step || 1;
  const maxSpaces = maxTicks - 1;
  const { min: rmin, max: rmax } = dataRange;
  const minDefined = !isNullOrUndef(min);
  const maxDefined = !isNullOrUndef(max);
  const countDefined = !isNullOrUndef(count);
  const minSpacing = (rmax - rmin) / (maxDigits + 1);
  let spacing = niceNum((rmax - rmin) / maxSpaces / unit) * unit;
  let factor, niceMin, niceMax, numSpaces;
  if (spacing < MIN_SPACING && !minDefined && !maxDefined) {
    return [
      {
        value: rmin
      },
      {
        value: rmax
      }
    ];
  }
  numSpaces = Math.ceil(rmax / spacing) - Math.floor(rmin / spacing);
  if (numSpaces > maxSpaces) {
    spacing = niceNum(numSpaces * spacing / maxSpaces / unit) * unit;
  }
  if (!isNullOrUndef(precision)) {
    factor = Math.pow(10, precision);
    spacing = Math.ceil(spacing * factor) / factor;
  }
  if (bounds === "ticks") {
    niceMin = Math.floor(rmin / spacing) * spacing;
    niceMax = Math.ceil(rmax / spacing) * spacing;
  } else {
    niceMin = rmin;
    niceMax = rmax;
  }
  if (minDefined && maxDefined && step && almostWhole((max - min) / step, spacing / 1e3)) {
    numSpaces = Math.round(Math.min((max - min) / spacing, maxTicks));
    spacing = (max - min) / numSpaces;
    niceMin = min;
    niceMax = max;
  } else if (countDefined) {
    niceMin = minDefined ? min : niceMin;
    niceMax = maxDefined ? max : niceMax;
    numSpaces = count - 1;
    spacing = (niceMax - niceMin) / numSpaces;
  } else {
    numSpaces = (niceMax - niceMin) / spacing;
    if (almostEquals(numSpaces, Math.round(numSpaces), spacing / 1e3)) {
      numSpaces = Math.round(numSpaces);
    } else {
      numSpaces = Math.ceil(numSpaces);
    }
  }
  const decimalPlaces = Math.max(_decimalPlaces(spacing), _decimalPlaces(niceMin));
  factor = Math.pow(10, isNullOrUndef(precision) ? decimalPlaces : precision);
  niceMin = Math.round(niceMin * factor) / factor;
  niceMax = Math.round(niceMax * factor) / factor;
  let j = 0;
  if (minDefined) {
    if (includeBounds && niceMin !== min) {
      ticks.push({
        value: min
      });
      if (niceMin < min) {
        j++;
      }
      if (almostEquals(Math.round((niceMin + j * spacing) * factor) / factor, min, relativeLabelSize(min, minSpacing, generationOptions))) {
        j++;
      }
    } else if (niceMin < min) {
      j++;
    }
  }
  for (; j < numSpaces; ++j) {
    const tickValue = Math.round((niceMin + j * spacing) * factor) / factor;
    if (maxDefined && tickValue > max) {
      break;
    }
    ticks.push({
      value: tickValue
    });
  }
  if (maxDefined && includeBounds && niceMax !== max) {
    if (ticks.length && almostEquals(ticks[ticks.length - 1].value, max, relativeLabelSize(max, minSpacing, generationOptions))) {
      ticks[ticks.length - 1].value = max;
    } else {
      ticks.push({
        value: max
      });
    }
  } else if (!maxDefined || niceMax === max) {
    ticks.push({
      value: niceMax
    });
  }
  return ticks;
}
function relativeLabelSize(value, minSpacing, { horizontal, minRotation }) {
  const rad = toRadians(minRotation);
  const ratio = (horizontal ? Math.sin(rad) : Math.cos(rad)) || 1e-3;
  const length = 0.75 * minSpacing * ("" + value).length;
  return Math.min(minSpacing / ratio, length);
}
var LinearScaleBase = class extends Scale {
  constructor(cfg) {
    super(cfg);
    this.start = void 0;
    this.end = void 0;
    this._startValue = void 0;
    this._endValue = void 0;
    this._valueRange = 0;
  }
  parse(raw, index2) {
    if (isNullOrUndef(raw)) {
      return null;
    }
    if ((typeof raw === "number" || raw instanceof Number) && !isFinite(+raw)) {
      return null;
    }
    return +raw;
  }
  handleTickRangeOptions() {
    const { beginAtZero } = this.options;
    const { minDefined, maxDefined } = this.getUserBounds();
    let { min, max } = this;
    const setMin = (v) => min = minDefined ? min : v;
    const setMax = (v) => max = maxDefined ? max : v;
    if (beginAtZero) {
      const minSign = sign(min);
      const maxSign = sign(max);
      if (minSign < 0 && maxSign < 0) {
        setMax(0);
      } else if (minSign > 0 && maxSign > 0) {
        setMin(0);
      }
    }
    if (min === max) {
      let offset = max === 0 ? 1 : Math.abs(max * 0.05);
      setMax(max + offset);
      if (!beginAtZero) {
        setMin(min - offset);
      }
    }
    this.min = min;
    this.max = max;
  }
  getTickLimit() {
    const tickOpts = this.options.ticks;
    let { maxTicksLimit, stepSize } = tickOpts;
    let maxTicks;
    if (stepSize) {
      maxTicks = Math.ceil(this.max / stepSize) - Math.floor(this.min / stepSize) + 1;
      if (maxTicks > 1e3) {
        console.warn(`scales.${this.id}.ticks.stepSize: ${stepSize} would result generating up to ${maxTicks} ticks. Limiting to 1000.`);
        maxTicks = 1e3;
      }
    } else {
      maxTicks = this.computeTickLimit();
      maxTicksLimit = maxTicksLimit || 11;
    }
    if (maxTicksLimit) {
      maxTicks = Math.min(maxTicksLimit, maxTicks);
    }
    return maxTicks;
  }
  computeTickLimit() {
    return Number.POSITIVE_INFINITY;
  }
  buildTicks() {
    const opts = this.options;
    const tickOpts = opts.ticks;
    let maxTicks = this.getTickLimit();
    maxTicks = Math.max(2, maxTicks);
    const numericGeneratorOptions = {
      maxTicks,
      bounds: opts.bounds,
      min: opts.min,
      max: opts.max,
      precision: tickOpts.precision,
      step: tickOpts.stepSize,
      count: tickOpts.count,
      maxDigits: this._maxDigits(),
      horizontal: this.isHorizontal(),
      minRotation: tickOpts.minRotation || 0,
      includeBounds: tickOpts.includeBounds !== false
    };
    const dataRange = this._range || this;
    const ticks = generateTicks$1(numericGeneratorOptions, dataRange);
    if (opts.bounds === "ticks") {
      _setMinAndMaxByKey(ticks, this, "value");
    }
    if (opts.reverse) {
      ticks.reverse();
      this.start = this.max;
      this.end = this.min;
    } else {
      this.start = this.min;
      this.end = this.max;
    }
    return ticks;
  }
  configure() {
    const ticks = this.ticks;
    let start = this.min;
    let end = this.max;
    super.configure();
    if (this.options.offset && ticks.length) {
      const offset = (end - start) / Math.max(ticks.length - 1, 1) / 2;
      start -= offset;
      end += offset;
    }
    this._startValue = start;
    this._endValue = end;
    this._valueRange = end - start;
  }
  getLabelForValue(value) {
    return formatNumber(value, this.chart.options.locale, this.options.ticks.format);
  }
};
var LinearScale = class extends LinearScaleBase {
  static id = "linear";
  static defaults = {
    ticks: {
      callback: Ticks.formatters.numeric
    }
  };
  determineDataLimits() {
    const { min, max } = this.getMinMax(true);
    this.min = isNumberFinite(min) ? min : 0;
    this.max = isNumberFinite(max) ? max : 1;
    this.handleTickRangeOptions();
  }
  computeTickLimit() {
    const horizontal = this.isHorizontal();
    const length = horizontal ? this.width : this.height;
    const minRotation = toRadians(this.options.ticks.minRotation);
    const ratio = (horizontal ? Math.sin(minRotation) : Math.cos(minRotation)) || 1e-3;
    const tickFont = this._resolveTickFontOptions(0);
    return Math.ceil(length / Math.min(40, tickFont.lineHeight / ratio));
  }
  getPixelForValue(value) {
    return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
  }
  getValueForPixel(pixel) {
    return this._startValue + this.getDecimalForPixel(pixel) * this._valueRange;
  }
};
var log10Floor = (v) => Math.floor(log10(v));
var changeExponent = (v, m) => Math.pow(10, log10Floor(v) + m);
function isMajor(tickVal) {
  const remain = tickVal / Math.pow(10, log10Floor(tickVal));
  return remain === 1;
}
function steps(min, max, rangeExp) {
  const rangeStep = Math.pow(10, rangeExp);
  const start = Math.floor(min / rangeStep);
  const end = Math.ceil(max / rangeStep);
  return end - start;
}
function startExp(min, max) {
  const range = max - min;
  let rangeExp = log10Floor(range);
  while (steps(min, max, rangeExp) > 10) {
    rangeExp++;
  }
  while (steps(min, max, rangeExp) < 10) {
    rangeExp--;
  }
  return Math.min(rangeExp, log10Floor(min));
}
function generateTicks(generationOptions, { min, max }) {
  min = finiteOrDefault(generationOptions.min, min);
  const ticks = [];
  const minExp = log10Floor(min);
  let exp = startExp(min, max);
  let precision = exp < 0 ? Math.pow(10, Math.abs(exp)) : 1;
  const stepSize = Math.pow(10, exp);
  const base = minExp > exp ? Math.pow(10, minExp) : 0;
  const start = Math.round((min - base) * precision) / precision;
  const offset = Math.floor((min - base) / stepSize / 10) * stepSize * 10;
  let significand = Math.floor((start - offset) / Math.pow(10, exp));
  let value = finiteOrDefault(generationOptions.min, Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision);
  while (value < max) {
    ticks.push({
      value,
      major: isMajor(value),
      significand
    });
    if (significand >= 10) {
      significand = significand < 15 ? 15 : 20;
    } else {
      significand++;
    }
    if (significand >= 20) {
      exp++;
      significand = 2;
      precision = exp >= 0 ? 1 : precision;
    }
    value = Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision;
  }
  const lastTick = finiteOrDefault(generationOptions.max, value);
  ticks.push({
    value: lastTick,
    major: isMajor(lastTick),
    significand
  });
  return ticks;
}
var LogarithmicScale = class extends Scale {
  static id = "logarithmic";
  static defaults = {
    ticks: {
      callback: Ticks.formatters.logarithmic,
      major: {
        enabled: true
      }
    }
  };
  constructor(cfg) {
    super(cfg);
    this.start = void 0;
    this.end = void 0;
    this._startValue = void 0;
    this._valueRange = 0;
  }
  parse(raw, index2) {
    const value = LinearScaleBase.prototype.parse.apply(this, [
      raw,
      index2
    ]);
    if (value === 0) {
      this._zero = true;
      return void 0;
    }
    return isNumberFinite(value) && value > 0 ? value : null;
  }
  determineDataLimits() {
    const { min, max } = this.getMinMax(true);
    this.min = isNumberFinite(min) ? Math.max(0, min) : null;
    this.max = isNumberFinite(max) ? Math.max(0, max) : null;
    if (this.options.beginAtZero) {
      this._zero = true;
    }
    if (this._zero && this.min !== this._suggestedMin && !isNumberFinite(this._userMin)) {
      this.min = min === changeExponent(this.min, 0) ? changeExponent(this.min, -1) : changeExponent(this.min, 0);
    }
    this.handleTickRangeOptions();
  }
  handleTickRangeOptions() {
    const { minDefined, maxDefined } = this.getUserBounds();
    let min = this.min;
    let max = this.max;
    const setMin = (v) => min = minDefined ? min : v;
    const setMax = (v) => max = maxDefined ? max : v;
    if (min === max) {
      if (min <= 0) {
        setMin(1);
        setMax(10);
      } else {
        setMin(changeExponent(min, -1));
        setMax(changeExponent(max, 1));
      }
    }
    if (min <= 0) {
      setMin(changeExponent(max, -1));
    }
    if (max <= 0) {
      setMax(changeExponent(min, 1));
    }
    this.min = min;
    this.max = max;
  }
  buildTicks() {
    const opts = this.options;
    const generationOptions = {
      min: this._userMin,
      max: this._userMax
    };
    const ticks = generateTicks(generationOptions, this);
    if (opts.bounds === "ticks") {
      _setMinAndMaxByKey(ticks, this, "value");
    }
    if (opts.reverse) {
      ticks.reverse();
      this.start = this.max;
      this.end = this.min;
    } else {
      this.start = this.min;
      this.end = this.max;
    }
    return ticks;
  }
  getLabelForValue(value) {
    return value === void 0 ? "0" : formatNumber(value, this.chart.options.locale, this.options.ticks.format);
  }
  configure() {
    const start = this.min;
    super.configure();
    this._startValue = log10(start);
    this._valueRange = log10(this.max) - log10(start);
  }
  getPixelForValue(value) {
    if (value === void 0 || value === 0) {
      value = this.min;
    }
    if (value === null || isNaN(value)) {
      return NaN;
    }
    return this.getPixelForDecimal(value === this.min ? 0 : (log10(value) - this._startValue) / this._valueRange);
  }
  getValueForPixel(pixel) {
    const decimal = this.getDecimalForPixel(pixel);
    return Math.pow(10, this._startValue + decimal * this._valueRange);
  }
};
function getTickBackdropHeight(opts) {
  const tickOpts = opts.ticks;
  if (tickOpts.display && opts.display) {
    const padding = toPadding(tickOpts.backdropPadding);
    return valueOrDefault(tickOpts.font && tickOpts.font.size, defaults.font.size) + padding.height;
  }
  return 0;
}
function measureLabelSize(ctx, font, label) {
  label = isArray(label) ? label : [
    label
  ];
  return {
    w: _longestText(ctx, font.string, label),
    h: label.length * font.lineHeight
  };
}
function determineLimits(angle, pos, size, min, max) {
  if (angle === min || angle === max) {
    return {
      start: pos - size / 2,
      end: pos + size / 2
    };
  } else if (angle < min || angle > max) {
    return {
      start: pos - size,
      end: pos
    };
  }
  return {
    start: pos,
    end: pos + size
  };
}
function fitWithPointLabels(scale) {
  const orig = {
    l: scale.left + scale._padding.left,
    r: scale.right - scale._padding.right,
    t: scale.top + scale._padding.top,
    b: scale.bottom - scale._padding.bottom
  };
  const limits = Object.assign({}, orig);
  const labelSizes = [];
  const padding = [];
  const valueCount = scale._pointLabels.length;
  const pointLabelOpts = scale.options.pointLabels;
  const additionalAngle = pointLabelOpts.centerPointLabels ? PI / valueCount : 0;
  for (let i = 0; i < valueCount; i++) {
    const opts = pointLabelOpts.setContext(scale.getPointLabelContext(i));
    padding[i] = opts.padding;
    const pointPosition = scale.getPointPosition(i, scale.drawingArea + padding[i], additionalAngle);
    const plFont = toFont(opts.font);
    const textSize = measureLabelSize(scale.ctx, plFont, scale._pointLabels[i]);
    labelSizes[i] = textSize;
    const angleRadians = _normalizeAngle(scale.getIndexAngle(i) + additionalAngle);
    const angle = Math.round(toDegrees(angleRadians));
    const hLimits = determineLimits(angle, pointPosition.x, textSize.w, 0, 180);
    const vLimits = determineLimits(angle, pointPosition.y, textSize.h, 90, 270);
    updateLimits(limits, orig, angleRadians, hLimits, vLimits);
  }
  scale.setCenterPoint(orig.l - limits.l, limits.r - orig.r, orig.t - limits.t, limits.b - orig.b);
  scale._pointLabelItems = buildPointLabelItems(scale, labelSizes, padding);
}
function updateLimits(limits, orig, angle, hLimits, vLimits) {
  const sin = Math.abs(Math.sin(angle));
  const cos = Math.abs(Math.cos(angle));
  let x = 0;
  let y = 0;
  if (hLimits.start < orig.l) {
    x = (orig.l - hLimits.start) / sin;
    limits.l = Math.min(limits.l, orig.l - x);
  } else if (hLimits.end > orig.r) {
    x = (hLimits.end - orig.r) / sin;
    limits.r = Math.max(limits.r, orig.r + x);
  }
  if (vLimits.start < orig.t) {
    y = (orig.t - vLimits.start) / cos;
    limits.t = Math.min(limits.t, orig.t - y);
  } else if (vLimits.end > orig.b) {
    y = (vLimits.end - orig.b) / cos;
    limits.b = Math.max(limits.b, orig.b + y);
  }
}
function createPointLabelItem(scale, index2, itemOpts) {
  const outerDistance = scale.drawingArea;
  const { extra, additionalAngle, padding, size } = itemOpts;
  const pointLabelPosition = scale.getPointPosition(index2, outerDistance + extra + padding, additionalAngle);
  const angle = Math.round(toDegrees(_normalizeAngle(pointLabelPosition.angle + HALF_PI)));
  const y = yForAngle(pointLabelPosition.y, size.h, angle);
  const textAlign = getTextAlignForAngle(angle);
  const left = leftForTextAlign(pointLabelPosition.x, size.w, textAlign);
  return {
    visible: true,
    x: pointLabelPosition.x,
    y,
    textAlign,
    left,
    top: y,
    right: left + size.w,
    bottom: y + size.h
  };
}
function isNotOverlapped(item, area) {
  if (!area) {
    return true;
  }
  const { left, top, right, bottom } = item;
  const apexesInArea = _isPointInArea({
    x: left,
    y: top
  }, area) || _isPointInArea({
    x: left,
    y: bottom
  }, area) || _isPointInArea({
    x: right,
    y: top
  }, area) || _isPointInArea({
    x: right,
    y: bottom
  }, area);
  return !apexesInArea;
}
function buildPointLabelItems(scale, labelSizes, padding) {
  const items = [];
  const valueCount = scale._pointLabels.length;
  const opts = scale.options;
  const { centerPointLabels, display } = opts.pointLabels;
  const itemOpts = {
    extra: getTickBackdropHeight(opts) / 2,
    additionalAngle: centerPointLabels ? PI / valueCount : 0
  };
  let area;
  for (let i = 0; i < valueCount; i++) {
    itemOpts.padding = padding[i];
    itemOpts.size = labelSizes[i];
    const item = createPointLabelItem(scale, i, itemOpts);
    items.push(item);
    if (display === "auto") {
      item.visible = isNotOverlapped(item, area);
      if (item.visible) {
        area = item;
      }
    }
  }
  return items;
}
function getTextAlignForAngle(angle) {
  if (angle === 0 || angle === 180) {
    return "center";
  } else if (angle < 180) {
    return "left";
  }
  return "right";
}
function leftForTextAlign(x, w, align) {
  if (align === "right") {
    x -= w;
  } else if (align === "center") {
    x -= w / 2;
  }
  return x;
}
function yForAngle(y, h, angle) {
  if (angle === 90 || angle === 270) {
    y -= h / 2;
  } else if (angle > 270 || angle < 90) {
    y -= h;
  }
  return y;
}
function drawPointLabelBox(ctx, opts, item) {
  const { left, top, right, bottom } = item;
  const { backdropColor } = opts;
  if (!isNullOrUndef(backdropColor)) {
    const borderRadius = toTRBLCorners(opts.borderRadius);
    const padding = toPadding(opts.backdropPadding);
    ctx.fillStyle = backdropColor;
    const backdropLeft = left - padding.left;
    const backdropTop = top - padding.top;
    const backdropWidth = right - left + padding.width;
    const backdropHeight = bottom - top + padding.height;
    if (Object.values(borderRadius).some((v) => v !== 0)) {
      ctx.beginPath();
      addRoundedRectPath(ctx, {
        x: backdropLeft,
        y: backdropTop,
        w: backdropWidth,
        h: backdropHeight,
        radius: borderRadius
      });
      ctx.fill();
    } else {
      ctx.fillRect(backdropLeft, backdropTop, backdropWidth, backdropHeight);
    }
  }
}
function drawPointLabels(scale, labelCount) {
  const { ctx, options: { pointLabels } } = scale;
  for (let i = labelCount - 1; i >= 0; i--) {
    const item = scale._pointLabelItems[i];
    if (!item.visible) {
      continue;
    }
    const optsAtIndex = pointLabels.setContext(scale.getPointLabelContext(i));
    drawPointLabelBox(ctx, optsAtIndex, item);
    const plFont = toFont(optsAtIndex.font);
    const { x, y, textAlign } = item;
    renderText(ctx, scale._pointLabels[i], x, y + plFont.lineHeight / 2, plFont, {
      color: optsAtIndex.color,
      textAlign,
      textBaseline: "middle"
    });
  }
}
function pathRadiusLine(scale, radius, circular, labelCount) {
  const { ctx } = scale;
  if (circular) {
    ctx.arc(scale.xCenter, scale.yCenter, radius, 0, TAU);
  } else {
    let pointPosition = scale.getPointPosition(0, radius);
    ctx.moveTo(pointPosition.x, pointPosition.y);
    for (let i = 1; i < labelCount; i++) {
      pointPosition = scale.getPointPosition(i, radius);
      ctx.lineTo(pointPosition.x, pointPosition.y);
    }
  }
}
function drawRadiusLine(scale, gridLineOpts, radius, labelCount, borderOpts) {
  const ctx = scale.ctx;
  const circular = gridLineOpts.circular;
  const { color: color2, lineWidth } = gridLineOpts;
  if (!circular && !labelCount || !color2 || !lineWidth || radius < 0) {
    return;
  }
  ctx.save();
  ctx.strokeStyle = color2;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash(borderOpts.dash || []);
  ctx.lineDashOffset = borderOpts.dashOffset;
  ctx.beginPath();
  pathRadiusLine(scale, radius, circular, labelCount);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}
function createPointLabelContext(parent, index2, label) {
  return createContext(parent, {
    label,
    index: index2,
    type: "pointLabel"
  });
}
var RadialLinearScale = class extends LinearScaleBase {
  static id = "radialLinear";
  static defaults = {
    display: true,
    animate: true,
    position: "chartArea",
    angleLines: {
      display: true,
      lineWidth: 1,
      borderDash: [],
      borderDashOffset: 0
    },
    grid: {
      circular: false
    },
    startAngle: 0,
    ticks: {
      showLabelBackdrop: true,
      callback: Ticks.formatters.numeric
    },
    pointLabels: {
      backdropColor: void 0,
      backdropPadding: 2,
      display: true,
      font: {
        size: 10
      },
      callback(label) {
        return label;
      },
      padding: 5,
      centerPointLabels: false
    }
  };
  static defaultRoutes = {
    "angleLines.color": "borderColor",
    "pointLabels.color": "color",
    "ticks.color": "color"
  };
  static descriptors = {
    angleLines: {
      _fallback: "grid"
    }
  };
  constructor(cfg) {
    super(cfg);
    this.xCenter = void 0;
    this.yCenter = void 0;
    this.drawingArea = void 0;
    this._pointLabels = [];
    this._pointLabelItems = [];
  }
  setDimensions() {
    const padding = this._padding = toPadding(getTickBackdropHeight(this.options) / 2);
    const w = this.width = this.maxWidth - padding.width;
    const h = this.height = this.maxHeight - padding.height;
    this.xCenter = Math.floor(this.left + w / 2 + padding.left);
    this.yCenter = Math.floor(this.top + h / 2 + padding.top);
    this.drawingArea = Math.floor(Math.min(w, h) / 2);
  }
  determineDataLimits() {
    const { min, max } = this.getMinMax(false);
    this.min = isNumberFinite(min) && !isNaN(min) ? min : 0;
    this.max = isNumberFinite(max) && !isNaN(max) ? max : 0;
    this.handleTickRangeOptions();
  }
  computeTickLimit() {
    return Math.ceil(this.drawingArea / getTickBackdropHeight(this.options));
  }
  generateTickLabels(ticks) {
    LinearScaleBase.prototype.generateTickLabels.call(this, ticks);
    this._pointLabels = this.getLabels().map((value, index2) => {
      const label = callback(this.options.pointLabels.callback, [
        value,
        index2
      ], this);
      return label || label === 0 ? label : "";
    }).filter((v, i) => this.chart.getDataVisibility(i));
  }
  fit() {
    const opts = this.options;
    if (opts.display && opts.pointLabels.display) {
      fitWithPointLabels(this);
    } else {
      this.setCenterPoint(0, 0, 0, 0);
    }
  }
  setCenterPoint(leftMovement, rightMovement, topMovement, bottomMovement) {
    this.xCenter += Math.floor((leftMovement - rightMovement) / 2);
    this.yCenter += Math.floor((topMovement - bottomMovement) / 2);
    this.drawingArea -= Math.min(this.drawingArea / 2, Math.max(leftMovement, rightMovement, topMovement, bottomMovement));
  }
  getIndexAngle(index2) {
    const angleMultiplier = TAU / (this._pointLabels.length || 1);
    const startAngle = this.options.startAngle || 0;
    return _normalizeAngle(index2 * angleMultiplier + toRadians(startAngle));
  }
  getDistanceFromCenterForValue(value) {
    if (isNullOrUndef(value)) {
      return NaN;
    }
    const scalingFactor = this.drawingArea / (this.max - this.min);
    if (this.options.reverse) {
      return (this.max - value) * scalingFactor;
    }
    return (value - this.min) * scalingFactor;
  }
  getValueForDistanceFromCenter(distance) {
    if (isNullOrUndef(distance)) {
      return NaN;
    }
    const scaledDistance = distance / (this.drawingArea / (this.max - this.min));
    return this.options.reverse ? this.max - scaledDistance : this.min + scaledDistance;
  }
  getPointLabelContext(index2) {
    const pointLabels = this._pointLabels || [];
    if (index2 >= 0 && index2 < pointLabels.length) {
      const pointLabel = pointLabels[index2];
      return createPointLabelContext(this.getContext(), index2, pointLabel);
    }
  }
  getPointPosition(index2, distanceFromCenter, additionalAngle = 0) {
    const angle = this.getIndexAngle(index2) - HALF_PI + additionalAngle;
    return {
      x: Math.cos(angle) * distanceFromCenter + this.xCenter,
      y: Math.sin(angle) * distanceFromCenter + this.yCenter,
      angle
    };
  }
  getPointPositionForValue(index2, value) {
    return this.getPointPosition(index2, this.getDistanceFromCenterForValue(value));
  }
  getBasePosition(index2) {
    return this.getPointPositionForValue(index2 || 0, this.getBaseValue());
  }
  getPointLabelPosition(index2) {
    const { left, top, right, bottom } = this._pointLabelItems[index2];
    return {
      left,
      top,
      right,
      bottom
    };
  }
  drawBackground() {
    const { backgroundColor, grid: { circular } } = this.options;
    if (backgroundColor) {
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      pathRadiusLine(this, this.getDistanceFromCenterForValue(this._endValue), circular, this._pointLabels.length);
      ctx.closePath();
      ctx.fillStyle = backgroundColor;
      ctx.fill();
      ctx.restore();
    }
  }
  drawGrid() {
    const ctx = this.ctx;
    const opts = this.options;
    const { angleLines, grid, border } = opts;
    const labelCount = this._pointLabels.length;
    let i, offset, position;
    if (opts.pointLabels.display) {
      drawPointLabels(this, labelCount);
    }
    if (grid.display) {
      this.ticks.forEach((tick, index2) => {
        if (index2 !== 0 || index2 === 0 && this.min < 0) {
          offset = this.getDistanceFromCenterForValue(tick.value);
          const context = this.getContext(index2);
          const optsAtIndex = grid.setContext(context);
          const optsAtIndexBorder = border.setContext(context);
          drawRadiusLine(this, optsAtIndex, offset, labelCount, optsAtIndexBorder);
        }
      });
    }
    if (angleLines.display) {
      ctx.save();
      for (i = labelCount - 1; i >= 0; i--) {
        const optsAtIndex = angleLines.setContext(this.getPointLabelContext(i));
        const { color: color2, lineWidth } = optsAtIndex;
        if (!lineWidth || !color2) {
          continue;
        }
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = color2;
        ctx.setLineDash(optsAtIndex.borderDash);
        ctx.lineDashOffset = optsAtIndex.borderDashOffset;
        offset = this.getDistanceFromCenterForValue(opts.reverse ? this.min : this.max);
        position = this.getPointPosition(i, offset);
        ctx.beginPath();
        ctx.moveTo(this.xCenter, this.yCenter);
        ctx.lineTo(position.x, position.y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  drawBorder() {
  }
  drawLabels() {
    const ctx = this.ctx;
    const opts = this.options;
    const tickOpts = opts.ticks;
    if (!tickOpts.display) {
      return;
    }
    const startAngle = this.getIndexAngle(0);
    let offset, width;
    ctx.save();
    ctx.translate(this.xCenter, this.yCenter);
    ctx.rotate(startAngle);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    this.ticks.forEach((tick, index2) => {
      if (index2 === 0 && this.min >= 0 && !opts.reverse) {
        return;
      }
      const optsAtIndex = tickOpts.setContext(this.getContext(index2));
      const tickFont = toFont(optsAtIndex.font);
      offset = this.getDistanceFromCenterForValue(this.ticks[index2].value);
      if (optsAtIndex.showLabelBackdrop) {
        ctx.font = tickFont.string;
        width = ctx.measureText(tick.label).width;
        ctx.fillStyle = optsAtIndex.backdropColor;
        const padding = toPadding(optsAtIndex.backdropPadding);
        ctx.fillRect(-width / 2 - padding.left, -offset - tickFont.size / 2 - padding.top, width + padding.width, tickFont.size + padding.height);
      }
      renderText(ctx, tick.label, 0, -offset, tickFont, {
        color: optsAtIndex.color,
        strokeColor: optsAtIndex.textStrokeColor,
        strokeWidth: optsAtIndex.textStrokeWidth
      });
    });
    ctx.restore();
  }
  drawTitle() {
  }
};
var INTERVALS = {
  millisecond: {
    common: true,
    size: 1,
    steps: 1e3
  },
  second: {
    common: true,
    size: 1e3,
    steps: 60
  },
  minute: {
    common: true,
    size: 6e4,
    steps: 60
  },
  hour: {
    common: true,
    size: 36e5,
    steps: 24
  },
  day: {
    common: true,
    size: 864e5,
    steps: 30
  },
  week: {
    common: false,
    size: 6048e5,
    steps: 4
  },
  month: {
    common: true,
    size: 2628e6,
    steps: 12
  },
  quarter: {
    common: false,
    size: 7884e6,
    steps: 4
  },
  year: {
    common: true,
    size: 3154e7
  }
};
var UNITS = /* @__PURE__ */ Object.keys(INTERVALS);
function sorter(a, b) {
  return a - b;
}
function parse(scale, input2) {
  if (isNullOrUndef(input2)) {
    return null;
  }
  const adapter = scale._adapter;
  const { parser, round: round2, isoWeekday } = scale._parseOpts;
  let value = input2;
  if (typeof parser === "function") {
    value = parser(value);
  }
  if (!isNumberFinite(value)) {
    value = typeof parser === "string" ? adapter.parse(value, parser) : adapter.parse(value);
  }
  if (value === null) {
    return null;
  }
  if (round2) {
    value = round2 === "week" && (isNumber(isoWeekday) || isoWeekday === true) ? adapter.startOf(value, "isoWeek", isoWeekday) : adapter.startOf(value, round2);
  }
  return +value;
}
function determineUnitForAutoTicks(minUnit, min, max, capacity) {
  const ilen = UNITS.length;
  for (let i = UNITS.indexOf(minUnit); i < ilen - 1; ++i) {
    const interval = INTERVALS[UNITS[i]];
    const factor = interval.steps ? interval.steps : Number.MAX_SAFE_INTEGER;
    if (interval.common && Math.ceil((max - min) / (factor * interval.size)) <= capacity) {
      return UNITS[i];
    }
  }
  return UNITS[ilen - 1];
}
function determineUnitForFormatting(scale, numTicks, minUnit, min, max) {
  for (let i = UNITS.length - 1; i >= UNITS.indexOf(minUnit); i--) {
    const unit = UNITS[i];
    if (INTERVALS[unit].common && scale._adapter.diff(max, min, unit) >= numTicks - 1) {
      return unit;
    }
  }
  return UNITS[minUnit ? UNITS.indexOf(minUnit) : 0];
}
function determineMajorUnit(unit) {
  for (let i = UNITS.indexOf(unit) + 1, ilen = UNITS.length; i < ilen; ++i) {
    if (INTERVALS[UNITS[i]].common) {
      return UNITS[i];
    }
  }
}
function addTick(ticks, time, timestamps) {
  if (!timestamps) {
    ticks[time] = true;
  } else if (timestamps.length) {
    const { lo, hi } = _lookup(timestamps, time);
    const timestamp = timestamps[lo] >= time ? timestamps[lo] : timestamps[hi];
    ticks[timestamp] = true;
  }
}
function setMajorTicks(scale, ticks, map4, majorUnit) {
  const adapter = scale._adapter;
  const first = +adapter.startOf(ticks[0].value, majorUnit);
  const last = ticks[ticks.length - 1].value;
  let major, index2;
  for (major = first; major <= last; major = +adapter.add(major, 1, majorUnit)) {
    index2 = map4[major];
    if (index2 >= 0) {
      ticks[index2].major = true;
    }
  }
  return ticks;
}
function ticksFromTimestamps(scale, values, majorUnit) {
  const ticks = [];
  const map4 = {};
  const ilen = values.length;
  let i, value;
  for (i = 0; i < ilen; ++i) {
    value = values[i];
    map4[value] = i;
    ticks.push({
      value,
      major: false
    });
  }
  return ilen === 0 || !majorUnit ? ticks : setMajorTicks(scale, ticks, map4, majorUnit);
}
var TimeScale = class extends Scale {
  static id = "time";
  static defaults = {
    bounds: "data",
    adapters: {},
    time: {
      parser: false,
      unit: false,
      round: false,
      isoWeekday: false,
      minUnit: "millisecond",
      displayFormats: {}
    },
    ticks: {
      source: "auto",
      callback: false,
      major: {
        enabled: false
      }
    }
  };
  constructor(props) {
    super(props);
    this._cache = {
      data: [],
      labels: [],
      all: []
    };
    this._unit = "day";
    this._majorUnit = void 0;
    this._offsets = {};
    this._normalized = false;
    this._parseOpts = void 0;
  }
  init(scaleOpts, opts = {}) {
    const time = scaleOpts.time || (scaleOpts.time = {});
    const adapter = this._adapter = new adapters._date(scaleOpts.adapters.date);
    adapter.init(opts);
    mergeIf(time.displayFormats, adapter.formats());
    this._parseOpts = {
      parser: time.parser,
      round: time.round,
      isoWeekday: time.isoWeekday
    };
    super.init(scaleOpts);
    this._normalized = opts.normalized;
  }
  parse(raw, index2) {
    if (raw === void 0) {
      return null;
    }
    return parse(this, raw);
  }
  beforeLayout() {
    super.beforeLayout();
    this._cache = {
      data: [],
      labels: [],
      all: []
    };
  }
  determineDataLimits() {
    const options = this.options;
    const adapter = this._adapter;
    const unit = options.time.unit || "day";
    let { min, max, minDefined, maxDefined } = this.getUserBounds();
    function _applyBounds(bounds) {
      if (!minDefined && !isNaN(bounds.min)) {
        min = Math.min(min, bounds.min);
      }
      if (!maxDefined && !isNaN(bounds.max)) {
        max = Math.max(max, bounds.max);
      }
    }
    if (!minDefined || !maxDefined) {
      _applyBounds(this._getLabelBounds());
      if (options.bounds !== "ticks" || options.ticks.source !== "labels") {
        _applyBounds(this.getMinMax(false));
      }
    }
    min = isNumberFinite(min) && !isNaN(min) ? min : +adapter.startOf(Date.now(), unit);
    max = isNumberFinite(max) && !isNaN(max) ? max : +adapter.endOf(Date.now(), unit) + 1;
    this.min = Math.min(min, max - 1);
    this.max = Math.max(min + 1, max);
  }
  _getLabelBounds() {
    const arr = this.getLabelTimestamps();
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    if (arr.length) {
      min = arr[0];
      max = arr[arr.length - 1];
    }
    return {
      min,
      max
    };
  }
  buildTicks() {
    const options = this.options;
    const timeOpts = options.time;
    const tickOpts = options.ticks;
    const timestamps = tickOpts.source === "labels" ? this.getLabelTimestamps() : this._generate();
    if (options.bounds === "ticks" && timestamps.length) {
      this.min = this._userMin || timestamps[0];
      this.max = this._userMax || timestamps[timestamps.length - 1];
    }
    const min = this.min;
    const max = this.max;
    const ticks = _filterBetween(timestamps, min, max);
    this._unit = timeOpts.unit || (tickOpts.autoSkip ? determineUnitForAutoTicks(timeOpts.minUnit, this.min, this.max, this._getLabelCapacity(min)) : determineUnitForFormatting(this, ticks.length, timeOpts.minUnit, this.min, this.max));
    this._majorUnit = !tickOpts.major.enabled || this._unit === "year" ? void 0 : determineMajorUnit(this._unit);
    this.initOffsets(timestamps);
    if (options.reverse) {
      ticks.reverse();
    }
    return ticksFromTimestamps(this, ticks, this._majorUnit);
  }
  afterAutoSkip() {
    if (this.options.offsetAfterAutoskip) {
      this.initOffsets(this.ticks.map((tick) => +tick.value));
    }
  }
  initOffsets(timestamps = []) {
    let start = 0;
    let end = 0;
    let first, last;
    if (this.options.offset && timestamps.length) {
      first = this.getDecimalForValue(timestamps[0]);
      if (timestamps.length === 1) {
        start = 1 - first;
      } else {
        start = (this.getDecimalForValue(timestamps[1]) - first) / 2;
      }
      last = this.getDecimalForValue(timestamps[timestamps.length - 1]);
      if (timestamps.length === 1) {
        end = last;
      } else {
        end = (last - this.getDecimalForValue(timestamps[timestamps.length - 2])) / 2;
      }
    }
    const limit = timestamps.length < 3 ? 0.5 : 0.25;
    start = _limitValue(start, 0, limit);
    end = _limitValue(end, 0, limit);
    this._offsets = {
      start,
      end,
      factor: 1 / (start + 1 + end)
    };
  }
  _generate() {
    const adapter = this._adapter;
    const min = this.min;
    const max = this.max;
    const options = this.options;
    const timeOpts = options.time;
    const minor = timeOpts.unit || determineUnitForAutoTicks(timeOpts.minUnit, min, max, this._getLabelCapacity(min));
    const stepSize = valueOrDefault(options.ticks.stepSize, 1);
    const weekday = minor === "week" ? timeOpts.isoWeekday : false;
    const hasWeekday = isNumber(weekday) || weekday === true;
    const ticks = {};
    let first = min;
    let time, count;
    if (hasWeekday) {
      first = +adapter.startOf(first, "isoWeek", weekday);
    }
    first = +adapter.startOf(first, hasWeekday ? "day" : minor);
    if (adapter.diff(max, min, minor) > 1e5 * stepSize) {
      throw new Error(min + " and " + max + " are too far apart with stepSize of " + stepSize + " " + minor);
    }
    const timestamps = options.ticks.source === "data" && this.getDataTimestamps();
    for (time = first, count = 0; time < max; time = +adapter.add(time, stepSize, minor), count++) {
      addTick(ticks, time, timestamps);
    }
    if (time === max || options.bounds === "ticks" || count === 1) {
      addTick(ticks, time, timestamps);
    }
    return Object.keys(ticks).sort(sorter).map((x) => +x);
  }
  getLabelForValue(value) {
    const adapter = this._adapter;
    const timeOpts = this.options.time;
    if (timeOpts.tooltipFormat) {
      return adapter.format(value, timeOpts.tooltipFormat);
    }
    return adapter.format(value, timeOpts.displayFormats.datetime);
  }
  format(value, format) {
    const options = this.options;
    const formats = options.time.displayFormats;
    const unit = this._unit;
    const fmt = format || formats[unit];
    return this._adapter.format(value, fmt);
  }
  _tickFormatFunction(time, index2, ticks, format) {
    const options = this.options;
    const formatter = options.ticks.callback;
    if (formatter) {
      return callback(formatter, [
        time,
        index2,
        ticks
      ], this);
    }
    const formats = options.time.displayFormats;
    const unit = this._unit;
    const majorUnit = this._majorUnit;
    const minorFormat = unit && formats[unit];
    const majorFormat = majorUnit && formats[majorUnit];
    const tick = ticks[index2];
    const major = majorUnit && majorFormat && tick && tick.major;
    return this._adapter.format(time, format || (major ? majorFormat : minorFormat));
  }
  generateTickLabels(ticks) {
    let i, ilen, tick;
    for (i = 0, ilen = ticks.length; i < ilen; ++i) {
      tick = ticks[i];
      tick.label = this._tickFormatFunction(tick.value, i, ticks);
    }
  }
  getDecimalForValue(value) {
    return value === null ? NaN : (value - this.min) / (this.max - this.min);
  }
  getPixelForValue(value) {
    const offsets = this._offsets;
    const pos = this.getDecimalForValue(value);
    return this.getPixelForDecimal((offsets.start + pos) * offsets.factor);
  }
  getValueForPixel(pixel) {
    const offsets = this._offsets;
    const pos = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
    return this.min + pos * (this.max - this.min);
  }
  _getLabelSize(label) {
    const ticksOpts = this.options.ticks;
    const tickLabelWidth = this.ctx.measureText(label).width;
    const angle = toRadians(this.isHorizontal() ? ticksOpts.maxRotation : ticksOpts.minRotation);
    const cosRotation = Math.cos(angle);
    const sinRotation = Math.sin(angle);
    const tickFontSize = this._resolveTickFontOptions(0).size;
    return {
      w: tickLabelWidth * cosRotation + tickFontSize * sinRotation,
      h: tickLabelWidth * sinRotation + tickFontSize * cosRotation
    };
  }
  _getLabelCapacity(exampleTime) {
    const timeOpts = this.options.time;
    const displayFormats = timeOpts.displayFormats;
    const format = displayFormats[timeOpts.unit] || displayFormats.millisecond;
    const exampleLabel = this._tickFormatFunction(exampleTime, 0, ticksFromTimestamps(this, [
      exampleTime
    ], this._majorUnit), format);
    const size = this._getLabelSize(exampleLabel);
    const capacity = Math.floor(this.isHorizontal() ? this.width / size.w : this.height / size.h) - 1;
    return capacity > 0 ? capacity : 1;
  }
  getDataTimestamps() {
    let timestamps = this._cache.data || [];
    let i, ilen;
    if (timestamps.length) {
      return timestamps;
    }
    const metas = this.getMatchingVisibleMetas();
    if (this._normalized && metas.length) {
      return this._cache.data = metas[0].controller.getAllParsedValues(this);
    }
    for (i = 0, ilen = metas.length; i < ilen; ++i) {
      timestamps = timestamps.concat(metas[i].controller.getAllParsedValues(this));
    }
    return this._cache.data = this.normalize(timestamps);
  }
  getLabelTimestamps() {
    const timestamps = this._cache.labels || [];
    let i, ilen;
    if (timestamps.length) {
      return timestamps;
    }
    const labels = this.getLabels();
    for (i = 0, ilen = labels.length; i < ilen; ++i) {
      timestamps.push(parse(this, labels[i]));
    }
    return this._cache.labels = this._normalized ? timestamps : this.normalize(timestamps);
  }
  normalize(values) {
    return _arrayUnique(values.sort(sorter));
  }
};
function interpolate2(table, val, reverse) {
  let lo = 0;
  let hi = table.length - 1;
  let prevSource, nextSource, prevTarget, nextTarget;
  if (reverse) {
    if (val >= table[lo].pos && val <= table[hi].pos) {
      ({ lo, hi } = _lookupByKey(table, "pos", val));
    }
    ({ pos: prevSource, time: prevTarget } = table[lo]);
    ({ pos: nextSource, time: nextTarget } = table[hi]);
  } else {
    if (val >= table[lo].time && val <= table[hi].time) {
      ({ lo, hi } = _lookupByKey(table, "time", val));
    }
    ({ time: prevSource, pos: prevTarget } = table[lo]);
    ({ time: nextSource, pos: nextTarget } = table[hi]);
  }
  const span = nextSource - prevSource;
  return span ? prevTarget + (nextTarget - prevTarget) * (val - prevSource) / span : prevTarget;
}
var TimeSeriesScale = class extends TimeScale {
  static id = "timeseries";
  static defaults = TimeScale.defaults;
  constructor(props) {
    super(props);
    this._table = [];
    this._minPos = void 0;
    this._tableRange = void 0;
  }
  initOffsets() {
    const timestamps = this._getTimestampsForTable();
    const table = this._table = this.buildLookupTable(timestamps);
    this._minPos = interpolate2(table, this.min);
    this._tableRange = interpolate2(table, this.max) - this._minPos;
    super.initOffsets(timestamps);
  }
  buildLookupTable(timestamps) {
    const { min, max } = this;
    const items = [];
    const table = [];
    let i, ilen, prev, curr, next;
    for (i = 0, ilen = timestamps.length; i < ilen; ++i) {
      curr = timestamps[i];
      if (curr >= min && curr <= max) {
        items.push(curr);
      }
    }
    if (items.length < 2) {
      return [
        {
          time: min,
          pos: 0
        },
        {
          time: max,
          pos: 1
        }
      ];
    }
    for (i = 0, ilen = items.length; i < ilen; ++i) {
      next = items[i + 1];
      prev = items[i - 1];
      curr = items[i];
      if (Math.round((next + prev) / 2) !== curr) {
        table.push({
          time: curr,
          pos: i / (ilen - 1)
        });
      }
    }
    return table;
  }
  _generate() {
    const min = this.min;
    const max = this.max;
    let timestamps = super.getDataTimestamps();
    if (!timestamps.includes(min) || !timestamps.length) {
      timestamps.splice(0, 0, min);
    }
    if (!timestamps.includes(max) || timestamps.length === 1) {
      timestamps.push(max);
    }
    return timestamps.sort((a, b) => a - b);
  }
  _getTimestampsForTable() {
    let timestamps = this._cache.all || [];
    if (timestamps.length) {
      return timestamps;
    }
    const data = this.getDataTimestamps();
    const label = this.getLabelTimestamps();
    if (data.length && label.length) {
      timestamps = this.normalize(data.concat(label));
    } else {
      timestamps = data.length ? data : label;
    }
    timestamps = this._cache.all = timestamps;
    return timestamps;
  }
  getDecimalForValue(value) {
    return (interpolate2(this._table, value) - this._minPos) / this._tableRange;
  }
  getValueForPixel(pixel) {
    const offsets = this._offsets;
    const decimal = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
    return interpolate2(this._table, decimal * this._tableRange + this._minPos, true);
  }
};
var scales = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  RadialLinearScale,
  TimeScale,
  TimeSeriesScale
});
var registerables = [
  controllers,
  elements,
  plugins,
  scales
];

// node_modules/chart.js/auto/auto.js
Chart.register(...registerables);
var auto_default = Chart;

// node_modules/primeng/fesm2022/primeng-chart.mjs
var inlineStyles = { root: ({ instance }) => ({
  display: "block",
  position: "relative",
  width: instance.width(),
  height: instance.height()
}) };
var classes = { root: "p-chart" };
var ChartStyle = class ChartStyle2 extends BaseStyle {
  name = "chart";
  classes = classes;
  inlineStyles = inlineStyles;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275ChartStyle_BaseFactory = void 0;
    return function ChartStyle_Factory(__ngFactoryType__) {
      return (\u0275ChartStyle_BaseFactory || (\u0275ChartStyle_BaseFactory = \u0275\u0275getInheritedFactory(ChartStyle2)))(__ngFactoryType__ || ChartStyle2);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: ChartStyle2,
    factory: ChartStyle2.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartStyle, [{ type: Injectable }], null, null);
})();
var ChartClasses;
(function(ChartClasses2) {
  ChartClasses2["root"] = "p-chart";
})(ChartClasses || (ChartClasses = {}));
var CHART_INSTANCE = new InjectionToken("CHART_INSTANCE");
var UIChart = class UIChart2 extends BaseComponent {
  componentName = "Chart";
  $pcChart = inject(CHART_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, { self: true });
  type = input(...ngDevMode ? [void 0, { debugName: "type" }] : (
    /* istanbul ignore next */
    []
  ));
  plugins = input([], ...ngDevMode ? [{ debugName: "plugins" }] : (
    /* istanbul ignore next */
    []
  ));
  width = input(...ngDevMode ? [void 0, { debugName: "width" }] : (
    /* istanbul ignore next */
    []
  ));
  height = input(...ngDevMode ? [void 0, { debugName: "height" }] : (
    /* istanbul ignore next */
    []
  ));
  responsive = input(true, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "responsive" } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: booleanAttribute
  }));
  ariaLabel = input(...ngDevMode ? [void 0, { debugName: "ariaLabel" }] : (
    /* istanbul ignore next */
    []
  ));
  ariaLabelledBy = input(...ngDevMode ? [void 0, { debugName: "ariaLabelledBy" }] : (
    /* istanbul ignore next */
    []
  ));
  data = input(...ngDevMode ? [void 0, { debugName: "data" }] : (
    /* istanbul ignore next */
    []
  ));
  options = input({}, ...ngDevMode ? [{ debugName: "options" }] : (
    /* istanbul ignore next */
    []
  ));
  onDataSelect = output();
  _componentStyle = inject(ChartStyle);
  initialized = false;
  chart = null;
  constructor() {
    super();
    effect(() => {
      const data = this.data();
      const options = this.options();
      if (this.initialized && (data || options)) this.reinit();
    });
  }
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptms(["host", "root"]));
  }
  canvasWidth() {
    return this.responsive() && !this.width() ? null : this.width();
  }
  canvasHeight() {
    return this.responsive() && !this.height() ? null : this.height();
  }
  onAfterViewInit() {
    this.initChart();
    this.initialized = true;
  }
  onCanvasClick(event) {
    if (this.chart) {
      const element = this.chart.getElementsAtEventForMode(event, "nearest", { intersect: true }, false);
      const dataset = this.chart.getElementsAtEventForMode(event, "dataset", { intersect: true }, false);
      if (element && element[0] && dataset) this.onDataSelect.emit({
        originalEvent: event,
        element: element[0],
        dataset
      });
    }
  }
  initChart() {
    if (isPlatformBrowser(this.platformId)) {
      const opts = this.options() || {};
      opts.responsive = this.responsive();
      if (opts.responsive && (this.height() || this.width())) opts.maintainAspectRatio = false;
      const type = this.type();
      const data = this.data();
      if (!type || !data) return;
      this.chart = new auto_default(this.el.nativeElement.children[0], {
        type,
        data,
        options: this.options(),
        plugins: this.plugins()
      });
    }
  }
  getCanvas() {
    return this.el.nativeElement.children[0];
  }
  getBase64Image() {
    return this.chart?.toBase64Image() ?? "";
  }
  generateLegend() {
    if (this.chart) return this.chart.generateLegend();
  }
  refresh() {
    if (this.chart) this.chart.update();
  }
  reinit() {
    if (this.chart) {
      this.chart.destroy();
      this.initChart();
    }
  }
  onDestroy() {
    if (this.chart) {
      this.chart.destroy();
      this.initialized = false;
      this.chart = null;
    }
  }
  static \u0275fac = function UIChart_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || UIChart2)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: UIChart2,
    selectors: [["p-chart"]],
    hostVars: 4,
    hostBindings: function UIChart_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275styleMap(ctx.sx("root"));
        \u0275\u0275classMap(ctx.cx("root"));
      }
    },
    inputs: {
      type: [1, "type"],
      plugins: [1, "plugins"],
      width: [1, "width"],
      height: [1, "height"],
      responsive: [1, "responsive"],
      ariaLabel: [1, "ariaLabel"],
      ariaLabelledBy: [1, "ariaLabelledBy"],
      data: [1, "data"],
      options: [1, "options"]
    },
    outputs: {
      onDataSelect: "onDataSelect"
    },
    features: [\u0275\u0275ProvidersFeature([ChartStyle, {
      provide: CHART_INSTANCE,
      useExisting: UIChart2
    }]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
    decls: 1,
    vars: 5,
    consts: [["role", "img", 3, "click", "pBind"]],
    template: function UIChart_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "canvas", 0);
        \u0275\u0275listener("click", function UIChart_Template_canvas_click_0_listener($event) {
          return ctx.onCanvasClick($event);
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("pBind", ctx.ptm("canvas"));
        \u0275\u0275attribute("aria-label", ctx.ariaLabel())("aria-labelledby", ctx.ariaLabelledBy())("width", ctx.canvasWidth())("height", ctx.canvasHeight());
      }
    },
    dependencies: [SharedModule, BindModule, Bind],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UIChart, [{
    type: Component,
    args: [{
      selector: "p-chart",
      standalone: true,
      imports: [SharedModule, BindModule],
      template: ` <canvas role="img" [attr.aria-label]="ariaLabel()" [attr.aria-labelledby]="ariaLabelledBy()" [attr.width]="canvasWidth()" [attr.height]="canvasHeight()" (click)="onCanvasClick($event)" [pBind]="ptm('canvas')"></canvas> `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class]": "cx('root')",
        "[style]": "sx('root')"
      },
      providers: [ChartStyle, {
        provide: CHART_INSTANCE,
        useExisting: UIChart
      }],
      hostDirectives: [Bind]
    }]
  }], () => [], {
    type: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "type",
        required: false
      }]
    }],
    plugins: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "plugins",
        required: false
      }]
    }],
    width: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "width",
        required: false
      }]
    }],
    height: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "height",
        required: false
      }]
    }],
    responsive: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "responsive",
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
    ariaLabelledBy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaLabelledBy",
        required: false
      }]
    }],
    data: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "data",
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
    onDataSelect: [{
      type: Output,
      args: ["onDataSelect"]
    }]
  });
})();
var ChartModule = class ChartModule2 {
  static \u0275fac = function ChartModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ChartModule2)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: ChartModule2,
    imports: [UIChart, SharedModule],
    exports: [UIChart, SharedModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [UIChart, SharedModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartModule, [{
    type: NgModule,
    args: [{
      imports: [UIChart, SharedModule],
      exports: [UIChart, SharedModule]
    }]
  }], null, null);
})();

// src/app/services/user.service.ts
var UserService = class _UserService {
  constructor(http) {
    this.http = http;
  }
  http;
  USERS_STORAGE_KEY = "taskflow_admin_users";
  // Master reactive users list (only pre-populated with local mock data when useMockData is true)
  usersSignal = signal(
    environment.useMockData ? this.initializeUsers() : [],
    ...ngDevMode ? [{ debugName: "usersSignal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Public readonly users
  users = this.usersSignal.asReadonly();
  // Summary statistics
  totalUsers = computed(
    () => this.usersSignal().length,
    ...ngDevMode ? [{ debugName: "totalUsers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeUsers = computed(
    () => this.usersSignal().filter((u) => u.status === "ACTIVE").length,
    ...ngDevMode ? [{ debugName: "activeUsers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  inactiveUsers = computed(
    () => this.usersSignal().filter((u) => u.status === "INACTIVE").length,
    ...ngDevMode ? [{ debugName: "inactiveUsers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  authService = inject(AuthService);
  /**
   * Fetch all registered users for Admin table
   */
  getUsers() {
    if (environment.useMockData) {
      return of(this.usersSignal()).pipe(delay(250));
    }
    return this.http.get(`${environment.apiUrl}/admin/users`).pipe(tap((users) => this.usersSignal.set(users)));
  }
  /**
   * Toggle user account status (Activate / Deactivate)
   */
  toggleUserStatus(userId) {
    const current = this.usersSignal().find((u) => u.id === userId);
    if (!current) {
      return throwError(() => new Error("User not found."));
    }
    const nextStatus = current.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    if (environment.useMockData) {
      let updatedUser = null;
      this.usersSignal.update((users) => users.map((u) => {
        if (u.id === userId) {
          updatedUser = __spreadProps(__spreadValues({}, u), { status: nextStatus, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
          return updatedUser;
        }
        return u;
      }));
      this.persistUsers();
      try {
        const authDbRaw = localStorage.getItem("taskflow_auth_users_db");
        if (authDbRaw) {
          const authUsers = JSON.parse(authDbRaw);
          const idx = authUsers.findIndex((u) => u.id === userId || updatedUser && u.email?.toLowerCase() === updatedUser.email?.toLowerCase());
          if (idx >= 0) {
            authUsers[idx].status = nextStatus;
            localStorage.setItem("taskflow_auth_users_db", JSON.stringify(authUsers));
          }
        }
      } catch {
      }
      return of(updatedUser).pipe(delay(300));
    }
    return this.http.patch(`${environment.apiUrl}/admin/users/${userId}/status`, { status: nextStatus }).pipe(tap((updated) => {
      this.usersSignal.update((users) => users.map((u) => u.id === userId ? updated : u));
    }));
  }
  // --- Mock Store Initialization ---
  initializeUsers() {
    let users = [];
    const saved = localStorage.getItem(this.USERS_STORAGE_KEY);
    if (saved) {
      try {
        users = JSON.parse(saved);
      } catch {
        users = [];
      }
    }
    if (!users || users.length === 0) {
      users = [
        {
          id: "adm-shruti",
          name: "angrevyas",
          email: "angrevyas@gmail.com",
          role: "ADMIN",
          status: "ACTIVE",
          createdAt: "2026-11-01T09:00:00.000Z"
        },
        {
          id: "adm-test",
          name: "System Administrator",
          email: "admin@taskflow.dev",
          role: "ADMIN",
          status: "ACTIVE",
          createdAt: "2026-10-15T08:00:00.000Z"
        },
        {
          id: "usr-test",
          name: "Standard User",
          email: "user@taskflow.dev",
          role: "USER",
          status: "ACTIVE",
          createdAt: "2026-11-05T11:20:00.000Z"
        },
        {
          id: "usr-shruti",
          name: "Shruti Naik",
          email: "naikshruti015@gmail.com",
          role: "USER",
          status: "ACTIVE",
          createdAt: "2026-11-19T10:00:00.000Z"
        },
        {
          id: "usr-3",
          name: "Rohan Verma",
          email: "rohan.v@taskflow.dev",
          role: "USER",
          status: "ACTIVE",
          createdAt: "2026-11-10T14:45:00.000Z"
        },
        {
          id: "usr-4",
          name: "Priya Patel",
          email: "priya.p@taskflow.dev",
          role: "USER",
          status: "INACTIVE",
          createdAt: "2026-11-12T16:10:00.000Z"
        }
      ];
    }
    const adminIndex = users.findIndex((u) => u.email.toLowerCase() === "angrevyas@gmail.com");
    if (adminIndex >= 0) {
      if (users[adminIndex].name !== "angrevyas") {
        users[adminIndex].name = "angrevyas";
      }
    } else {
      users.unshift({
        id: "adm-shruti",
        name: "angrevyas",
        email: "angrevyas@gmail.com",
        role: "ADMIN",
        status: "ACTIVE",
        createdAt: "2026-11-01T09:00:00.000Z"
      });
    }
    const shrutiIndex = users.findIndex((u) => u.email.toLowerCase() === "naikshruti015@gmail.com");
    if (shrutiIndex === -1) {
      users.push({
        id: "usr-shruti",
        name: "Shruti Naik",
        email: "naikshruti015@gmail.com",
        role: "USER",
        status: "ACTIVE",
        createdAt: "2026-11-19T10:00:00.000Z"
      });
    }
    try {
      const authDbRaw = localStorage.getItem("taskflow_auth_users_db");
      if (authDbRaw) {
        const authUsers = JSON.parse(authDbRaw);
        for (const au of authUsers) {
          if (!users.some((u) => u.email.toLowerCase() === au.email.toLowerCase())) {
            const _a = au, { passwordHash } = _a, cleanUser = __objRest(_a, ["passwordHash"]);
            users.push(cleanUser);
          }
        }
      }
    } catch {
    }
    localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(users));
    return users;
  }
  persistUsers() {
    localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(this.usersSignal()));
  }
  static \u0275fac = function UserService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/services/ai-monitor.service.ts
var COMPARISON_HISTORY_STORAGE_KEY = "taskflow_ai_comparisons_history";
var EVALUATION_WEIGHTS = {
  responseQuality: 0.25,
  actionability: 0.2,
  taskRelevance: 0.2,
  completeness: 0.15,
  personalization: 0.1,
  feasibility: 0.1
};
var AiMonitorService = class _AiMonitorService {
  http = inject(HttpClient);
  userService = inject(UserService);
  taskService = inject(TaskService);
  authService = inject(AuthService);
  // Reactive State Signals
  selectedProvider = signal(
    "gemini",
    ...ngDevMode ? [{ debugName: "selectedProvider" }] : (
      /* istanbul ignore next */
      []
    )
  );
  summary = signal(
    {
      totalActiveUsers: 0,
      usersWithAtRiskTasks: 0,
      totalLongPendingTasks: 0,
      usersRecommendedForReview: 0
    },
    ...ngDevMode ? [{ debugName: "summary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  atRiskUsers = signal(
    [],
    ...ngDevMode ? [{ debugName: "atRiskUsers" }] : (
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
  isAnalyzing = signal(
    false,
    ...ngDevMode ? [{ debugName: "isAnalyzing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Saved Comparison History (Section 15)
  comparisonHistory = signal(
    this.loadStoredComparisons(),
    ...ngDevMode ? [{ debugName: "comparisonHistory" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Set active AI Provider (Admin chooses ONE at a time: Gemini or Grok)
   */
  setProvider(provider) {
    this.selectedProvider.set(provider);
  }
  /**
   * Analyze user with currently selected AI Provider
   */
  analyzeWithActiveProvider(user) {
    return this.selectedProvider() === "gemini" ? this.analyzeWithGemini(user) : this.analyzeWithGrok(user);
  }
  /**
   * Fetch At-Risk Users from Backend or Mock Engine
   */
  getAtRiskUsers() {
    this.isLoading.set(true);
    if (environment.useMockData) {
      const data = this.computeMockAtRiskUsers();
      this.summary.set(data.summary);
      this.atRiskUsers.set(data.users);
      this.isLoading.set(false);
      return of(data);
    }
    return this.http.get(`${environment.apiUrl}/admin/ai/user-monitor`).pipe(tap((data) => {
      this.summary.set(data.summary);
      this.atRiskUsers.set(data.users);
      this.isLoading.set(false);
    }), catchError((err) => {
      this.isLoading.set(false);
      return throwError(() => err);
    }));
  }
  /**
   * Analyze User with Gemini API
   */
  analyzeWithGemini(user) {
    if (environment.useMockData) {
      const startTime = Date.now();
      const mockResult = this.generateMockGeminiResult(user, startTime);
      this.attachAnalysisToUser(user.id, "gemini", mockResult);
      return of(mockResult);
    }
    return this.http.post(`${environment.apiUrl}/admin/ai/analyze/gemini`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(tap((res) => this.attachAnalysisToUser(user.id, "gemini", res)));
  }
  /**
   * Analyze User with Grok API (xAI)
   */
  analyzeWithGrok(user) {
    if (environment.useMockData) {
      const startTime = Date.now();
      const mockResult = this.generateMockGrokResult(user, startTime);
      this.attachAnalysisToUser(user.id, "grok", mockResult);
      return of(mockResult);
    }
    return this.http.post(`${environment.apiUrl}/admin/ai/analyze/grok`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(tap((res) => this.attachAnalysisToUser(user.id, "grok", res)));
  }
  /**
   * Advanced Multi-Criteria Side-by-Side Model Comparison (Sections 5-12)
   */
  compareModels(target) {
    const isTask = !("totalPending" in target);
    const user = isTask ? this.convertTaskToAtRiskContext(target) : target;
    if (environment.useMockData) {
      const gemini = this.generateMockGeminiResult(user, Date.now() - 320);
      gemini.responseTimeMs = 320;
      const grok = this.generateMockGrokResult(user, Date.now() - 480);
      grok.responseTimeMs = 480;
      const geminiEval = this.evaluateModel(gemini, user, "Gemini 1.5 Flash");
      const grokEval = this.evaluateModel(grok, user, "Grok-beta");
      gemini.evaluation = geminiEval;
      grok.evaluation = grokEval;
      const { verdict, consensus } = this.buildVerdictAndConsensus(geminiEval, grokEval, gemini, grok, user);
      const comparison = {
        id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        prompt: `Audit task backlog for ${user.name} (${user.totalPending} pending tasks, ${user.pending7Days} dormant for 7+ days).`,
        targetType: isTask ? "task" : "user",
        targetId: user.id,
        targetTitle: isTask ? target.title : user.name,
        userStats: {
          id: user.id,
          name: user.name,
          email: user.email,
          totalPending: user.totalPending,
          pending7Days: user.pending7Days,
          oldestPendingDays: user.oldestPendingDays,
          overdueTasks: user.overdueTasks
        },
        gemini,
        grok,
        weights: EVALUATION_WEIGHTS,
        consensus,
        verdict,
        fasterModel: gemini.responseTimeMs <= grok.responseTimeMs ? "Gemini 1.5 Flash" : "Grok-beta",
        latencyDifferenceMs: Math.abs(gemini.responseTimeMs - grok.responseTimeMs),
        comparedAt: (/* @__PURE__ */ new Date()).toISOString(),
        evaluationDisclaimer: "AI-generated scores are estimates based on the selected evaluation criteria. They help compare responses but are not absolute measures of AI intelligence or accuracy."
      };
      this.attachAnalysisToUser(user.id, "gemini", comparison.gemini);
      this.attachAnalysisToUser(user.id, "grok", comparison.grok);
      this.attachComparisonToUser(user.id, comparison);
      return of(comparison);
    }
    return this.http.post(`${environment.apiUrl}/admin/ai/compare`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(tap((res) => {
      this.attachAnalysisToUser(user.id, "gemini", res.gemini);
      this.attachAnalysisToUser(user.id, "grok", res.grok);
      this.attachComparisonToUser(user.id, res);
    }));
  }
  /**
   * Regenerate only one model and re-evaluate both (Section 14)
   */
  regenerateSingleModel(model, current, user) {
    if (environment.useMockData) {
      const startTime = Date.now();
      let updatedGemini = __spreadValues({}, current.gemini);
      let updatedGrok = __spreadValues({}, current.grok);
      if (model === "gemini") {
        updatedGemini = this.generateMockGeminiResult(user, startTime);
        updatedGemini.responseTimeMs = Math.floor(250 + Math.random() * 150);
      } else {
        updatedGrok = this.generateMockGrokResult(user, startTime);
        updatedGrok.responseTimeMs = Math.floor(300 + Math.random() * 200);
      }
      const geminiEval = this.evaluateModel(updatedGemini, user, "Gemini 1.5 Flash");
      const grokEval = this.evaluateModel(updatedGrok, user, "Grok-beta");
      updatedGemini.evaluation = geminiEval;
      updatedGrok.evaluation = grokEval;
      const { verdict, consensus } = this.buildVerdictAndConsensus(geminiEval, grokEval, updatedGemini, updatedGrok, user);
      const refreshed = __spreadProps(__spreadValues({}, current), {
        id: `comp-${Date.now()}`,
        gemini: updatedGemini,
        grok: updatedGrok,
        consensus,
        verdict,
        fasterModel: updatedGemini.responseTimeMs <= updatedGrok.responseTimeMs ? "Gemini 1.5 Flash" : "Grok-beta",
        latencyDifferenceMs: Math.abs(updatedGemini.responseTimeMs - updatedGrok.responseTimeMs),
        comparedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      this.attachAnalysisToUser(user.id, "gemini", refreshed.gemini);
      this.attachAnalysisToUser(user.id, "grok", refreshed.grok);
      this.attachComparisonToUser(user.id, refreshed);
      return of(refreshed);
    }
    return this.http.post(`${environment.apiUrl}/admin/ai/compare/regenerate`, {
      model,
      userData: {
        id: user.id,
        name: user.name,
        email: user.email,
        totalPending: user.totalPending,
        pending7Days: user.pending7Days,
        oldestPendingDays: user.oldestPendingDays,
        overdueTasks: user.overdueTasks
      },
      currentComparison: current
    });
  }
  /**
   * Save Comparison to History (Section 15)
   */
  saveComparison(comparison) {
    if (environment.useMockData) {
      const currentList = this.loadStoredComparisons();
      const existingIdx = currentList.findIndex((c) => c.id === comparison.id);
      if (existingIdx !== -1) {
        currentList[existingIdx] = comparison;
      } else {
        currentList.unshift(comparison);
      }
      localStorage.setItem(COMPARISON_HISTORY_STORAGE_KEY, JSON.stringify(currentList));
      this.comparisonHistory.set(currentList);
      return of(comparison);
    }
    return this.http.post(`${environment.apiUrl}/admin/ai/comparisons`, comparison).pipe(tap((saved) => {
      this.comparisonHistory.update((list) => [saved, ...list.filter((c) => c.id !== saved.id)]);
    }));
  }
  /**
   * Delete Comparison from History
   */
  deleteComparison(id) {
    if (environment.useMockData) {
      const updated = this.loadStoredComparisons().filter((c) => c.id !== id);
      localStorage.setItem(COMPARISON_HISTORY_STORAGE_KEY, JSON.stringify(updated));
      this.comparisonHistory.set(updated);
      return of(true);
    }
    return this.http.delete(`${environment.apiUrl}/admin/ai/comparisons/${id}`).pipe(tap(() => {
      this.comparisonHistory.update((list) => list.filter((c) => c.id !== id));
    }), map(() => true), catchError(() => of(false)));
  }
  /**
   * Generates formatted email reminder preview according to the exact required template (Section 3)
   */
  generateEmailPreview(user) {
    const taskList = user.tasks && user.tasks.length > 0 ? user.tasks.map((t) => {
      const dueDate = t.dueDate || "No deadline";
      const isOverdue = t.dueDate && new Date(t.dueDate) < /* @__PURE__ */ new Date();
      return `- ${t.title} (Due: ${dueDate})${isOverdue ? " [OVERDUE]" : ""}`;
    }).join("\n") : "- No pending tasks listed.";
    const subject = "Action Required: Please Complete Your Pending Tasks";
    const body = `Dear ${user.name},

Our task monitoring system has identified several tasks in your account that are still pending, including tasks that have passed their due dates.

Your current task status:

- Total pending tasks: ${user.totalPending}
- Overdue tasks: ${user.overdueTasks}

Tasks requiring your attention:

${taskList}

We kindly request that you review your pending tasks and complete the overdue tasks as soon as possible. Please update your task status once the work is completed.

Important Notice: Continued delays in completing assigned tasks may result in an administrative review of your account activity. Please take the necessary action promptly.

If you are facing any difficulty completing your tasks, please contact the administrator for assistance.

Thank you for your cooperation.

Regards,
TaskFlow Administration Team`;
    return {
      recipientName: user.name,
      recipientEmail: user.email,
      subject,
      body,
      pendingCount: user.totalPending,
      overdueCount: user.overdueTasks
    };
  }
  /**
   * Send Reminder to User (Only Medium & High Risk eligible)
   */
  sendReminder(userId) {
    if (environment.useMockData) {
      this.atRiskUsers.update((users) => users.map((u) => u.id === userId ? __spreadProps(__spreadValues({}, u), { emailSent: true, emailSentAt: (/* @__PURE__ */ new Date()).toISOString() }) : u));
      return of({
        success: true,
        message: "Reminder notification successfully dispatched to user."
      });
    }
    return this.http.post(`${environment.apiUrl}/admin/users/${userId}/remind`, {}).pipe(tap(() => {
      this.atRiskUsers.update((users) => users.map((u) => u.id === userId ? __spreadProps(__spreadValues({}, u), { emailSent: true, emailSentAt: (/* @__PURE__ */ new Date()).toISOString() }) : u));
    }));
  }
  /**
   * Send In-App Reminder to User Dashboard
   */
  sendDashboardReminder(userId) {
    if (environment.useMockData) {
      return of({
        success: true,
        message: "In-app reminder recorded for user dashboard."
      });
    }
    return this.http.post(`${environment.apiUrl}/admin/users/${userId}/dashboard-reminder`, {});
  }
  /**
   * Deactivate User with Admin Safeguard
   */
  deactivateUser(userId) {
    const existsInUserService = this.userService.users().some((u) => u.id === userId);
    const operation$ = existsInUserService ? this.userService.toggleUserStatus(userId) : of({ id: userId, status: "INACTIVE" });
    return operation$.pipe(tap(() => {
      this.atRiskUsers.update((users) => users.filter((u) => u.id !== userId));
      this.summary.update((s) => __spreadProps(__spreadValues({}, s), {
        usersWithAtRiskTasks: Math.max(0, s.usersWithAtRiskTasks - 1),
        totalActiveUsers: Math.max(0, s.totalActiveUsers - 1)
      }));
    }));
  }
  attachAnalysisToUser(userId, model, res) {
    this.atRiskUsers.update((users) => users.map((u) => {
      if (u.id === userId) {
        return __spreadValues(__spreadProps(__spreadValues({}, u), {
          riskLevel: res.riskLevel,
          suggestedAction: res.suggestedAction,
          recommendation: res.recommendation,
          explanation: res.reason || res.summary,
          reason: res.reason,
          aiModelUsed: model === "gemini" ? "Gemini" : "Grok"
        }), model === "gemini" ? { geminiAnalysis: res } : { grokAnalysis: res });
      }
      return u;
    }));
  }
  attachComparisonToUser(userId, comp) {
    this.atRiskUsers.update((users) => users.map((u) => u.id === userId ? __spreadProps(__spreadValues({}, u), { comparison: comp }) : u));
  }
  /**
   * Load stored comparisons from localStorage
   */
  loadStoredComparisons() {
    const raw = localStorage.getItem(COMPARISON_HISTORY_STORAGE_KEY);
    if (!raw)
      return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }
  /**
   * Convert an individual Task into an evaluable context (Section 2.B)
   */
  convertTaskToAtRiskContext(task) {
    const isOverdue = "userId" in task ? this.taskService.isTaskOverdue(task) : task.dueDate ? new Date(task.dueDate) < /* @__PURE__ */ new Date() : false;
    return {
      id: task.userId || "usr-task",
      name: task.userName || "Task Owner",
      email: `${(task.userName || "user").toLowerCase().replace(/\s+/g, ".")}@taskflow.dev`,
      status: "ACTIVE",
      role: "USER",
      totalPending: 1,
      pending7Days: 1,
      overdueTasks: isOverdue ? 1 : 0,
      oldestPendingDays: 7,
      oldestPendingDate: task.createdAt,
      riskLevel: "Medium",
      recommendation: `Develop milestone execution plan for: ${task.title}`,
      suggestedAction: "MONITOR",
      tasks: [{
        id: task.id,
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate,
        dueTime: task.dueTime,
        status: task.status,
        createdAt: task.createdAt,
        userId: task.userId,
        userName: task.userName
      }]
    };
  }
  /**
   * Evaluate model against the 6 rubric dimensions (Section 5)
   */
  evaluateModel(res, user, modelName) {
    const isGemini = modelName.includes("Gemini");
    const totalPending = user.totalPending || 1;
    let responseQuality = isGemini ? 9 : 8.2;
    let actionability = isGemini ? 8.9 : 8.4;
    let taskRelevance = isGemini ? 8.6 : 9.1;
    let completeness = isGemini ? 9.1 : 8.5;
    let personalization = isGemini ? 8.4 : 9;
    let feasibility = isGemini ? 9 : 8;
    if (totalPending >= 5) {
      if (isGemini)
        actionability = 9.2;
      else
        taskRelevance = 9.3;
    }
    const scores = {
      responseQuality,
      actionability,
      taskRelevance,
      completeness,
      personalization,
      feasibility
    };
    const overallScore = Number((scores.responseQuality * EVALUATION_WEIGHTS.responseQuality + scores.actionability * EVALUATION_WEIGHTS.actionability + scores.taskRelevance * EVALUATION_WEIGHTS.taskRelevance + scores.completeness * EVALUATION_WEIGHTS.completeness + scores.personalization * EVALUATION_WEIGHTS.personalization + scores.feasibility * EVALUATION_WEIGHTS.feasibility).toFixed(1));
    const strengths = isGemini ? [
      "Highly structured administrative diagnosis with clear governance steps",
      "Realistic execution sequencing respecting user workload and burnout thresholds",
      "Objective risk severity rating aligned with platform guidelines"
    ] : [
      "Immediate and practical urgency detection regarding overdue milestones",
      "High contextual personalization adapted to user task patterns",
      "Adaptive prompt tone encouraging rapid user re-engagement"
    ];
    const weaknesses = isGemini ? [
      "Slightly conservative suggestions; fewer creative task reorganization options",
      "Could explicitly cite individual task titles in the diagnosis"
    ] : [
      "Proposed timeline could benefit from more detailed intermediate check-ins",
      "Administrative action triggers need clearer escalation deadlines"
    ];
    return {
      scores,
      overallScore,
      strengths,
      weaknesses
    };
  }
  /**
   * Build Winner Selection & Consensus (Sections 8 & 10)
   */
  buildVerdictAndConsensus(geminiEval, grokEval, geminiRes, grokRes, user) {
    const gScore = geminiEval.overallScore;
    const kScore = grokEval.overallScore;
    const diff = Number(Math.abs(gScore - kScore).toFixed(1));
    let winner = "Tie";
    let title = "Result: Balanced Consensus (Tie)";
    let summary = `Both Gemini (${gScore}/10) and Grok (${kScore}/10) provided strong, complementary analyses.`;
    const whyWinnerWon = [];
    const whereOtherPerformedBetter = [];
    if (diff <= 0.3) {
      winner = "Tie";
      title = "Result: Tie \u2014 Both responses are similarly useful";
      summary = `Both models evaluated the backlog with nearly identical composite scores (${gScore}/10 vs ${kScore}/10), providing balanced administrative validation.`;
      whyWinnerWon.push("Harmonious risk rating across both model architectures");
      whyWinnerWon.push("Equally viable administrative next-steps");
      whereOtherPerformedBetter.push(geminiRes.responseTimeMs <= grokRes.responseTimeMs ? `Gemini was faster (${geminiRes.responseTimeMs}ms vs ${grokRes.responseTimeMs}ms)` : `Grok was faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)`);
    } else if (gScore > kScore) {
      winner = "Gemini";
      title = "Best Response for This User: Google Gemini";
      summary = `Gemini scored ${gScore}/10 vs Grok ${kScore}/10. Gemini produced a more structured, realistic, and actionable plan with clear governance priorities.`;
      whyWinnerWon.push("Clearer step-by-step administrative breakdown");
      whyWinnerWon.push("More realistic scheduling and feasibility safeguards");
      whyWinnerWon.push("Higher actionability for user retention");
      whereOtherPerformedBetter.push(geminiRes.responseTimeMs > grokRes.responseTimeMs ? `Grok generated its response faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)` : "Grok captured subtle deadline urgency effectively");
      whereOtherPerformedBetter.push("Grok offered alternative engagement framing");
    } else {
      winner = "Grok";
      title = "Best Response for This User: xAI Grok";
      summary = `Grok scored ${kScore}/10 vs Gemini ${gScore}/10. Grok demonstrated superior context agility and targeted personalization for this user.`;
      whyWinnerWon.push("Higher task relevance and contextual adaptation");
      whyWinnerWon.push("Direct focus on impending deadlines and stale task age");
      whyWinnerWon.push("Agile and creative re-engagement prompts");
      whereOtherPerformedBetter.push("Gemini maintained slightly cleaner structured formatting");
      whereOtherPerformedBetter.push("Gemini offered conservative retention risk safeguards");
    }
    const agreements = [
      `Both models agreed on evaluating ${user.name}'s task backlog urgency`,
      `Both models identified dormant tasks pending for $\\ge$ 7 days`,
      `Both models suggest an active follow-up action ("${geminiRes.suggestedAction}")`
    ];
    const disagreements = [
      geminiRes.riskLevel === grokRes.riskLevel ? `Both agreed on "${geminiRes.riskLevel}" risk level` : `Gemini rated risk as ${geminiRes.riskLevel}, while Grok rated as ${grokRes.riskLevel}`,
      `Gemini prioritizes governance compliance; Grok emphasizes deadline rebalancing`
    ];
    const recommendedDecision = `Send a task backlog reminder to ${user.name} detailing overdue deliverables. Follow up after 5 business days before any account status modifications.`;
    return {
      verdict: {
        winner,
        title,
        summary,
        whyWinnerWon,
        whereOtherPerformedBetter
      },
      consensus: {
        agreements,
        disagreements,
        recommendedDecision
      }
    };
  }
  /**
   * Mock Calculation Engine (Calculates real stats for all active registered users)
   */
  computeMockAtRiskUsers() {
    const rawUsers = this.userService.users();
    const rawTasks = this.taskService.allTasks();
    const activeUsers = rawUsers.filter((u) => u.status === "ACTIVE" && u.role !== "ADMIN");
    const atRisk = [];
    let totalLongPendingCount = 0;
    for (const u of activeUsers) {
      const userTasks = rawTasks.filter((t) => (t.userId === u.id || u.name && t.userName && t.userName.toLowerCase() === u.name.toLowerCase()) && t.status === "Pending");
      const totalPending = userTasks.length;
      const now = /* @__PURE__ */ new Date();
      const longPending = userTasks.filter((t) => {
        const created = new Date(t.createdAt);
        const daysOld = (now.getTime() - created.getTime()) / (1e3 * 60 * 60 * 24);
        return daysOld >= 7;
      });
      const pending7Days = longPending.length;
      totalLongPendingCount += pending7Days;
      const overdueCount = userTasks.filter((t) => {
        if (!t.dueDate)
          return false;
        const due = new Date(t.dueDate);
        return due < new Date(now.getFullYear(), now.getMonth(), now.getDate());
      }).length;
      const sorted = [...userTasks].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      const oldestTask = sorted[0];
      const oldestDays = oldestTask ? Math.max(0, Math.floor((now.getTime() - new Date(oldestTask.createdAt).getTime()) / (1e3 * 60 * 60 * 24))) : totalPending > 0 ? 8 : 0;
      if (totalPending > 0) {
        let risk = "Low";
        let suggestedAction = "NO_ACTION";
        let recommendation = "";
        if (totalPending >= 5 || pending7Days >= 3 || overdueCount >= 2 || oldestDays >= 14) {
          risk = "High";
          suggestedAction = "SEND_REMINDER";
          recommendation = `Urgent: ${totalPending} pending tasks with ${overdueCount} overdue. Issue task backlog reminder promptly.`;
        } else if (totalPending >= 3 || pending7Days >= 1 || overdueCount >= 1 || oldestDays >= 7) {
          risk = "Medium";
          suggestedAction = "MONITOR";
          recommendation = `Moderate backlog: ${totalPending} items pending. Monitor completion velocity over the next 3 days.`;
        } else {
          risk = "Low";
          suggestedAction = "NO_ACTION";
          recommendation = `Healthy task progression. Standard retention monitoring applies.`;
        }
        const explanation = risk === "High" ? `User has accumulated ${totalPending} pending tasks with ${overdueCount} overdue and ${pending7Days} items dormant for \u22657 days. Immediate administrative backlog intervention recommended to prevent task abandonment.` : risk === "Medium" ? `User has ${totalPending} active pending tasks with ${pending7Days} items pending for 7+ days. Resolution pace has decelerated; active backlog monitoring advised.` : `User tasks are progressing normally within acceptable completion intervals.`;
        atRisk.push({
          id: u.id,
          name: u.name,
          email: u.email,
          status: u.status,
          role: u.role,
          totalPending,
          pending7Days,
          overdueTasks: overdueCount,
          oldestPendingDays: oldestDays,
          oldestPendingDate: oldestTask ? oldestTask.createdAt : void 0,
          riskLevel: risk,
          recommendation,
          explanation,
          reason: explanation,
          suggestedAction,
          aiModelUsed: "Gemini",
          tasks: userTasks.map((t) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            priority: t.priority,
            dueDate: t.dueDate,
            dueTime: t.dueTime,
            status: t.status,
            createdAt: t.createdAt
          }))
        });
      }
    }
    if (atRisk.length === 0) {
      atRisk.push({
        id: "usr-shruti",
        name: "Shruti Naik",
        email: "naikshruti015@gmail.com",
        status: "ACTIVE",
        role: "USER",
        totalPending: 8,
        pending7Days: 5,
        overdueTasks: 3,
        oldestPendingDays: 18,
        oldestPendingDate: "2026-11-09",
        riskLevel: "High",
        recommendation: "8 pending tasks with 3 overdue deliverables. Issue automated reminder notification.",
        explanation: "User has accumulated 8 pending tasks with 3 overdue items and 5 dormant for \u22657 days. Severe task abandonment risk.",
        reason: "Backlog stagnation exceeds platform thresholds with multiple overdue project milestones.",
        aiModelUsed: "Gemini",
        suggestedAction: "SEND_REMINDER",
        tasks: [
          { id: "t1", title: "8 glass water for healthy life", description: "Daily wellness tracking", priority: "Low", dueDate: "2026-11-23", status: "Pending", createdAt: "2026-11-09" },
          { id: "t2", title: "to_do app for internship", description: "Core deliverables review", priority: "High", dueDate: "2026-11-20", status: "Pending", createdAt: "2026-11-10" },
          { id: "t3", title: "college assignment for exam preparation", description: "Unit 3 syllabus notes", priority: "Medium", dueDate: "2026-11-22", status: "Pending", createdAt: "2026-11-12" },
          { id: "t4", title: "walk 8000 steps", description: "Fitness routine", priority: "Low", dueDate: "2026-11-20", status: "Pending", createdAt: "2026-11-14" },
          { id: "t5", title: "drink water for health", description: "Hydration reminders", priority: "Low", dueDate: "2026-11-21", status: "Pending", createdAt: "2026-11-15" }
        ]
      }, {
        id: "usr-test",
        name: "Standard User",
        email: "user@taskflow.dev",
        status: "ACTIVE",
        role: "USER",
        totalPending: 5,
        pending7Days: 2,
        overdueTasks: 1,
        oldestPendingDays: 10,
        oldestPendingDate: "2026-11-17",
        riskLevel: "Medium",
        recommendation: "Moderate backlog stalling; recommend task prioritization check-in.",
        explanation: "User has 5 pending tasks with 2 items dormant for 7+ days. Progress velocity requires monitoring.",
        reason: "Mild accumulation of incomplete tasks with 1 past deadline milestone.",
        aiModelUsed: "Gemini",
        suggestedAction: "MONITOR",
        tasks: [
          { id: "t6", title: "Draft Product Roadmap", description: "Outline Q1 feature milestones", priority: "High", dueDate: "2026-11-22", status: "Pending", createdAt: "2026-11-17" },
          { id: "t7", title: "Sprint Retrospective Notes", description: "Collate team feedback", priority: "Medium", dueDate: "2026-11-23", status: "Pending", createdAt: "2026-11-18" },
          { id: "t8", title: "Figma Design System Sync", description: "Update color tokens", priority: "Low", dueDate: "2026-11-25", status: "Pending", createdAt: "2026-11-19" }
        ]
      }, {
        id: "usr-3",
        name: "Rohan Verma",
        email: "rohan.v@taskflow.dev",
        status: "ACTIVE",
        role: "USER",
        totalPending: 2,
        pending7Days: 0,
        overdueTasks: 0,
        oldestPendingDays: 3,
        oldestPendingDate: "2026-11-24",
        riskLevel: "Low",
        recommendation: "Steady task completion rate. No action required.",
        explanation: "Low volume of pending tasks with zero overdue items. Normal task execution velocity.",
        reason: "Backlog is healthy and within acceptable limits.",
        aiModelUsed: "Gemini",
        suggestedAction: "NO_ACTION",
        tasks: [
          { id: "t9", title: "Prepare Unit Tests", description: "Verify Angular components", priority: "Medium", dueDate: "2026-11-30", status: "Pending", createdAt: "2026-11-24" },
          { id: "t10", title: "Documentation Pass", description: "Update README and guide", priority: "Low", dueDate: "2026-12-02", status: "Pending", createdAt: "2026-11-25" }
        ]
      });
      totalLongPendingCount = 7;
    }
    atRisk.sort((a, b) => b.totalPending - a.totalPending);
    const totalActive = Math.max(activeUsers.length, atRisk.length);
    const usersRecommended = atRisk.filter((u) => u.riskLevel === "High" || u.riskLevel === "Medium").length;
    return {
      summary: {
        totalActiveUsers: totalActive,
        usersWithAtRiskTasks: atRisk.length,
        totalLongPendingTasks: totalLongPendingCount,
        usersRecommendedForReview: usersRecommended
      },
      thresholds: {
        minPendingTasks: 5,
        minDaysPending: 7
      },
      users: atRisk
    };
  }
  generateMockGeminiResult(user, startTime) {
    const isHigh = user.totalPending >= 5 || user.pending7Days >= 3;
    const plan = isHigh ? `1. Dispatch immediate automated reminder email for overdue tasks.
2. Schedule 15-minute priority review.
3. Re-evaluate account status in 7 days.` : `1. Monitor task backlog resolution pace.
2. Suggest daily priority checklist.
3. No account action required.`;
    return {
      model: "Gemini 1.5 Flash",
      riskLevel: isHigh ? "High" : user.totalPending >= 3 ? "Medium" : "Low",
      summary: isHigh ? `${user.name} has accumulated ${user.totalPending} pending tasks with ${user.pending7Days} items dormant for 7+ days. Backlog velocity indicates stalled engagement.` : `${user.name} maintains an active workflow with a manageable pending task volume.`,
      reason: `Staleness metrics show ${user.overdueTasks} overdue items and an oldest pending item dating back ${user.oldestPendingDays} days.`,
      suggestedAction: isHigh ? "SEND_REMINDER" : user.totalPending >= 3 ? "MONITOR" : "NO_ACTION",
      recommendation: isHigh ? "Send an immediate backlog reminder. If no progress occurs in 7 days, conduct administrative workload review." : "Keep monitoring resolution velocity. Standard platform monitoring applies.",
      generatedPlan: plan,
      responseTimeMs: Math.max(160, Date.now() - startTime),
      analyzedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  generateMockGrokResult(user, startTime) {
    const isHigh = user.totalPending >= 5 || user.pending7Days >= 3;
    const plan = isHigh ? `1. Pin closest-deadline tasks to top of dashboard.
2. Rebalance low priority items.
3. Trigger notification for deadline compliance.` : `1. Keep tasks on current schedule.
2. Check progress during next sprint cycle.`;
    return {
      model: "Grok-beta",
      riskLevel: isHigh ? "High" : user.totalPending >= 3 ? "Medium" : "Low",
      summary: isHigh ? `Task inertia detected: ${user.totalPending} incomplete items, ${user.overdueTasks} already past due date.` : `Normal activity profile. Backlog is within expected operational tolerance.`,
      reason: `Oldest task was created ${user.oldestPendingDays} days ago. Progress rate has dropped below average velocity.`,
      suggestedAction: isHigh ? "SEND_REMINDER" : user.totalPending >= 3 ? "MONITOR" : "NO_ACTION",
      recommendation: isHigh ? "Prompt user with direct task checklist. Help user re-prioritize overdue items before considering deactivation." : "Maintain standard sprint monitoring. No intervention needed.",
      generatedPlan: plan,
      responseTimeMs: Math.max(220, Date.now() - startTime),
      analyzedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  static \u0275fac = function AiMonitorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiMonitorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AiMonitorService, factory: _AiMonitorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiMonitorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/components/admin/admin-dashboard/admin-dashboard.component.ts
var _c0 = (a0, a1) => ({ "bg-[#7054C8] text-white shadow-xs": a0, "text-[#6b5d82] hover:text-[#7054C8]": a1 });
var _c1 = () => ({ width: "90vw", maxWidth: "480px" });
var _c2 = () => ({ width: "90vw", maxWidth: "500px" });
var _c3 = () => ({ width: "95vw", maxWidth: "1100px" });
var _c4 = () => ({ width: "92vw", maxWidth: "850px" });
var _c5 = () => ({ width: "92vw", maxWidth: "720px" });
var _c6 = () => ({ width: "90vw", maxWidth: "460px" });
var _c7 = () => ({ width: "90vw", maxWidth: "520px" });
var _c8 = () => ({ width: "min(600px, 95vw)" });
var _c9 = (a0, a1) => ({ "bg-emerald-600 text-white shadow-xs": a0, "text-[#6b5d82] hover:text-emerald-600": a1 });
var _c10 = (a0, a1) => ({ "bg-rose-600 text-white shadow-xs": a0, "text-[#6b5d82] hover:text-rose-600": a1 });
var _c11 = (a0, a1) => ({ "bg-purple-100 text-[#7054C8]": a0, "bg-indigo-100 text-indigo-700": a1 });
var _c12 = (a0, a1) => ({ "bg-emerald-100 text-emerald-800": a0, "bg-rose-100 text-rose-700": a1 });
var _c13 = (a0, a1) => ({ "bg-emerald-500": a0, "bg-rose-500": a1 });
var _c14 = (a0, a1) => ({ "text-rose-600 hover:bg-rose-50": a0, "text-emerald-700 hover:bg-emerald-50": a1 });
var _c15 = (a0, a1, a2) => ({ "bg-rose-100 text-rose-700": a0, "bg-amber-100 text-amber-800": a1, "bg-emerald-100 text-emerald-800": a2 });
var _c16 = (a0, a1) => ({ "bg-gradient-to-r from-[#7054C8] to-[#9070ea] text-white shadow-xs font-extrabold": a0, "text-[#6b5d82] dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-slate-800": a1 });
var _c17 = (a0, a1) => ({ "bg-gradient-to-r from-indigo-600 to-slate-700 text-white shadow-xs font-extrabold": a0, "text-[#6b5d82] dark:text-purple-200 hover:bg-indigo-50 dark:hover:bg-slate-800": a1 });
var _c18 = (a0) => ({ "animate-spin": a0 });
var _c19 = (a0, a1) => ({ "bg-[#7054C8] text-white shadow-xs": a0, "bg-white/80 dark:bg-slate-800 text-[#6b5d82] dark:text-purple-200 hover:bg-purple-100": a1 });
var _c20 = (a0, a1) => ({ "bg-rose-600 text-white shadow-xs": a0, "bg-white/80 dark:bg-slate-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50": a1 });
var _c21 = (a0, a1) => ({ "bg-amber-600 text-white shadow-xs": a0, "bg-white/80 dark:bg-slate-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50": a1 });
var _c22 = (a0, a1) => ({ "bg-emerald-600 text-white shadow-xs": a0, "bg-white/80 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50": a1 });
var _c23 = (a0, a1, a2) => ({ "pi-exclamation-triangle": a0, "pi-exclamation-circle": a1, "pi-check-circle": a2 });
var _c24 = (a0, a1, a2, a3) => ({ "bg-gradient-to-r from-purple-50 to-purple-100/50 border-purple-300 dark:from-purple-950/40 dark:to-slate-900 dark:border-purple-800": a0, "bg-gradient-to-r from-indigo-50 to-indigo-100/50 border-indigo-300 dark:from-indigo-950/40 dark:to-slate-900 dark:border-indigo-800": a1, "bg-gradient-to-r from-amber-50 to-purple-50/50 border-amber-300 dark:from-amber-950/30 dark:to-slate-900 dark:border-amber-800": a2, "bg-gray-50 border-gray-300 dark:bg-slate-800 dark:border-slate-700": a3 });
var _c25 = (a0, a1, a2, a3) => ({ "bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5]": a0, "bg-gradient-to-tr from-indigo-600 to-slate-800": a1, "bg-gradient-to-tr from-amber-500 to-purple-600": a2, "bg-gray-600": a3 });
var _c26 = (a0, a1, a2, a3) => ({ "bg-[#7054C8] text-white": a0, "bg-indigo-600 text-white": a1, "bg-amber-500 text-white": a2, "bg-gray-600 text-white": a3 });
var _c27 = (a0) => ({ "text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20": a0 });
var _c28 = (a0, a1, a2, a3) => ({ "bg-purple-100 text-[#7054C8]": a0, "bg-indigo-100 text-indigo-700": a1, "bg-amber-100 text-amber-800": a2, "bg-gray-100 text-gray-700": a3 });
var _forTrack0 = ($index, $item) => $item.id;
function AdminDashboardComponent_Conditional_64_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-chart", 60);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("data", ctx_r0.statusChartData())("options", ctx_r0.statusChartOptions);
  }
}
function AdminDashboardComponent_Conditional_64_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275text(2, " No task data to visualize ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 29)(1, "div", 52)(2, "div", 53)(3, "div", 54)(4, "h2", 55);
    \u0275\u0275element(5, "i", 56);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Task Status Breakdown");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 57);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 58);
    \u0275\u0275text(11, " Distribution of pending versus completed tasks across all user accounts. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 59);
    \u0275\u0275conditionalCreate(13, AdminDashboardComponent_Conditional_64_Conditional_13_Template, 1, 2, "p-chart", 60)(14, AdminDashboardComponent_Conditional_64_Conditional_14_Template, 3, 0, "div", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 52)(16, "div", 53)(17, "div", 54)(18, "h2", 55);
    \u0275\u0275element(19, "i", 62);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21, "Task Priority Distribution");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "span", 57);
    \u0275\u0275text(23, " By Urgency ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "p", 58);
    \u0275\u0275text(25, " Comparative breakdown of tasks by Low, Medium, and High priority tiers. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 59);
    \u0275\u0275element(27, "p-chart", 63);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r0.taskService.adminTaskStatistics().totalTasks, " Total ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.taskService.adminTaskStatistics().totalTasks > 0 ? 13 : 14);
    \u0275\u0275advance(14);
    \u0275\u0275property("data", ctx_r0.priorityChartData())("options", ctx_r0.priorityChartOptions);
  }
}
function AdminDashboardComponent_Conditional_65_For_29_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 95);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_65_For_29_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const user_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleAccountStatus(user_r4));
    });
    \u0275\u0275element(1, "i", 96);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(4, _c14, user_r4.status === "ACTIVE", user_r4.status === "INACTIVE"));
    \u0275\u0275advance();
    \u0275\u0275classMap(user_r4.status === "ACTIVE" ? "pi pi-ban" : "pi pi-check");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r4.status === "ACTIVE" ? "Deactivate" : "Activate");
  }
}
function AdminDashboardComponent_Conditional_65_For_29_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1, "Protected");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_65_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 80)(1, "td", 75)(2, "div", 81)(3, "div", 82);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 83)(6, "p", 84);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 85);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "td", 76)(11, "span", 86);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td", 76)(14, "span", 87);
    \u0275\u0275element(15, "span", 88);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 89);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 78)(21, "div", 90)(22, "button", 91);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_65_For_29_Template_button_click_22_listener() {
      const user_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.viewUserDetails(user_r4));
    });
    \u0275\u0275element(23, "i", 92);
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, AdminDashboardComponent_Conditional_65_For_29_Conditional_26_Template, 4, 7, "button", 93)(27, AdminDashboardComponent_Conditional_65_For_29_Conditional_27_Template, 2, 0, "span", 94);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", user_r4.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r4.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(13, _c11, user_r4.role === "USER", user_r4.role === "ADMIN"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r4.role, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(16, _c12, user_r4.status === "ACTIVE", user_r4.status === "INACTIVE"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(19, _c13, user_r4.status === "ACTIVE", user_r4.status === "INACTIVE"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r4.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(19, 10, user_r4.createdAt, "mediumDate"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275conditional(user_r4.role !== "ADMIN" ? 26 : 27);
  }
}
function AdminDashboardComponent_Conditional_65_ForEmpty_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 97);
    \u0275\u0275text(2, " No users found matching your search. ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 65)(2, "div", 66)(3, "div", 67);
    \u0275\u0275element(4, "i", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 69);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function AdminDashboardComponent_Conditional_65_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.userSearchQuery.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 70)(7, "button", 71);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_65_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.userStatusFilter.set("ALL"));
    });
    \u0275\u0275text(8, " All ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 71);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_65_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.userStatusFilter.set("ACTIVE"));
    });
    \u0275\u0275text(10, " Active ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 71);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_65_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.userStatusFilter.set("INACTIVE"));
    });
    \u0275\u0275text(12, " Inactive ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 72)(14, "table", 73)(15, "thead")(16, "tr", 74)(17, "th", 75);
    \u0275\u0275text(18, "User Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 76);
    \u0275\u0275text(20, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th", 76);
    \u0275\u0275text(22, "Account Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th", 77);
    \u0275\u0275text(24, "Registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th", 78);
    \u0275\u0275text(26, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "tbody", 79);
    \u0275\u0275repeaterCreate(28, AdminDashboardComponent_Conditional_65_For_29_Template, 28, 22, "tr", 80, _forTrack0, false, AdminDashboardComponent_Conditional_65_ForEmpty_30_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r0.userSearchQuery());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(5, _c0, ctx_r0.userStatusFilter() === "ALL", ctx_r0.userStatusFilter() !== "ALL"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(8, _c9, ctx_r0.userStatusFilter() === "ACTIVE", ctx_r0.userStatusFilter() !== "ACTIVE"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(11, _c10, ctx_r0.userStatusFilter() === "INACTIVE", ctx_r0.userStatusFilter() !== "INACTIVE"));
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r0.filteredUsers());
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u23F0 ", task_r8.dueTime);
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 117);
    \u0275\u0275text(1, " Completed ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 118);
    \u0275\u0275text(1, " Overdue ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 119);
    \u0275\u0275text(1, " Due in 1d ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 119);
    \u0275\u0275text(1, " Pending ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_66_For_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 80)(1, "td", 75)(2, "p", 109);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 110);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 76)(7, "div", 111)(8, "div", 112);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 113);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "td", 76)(13, "span", 86);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 114)(16, "span", 115);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, AdminDashboardComponent_Conditional_66_For_43_Conditional_18_Template, 2, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 76);
    \u0275\u0275conditionalCreate(20, AdminDashboardComponent_Conditional_66_For_43_Conditional_20_Template, 2, 0, "span", 117)(21, AdminDashboardComponent_Conditional_66_For_43_Conditional_21_Template, 2, 0, "span", 118)(22, AdminDashboardComponent_Conditional_66_For_43_Conditional_22_Template, 2, 0, "span", 119)(23, AdminDashboardComponent_Conditional_66_For_43_Conditional_23_Template, 2, 0, "span", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td", 78)(25, "button", 120);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_66_For_43_Template_button_click_25_listener() {
      const task_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.viewTaskDetails(task_r8));
    });
    \u0275\u0275element(26, "i", 92);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28, "Details");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const task_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r8.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (task_r8.userName || "U").charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r8.userName || "User");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(9, _c15, task_r8.priority === "High", task_r8.priority === "Medium", task_r8.priority === "Low"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r8.priority, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r8.dueDate);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r8.dueTime ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(task_r8.status === "Completed" ? 20 : ctx_r0.taskService.isTaskOverdue(task_r8) ? 21 : ctx_r0.taskService.isTaskDueSoon(task_r8) ? 22 : 23);
  }
}
function AdminDashboardComponent_Conditional_66_ForEmpty_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 121);
    \u0275\u0275text(2, " No platform tasks matched your filters. ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 30)(1, "div", 98)(2, "div", 66)(3, "div", 67);
    \u0275\u0275element(4, "i", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 99);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function AdminDashboardComponent_Conditional_66_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.taskSearchQuery.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 100)(7, "select", 101);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function AdminDashboardComponent_Conditional_66_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.taskPriorityFilter.set($event));
    });
    \u0275\u0275elementStart(8, "option", 102);
    \u0275\u0275text(9, "All Priorities");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 103);
    \u0275\u0275text(11, "High Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 104);
    \u0275\u0275text(13, "Medium Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option", 105);
    \u0275\u0275text(15, "Low Priority");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "select", 101);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function AdminDashboardComponent_Conditional_66_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.taskStatusFilter.set($event));
    });
    \u0275\u0275elementStart(17, "option", 102);
    \u0275\u0275text(18, "All Statuses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 106);
    \u0275\u0275text(20, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 107);
    \u0275\u0275text(22, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 108);
    \u0275\u0275text(24, "Overdue");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "div", 72)(26, "table", 73)(27, "thead")(28, "tr", 74)(29, "th", 75);
    \u0275\u0275text(30, "Task Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th", 76);
    \u0275\u0275text(32, "Created By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "th", 76);
    \u0275\u0275text(34, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "th", 76);
    \u0275\u0275text(36, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "th", 76);
    \u0275\u0275text(38, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th", 78);
    \u0275\u0275text(40, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "tbody", 79);
    \u0275\u0275repeaterCreate(42, AdminDashboardComponent_Conditional_66_For_43_Template, 29, 13, "tr", 80, _forTrack0, false, AdminDashboardComponent_Conditional_66_ForEmpty_44_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r0.taskSearchQuery());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.taskPriorityFilter());
    \u0275\u0275control();
    \u0275\u0275advance(9);
    \u0275\u0275property("ngModel", ctx_r0.taskStatusFilter());
    \u0275\u0275control();
    \u0275\u0275advance(26);
    \u0275\u0275repeater(ctx_r0.filteredAllTasks());
  }
}
function AdminDashboardComponent_Conditional_67_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 132);
  }
}
function AdminDashboardComponent_Conditional_67_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 132);
  }
}
function AdminDashboardComponent_Conditional_67_For_109_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 176);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, user_r11.oldestPendingDate, "mediumDate"), " ");
  }
}
function AdminDashboardComponent_Conditional_67_For_109_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 164)(1, "td", 165)(2, "div", 81)(3, "div", 166);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 167);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 168);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 169)(10, "span", 170);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 171)(13, "span", 172);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 171)(16, "span", 173);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 174)(19, "span", 175);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, AdminDashboardComponent_Conditional_67_For_109_Conditional_21_Template, 3, 4, "span", 176);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 169)(23, "span", 177);
    \u0275\u0275element(24, "i", 125);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "td", 178)(28, "div", 179);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_div_click_28_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRecommendationModal(user_r11));
    });
    \u0275\u0275elementStart(29, "div", 180)(30, "span", 181);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 182)(33, "span");
    \u0275\u0275text(34, "Details");
    \u0275\u0275elementEnd();
    \u0275\u0275element(35, "i", 183);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "p", 184);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "td", 185)(39, "div", 186)(40, "button", 187);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_button_click_40_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.analyzeWithSelectedAi(user_r11));
    });
    \u0275\u0275element(41, "i", 188);
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 189);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_button_click_44_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.compareBothModels(user_r11));
    });
    \u0275\u0275element(45, "i", 125);
    \u0275\u0275elementStart(46, "span", 190);
    \u0275\u0275text(47, "Compare");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "button", 191);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_button_click_48_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.viewAtRiskUserDetails(user_r11));
    });
    \u0275\u0275element(49, "i", 192);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 193);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_button_click_50_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.sendInAppReminder(user_r11));
    });
    \u0275\u0275element(51, "i", 188);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "button", 194);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_For_109_Template_button_click_52_listener() {
      const user_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDeactivateDialog(user_r11));
    });
    \u0275\u0275element(53, "i", 195);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const user_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", user_r11.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r11.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r11.email, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r11.status, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r11.totalPending, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r11.pending7Days, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r11.oldestPendingDays, " days ago ");
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r11.oldestPendingDate ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getRiskBadgeClass(user_r11.riskLevel));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(24, _c23, user_r11.riskLevel === "High", user_r11.riskLevel === "Medium", user_r11.riskLevel === "Low"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r11.riskLevel);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.getActionBadgeClass(user_r11.suggestedAction));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r11.suggestedAction, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", user_r11.recommendation, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.getAuditState(user_r11.id) === "loading")("title", ctx_r0.getAuditButtonTitle(user_r11))("ngClass", ctx_r0.getAuditButtonClass(user_r11));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getAuditIconClass(user_r11));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.getAuditButtonLabel(user_r11));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.isComparingBoth()[user_r11.id]);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.isComparingBoth()[user_r11.id] ? "pi-spin pi-spinner" : "pi-sliders-h");
    \u0275\u0275advance(5);
    \u0275\u0275property("title", ctx_r0.inAppRemindersSent()[user_r11.id] ? "Reminder already sent to " + user_r11.name + "'s dashboard" : "Send reminder notification to " + user_r11.name + "'s dashboard")("ngClass", ctx_r0.inAppRemindersSent()[user_r11.id] ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40" : "text-violet-600 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-950/60");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.inAppRemindersSent()[user_r11.id] ? "pi-check" : "pi-bell");
  }
}
function AdminDashboardComponent_Conditional_67_ForEmpty_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 196)(2, "div", 197)(3, "div", 198);
    \u0275\u0275element(4, "i", 199);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 200);
    \u0275\u0275text(6, "No At-Risk Users Found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 201);
    \u0275\u0275text(8, " Either all users have under 5 pending tasks, or their items are recent. The task backlog is currently healthy! ");
    \u0275\u0275elementEnd()()()();
  }
}
function AdminDashboardComponent_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 31)(1, "div", 122)(2, "div", 123)(3, "div", 100)(4, "span", 124);
    \u0275\u0275element(5, "i", 125);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 126);
    \u0275\u0275text(7, " AI User Activity Monitor ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 127);
    \u0275\u0275text(9, " Analyzes PostgreSQL task backlogs to detect users with 5 or more pending tasks and items dormant for 7+ days. Audited using your selected AI engine. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 100)(11, "div", 128)(12, "span", 129);
    \u0275\u0275text(13, " Active AI: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 130);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setAiProvider("gemini"));
    });
    \u0275\u0275element(15, "i", 131);
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17, "Google Gemini");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, AdminDashboardComponent_Conditional_67_Conditional_18_Template, 1, 0, "span", 132);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 130);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setAiProvider("grok"));
    });
    \u0275\u0275element(20, "i", 133);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "xAI Grok");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, AdminDashboardComponent_Conditional_67_Conditional_23_Template, 1, 0, "span", 132);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "button", 134);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadAiMonitorData());
    });
    \u0275\u0275element(25, "i", 135);
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27, "Refresh Audit");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 136)(29, "div", 137)(30, "div")(31, "span", 138);
    \u0275\u0275text(32, "Total Active Users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 139);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 140);
    \u0275\u0275text(36, "Eligible for monitoring");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 9);
    \u0275\u0275element(38, "i", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 137)(40, "div")(41, "span", 138);
    \u0275\u0275text(42, "At-Risk Users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "p", 141);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 142);
    \u0275\u0275text(46, "5+ pending tasks \u2022 7+ days inactive");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 143);
    \u0275\u0275element(48, "i", 144);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 137)(50, "div")(51, "span", 138);
    \u0275\u0275text(52, "Long-Pending Tasks");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "p", 145);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 146);
    \u0275\u0275text(56, "Incomplete for 7+ days");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 16);
    \u0275\u0275element(58, "i", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 137)(60, "div")(61, "span", 138);
    \u0275\u0275text(62, "Recommended for Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "p", 147);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 148);
    \u0275\u0275text(66, "High/Medium priority attention");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 149);
    \u0275\u0275element(68, "i", 150);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(69, "div", 151)(70, "div", 66);
    \u0275\u0275element(71, "i", 152);
    \u0275\u0275elementStart(72, "input", 153);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function AdminDashboardComponent_Conditional_67_Template_input_ngModelChange_72_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.aiSearchQuery.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 154)(74, "span", 155);
    \u0275\u0275text(75, "Risk Filter:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "button", 156);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_76_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.aiRiskFilter.set("ALL"));
    });
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "button", 156);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_78_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.aiRiskFilter.set("High"));
    });
    \u0275\u0275text(79, " High Risk ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "button", 156);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_80_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.aiRiskFilter.set("Medium"));
    });
    \u0275\u0275text(81, " Medium Risk ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "button", 156);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_67_Template_button_click_82_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.aiRiskFilter.set("Low"));
    });
    \u0275\u0275text(83, " Low Risk ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(84, "div", 157)(85, "div", 158)(86, "table", 159)(87, "thead")(88, "tr", 160)(89, "th", 75);
    \u0275\u0275text(90, "User Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "th", 76);
    \u0275\u0275text(92, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "th", 161);
    \u0275\u0275text(94, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "th", 162);
    \u0275\u0275text(96, "Total Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "th", 162);
    \u0275\u0275text(98, "7+ Days Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "th", 76);
    \u0275\u0275text(100, "Oldest Task");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "th", 161);
    \u0275\u0275text(102, "AI Risk");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "th", 76);
    \u0275\u0275text(104, "AI Recommendation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "th", 78);
    \u0275\u0275text(106, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(107, "tbody", 163);
    \u0275\u0275repeaterCreate(108, AdminDashboardComponent_Conditional_67_For_109_Template, 54, 28, "tr", 164, _forTrack0, false, AdminDashboardComponent_Conditional_67_ForEmpty_110_Template, 9, 0, "tr");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r0.selectedAiProvider() === "gemini" ? "pi-sparkles" : "pi-bolt");
    \u0275\u0275advance(9);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(18, _c16, ctx_r0.selectedAiProvider() === "gemini", ctx_r0.selectedAiProvider() !== "gemini"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.selectedAiProvider() === "gemini" ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(21, _c17, ctx_r0.selectedAiProvider() === "grok", ctx_r0.selectedAiProvider() !== "grok"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.selectedAiProvider() === "grok" ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.aiMonitorService.isLoading());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(24, _c18, ctx_r0.aiMonitorService.isLoading()));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r0.aiMonitorService.summary().totalActiveUsers, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r0.aiMonitorService.summary().usersWithAtRiskTasks, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r0.aiMonitorService.summary().totalLongPendingTasks, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r0.aiMonitorService.summary().usersRecommendedForReview, " ");
    \u0275\u0275advance(8);
    \u0275\u0275property("ngModel", ctx_r0.aiSearchQuery());
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(26, _c19, ctx_r0.aiRiskFilter() === "ALL", ctx_r0.aiRiskFilter() !== "ALL"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" All Users (", ctx_r0.aiMonitorService.atRiskUsers().length, ") ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(29, _c20, ctx_r0.aiRiskFilter() === "High", ctx_r0.aiRiskFilter() !== "High"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(32, _c21, ctx_r0.aiRiskFilter() === "Medium", ctx_r0.aiRiskFilter() !== "Medium"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(35, _c22, ctx_r0.aiRiskFilter() === "Low", ctx_r0.aiRiskFilter() !== "Low"));
    \u0275\u0275advance(26);
    \u0275\u0275repeater(ctx_r0.filteredAtRiskUsers());
  }
}
function AdminDashboardComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 202)(2, "div", 203);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h4", 204);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 205);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 206)(10, "div", 207)(11, "span", 208);
    \u0275\u0275text(12, "User Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 209);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 207)(16, "span", 208);
    \u0275\u0275text(17, "Account Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 210);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 211)(21, "span", 208);
    \u0275\u0275text(22, "Account ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 212);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 211)(26, "span", 208);
    \u0275\u0275text(27, "Registration Timestamp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 213);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 214)(31, "button", 215);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_69_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isUserDetailVisible.set(false));
    });
    \u0275\u0275text(32, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r13 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r13.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r13.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r13.email);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(user_r13.role);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", user_r13.status === "ACTIVE" ? "text-emerald-600" : "text-rose-600");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r13.status, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(user_r13.id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(user_r13.createdAt);
  }
}
function AdminDashboardComponent_Conditional_71_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 220);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r15 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("at ", task_r15.dueTime);
  }
}
function AdminDashboardComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div")(2, "span", 216);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h4", 217);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 218)(7, "span", 219);
    \u0275\u0275text(8, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 206)(11, "div", 207)(12, "span", 208);
    \u0275\u0275text(13, "Creator");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 209);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 207)(17, "span", 208);
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 210);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 207)(22, "span", 208);
    \u0275\u0275text(23, "Due Date & Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 115);
    \u0275\u0275text(25);
    \u0275\u0275conditionalCreate(26, AdminDashboardComponent_Conditional_71_Conditional_26_Template, 2, 1, "span", 220);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 207)(28, "span", 208);
    \u0275\u0275text(29, "Task ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 212);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 221)(33, "button", 222);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_71_Template_button_click_33_listener() {
      const task_r15 = \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.compareIndividualTask(task_r15);
      return \u0275\u0275resetView(ctx_r0.isTaskDetailVisible.set(false));
    });
    \u0275\u0275element(34, "i", 27);
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36, "Compare Gemini vs Grok for Task");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 215);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_71_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isTaskDetailVisible.set(false));
    });
    \u0275\u0275text(38, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r15 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(10, _c15, task_r15.priority === "High", task_r15.priority === "Medium", task_r15.priority === "Low"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r15.priority, " Priority ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r15.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", task_r15.description, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(task_r15.userName || "User");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", task_r15.status === "Completed" ? "text-emerald-600" : "text-amber-600");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r15.status, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", task_r15.dueDate, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r15.dueTime ? 26 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(task_r15.id);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 228);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", comp_r17.userStats?.email, ")");
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 327);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.userStats.overdueTasks, " Overdue ");
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 325);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 326);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminDashboardComponent_Conditional_73_Conditional_12_Conditional_4_Template, 2, 1, "span", 327);
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.userStats.totalPending, " Pending Tasks ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", comp_r17.userStats.pending7Days, " Dormant (7+ days) ");
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r17.userStats.overdueTasks > 0 ? 4 : -1);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 235);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 236);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 237);
  }
}
function AdminDashboardComponent_Conditional_73_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reason_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(reason_r18);
  }
}
function AdminDashboardComponent_Conditional_73_For_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r19);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 252);
    \u0275\u0275text(1, "Winner");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 262);
    \u0275\u0275text(1, "Winner");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_109_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 343);
    \u0275\u0275text(1, "Gemini");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 344);
    \u0275\u0275text(1, "Grok");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 345);
    \u0275\u0275text(1, "Tie");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 269)(1, "div", 328)(2, "h4", 329);
    \u0275\u0275element(3, "i", 330);
    \u0275\u0275text(4, " Multi-Criteria Scorecard ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 268);
    \u0275\u0275text(6, " Scored independently on 0\u201310 scale ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 158)(8, "table", 331)(9, "thead", 332)(10, "tr")(11, "th", 333);
    \u0275\u0275text(12, "Evaluation Metric");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 334);
    \u0275\u0275text(14, "Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 335);
    \u0275\u0275text(16, "Google Gemini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 335);
    \u0275\u0275text(18, "xAI Grok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 335);
    \u0275\u0275text(20, "Category Winner");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "tbody", 336)(22, "tr", 337)(23, "td", 338);
    \u0275\u0275text(24, " Response Quality ");
    \u0275\u0275elementStart(25, "span", 339);
    \u0275\u0275text(26, "Clarity, grammar, depth, coherence");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "td", 340);
    \u0275\u0275text(28, "25%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "td", 341);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "td", 341);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "td", 342);
    \u0275\u0275conditionalCreate(34, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_34_Template, 2, 0, "span", 343)(35, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_35_Template, 2, 0, "span", 344)(36, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_36_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "tr", 337)(38, "td", 338);
    \u0275\u0275text(39, " Actionability ");
    \u0275\u0275elementStart(40, "span", 339);
    \u0275\u0275text(41, "Concrete steps for admin and user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "td", 340);
    \u0275\u0275text(43, "20%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "td", 341);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "td", 341);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "td", 342);
    \u0275\u0275conditionalCreate(49, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_49_Template, 2, 0, "span", 343)(50, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_50_Template, 2, 0, "span", 344)(51, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_51_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "tr", 337)(53, "td", 338);
    \u0275\u0275text(54, " Task Relevance ");
    \u0275\u0275elementStart(55, "span", 339);
    \u0275\u0275text(56, "Accurate alignment with actual backlog data");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "td", 340);
    \u0275\u0275text(58, "20%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "td", 341);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "td", 341);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "td", 342);
    \u0275\u0275conditionalCreate(64, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_64_Template, 2, 0, "span", 343)(65, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_65_Template, 2, 0, "span", 344)(66, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_66_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "tr", 337)(68, "td", 338);
    \u0275\u0275text(69, " Completeness ");
    \u0275\u0275elementStart(70, "span", 339);
    \u0275\u0275text(71, "Coverage of overdue, dormant and risk context");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "td", 340);
    \u0275\u0275text(73, "15%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "td", 341);
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "td", 341);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "td", 342);
    \u0275\u0275conditionalCreate(79, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_79_Template, 2, 0, "span", 343)(80, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_80_Template, 2, 0, "span", 344)(81, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_81_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "tr", 337)(83, "td", 338);
    \u0275\u0275text(84, " Personalization ");
    \u0275\u0275elementStart(85, "span", 339);
    \u0275\u0275text(86, "Contextual tone adapted to this individual user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(87, "td", 340);
    \u0275\u0275text(88, "10%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "td", 341);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "td", 341);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "td", 342);
    \u0275\u0275conditionalCreate(94, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_94_Template, 2, 0, "span", 343)(95, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_95_Template, 2, 0, "span", 344)(96, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_96_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "tr", 337)(98, "td", 338);
    \u0275\u0275text(99, " Feasibility ");
    \u0275\u0275elementStart(100, "span", 339);
    \u0275\u0275text(101, "Practicality without user burnout or confusion");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "td", 340);
    \u0275\u0275text(103, "10%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "td", 341);
    \u0275\u0275text(105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "td", 341);
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "td", 342);
    \u0275\u0275conditionalCreate(109, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_109_Template, 2, 0, "span", 343)(110, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_110_Template, 2, 0, "span", 344)(111, AdminDashboardComponent_Conditional_73_Conditional_97_Conditional_111_Template, 2, 0, "span", 345);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance(29);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(30, _c27, comp_r17.gemini.evaluation.scores.responseQuality > comp_r17.grok.evaluation.scores.responseQuality));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.responseQuality, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(32, _c27, comp_r17.grok.evaluation.scores.responseQuality > comp_r17.gemini.evaluation.scores.responseQuality));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.responseQuality, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.responseQuality > comp_r17.grok.evaluation.scores.responseQuality ? 34 : comp_r17.grok.evaluation.scores.responseQuality > comp_r17.gemini.evaluation.scores.responseQuality ? 35 : 36);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(34, _c27, comp_r17.gemini.evaluation.scores.actionability > comp_r17.grok.evaluation.scores.actionability));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.actionability, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(36, _c27, comp_r17.grok.evaluation.scores.actionability > comp_r17.gemini.evaluation.scores.actionability));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.actionability, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.actionability > comp_r17.grok.evaluation.scores.actionability ? 49 : comp_r17.grok.evaluation.scores.actionability > comp_r17.gemini.evaluation.scores.actionability ? 50 : 51);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(38, _c27, comp_r17.gemini.evaluation.scores.taskRelevance > comp_r17.grok.evaluation.scores.taskRelevance));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.taskRelevance, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(40, _c27, comp_r17.grok.evaluation.scores.taskRelevance > comp_r17.gemini.evaluation.scores.taskRelevance));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.taskRelevance, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.taskRelevance > comp_r17.grok.evaluation.scores.taskRelevance ? 64 : comp_r17.grok.evaluation.scores.taskRelevance > comp_r17.gemini.evaluation.scores.taskRelevance ? 65 : 66);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(42, _c27, comp_r17.gemini.evaluation.scores.completeness > comp_r17.grok.evaluation.scores.completeness));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.completeness, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(44, _c27, comp_r17.grok.evaluation.scores.completeness > comp_r17.gemini.evaluation.scores.completeness));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.completeness, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.completeness > comp_r17.grok.evaluation.scores.completeness ? 79 : comp_r17.grok.evaluation.scores.completeness > comp_r17.gemini.evaluation.scores.completeness ? 80 : 81);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(46, _c27, comp_r17.gemini.evaluation.scores.personalization > comp_r17.grok.evaluation.scores.personalization));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.personalization, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(48, _c27, comp_r17.grok.evaluation.scores.personalization > comp_r17.gemini.evaluation.scores.personalization));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.personalization, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.personalization > comp_r17.grok.evaluation.scores.personalization ? 94 : comp_r17.grok.evaluation.scores.personalization > comp_r17.gemini.evaluation.scores.personalization ? 95 : 96);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(50, _c27, comp_r17.gemini.evaluation.scores.feasibility > comp_r17.grok.evaluation.scores.feasibility));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation.scores.feasibility, "/10 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(52, _c27, comp_r17.grok.evaluation.scores.feasibility > comp_r17.gemini.evaluation.scores.feasibility));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation.scores.feasibility, "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.gemini.evaluation.scores.feasibility > comp_r17.grok.evaluation.scores.feasibility ? 109 : comp_r17.grok.evaluation.scores.feasibility > comp_r17.gemini.evaluation.scores.feasibility ? 110 : 111);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 270)(1, "div", 346)(2, "h4", 329);
    \u0275\u0275element(3, "i", 62);
    \u0275\u0275text(4, " Visual Dimension Comparison (0\u201310 Scale) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 268);
    \u0275\u0275text(6, " Hover bars to inspect exact rubric ratings ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 347);
    \u0275\u0275element(8, "p-chart", 348);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("data", ctx_r0.comparisonChartData())("options", ctx_r0.comparisonChartOptions);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_131_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r20);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_131_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r21);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 289)(1, "div")(2, "span", 349);
    \u0275\u0275text(3, " Gemini Strengths: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 350);
    \u0275\u0275repeaterCreate(5, AdminDashboardComponent_Conditional_73_Conditional_131_For_6_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "span", 351);
    \u0275\u0275text(9, " Gemini Weaknesses: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ul", 352);
    \u0275\u0275repeaterCreate(11, AdminDashboardComponent_Conditional_73_Conditional_131_For_12_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275repeater(comp_r17.gemini.evaluation.strengths);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(comp_r17.gemini.evaluation.weaknesses);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_166_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r22);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_166_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r23);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_166_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 301)(1, "div")(2, "span", 349);
    \u0275\u0275text(3, " Grok Strengths: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 350);
    \u0275\u0275repeaterCreate(5, AdminDashboardComponent_Conditional_73_Conditional_166_For_6_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "span", 351);
    \u0275\u0275text(9, " Grok Weaknesses: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ul", 352);
    \u0275\u0275repeaterCreate(11, AdminDashboardComponent_Conditional_73_Conditional_166_For_12_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const comp_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275repeater(comp_r17.grok.evaluation.strengths);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(comp_r17.grok.evaluation.weaknesses);
  }
}
function AdminDashboardComponent_Conditional_73_For_181_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const agree_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(agree_r24);
  }
}
function AdminDashboardComponent_Conditional_73_For_188_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const disagree_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(disagree_r25);
  }
}
function AdminDashboardComponent_Conditional_73_Conditional_196_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 353);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Conditional_196_Template_button_click_0_listener() {
      const user_r27 = \u0275\u0275restoreView(_r26);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.compareBothModels(user_r27));
    });
    \u0275\u0275element(1, "i", 135);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Compare Again");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r27 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.isComparingBoth()[user_r27.id]);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(2, _c18, ctx_r0.isComparingBoth()[user_r27.id]));
  }
}
function AdminDashboardComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 223)(2, "div")(3, "div", 224)(4, "span", 225);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 226);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "h3", 227);
    \u0275\u0275text(9);
    \u0275\u0275conditionalCreate(10, AdminDashboardComponent_Conditional_73_Conditional_10_Template, 2, 1, "span", 228);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 229);
    \u0275\u0275conditionalCreate(12, AdminDashboardComponent_Conditional_73_Conditional_12_Template, 5, 3);
    \u0275\u0275elementStart(13, "button", 230);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openHistoryModal());
    });
    \u0275\u0275element(14, "i", 231);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 232)(18, "div", 233)(19, "div", 81)(20, "div", 234);
    \u0275\u0275conditionalCreate(21, AdminDashboardComponent_Conditional_73_Conditional_21_Template, 1, 0, "i", 235)(22, AdminDashboardComponent_Conditional_73_Conditional_22_Template, 1, 0, "i", 236)(23, AdminDashboardComponent_Conditional_73_Conditional_23_Template, 1, 0, "i", 237);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "span", 238);
    \u0275\u0275text(26, " Final Evaluation Verdict ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "h4", 239);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 111)(30, "span", 240);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "p", 241);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 242)(35, "div", 243)(36, "span", 244);
    \u0275\u0275element(37, "i", 245);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "ul", 246);
    \u0275\u0275repeaterCreate(40, AdminDashboardComponent_Conditional_73_For_41_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 243)(43, "span", 247);
    \u0275\u0275element(44, "i", 248);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "ul", 246);
    \u0275\u0275repeaterCreate(47, AdminDashboardComponent_Conditional_73_For_48_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 249)(50, "div", 250)(51, "div")(52, "div", 111)(53, "span", 251);
    \u0275\u0275text(54, " Google Gemini 1.5 Flash ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(55, AdminDashboardComponent_Conditional_73_Conditional_55_Template, 2, 0, "span", 252);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 253)(57, "span", 254);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "span", 255);
    \u0275\u0275text(60, "/ 10");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "span", 256);
    \u0275\u0275text(62, " Weighted Rubric Performance ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 257)(64, "span", 258);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 259);
    \u0275\u0275text(67, "Response Latency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(68, "div", 260)(69, "div")(70, "div", 111)(71, "span", 261);
    \u0275\u0275text(72, " xAI Grok-beta ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(73, AdminDashboardComponent_Conditional_73_Conditional_73_Template, 2, 0, "span", 262);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div", 253)(75, "span", 263);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span", 255);
    \u0275\u0275text(78, "/ 10");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "span", 256);
    \u0275\u0275text(80, " Weighted Rubric Performance ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "div", 257)(82, "span", 264);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "span", 259);
    \u0275\u0275text(85, "Response Latency");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(86, "div", 265)(87, "div", 111);
    \u0275\u0275element(88, "i", 266);
    \u0275\u0275elementStart(89, "span")(90, "strong");
    \u0275\u0275text(91, "Speed Winner:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "span", 267);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275text(94);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 268);
    \u0275\u0275text(96, " Formula: (Quality\xD725%) + (Actionability\xD720%) + (Relevance\xD720%) + (Completeness\xD715%) + (Personalization\xD710%) + (Feasibility\xD710%) ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(97, AdminDashboardComponent_Conditional_73_Conditional_97_Template, 112, 54, "div", 269);
    \u0275\u0275conditionalCreate(98, AdminDashboardComponent_Conditional_73_Conditional_98_Template, 9, 2, "div", 270);
    \u0275\u0275elementStart(99, "div", 271)(100, "div", 272)(101, "div")(102, "div", 273)(103, "div", 111)(104, "div", 274);
    \u0275\u0275element(105, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "div")(107, "h4", 275);
    \u0275\u0275text(108, "Google Gemini 1.5 Flash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "span", 276);
    \u0275\u0275text(110);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(111, "div", 277)(112, "button", 278);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_112_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.regenerateComparisonModel("gemini"));
    });
    \u0275\u0275element(113, "i", 135);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "button", 279);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_114_listener() {
      const comp_r17 = \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyResponseToClipboard(comp_r17.gemini.generatedPlan || comp_r17.gemini.recommendation, "Gemini"));
    });
    \u0275\u0275element(115, "i", 280);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(116, "div", 281)(117, "span", 282);
    \u0275\u0275text(118);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(119, "span", 283);
    \u0275\u0275text(120);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(121, "div", 284)(122, "span", 285);
    \u0275\u0275text(123, "Diagnostic Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(124, "p", 286);
    \u0275\u0275text(125);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "div", 284)(127, "span", 287);
    \u0275\u0275text(128, "Generated Administrative Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(129, "div", 288);
    \u0275\u0275text(130);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(131, AdminDashboardComponent_Conditional_73_Conditional_131_Template, 13, 0, "div", 289);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "div", 290)(133, "button", 291);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_133_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openApplyPlanModal("gemini"));
    });
    \u0275\u0275text(134, " Use Gemini Plan ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(135, "div", 292)(136, "div")(137, "div", 293)(138, "div", 111)(139, "div", 294);
    \u0275\u0275element(140, "i", 295);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(141, "div")(142, "h4", 275);
    \u0275\u0275text(143, "xAI Grok-beta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(144, "span", 276);
    \u0275\u0275text(145);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(146, "div", 277)(147, "button", 296);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_147_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.regenerateComparisonModel("grok"));
    });
    \u0275\u0275element(148, "i", 135);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(149, "button", 297);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_149_listener() {
      const comp_r17 = \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyResponseToClipboard(comp_r17.grok.generatedPlan || comp_r17.grok.recommendation, "Grok"));
    });
    \u0275\u0275element(150, "i", 280);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(151, "div", 281)(152, "span", 282);
    \u0275\u0275text(153);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(154, "span", 283);
    \u0275\u0275text(155);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(156, "div", 284)(157, "span", 285);
    \u0275\u0275text(158, "Diagnostic Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(159, "p", 298);
    \u0275\u0275text(160);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(161, "div", 284)(162, "span", 299);
    \u0275\u0275text(163, "Generated Administrative Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(164, "div", 300);
    \u0275\u0275text(165);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(166, AdminDashboardComponent_Conditional_73_Conditional_166_Template, 13, 0, "div", 301);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(167, "div", 302)(168, "button", 303);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_168_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openApplyPlanModal("grok"));
    });
    \u0275\u0275text(169, " Use Grok Plan ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(170, "div", 304)(171, "h4", 305);
    \u0275\u0275element(172, "i", 306);
    \u0275\u0275text(173, " AI Consensus & Executive Decision Support ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(174, "div", 307)(175, "div", 308)(176, "span", 309);
    \u0275\u0275element(177, "i", 310);
    \u0275\u0275text(178, " Areas of Agreement ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(179, "ul", 311);
    \u0275\u0275repeaterCreate(180, AdminDashboardComponent_Conditional_73_For_181_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(182, "div", 312)(183, "span", 313);
    \u0275\u0275element(184, "i", 314);
    \u0275\u0275text(185, " Areas of Disagreement & Divergence ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(186, "ul", 311);
    \u0275\u0275repeaterCreate(187, AdminDashboardComponent_Conditional_73_For_188_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(189, "div", 315)(190, "span", 316);
    \u0275\u0275text(191, " Recommended Administrative Decision ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(192, "p", 317);
    \u0275\u0275text(193);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(194, "div", 318)(195, "div", 229);
    \u0275\u0275conditionalCreate(196, AdminDashboardComponent_Conditional_73_Conditional_196_Template, 4, 4, "button", 319);
    \u0275\u0275elementStart(197, "button", 320);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_197_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveCurrentComparison());
    });
    \u0275\u0275element(198, "i", 321);
    \u0275\u0275elementStart(199, "span");
    \u0275\u0275text(200, "Save Comparison");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(201, "button", 322);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_201_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openApplyPlanModal("best"));
    });
    \u0275\u0275element(202, "i", 323);
    \u0275\u0275elementStart(203, "span");
    \u0275\u0275text(204, "Use Best Recommendation");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(205, "div", 111)(206, "button", 324);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_73_Template_button_click_206_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isAiCompareVisible.set(false));
    });
    \u0275\u0275text(207, " Done ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_52_0;
    const comp_r17 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", comp_r17.targetType === "task" ? "Task Evaluation Benchmark" : "User Backlog Evaluation Benchmark", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ID: ", comp_r17.id, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", comp_r17.userStats?.name || comp_r17.targetTitle, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r17.userStats?.email ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(comp_r17.userStats ? 12 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("History (", ctx_r0.aiMonitorService.comparisonHistory().length, ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(47, _c24, comp_r17.verdict.winner === "Gemini", comp_r17.verdict.winner === "Grok", comp_r17.verdict.winner === "Tie", comp_r17.verdict.winner === "Neither"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(52, _c25, comp_r17.verdict.winner === "Gemini", comp_r17.verdict.winner === "Grok", comp_r17.verdict.winner === "Tie", comp_r17.verdict.winner === "Neither"));
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r17.verdict.winner === "Gemini" || comp_r17.verdict.winner === "Grok" ? 21 : comp_r17.verdict.winner === "Tie" ? 22 : 23);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", comp_r17.verdict.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(57, _c26, comp_r17.verdict.winner === "Gemini", comp_r17.verdict.winner === "Grok", comp_r17.verdict.winner === "Tie", comp_r17.verdict.winner === "Neither"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Winner: ", comp_r17.verdict.winner, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", comp_r17.verdict.summary, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Why ", comp_r17.verdict.winner === "Tie" ? "Models Tied" : comp_r17.verdict.winner + " Won", ": ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(comp_r17.verdict.whyWinnerWon);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Where ", comp_r17.verdict.winner === "Gemini" ? "Grok" : comp_r17.verdict.winner === "Grok" ? "Gemini" : "Alternative Model", " Performed Better: ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(comp_r17.verdict.whereOtherPerformedBetter);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(comp_r17.verdict.winner === "Gemini" ? 55 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.evaluation?.overallScore ?? "8.8", " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" \u23F1 ", comp_r17.gemini.responseTimeMs, " ms ");
    \u0275\u0275advance(8);
    \u0275\u0275conditional(comp_r17.verdict.winner === "Grok" ? 73 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.evaluation?.overallScore ?? "8.5", " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" \u23F1 ", comp_r17.grok.responseTimeMs, " ms ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(comp_r17.fasterModel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (faster by ", comp_r17.latencyDifferenceMs, "ms) ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(comp_r17.gemini.evaluation && comp_r17.grok.evaluation ? 97 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.comparisonChartData() ? 98 : -1);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1("gemini-1.5-flash \u2022 ", comp_r17.gemini.responseTimeMs, "ms");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isRegeneratingModel() === "gemini");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(62, _c18, ctx_r0.isRegeneratingModel() === "gemini"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.getRiskBadgeClass(comp_r17.gemini.riskLevel));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Risk: ", comp_r17.gemini.riskLevel, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getActionBadgeClass(comp_r17.gemini.suggestedAction));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Action: ", comp_r17.gemini.suggestedAction, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.summary, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", comp_r17.gemini.generatedPlan || comp_r17.gemini.recommendation, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r17.gemini.evaluation ? 131 : -1);
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate1("grok-beta \u2022 ", comp_r17.grok.responseTimeMs, "ms");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isRegeneratingModel() === "grok");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(64, _c18, ctx_r0.isRegeneratingModel() === "grok"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.getRiskBadgeClass(comp_r17.grok.riskLevel));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Risk: ", comp_r17.grok.riskLevel, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getActionBadgeClass(comp_r17.grok.suggestedAction));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Action: ", comp_r17.grok.suggestedAction, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.summary, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", comp_r17.grok.generatedPlan || comp_r17.grok.recommendation, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r17.grok.evaluation ? 166 : -1);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(comp_r17.consensus.agreements);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(comp_r17.consensus.disagreements);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" \u{1F3AF} ", comp_r17.consensus.recommendedDecision, " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_52_0 = ctx_r0.selectedAtRiskUser()) ? 196 : -1, tmp_52_0);
  }
}
function AdminDashboardComponent_Conditional_75_For_86_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 398);
    \u0275\u0275text(1, " Overdue ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_75_For_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 391)(1, "td", 394);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 387)(4, "span", 395);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 396);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 387)(10, "span", 397);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, AdminDashboardComponent_Conditional_75_For_86_Conditional_12_Template, 2, 0, "span", 398);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 388)(14, "span", 399);
    \u0275\u0275text(15, " Pending ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 389)(17, "button", 400);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_75_For_86_Template_button_click_17_listener() {
      const task_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.compareIndividualTask(task_r30));
    });
    \u0275\u0275element(18, "i", 401);
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20, "Compare AI");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const task_r30 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", task_r30.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(11, _c15, task_r30.priority === "High", task_r30.priority === "Medium", task_r30.priority === "Low"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r30.priority, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 8, task_r30.createdAt, "shortDate"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(task_r30.dueDate);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r30.dueDate && task_r30.dueDate < (ctx_r0.todayDateString || "") ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.isComparingBoth()[task_r30.id]);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(15, _c18, ctx_r0.isComparingBoth()[task_r30.id]));
  }
}
function AdminDashboardComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 354)(2, "div", 81)(3, "div", 203);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h4", 355);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 356);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 357)(11, "span", 358);
    \u0275\u0275element(12, "i", 359);
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 360);
    \u0275\u0275element(16, "i", 361);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "span", 362);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 363)(22, "div", 364)(23, "span", 365);
    \u0275\u0275text(24, "Total Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 366);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 367);
    \u0275\u0275text(28, "incomplete tasks");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 364)(30, "span", 368);
    \u0275\u0275text(31, "Overdue Tasks");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 369);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 370);
    \u0275\u0275text(35, "past deadline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 364)(37, "span", 371);
    \u0275\u0275text(38, "Dormant (7+ days)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 372);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 373);
    \u0275\u0275text(42, "stalled backlog");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 364)(44, "span", 365);
    \u0275\u0275text(45, "Oldest Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p", 374);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 367);
    \u0275\u0275text(49, "since creation");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 375)(51, "span", 376);
    \u0275\u0275element(52, "i", 27);
    \u0275\u0275text(53, " Complete AI-Generated Recommendation ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "p", 377);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 378)(57, "span", 379);
    \u0275\u0275element(58, "i", 380);
    \u0275\u0275text(59, " Full Explanation of Risk & Activity Diagnosis ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "p", 381);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div")(63, "div", 382)(64, "span", 383);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 384);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 385)(69, "table", 331)(70, "thead", 386)(71, "tr")(72, "th", 387);
    \u0275\u0275text(73, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "th", 387);
    \u0275\u0275text(75, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "th", 387);
    \u0275\u0275text(77, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "th", 387);
    \u0275\u0275text(79, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "th", 388);
    \u0275\u0275text(81, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "th", 389);
    \u0275\u0275text(83, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(84, "tbody", 390);
    \u0275\u0275repeaterCreate(85, AdminDashboardComponent_Conditional_75_For_86_Template, 21, 17, "tr", 391, _forTrack0);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(87, "div", 392)(88, "div", 111)(89, "button", 393);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_75_Template_button_click_89_listener() {
      const user_r31 = \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.openDeactivateDialog(user_r31);
      return \u0275\u0275resetView(ctx_r0.isAiDetailsVisible.set(false));
    });
    \u0275\u0275element(90, "i", 195);
    \u0275\u0275elementStart(91, "span");
    \u0275\u0275text(92, "Deactivate User");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(93, "button", 49);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_75_Template_button_click_93_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isAiDetailsVisible.set(false));
    });
    \u0275\u0275text(94, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r31 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", user_r31.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r31.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r31.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(user_r31.aiModelUsed ? user_r31.aiModelUsed === "Gemini" ? "Google Gemini" : "xAI Grok" : ctx_r0.selectedAiProvider() === "gemini" ? "Google Gemini" : "xAI Grok");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getRiskBadgeClass(user_r31.riskLevel));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(18, _c23, user_r31.riskLevel === "High", user_r31.riskLevel === "Medium", user_r31.riskLevel === "Low"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", user_r31.riskLevel, " Risk");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getActionBadgeClass(user_r31.suggestedAction));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r31.suggestedAction, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(user_r31.totalPending);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(user_r31.overdueTasks);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(user_r31.pending7Days);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", user_r31.oldestPendingDays, "d");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", user_r31.recommendation, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", user_r31.explanation || user_r31.reason || "Backlog evaluation calculated from active PostgreSQL database metrics and task completion timelines.", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Full List of Pending and Overdue Tasks (", user_r31.tasks.length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", user_r31.pending7Days, " tasks pending for 7+ days \u2022 ", user_r31.overdueTasks, " overdue ");
    \u0275\u0275advance(18);
    \u0275\u0275repeater(user_r31.tasks);
  }
}
function AdminDashboardComponent_Conditional_77_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 406);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r33 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", user_r33.overdueTasks, " Overdue ");
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 412);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r34 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r34.description, " ");
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 416);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r34 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u23F0 ", task_r34.dueTime);
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 418);
    \u0275\u0275text(1, " Completed ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 419);
    \u0275\u0275text(1, " Overdue ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 420);
    \u0275\u0275text(1, " Due Soon ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 420);
    \u0275\u0275text(1, " Pending ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_Conditional_77_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 164)(1, "td", 333)(2, "p", 411);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AdminDashboardComponent_Conditional_77_For_29_Conditional_4_Template, 2, 1, "p", 412);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 413)(6, "span", 414);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 415);
    \u0275\u0275text(9);
    \u0275\u0275conditionalCreate(10, AdminDashboardComponent_Conditional_77_For_29_Conditional_10_Template, 2, 1, "span", 416);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 417);
    \u0275\u0275conditionalCreate(12, AdminDashboardComponent_Conditional_77_For_29_Conditional_12_Template, 2, 0, "span", 418)(13, AdminDashboardComponent_Conditional_77_For_29_Conditional_13_Template, 2, 0, "span", 419)(14, AdminDashboardComponent_Conditional_77_For_29_Conditional_14_Template, 2, 0, "span", 420)(15, AdminDashboardComponent_Conditional_77_For_29_Conditional_15_Template, 2, 0, "span", 420);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r34 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r34.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r34.description ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(7, _c15, task_r34.priority === "High", task_r34.priority === "Medium", task_r34.priority === "Low"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r34.priority, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", task_r34.dueDate || "No deadline", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r34.dueTime ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(task_r34.status === "Completed" ? 12 : ctx_r0.isAiTaskOverdue(task_r34) ? 13 : ctx_r0.isAiTaskDueSoon(task_r34) ? 14 : 15);
  }
}
function AdminDashboardComponent_Conditional_77_ForEmpty_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 421);
    \u0275\u0275text(2, " No active tasks currently registered for this user. ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 402)(2, "div", 81)(3, "div", 403);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h4", 404);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 356);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 111)(11, "span", 405);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, AdminDashboardComponent_Conditional_77_Conditional_13_Template, 2, 1, "span", 406);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 407)(15, "div", 408)(16, "table", 331)(17, "thead", 386)(18, "tr")(19, "th", 409);
    \u0275\u0275text(20, "Task Title & Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th", 387);
    \u0275\u0275text(22, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th", 387);
    \u0275\u0275text(24, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th", 410);
    \u0275\u0275text(26, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "tbody", 390);
    \u0275\u0275repeaterCreate(28, AdminDashboardComponent_Conditional_77_For_29_Template, 16, 11, "tr", 164, _forTrack0, false, AdminDashboardComponent_Conditional_77_ForEmpty_30_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 48)(32, "button", 49);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_77_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isUserTasksOnlyModalVisible.set(false));
    });
    \u0275\u0275text(33, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r33 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", user_r33.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r33.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r33.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", user_r33.totalPending, " Pending Tasks ");
    \u0275\u0275advance();
    \u0275\u0275conditional(user_r33.overdueTasks > 0 ? 13 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275repeater(user_r33.tasks);
  }
}
function AdminDashboardComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 422);
    \u0275\u0275element(2, "i", 423);
    \u0275\u0275elementStart(3, "div")(4, "h4", 424);
    \u0275\u0275text(5, "Action Requires Approval");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 425);
    \u0275\u0275text(7, " Deactivating an account blocks the user from logging in until reactivated. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 426)(9, "div")(10, "strong");
    \u0275\u0275text(11, "User:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div")(14, "strong");
    \u0275\u0275text(15, "Pending Tasks:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div")(18, "strong");
    \u0275\u0275text(19, "Oldest Pending Task:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "p", 427);
    \u0275\u0275text(22, " Are you sure you want to proceed with deactivation based on this AI backlog audit? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 428)(24, "button", 429);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_79_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isDeactivateConfirmVisible.set(false));
    });
    \u0275\u0275text(25, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 430);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_79_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmDeactivateAtRiskUser());
    });
    \u0275\u0275text(27, " Confirm Deactivation ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r36 = ctx;
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate2(" ", user_r36.name, " (", user_r36.email, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", user_r36.totalPending, " items (", user_r36.pending7Days, " stale for 7+ days)");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", user_r36.oldestPendingDays, " days ago");
  }
}
function AdminDashboardComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 431);
    \u0275\u0275element(2, "i", 432);
    \u0275\u0275elementStart(3, "div")(4, "h4", 433);
    \u0275\u0275text(5, "Explicit Approval Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 356);
    \u0275\u0275text(7, " Applying an AI plan updates operational strategy and can issue user notifications. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 434)(9, "div")(10, "strong");
    \u0275\u0275text(11, "Selected Model:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div")(14, "strong");
    \u0275\u0275text(15, "Recommended Action:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 435);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 436)(19, "span", 437);
    \u0275\u0275text(20, "Strategy Overview:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 438);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "p", 356);
    \u0275\u0275text(24, " Do you approve executing this AI recommendation? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 428)(26, "button", 439);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_81_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isApplyPlanConfirmVisible.set(false));
    });
    \u0275\u0275text(27, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 49);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_81_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmApplyPlan());
    });
    \u0275\u0275text(29, " Approve & Apply Plan ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const plan_r38 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", plan_r38.modelName);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.getActionBadgeClass(plan_r38.action));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r38.action, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", plan_r38.text, " ");
  }
}
function AdminDashboardComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275element(1, "i", 440);
    \u0275\u0275elementStart(2, "p", 441);
    \u0275\u0275text(3, "No Saved Comparisons Yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 442);
    \u0275\u0275text(5, 'When running a comparison between Gemini and Grok, click "Save Comparison" to benchmark results here.');
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_Conditional_90_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 391)(1, "td", 394);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 443);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 396);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 388)(9, "span", 444);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 340);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 445);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 389)(16, "div", 446)(17, "button", 447);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_90_For_18_Template_button_click_17_listener() {
      const item_r40 = \u0275\u0275restoreView(_r39).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.loadHistoricalComparison(item_r40));
    });
    \u0275\u0275text(18, " Load ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 448);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_90_For_18_Template_button_click_19_listener() {
      const item_r40 = \u0275\u0275restoreView(_r39).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteHistoricalComparison(item_r40.id));
    });
    \u0275\u0275element(20, "i", 449);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r40 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r40.userStats?.name || item_r40.targetTitle, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r40.targetType === "task" ? "Single Task" : "User Backlog", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 7, item_r40.comparedAt, "short"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(10, _c28, item_r40.verdict.winner === "Gemini", item_r40.verdict.winner === "Grok", item_r40.verdict.winner === "Tie", item_r40.verdict.winner === "Neither"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r40.verdict.winner, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r40.gemini.evaluation?.overallScore ?? "-", "/10 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r40.grok.evaluation?.overallScore ?? "-", "/10 ");
  }
}
function AdminDashboardComponent_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "table", 331)(2, "thead", 386)(3, "tr")(4, "th", 387);
    \u0275\u0275text(5, "Subject / Target");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 387);
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 388);
    \u0275\u0275text(9, "Winner");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 388);
    \u0275\u0275text(11, "Gemini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 388);
    \u0275\u0275text(13, "Grok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 389);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody", 390);
    \u0275\u0275repeaterCreate(17, AdminDashboardComponent_Conditional_90_For_18_Template, 21, 15, "tr", 391, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r0.aiMonitorService.comparisonHistory());
  }
}
function AdminDashboardComponent_Conditional_95_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "div")(2, "p", 450);
    \u0275\u0275text(3, "Recipient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "p", 450);
    \u0275\u0275text(8, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 451)(12, "p");
    \u0275\u0275text(13, "Pending tasks: ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p");
    \u0275\u0275text(17, "Overdue tasks: ");
    \u0275\u0275elementStart(18, "strong");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div")(21, "p", 450);
    \u0275\u0275text(22, "Email Message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "pre", 452);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 453)(26, "button", 454);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_95_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelEmailPreview());
    });
    \u0275\u0275text(27, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 455);
    \u0275\u0275listener("click", function AdminDashboardComponent_Conditional_95_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r41);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.emailPreviewUser() && ctx_r0.confirmAndSendEmail(ctx_r0.emailPreviewUser()));
    });
    \u0275\u0275text(29, " Confirm & Send Email ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const preview_r42 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", preview_r42.recipientName, " (", preview_r42.recipientEmail, ")");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(preview_r42.subject);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(preview_r42.pendingCount);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(preview_r42.overdueCount);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(preview_r42.body);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r0.emailPreviewUser() || ctx_r0.emailSentForUser()[ctx_r0.emailPreviewUser().id]);
  }
}
var AdminDashboardComponent = class _AdminDashboardComponent {
  authService = inject(AuthService);
  userService = inject(UserService);
  taskService = inject(TaskService);
  aiMonitorService = inject(AiMonitorService);
  confirmationService = inject(ConfirmationService);
  messageService = inject(MessageService);
  // Mobile sidebar drawer state
  isSidebarOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "isSidebarOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Active view tab ('overview' | 'users' | 'tasks' | 'ai-monitor')
  activeTab = signal(
    "overview",
    ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Search & Filter signals for User Management
  userSearchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "userSearchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  userStatusFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "userStatusFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Search & Filter signals for All Tasks view
  taskSearchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "taskSearchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taskStatusFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "taskStatusFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taskPriorityFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "taskPriorityFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // AI User Activity Monitor Signals
  aiSearchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "aiSearchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  aiRiskFilter = signal(
    "ALL",
    ...ngDevMode ? [{ debugName: "aiRiskFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedAiProvider = this.aiMonitorService.selectedProvider;
  // AI Dialog & Analysis States
  selectedAtRiskUser = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedAtRiskUser" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAiDetailsVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isAiDetailsVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAiCompareVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isAiCompareVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activeComparison = signal(
    null,
    ...ngDevMode ? [{ debugName: "activeComparison" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isDeactivateConfirmVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isDeactivateConfirmVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  userToDeactivate = signal(
    null,
    ...ngDevMode ? [{ debugName: "userToDeactivate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAnalyzingGemini = signal(
    {},
    ...ngDevMode ? [{ debugName: "isAnalyzingGemini" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAnalyzingGrok = signal(
    {},
    ...ngDevMode ? [{ debugName: "isAnalyzingGrok" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isComparingBoth = signal(
    {},
    ...ngDevMode ? [{ debugName: "isComparingBoth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Audit state per user ('idle' | 'loading' | 'success' | 'error')
  userAuditState = signal(
    {},
    ...ngDevMode ? [{ debugName: "userAuditState" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Advanced AI Comparison States (Sections 8-15)
  isRegeneratingModel = signal(
    null,
    ...ngDevMode ? [{ debugName: "isRegeneratingModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isHistoryDialogVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isHistoryDialogVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  planToApply = signal(
    null,
    ...ngDevMode ? [{ debugName: "planToApply" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isApplyPlanConfirmVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isApplyPlanConfirmVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // User Tasks Only Modal (Eye Icon)
  isUserTasksOnlyModalVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isUserTasksOnlyModalVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  userForTasksOnly = signal(
    null,
    ...ngDevMode ? [{ debugName: "userForTasksOnly" }] : (
      /* istanbul ignore next */
      []
    )
  );
  todayDateString = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  // In-App Dashboard Reminders (Send Icon)
  inAppRemindersSent = signal(
    this.loadSentInAppReminders(),
    ...ngDevMode ? [{ debugName: "inAppRemindersSent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Email Reminder Preview & Sending
  isEmailPreviewVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isEmailPreviewVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  emailPreview = signal(
    null,
    ...ngDevMode ? [{ debugName: "emailPreview" }] : (
      /* istanbul ignore next */
      []
    )
  );
  emailPreviewUser = signal(
    null,
    ...ngDevMode ? [{ debugName: "emailPreviewUser" }] : (
      /* istanbul ignore next */
      []
    )
  );
  emailSentForUser = signal(
    {},
    ...ngDevMode ? [{ debugName: "emailSentForUser" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Computed PrimeNG / Chart.js Score Breakdown Chart Data
  comparisonChartData = computed(
    () => {
      const comp = this.activeComparison();
      if (!comp || !comp.gemini?.evaluation?.scores || !comp.grok?.evaluation?.scores) {
        return void 0;
      }
      const gScores = comp.gemini.evaluation.scores;
      const kScores = comp.grok.evaluation.scores;
      return {
        labels: [
          "Quality (25%)",
          "Actionability (20%)",
          "Relevance (20%)",
          "Completeness (15%)",
          "Personalization (10%)",
          "Feasibility (10%)"
        ],
        datasets: [
          {
            label: "Google Gemini 1.5 Flash",
            backgroundColor: "rgba(112, 84, 200, 0.85)",
            borderColor: "#7054C8",
            borderWidth: 1,
            borderRadius: 6,
            data: [
              gScores.responseQuality,
              gScores.actionability,
              gScores.taskRelevance,
              gScores.completeness,
              gScores.personalization,
              gScores.feasibility
            ]
          },
          {
            label: "xAI Grok-beta",
            backgroundColor: "rgba(79, 70, 229, 0.85)",
            borderColor: "#4F46E5",
            borderWidth: 1,
            borderRadius: 6,
            data: [
              kScores.responseQuality,
              kScores.actionability,
              kScores.taskRelevance,
              kScores.completeness,
              kScores.personalization,
              kScores.feasibility
            ]
          }
        ]
      };
    },
    ...ngDevMode ? [{ debugName: "comparisonChartData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  comparisonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#332747",
          font: { family: "Plus Jakarta Sans", weight: "bold" }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.dataset.label}: ${context.raw}/10`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6b5d82", font: { family: "Plus Jakarta Sans", size: 10 } }
      },
      y: {
        min: 0,
        max: 10,
        ticks: { stepSize: 2, color: "#6b5d82", font: { family: "Plus Jakarta Sans" } },
        grid: { color: "rgba(112, 84, 200, 0.1)" }
      }
    }
  };
  // Filtered At-Risk Users for AI Monitor
  filteredAtRiskUsers = computed(
    () => {
      let users = this.aiMonitorService.atRiskUsers();
      const query = this.aiSearchQuery().toLowerCase().trim();
      const risk = this.aiRiskFilter();
      if (risk !== "ALL") {
        users = users.filter((u) => u.riskLevel === risk);
      }
      if (query) {
        users = users.filter((u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
      }
      return users;
    },
    ...ngDevMode ? [{ debugName: "filteredAtRiskUsers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Detail Modal dialog state
  selectedUser = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedUser" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isUserDetailVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isUserDetailVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedTask = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedTask" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isTaskDetailVisible = signal(
    false,
    ...ngDevMode ? [{ debugName: "isTaskDetailVisible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Chart configuration signals
  statusChartData = computed(
    () => {
      const stats = this.taskService.adminTaskStatistics();
      return {
        labels: ["Pending Tasks", "Completed Tasks"],
        datasets: [
          {
            data: [stats.statusDistribution.pending, stats.statusDistribution.completed],
            backgroundColor: ["#A5A0F5", "#7054C8"],
            hoverBackgroundColor: ["#8C86EF", "#5B3EB2"],
            borderColor: "#FFF9F2",
            borderWidth: 3
          }
        ]
      };
    },
    ...ngDevMode ? [{ debugName: "statusChartData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  statusChartOptions = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#332747",
          font: { family: "'Plus Jakarta Sans', sans-serif", weight: "bold", size: 12 },
          usePointStyle: true,
          padding: 18
        }
      }
    },
    cutout: "68%",
    responsive: true,
    maintainAspectRatio: false
  };
  priorityChartData = computed(
    () => {
      const stats = this.taskService.adminTaskStatistics();
      return {
        labels: ["Low Priority", "Medium Priority", "High Priority"],
        datasets: [
          {
            label: "Number of Tasks",
            data: [
              stats.priorityDistribution.low,
              stats.priorityDistribution.medium,
              stats.priorityDistribution.high
            ],
            backgroundColor: ["#10B981", "#F59E0B", "#F43F5E"],
            borderRadius: 8,
            borderSkipped: false
          }
        ]
      };
    },
    ...ngDevMode ? [{ debugName: "priorityChartData" }] : (
      /* istanbul ignore next */
      []
    )
  );
  priorityChartOptions = {
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: { color: "#6b5d82", font: { family: "'Plus Jakarta Sans', sans-serif", weight: "bold" } },
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#6b5d82", precision: 0 },
        grid: { color: "rgba(165, 160, 245, 0.15)" }
      }
    },
    responsive: true,
    maintainAspectRatio: false
  };
  // Filtered Users List
  filteredUsers = computed(
    () => {
      let users = this.userService.users();
      const query = this.userSearchQuery().toLowerCase().trim();
      const status = this.userStatusFilter();
      if (status !== "ALL") {
        users = users.filter((u) => u.status === status);
      }
      if (query) {
        users = users.filter((u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
      }
      return users;
    },
    ...ngDevMode ? [{ debugName: "filteredUsers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Filtered All-Platform Tasks List
  filteredAllTasks = computed(
    () => {
      let tasks = this.taskService.allTasks();
      const query = this.taskSearchQuery().toLowerCase().trim();
      const status = this.taskStatusFilter();
      const priority = this.taskPriorityFilter();
      if (status !== "ALL") {
        if (status === "Overdue") {
          tasks = tasks.filter((t) => this.taskService.isTaskOverdue(t));
        } else {
          tasks = tasks.filter((t) => t.status === status);
        }
      }
      if (priority !== "ALL") {
        tasks = tasks.filter((t) => t.priority === priority);
      }
      if (query) {
        tasks = tasks.filter((t) => t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query) || t.userName && t.userName.toLowerCase().includes(query));
      }
      return tasks;
    },
    ...ngDevMode ? [{ debugName: "filteredAllTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.userService.getUsers().subscribe({
      error: (err) => {
        this.messageService.add({
          severity: "error",
          summary: "Failed to Load Users",
          detail: err?.error?.message || err?.message || "Unable to fetch users from the backend server.",
          life: 5e3
        });
      }
    });
    this.taskService.getTasks().subscribe({
      error: (err) => {
        this.messageService.add({
          severity: "error",
          summary: "Failed to Load Tasks",
          detail: err?.error?.message || err?.message || "Unable to fetch tasks from the backend server.",
          life: 5e3
        });
      }
    });
    this.loadAiMonitorData();
  }
  loadAiMonitorData() {
    this.userAuditState.set({});
    this.inAppRemindersSent.set({});
    try {
      localStorage.removeItem("taskflow_in_app_reminders");
    } catch {
    }
    this.aiMonitorService.isLoading.set(true);
    this.aiMonitorService.getAtRiskUsers().subscribe({
      next: (data) => {
        this.aiMonitorService.isLoading.set(false);
        this.messageService.add({
          severity: "success",
          summary: "AI Audit Refreshed",
          detail: `Audited ${data.users.length} at-risk user(s) across ${data.summary.totalActiveUsers} active accounts.`,
          life: 3e3
        });
      },
      error: (err) => {
        this.aiMonitorService.isLoading.set(false);
        this.messageService.add({
          severity: "error",
          summary: "Audit Refresh Failed",
          detail: err?.error?.message || err?.message || "Could not refresh AI monitor data.",
          life: 4e3
        });
      }
    });
  }
  toggleSidebar() {
    this.isSidebarOpen.update((val) => !val);
  }
  // --- AI USER ACTIVITY MONITOR ACTIONS ---
  setAiProvider(provider) {
    this.aiMonitorService.setProvider(provider);
    this.userAuditState.set({});
    this.messageService.add({
      severity: "info",
      summary: "Active AI Engine Selected",
      detail: provider === "gemini" ? "Google Gemini 1.5 Flash is now active." : "xAI Grok-beta is now active.",
      life: 2500
    });
  }
  // Audit state helpers
  getAuditState(userId) {
    return this.userAuditState()[userId] || "idle";
  }
  getAuditIconClass(user) {
    const state = this.getAuditState(user.id);
    if (state === "loading") {
      return "pi-spin pi-spinner";
    }
    if (state === "success") {
      return "pi-check text-emerald-300";
    }
    if (state === "error") {
      return "pi-times-circle text-rose-300";
    }
    return this.selectedAiProvider() === "gemini" ? "pi-sparkles" : "pi-bolt";
  }
  getAuditButtonClass(user) {
    const state = this.getAuditState(user.id);
    if (state === "success") {
      return "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs";
    }
    if (state === "error") {
      return "bg-rose-600 hover:bg-rose-700 text-white shadow-xs";
    }
    return this.selectedAiProvider() === "gemini" ? "bg-gradient-to-r from-[#7054C8] to-[#9070ea] hover:from-[#5e43b3] hover:to-[#7c5cd6] text-white shadow-xs" : "bg-gradient-to-r from-indigo-600 to-slate-700 hover:from-indigo-700 hover:to-slate-800 text-white shadow-xs";
  }
  getAuditButtonLabel(user) {
    const state = this.getAuditState(user.id);
    if (state === "loading") {
      return "Auditing...";
    }
    if (state === "success") {
      return "Audited";
    }
    if (state === "error") {
      return "Retry Audit";
    }
    return this.selectedAiProvider() === "gemini" ? "Gemini Audit" : "Grok Audit";
  }
  getAuditButtonTitle(user) {
    const state = this.getAuditState(user.id);
    if (state === "loading") {
      return "Audit in progress...";
    }
    if (state === "success") {
      return "Audit completed successfully. Click to re-run audit.";
    }
    if (state === "error") {
      return "Audit failed. Click to retry.";
    }
    return this.selectedAiProvider() === "gemini" ? "Analyze with Google Gemini 1.5 Flash" : "Analyze with xAI Grok";
  }
  analyzeWithSelectedAi(user) {
    if (!user)
      return;
    if (this.selectedAiProvider() === "gemini") {
      this.analyzeWithGemini(user);
    } else {
      this.analyzeWithGrok(user);
    }
  }
  analyzeWithGemini(user) {
    if (!user)
      return;
    this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "loading" }));
    this.isAnalyzingGemini.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: true }));
    this.aiMonitorService.analyzeWithGemini(user).subscribe({
      next: (result) => {
        this.isAnalyzingGemini.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "success" }));
        this.messageService.add({
          severity: "success",
          summary: "Gemini Analysis Ready",
          detail: `Classified as ${result.riskLevel} risk (${result.responseTimeMs}ms).`,
          life: 3e3
        });
      },
      error: (err) => {
        this.isAnalyzingGemini.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "error" }));
        this.messageService.add({
          severity: "error",
          summary: "Gemini Analysis Failed",
          detail: err?.message || "Could not complete Gemini audit.",
          life: 4e3
        });
      }
    });
  }
  analyzeWithGrok(user) {
    if (!user)
      return;
    this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "loading" }));
    this.isAnalyzingGrok.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: true }));
    this.aiMonitorService.analyzeWithGrok(user).subscribe({
      next: (result) => {
        this.isAnalyzingGrok.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "success" }));
        this.messageService.add({
          severity: "success",
          summary: "Grok Analysis Ready",
          detail: `Classified as ${result.riskLevel} risk (${result.responseTimeMs}ms).`,
          life: 3e3
        });
      },
      error: (err) => {
        this.isAnalyzingGrok.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.userAuditState.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: "error" }));
        this.messageService.add({
          severity: "error",
          summary: "Grok Analysis Failed",
          detail: err?.message || "Could not complete Grok audit.",
          life: 4e3
        });
      }
    });
  }
  compareBothModels(user) {
    if (!user)
      return;
    this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: true }));
    this.aiMonitorService.compareModels(user).subscribe({
      next: (comparison) => {
        this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.selectedAtRiskUser.set(user);
        this.activeComparison.set(comparison);
        this.isAiCompareVisible.set(true);
      },
      error: (err) => {
        this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: false }));
        this.messageService.add({
          severity: "error",
          summary: "Comparison Failed",
          detail: err?.message || "Could not compare AI models.",
          life: 4e3
        });
      }
    });
  }
  openEmailPreview(user) {
    this.emailPreviewUser.set(user);
    this.emailPreview.set(this.aiMonitorService.generateEmailPreview(user));
    this.isEmailPreviewVisible.set(true);
  }
  cancelEmailPreview() {
    this.isEmailPreviewVisible.set(false);
    this.emailPreview.set(null);
    this.emailPreviewUser.set(null);
  }
  confirmAndSendEmail(user) {
    this.aiMonitorService.sendReminder(user.id).subscribe({
      next: (response) => {
        this.emailSentForUser.update((sent) => __spreadProps(__spreadValues({}, sent), {
          [user.id]: true
        }));
        this.cancelEmailPreview();
        this.messageService.add({
          severity: "success",
          summary: "Reminder Sent",
          detail: response.message || `Email reminder sent to ${user.email}.`
        });
      },
      error: () => {
        this.messageService.add({
          severity: "error",
          summary: "Email Failed",
          detail: `Unable to send an email reminder to ${user.email}. Please try again.`
        });
      }
    });
  }
  loadSentInAppReminders() {
    try {
      const stored = localStorage.getItem("taskflow_in_app_reminders");
      if (stored) {
        const parsed = JSON.parse(stored);
        const map4 = {};
        for (const k of Object.keys(parsed)) {
          if (parsed[k] && !parsed[k].dismissed) {
            map4[k] = true;
          }
        }
        return map4;
      }
    } catch {
    }
    return {};
  }
  viewAtRiskUserDetails(user) {
    this.userForTasksOnly.set(user);
    this.isUserTasksOnlyModalVisible.set(true);
  }
  openRecommendationModal(user) {
    this.selectedAtRiskUser.set(user);
    this.isAiDetailsVisible.set(true);
  }
  sendInAppReminder(user) {
    if (!user)
      return;
    const reminderData = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      pendingCount: user.totalPending,
      overdueCount: user.overdueTasks,
      sentAt: (/* @__PURE__ */ new Date()).toISOString(),
      dismissed: false
    };
    try {
      const stored = localStorage.getItem("taskflow_in_app_reminders");
      const all = stored ? JSON.parse(stored) : {};
      all[user.id] = reminderData;
      all[user.email.toLowerCase()] = reminderData;
      localStorage.setItem("taskflow_in_app_reminders", JSON.stringify(all));
    } catch {
    }
    this.aiMonitorService.sendDashboardReminder(user.id).subscribe();
    this.inAppRemindersSent.update((map4) => __spreadProps(__spreadValues({}, map4), { [user.id]: true }));
    this.messageService.add({
      severity: "success",
      summary: "Reminder Sent to User Dashboard",
      detail: `In-app reminder sent to ${user.name}'s dashboard. They will receive a notification showing ${user.totalPending} pending tasks when they sign in.`,
      life: 4500
    });
  }
  sendUserReminder(user) {
    this.sendInAppReminder(user);
  }
  /** Check if an AiTaskInfo is overdue (past due_date, still pending) */
  isAiTaskOverdue(task) {
    if (task.status === "Completed" || !task.dueDate)
      return false;
    return new Date(task.dueDate).getTime() < Date.now();
  }
  /** Check if an AiTaskInfo is due within the next 24 hours */
  isAiTaskDueSoon(task) {
    if (task.status === "Completed" || !task.dueDate)
      return false;
    const diff = new Date(task.dueDate).getTime() - Date.now();
    return diff >= 0 && diff <= 24 * 60 * 60 * 1e3;
  }
  // --- ADVANCED AI MODEL COMPARISON INTERACTIVE CONTROLS (Sections 8-15) ---
  regenerateComparisonModel(model) {
    const comp = this.activeComparison();
    const user = this.selectedAtRiskUser();
    if (!comp || !user)
      return;
    this.isRegeneratingModel.set(model);
    this.aiMonitorService.regenerateSingleModel(model, comp, user).subscribe({
      next: (refreshed) => {
        this.isRegeneratingModel.set(null);
        this.activeComparison.set(refreshed);
        this.messageService.add({
          severity: "info",
          summary: `${model === "gemini" ? "Gemini" : "Grok"} Regenerated`,
          detail: `Updated performance score: ${model === "gemini" ? refreshed.gemini.evaluation?.overallScore : refreshed.grok.evaluation?.overallScore}/10.`,
          life: 3e3
        });
      },
      error: (err) => {
        this.isRegeneratingModel.set(null);
        this.messageService.add({
          severity: "error",
          summary: "Regeneration Failed",
          detail: err?.message || "Unable to regenerate model response.",
          life: 4e3
        });
      }
    });
  }
  copyResponseToClipboard(text, modelName) {
    if (!navigator?.clipboard) {
      this.messageService.add({
        severity: "warn",
        summary: "Clipboard Unavailable",
        detail: "Clipboard write access is not supported in this environment.",
        life: 2500
      });
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      this.messageService.add({
        severity: "success",
        summary: "Copied to Clipboard",
        detail: `${modelName} analysis copied successfully.`,
        life: 2500
      });
    }).catch(() => {
      this.messageService.add({
        severity: "error",
        summary: "Copy Failed",
        detail: "Could not write text to clipboard.",
        life: 2500
      });
    });
  }
  saveCurrentComparison() {
    const comp = this.activeComparison();
    if (!comp)
      return;
    this.aiMonitorService.saveComparison(comp).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Comparison Saved",
          detail: "Comparison benchmark saved to audit history.",
          life: 3e3
        });
      },
      error: () => {
        this.messageService.add({
          severity: "error",
          summary: "Save Failed",
          detail: "Could not persist comparison record.",
          life: 3500
        });
      }
    });
  }
  openHistoryModal() {
    this.isHistoryDialogVisible.set(true);
  }
  loadHistoricalComparison(comp) {
    this.activeComparison.set(comp);
    this.isHistoryDialogVisible.set(false);
    this.isAiCompareVisible.set(true);
    this.messageService.add({
      severity: "info",
      summary: "Historical Comparison Loaded",
      detail: `Benchmark record from ${new Date(comp.comparedAt).toLocaleString()} loaded.`,
      life: 2500
    });
  }
  deleteHistoricalComparison(id) {
    this.aiMonitorService.deleteComparison(id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "info",
          summary: "Comparison Removed",
          detail: "Historical record removed.",
          life: 2500
        });
      }
    });
  }
  openApplyPlanModal(type) {
    const comp = this.activeComparison();
    if (!comp)
      return;
    let chosenModel = "Google Gemini 1.5 Flash";
    let planText = "";
    let action = "MONITOR";
    if (type === "best") {
      const winner = comp.verdict?.winner;
      if (winner === "Grok") {
        chosenModel = "xAI Grok-beta (Rubric Winner)";
        planText = comp.grok.generatedPlan || comp.grok.recommendation;
        action = comp.grok.suggestedAction;
      } else {
        chosenModel = "Google Gemini 1.5 Flash (Rubric Winner)";
        planText = comp.gemini.generatedPlan || comp.gemini.recommendation;
        action = comp.gemini.suggestedAction;
      }
    } else if (type === "gemini") {
      chosenModel = "Google Gemini 1.5 Flash";
      planText = comp.gemini.generatedPlan || comp.gemini.recommendation;
      action = comp.gemini.suggestedAction;
    } else {
      chosenModel = "xAI Grok-beta";
      planText = comp.grok.generatedPlan || comp.grok.recommendation;
      action = comp.grok.suggestedAction;
    }
    this.planToApply.set({
      type,
      modelName: chosenModel,
      text: planText,
      action
    });
    this.isApplyPlanConfirmVisible.set(true);
  }
  confirmApplyPlan() {
    const plan = this.planToApply();
    const user = this.selectedAtRiskUser();
    if (!plan)
      return;
    this.isApplyPlanConfirmVisible.set(false);
    if (user && plan.action === "SEND_REMINDER") {
      this.sendUserReminder(user);
    }
    this.messageService.add({
      severity: "success",
      summary: "Action Plan Applied",
      detail: `Applied plan from ${plan.modelName}. Strategy set to ${plan.action}.`,
      life: 3500
    });
    this.planToApply.set(null);
  }
  compareIndividualTask(task) {
    this.isAiDetailsVisible.set(false);
    this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [task.id]: true }));
    this.aiMonitorService.compareModels(task).subscribe({
      next: (comparison) => {
        this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [task.id]: false }));
        this.activeComparison.set(comparison);
        this.isAiCompareVisible.set(true);
      },
      error: (err) => {
        this.isComparingBoth.update((map4) => __spreadProps(__spreadValues({}, map4), { [task.id]: false }));
        this.messageService.add({
          severity: "error",
          summary: "Task Comparison Failed",
          detail: err?.message || "Could not evaluate AI models for this task.",
          life: 4e3
        });
      }
    });
  }
  openDeactivateDialog(user) {
    if (user.role === "ADMIN") {
      this.messageService.add({
        severity: "warn",
        summary: "Protected Account",
        detail: "System Administrator accounts cannot be deactivated.",
        life: 3500
      });
      return;
    }
    const currentUser = this.authService.currentUser();
    if (currentUser && currentUser.id === user.id) {
      this.messageService.add({
        severity: "warn",
        summary: "Action Not Allowed",
        detail: "You cannot deactivate your own administrative account.",
        life: 3500
      });
      return;
    }
    this.userToDeactivate.set(user);
    this.isDeactivateConfirmVisible.set(true);
  }
  confirmDeactivateAtRiskUser() {
    const user = this.userToDeactivate();
    if (!user)
      return;
    this.aiMonitorService.deactivateUser(user.id).subscribe({
      next: () => {
        this.isDeactivateConfirmVisible.set(false);
        this.userToDeactivate.set(null);
        this.messageService.add({
          severity: "warn",
          summary: "Account Deactivated",
          detail: `Account for ${user.name} has been deactivated.`,
          life: 3500
        });
      },
      error: (err) => {
        this.messageService.add({
          severity: "error",
          summary: "Deactivation Failed",
          detail: err?.message || "Failed to deactivate account.",
          life: 4e3
        });
      }
    });
  }
  getRiskBadgeClass(risk) {
    switch (risk) {
      case "High":
        return "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/40";
      case "Medium":
        return "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40";
      case "Low":
      default:
        return "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40";
    }
  }
  getActionBadgeClass(action) {
    switch (action) {
      case "DEACTIVATE":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300";
      case "SEND_REMINDER":
        return "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/30 dark:text-violet-300";
      case "MONITOR":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300";
      case "NO_ACTION":
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300";
    }
  }
  viewUserDetails(user) {
    this.selectedUser.set(user);
    this.isUserDetailVisible.set(true);
  }
  viewTaskDetails(task) {
    this.selectedTask.set(task);
    this.isTaskDetailVisible.set(true);
  }
  toggleAccountStatus(user) {
    if (user.role === "ADMIN") {
      this.messageService.add({
        severity: "warn",
        summary: "Action Not Allowed",
        detail: "System Administrator accounts cannot be deactivated.",
        life: 3500
      });
      return;
    }
    const actionText = user.status === "ACTIVE" ? "deactivate" : "activate";
    this.confirmationService.confirm({
      message: `Are you sure you want to ${actionText} the account for "${user.name}" (${user.email})?`,
      header: `Confirm Account ${actionText.toUpperCase()}`,
      icon: "pi pi-exclamation-triangle text-amber-500",
      acceptLabel: user.status === "ACTIVE" ? "Deactivate" : "Activate",
      rejectLabel: "Cancel",
      acceptButtonStyleClass: user.status === "ACTIVE" ? "p-button-danger" : "p-button-success",
      accept: () => {
        this.userService.toggleUserStatus(user.id).subscribe({
          next: (updated) => {
            const isNowActive = updated.status === "ACTIVE";
            this.messageService.add({
              severity: isNowActive ? "success" : "warn",
              summary: isNowActive ? "Account Activated" : "Account Deactivated",
              detail: `${updated.name}'s account is now ${updated.status}.`,
              life: 3e3
            });
          },
          error: (err) => {
            this.messageService.add({
              severity: "error",
              summary: "Action Failed",
              detail: err.message,
              life: 4e3
            });
          }
        });
      }
    });
  }
  static \u0275fac = function AdminDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], decls: 96, vars: 112, consts: [[1, "min-h-screen", "flex", "bg-gradient-to-br", "from-[#EDE7FF]", "via-[#F5EEFF]", "to-[#FCE7F3]", "relative", "overflow-x-hidden"], [3, "closeSidebar", "adminTabSelected", "isOpen", "activeAdminTab"], [1, "flex-1", "flex", "flex-col", "p-4", "sm:p-6", "lg:p-8", "min-w-0", "overflow-y-auto"], ["pageTitle", "System Administration", 3, "toggleSidebar", "pageSubtitle"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4", "sm:gap-5", "mb-8"], [1, "glass-card", "p-5", "rounded-2xl", "flex", "items-center", "justify-between", "border", "border-white/70", "shadow-sm", "hover:shadow-md", "transition-shadow"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#332747]", "mt-1"], [1, "text-[11px]", "text-[#7054C8]", "font-medium", "mt-1", "inline-block"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-purple-500/20"], [1, "pi", "pi-users", "text-xl"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#7054C8]", "mt-1"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-[#A5A0F5]", "to-indigo-400", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-indigo-500/20"], [1, "pi", "pi-check-square", "text-xl"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-amber-600", "mt-1"], [1, "text-[11px]", "text-amber-700", "font-medium", "mt-1", "inline-block"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-amber-400", "to-orange-400", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-amber-500/20"], [1, "pi", "pi-clock", "text-xl"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-emerald-600", "mt-1"], [1, "text-[11px]", "text-emerald-700", "font-medium", "mt-1", "inline-block"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-emerald-500", "to-teal-400", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-emerald-500/20"], [1, "pi", "pi-verified", "text-xl"], [1, "flex", "items-center", "gap-2", "p-1.5", "bg-white/80", "rounded-2xl", "border", "border-purple-200/80", "mb-6", "shadow-xs", "max-w-fit"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "sm:text-sm", "font-bold", "transition-all", "flex", "items-center", "gap-2", "cursor-pointer", 3, "click", "ngClass"], [1, "pi", "pi-chart-pie"], [1, "pi", "pi-users"], [1, "pi", "pi-list-check"], [1, "pi", "pi-sparkles"], [1, "text-[10px]", "bg-pink-100", "text-pink-700", "dark:bg-pink-900/40", "dark:text-pink-300", "font-extrabold", "px-1.5", "py-0.5", "rounded-full"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-6", "mb-8", "animate-fadeIn"], [1, "glass-card", "p-6", "rounded-3xl", "border", "border-white/80", "shadow-sm", "animate-fadeIn"], [1, "space-y-6", "mb-8", "animate-fadeIn"], ["header", "User Profile Details", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], [1, "space-y-4", "pt-2"], ["header", "Platform Task Details", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], ["header", "AI Model Evaluation & Comparison: Gemini vs Grok", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], [1, "space-y-6", "pt-2", "pb-4"], ["header", "AI Recommendation & User Activity Monitor", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], [1, "space-y-4", "pt-2", "pb-2"], ["header", "User Task Backlog", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], [1, "space-y-4", "pt-1"], ["header", "Confirm Account Deactivation", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], ["header", "Confirm Action Plan Application", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], ["header", "Saved AI Model Comparisons History", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "dismissableMask"], [1, "flex", "items-center", "justify-between", "text-xs", "text-[#6b5d82]", "dark:text-purple-300"], [1, "font-bold", "text-[#7054C8]", "dark:text-purple-200"], [1, "p-8", "text-center", "rounded-2xl", "bg-purple-50/40", "dark:bg-slate-800/40", "border", "border-purple-100", "dark:border-slate-800", "text-xs", "text-[#6b5d82]", "dark:text-purple-300"], [1, "max-h-96", "overflow-y-auto", "rounded-2xl", "border", "border-purple-100", "dark:border-slate-800"], [1, "pt-3", "border-t", "border-purple-100", "dark:border-slate-800", "flex", "justify-end"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-[#7054C8]", "hover:bg-[#5e43b3]", "transition-colors", "cursor-pointer", 3, "click"], ["header", "Preview Email Reminder", 3, "visibleChange", "visible", "modal", "draggable", "resizable"], [1, "flex", "flex-col", "gap-4"], [1, "glass-card", "p-6", "rounded-3xl", "border", "border-white/80", "shadow-sm", "flex", "flex-col", "justify-between"], [1, "mb-4"], [1, "flex", "items-center", "justify-between"], [1, "text-base", "sm:text-lg", "font-bold", "text-[#332747]", "flex", "items-center", "gap-2"], [1, "pi", "pi-chart-pie", "text-[#7054C8]"], [1, "text-xs", "bg-purple-100", "text-[#7054C8]", "font-bold", "px-2.5", "py-1", "rounded-full"], [1, "text-xs", "text-[#6b5d82]", "mt-1"], [1, "h-64", "relative", "flex", "items-center", "justify-center"], ["type", "doughnut", "height", "240px", 3, "data", "options"], [1, "text-center", "text-sm", "text-[#6b5d82]"], [1, "pi", "pi-chart-bar", "text-[#7054C8]"], ["type", "bar", "height", "240px", 3, "data", "options"], [1, "pi", "pi-chart-pie", "text-3xl", "mb-2", "text-purple-300", "block"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-4", "mb-6"], [1, "relative", "flex-1", "max-w-md"], [1, "absolute", "inset-y-0", "left-0", "pl-3.5", "flex", "items-center", "pointer-events-none", "text-[#6b5d82]"], [1, "pi", "pi-search", "text-sm"], ["type", "text", "placeholder", "Search users by name or email...", 1, "w-full", "pl-10", "pr-4", "py-2.5", "bg-white", "rounded-xl", "border", "border-purple-200", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "bg-white", "p-1", "rounded-xl", "border", "border-purple-200", "shadow-xs"], ["type", "button", 1, "px-3", "py-1.5", "rounded-lg", "text-xs", "font-bold", "transition-all", 3, "click", "ngClass"], [1, "overflow-x-auto", "rounded-2xl", "border", "border-purple-100", "bg-white/80", "shadow-xs"], [1, "w-full", "text-left", "border-collapse", "text-sm"], [1, "bg-gradient-to-r", "from-purple-50", "to-pink-50", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]", "border-b", "border-purple-100"], [1, "py-3.5", "px-4", "sm:px-6"], [1, "py-3.5", "px-4"], [1, "py-3.5", "px-4", "hidden", "md:table-cell"], [1, "py-3.5", "px-4", "sm:px-6", "text-right"], [1, "divide-y", "divide-purple-50"], [1, "hover:bg-purple-50/50", "transition-colors"], [1, "flex", "items-center", "gap-3"], [1, "w-9", "h-9", "rounded-xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-xs", "shadow-xs", "shrink-0"], [1, "min-w-0"], [1, "font-bold", "text-[#332747]", "text-sm", "truncate"], [1, "text-xs", "text-[#6b5d82]", "truncate"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2", "py-0.5", "rounded-md", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "text-[11px]", "font-bold", "px-2.5", "py-0.5", "rounded-full", 3, "ngClass"], [1, "w-1.5", "h-1.5", "rounded-full", 3, "ngClass"], [1, "py-3.5", "px-4", "text-xs", "text-[#6b5d82]", "hidden", "md:table-cell"], [1, "inline-flex", "items-center", "gap-2"], ["type", "button", "title", "View user details", 1, "px-2.5", "py-1.5", "rounded-lg", "text-xs", "font-bold", "text-[#7054C8]", "hover:bg-purple-100", "transition-colors", 3, "click"], [1, "pi", "pi-eye", "mr-1"], ["type", "button", 1, "px-2.5", "py-1.5", "rounded-lg", "text-xs", "font-bold", "transition-colors", "cursor-pointer", 3, "ngClass"], [1, "text-[11px]", "text-[#6b5d82]", "italic", "px-2"], ["type", "button", 1, "px-2.5", "py-1.5", "rounded-lg", "text-xs", "font-bold", "transition-colors", "cursor-pointer", 3, "click", "ngClass"], [1, "mr-1"], ["colspan", "5", 1, "py-8", "text-center", "text-[#6b5d82]", "text-sm"], [1, "flex", "flex-col", "md:flex-row", "md:items-center", "justify-between", "gap-4", "mb-6"], ["type", "text", "placeholder", "Search tasks by title, keyword, or user...", 1, "w-full", "pl-10", "pr-4", "py-2.5", "bg-white", "rounded-xl", "border", "border-purple-200", "text-sm", "text-[#332747]", "placeholder-[#A5A0F5]/70", "focus:outline-hidden", "focus:ring-3", "focus:ring-[#7054C8]/20", "focus:border-[#7054C8]", "transition-all", 3, "ngModelChange", "ngModel"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "px-3", "py-2", "bg-white", "rounded-xl", "border", "border-purple-200", "text-xs", "font-bold", "text-[#332747]", "focus:outline-hidden", 3, "ngModelChange", "ngModel"], ["value", "ALL"], ["value", "High"], ["value", "Medium"], ["value", "Low"], ["value", "Pending"], ["value", "Completed"], ["value", "Overdue"], [1, "font-bold", "text-[#332747]", "text-sm"], [1, "text-xs", "text-[#6b5d82]", "truncate", "max-w-xs"], [1, "flex", "items-center", "gap-2"], [1, "w-6", "h-6", "rounded-md", "bg-purple-100", "text-[#7054C8]", "flex", "items-center", "justify-center", "font-bold", "text-[10px]"], [1, "text-xs", "font-medium", "text-[#332747]"], [1, "py-3.5", "px-4", "text-xs", "text-[#6b5d82]"], [1, "font-medium", "text-[#332747]"], [1, "block", "text-[10px]", "text-[#7054C8]", "font-semibold"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2.5", "py-0.5", "rounded-full", "bg-emerald-100", "text-emerald-800"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2.5", "py-0.5", "rounded-full", "bg-rose-100", "text-rose-700", "animate-pulse"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2.5", "py-0.5", "rounded-full", "bg-amber-100", "text-amber-800"], ["type", "button", 1, "px-2.5", "py-1.5", "rounded-lg", "text-xs", "font-bold", "text-[#7054C8]", "hover:bg-purple-100", "transition-colors", "cursor-pointer", 3, "click"], ["colspan", "6", 1, "py-8", "text-center", "text-[#6b5d82]", "text-sm"], [1, "glass-card", "p-6", "rounded-3xl", "border", "border-white/80", "shadow-xs", "flex", "flex-col", "lg:flex-row", "lg:items-center", "justify-between", "gap-5"], [1, "space-y-2"], [1, "p-2.5", "rounded-2xl", "bg-purple-100", "text-[#7054C8]", "dark:bg-purple-950/60", "dark:text-purple-300", "shadow-xs"], [1, "pi", 3, "ngClass"], [1, "text-xl", "sm:text-2xl", "font-extrabold", "text-[#332747]", "dark:text-purple-100"], [1, "text-xs", "text-[#6b5d82]", "dark:text-purple-200/70", "max-w-2xl", "leading-relaxed"], [1, "p-1", "rounded-2xl", "bg-white/90", "dark:bg-slate-900", "border", "border-purple-200/80", "dark:border-purple-900/60", "shadow-xs", "flex", "items-center", "gap-1"], [1, "text-[11px]", "font-extrabold", "text-[#6b5d82]", "dark:text-purple-300", "px-3", "uppercase", "tracking-wider"], ["type", "button", 1, "px-3.5", "py-2", "rounded-xl", "text-xs", "font-bold", "transition-all", "flex", "items-center", "gap-1.5", "cursor-pointer", 3, "click", "ngClass"], [1, "pi", "pi-sparkles", "text-xs", "text-[#FCE7F3]"], [1, "w-1.5", "h-1.5", "rounded-full", "bg-white", "ml-0.5"], [1, "pi", "pi-bolt", "text-xs", "text-amber-200"], ["type", "button", 1, "inline-flex", "items-center", "gap-2", "px-4", "py-2.5", "rounded-2xl", "bg-white/90", "dark:bg-slate-900", "border", "border-purple-200/80", "dark:border-purple-800", "hover:bg-purple-50", "dark:hover:bg-slate-800", "text-[#7054C8]", "dark:text-purple-200", "text-xs", "font-bold", "shadow-xs", "transition-all", "cursor-pointer", "disabled:opacity-50", 3, "click", "disabled"], [1, "pi", "pi-sync", 3, "ngClass"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4", "sm:gap-5"], [1, "glass-card", "p-5", "rounded-2xl", "flex", "items-center", "justify-between", "border", "border-white/70", "shadow-xs", "hover:shadow-md", "transition-shadow"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-200/70"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#332747]", "dark:text-purple-100", "mt-1"], [1, "text-[11px]", "text-[#7054C8]", "dark:text-purple-300", "font-medium", "mt-1", "inline-block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-rose-600", "dark:text-rose-400", "mt-1"], [1, "text-[11px]", "text-rose-500", "font-medium", "mt-1", "inline-block", "whitespace-nowrap"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-rose-500", "to-pink-400", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-rose-500/20"], [1, "pi", "pi-exclamation-triangle", "text-xl"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-amber-600", "dark:text-amber-400", "mt-1"], [1, "text-[11px]", "text-amber-600", "font-medium", "mt-1", "inline-block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-violet-600", "dark:text-violet-400", "mt-1"], [1, "text-[11px]", "text-violet-600", "font-medium", "mt-1", "inline-block"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-[#9070ea]", "to-[#d870c5]", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-pink-500/20"], [1, "pi", "pi-flag", "text-xl"], [1, "glass-card", "p-4", "sm:p-5", "rounded-3xl", "border", "border-white/80", "shadow-xs", "flex", "flex-col", "md:flex-row", "md:items-center", "justify-between", "gap-4"], [1, "pi", "pi-search", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "text-[#7054C8]/70", "text-sm"], ["type", "text", "placeholder", "Search by user name or email...", 1, "w-full", "pl-9", "pr-4", "py-2.5", "text-xs", "sm:text-sm", "rounded-xl", "border", "border-purple-200/80", "bg-white/90", "dark:bg-slate-900/80", "dark:border-purple-900/50", "dark:text-purple-100", "text-[#332747]", "placeholder:text-purple-300", "focus:outline-none", "focus:ring-2", "focus:ring-[#7054C8]/30", "transition-all", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "gap-1.5", "flex-wrap"], [1, "text-xs", "font-bold", "text-[#6b5d82]", "dark:text-purple-200/70", "mr-1"], ["type", "button", 1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "transition-all", "cursor-pointer", 3, "click", "ngClass"], [1, "glass-card", "rounded-3xl", "border", "border-white/80", "shadow-xs", "overflow-hidden"], [1, "overflow-x-auto"], [1, "w-full", "text-left", "border-collapse", "min-w-[850px]"], [1, "border-b", "border-purple-100/80", "bg-purple-50/50", "dark:bg-slate-800/60", "text-[11px]", "font-extrabold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-200"], [1, "py-3.5", "px-3"], [1, "py-3.5", "px-3", "text-center"], [1, "divide-y", "divide-purple-100/60", "dark:divide-slate-800/80"], [1, "hover:bg-purple-50/30", "dark:hover:bg-slate-800/40", "transition-colors"], [1, "py-4", "px-4", "sm:px-6"], [1, "w-9", "h-9", "rounded-xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-xs", "shadow-xs"], [1, "font-bold", "text-[#332747]", "dark:text-purple-100", "text-sm"], [1, "py-4", "px-4", "text-xs", "text-[#6b5d82]", "dark:text-purple-200/80"], [1, "py-4", "px-3"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2", "py-0.5", "rounded-full", "bg-emerald-100", "text-emerald-800", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "py-4", "px-3", "text-center"], [1, "inline-flex", "items-center", "justify-center", "min-w-6", "h-6", "px-2", "text-xs", "font-extrabold", "rounded-lg", "bg-purple-100", "text-[#7054C8]", "dark:bg-purple-950/40", "dark:text-purple-300"], [1, "inline-flex", "items-center", "justify-center", "min-w-6", "h-6", "px-2", "text-xs", "font-extrabold", "rounded-lg", "bg-rose-100", "text-rose-700", "dark:bg-rose-950/40", "dark:text-rose-300"], [1, "py-4", "px-4", "text-xs"], [1, "font-bold", "text-[#332747]", "dark:text-purple-100", "block"], [1, "text-[10px]", "text-[#6b5d82]", "dark:text-purple-300"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "px-2.5", "py-1", "rounded-full", "border", "inline-flex", "items-center", "gap-1.5", 3, "ngClass"], [1, "py-4", "px-4", "text-xs", "max-w-xs"], ["title", "Click to view full recommendation and risk analysis", 1, "p-2.5", "rounded-xl", "transition-all", "cursor-pointer", "group", "hover:bg-purple-100/70", "dark:hover:bg-purple-900/40", "border", "border-transparent", "hover:border-purple-200", "dark:hover:border-purple-800", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-1.5", "mb-1"], [1, "text-[9px]", "font-bold", "uppercase", "tracking-wider", "px-2", "py-0.5", "rounded-md", "border", 3, "ngClass"], [1, "text-[10px]", "text-[#7054C8]", "dark:text-purple-300", "font-bold", "opacity-0", "group-hover:opacity-100", "transition-opacity", "flex", "items-center", "gap-0.5"], [1, "pi", "pi-external-link", "text-[9px]"], [1, "text-[#332747]", "dark:text-purple-200/90", "text-[11px]", "leading-snug", "line-clamp-2", "group-hover:text-[#7054C8]", "dark:group-hover:text-purple-200", "transition-colors"], [1, "py-4", "px-4", "sm:px-6", "text-right"], [1, "flex", "items-center", "justify-end", "gap-1.5", "flex-wrap"], ["type", "button", 1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "transition-all", "flex", "items-center", "gap-1.5", "cursor-pointer", "disabled:opacity-50", 3, "click", "disabled", "title", "ngClass"], [1, "pi", "text-xs", 3, "ngClass"], ["type", "button", "title", "Compare Gemini vs Grok Side-by-Side", 1, "px-2.5", "py-1.5", "rounded-xl", "text-xs", "font-bold", "bg-purple-100", "hover:bg-purple-200", "dark:bg-purple-900/40", "dark:hover:bg-purple-900/60", "text-[#7054C8]", "dark:text-purple-200", "transition-colors", "cursor-pointer", "disabled:opacity-50", "flex", "items-center", "gap-1", 3, "click", "disabled"], [1, "hidden", "sm:inline"], ["type", "button", "title", "View user tasks only", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-[#6b5d82]", "hover:bg-purple-100", "dark:text-purple-300", "dark:hover:bg-purple-950/60", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-eye"], ["type", "button", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "transition-all", "cursor-pointer", 3, "click", "title", "ngClass"], ["type", "button", "title", "Deactivate user account (requires confirmation)", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-rose-600", "hover:bg-rose-100", "dark:text-rose-400", "dark:hover:bg-rose-950/60", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-ban"], ["colspan", "9", 1, "py-12", "text-center", "text-[#6b5d82]", "dark:text-purple-200/70", "text-sm"], [1, "max-w-xs", "mx-auto", "text-center", "space-y-2"], [1, "w-12", "h-12", "rounded-full", "bg-emerald-100", "text-emerald-600", "dark:bg-emerald-950/40", "dark:text-emerald-300", "flex", "items-center", "justify-center", "mx-auto"], [1, "pi", "pi-check", "text-xl"], [1, "font-bold", "text-[#332747]", "dark:text-purple-100"], [1, "text-xs"], [1, "flex", "items-center", "gap-3.5", "p-4", "rounded-2xl", "bg-purple-50/60", "border", "border-purple-100"], [1, "w-12", "h-12", "rounded-2xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-lg", "shadow-xs"], [1, "font-extrabold", "text-[#332747]", "text-base"], [1, "text-xs", "text-[#6b5d82]"], [1, "grid", "grid-cols-2", "gap-3", "text-xs"], [1, "p-3", "rounded-xl", "bg-white", "border", "border-purple-100"], [1, "text-[#6b5d82]", "block", "mb-1", "font-semibold", "uppercase", "tracking-wider", "text-[10px]"], [1, "font-bold", "text-[#332747]"], [1, "font-bold", 3, "ngClass"], [1, "p-3", "rounded-xl", "bg-white", "border", "border-purple-100", "col-span-2"], [1, "font-mono", "text-[11px]", "text-[#332747]"], [1, "text-[#332747]", "font-medium"], [1, "pt-3", "border-t", "border-purple-100", "flex", "justify-end"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-[#7054C8]", "hover:bg-[#5e43b3]", "transition-colors", 3, "click"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2", "py-0.5", "rounded-md", "inline-block", "mb-2", 3, "ngClass"], [1, "font-extrabold", "text-[#332747]", "text-lg", "leading-tight"], [1, "p-3.5", "rounded-xl", "bg-white", "border", "border-purple-100", "text-xs", "text-[#332747]", "leading-relaxed"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#6b5d82]", "block", "mb-1"], [1, "text-[#7054C8]", "font-bold", "block", "text-[11px]"], [1, "pt-3", "border-t", "border-purple-100", "flex", "items-center", "justify-between"], ["type", "button", 1, "px-3.5", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#7054C8]", "bg-purple-100", "hover:bg-purple-200", "transition-colors", "flex", "items-center", "gap-1.5", "cursor-pointer", 3, "click"], [1, "p-4", "sm:p-5", "rounded-2xl", "bg-gradient-to-r", "from-purple-50", "via-pink-50", "to-indigo-50", "dark:from-slate-800", "dark:via-purple-950/40", "dark:to-indigo-950/40", "border", "border-purple-100", "dark:border-purple-900/50", "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-4"], [1, "flex", "items-center", "gap-2", "mb-1"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2", "py-0.5", "rounded-full", "bg-[#7054C8]/10", "text-[#7054C8]", "dark:bg-purple-950", "dark:text-purple-300"], [1, "text-[10px]", "text-[#6b5d82]", "dark:text-purple-300", "font-medium"], [1, "text-lg", "font-extrabold", "text-[#332747]", "dark:text-purple-100", "flex", "items-center", "gap-2"], [1, "text-xs", "font-normal", "text-[#6b5d82]", "dark:text-purple-300"], [1, "flex", "items-center", "flex-wrap", "gap-2"], ["type", "button", 1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "bg-purple-100/80", "text-[#7054C8]", "hover:bg-purple-200", "dark:bg-purple-950", "dark:text-purple-300", "flex", "items-center", "gap-1.5", "cursor-pointer", "transition-colors", 3, "click"], [1, "pi", "pi-history"], [1, "p-5", "rounded-2xl", "border-2", "shadow-xs", 3, "ngClass"], [1, "flex", "flex-col", "md:flex-row", "md:items-center", "justify-between", "gap-3", "pb-3", "border-b", "border-black/5", "dark:border-white/10"], [1, "w-10", "h-10", "rounded-2xl", "flex", "items-center", "justify-center", "text-white", "text-lg", "font-bold", "shadow-xs", 3, "ngClass"], [1, "pi", "pi-trophy"], [1, "pi", "pi-arrows-h"], [1, "pi", "pi-info"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-300", "block"], [1, "text-base", "sm:text-lg", "font-extrabold", "text-[#332747]", "dark:text-purple-100"], [1, "px-3.5", "py-1", "rounded-full", "text-xs", "font-black", "uppercase", "tracking-wider", 3, "ngClass"], [1, "text-xs", "sm:text-sm", "text-[#332747]", "dark:text-purple-200", "mt-3", "leading-relaxed"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4", "mt-4", "pt-3", "border-t", "border-black/5", "dark:border-white/10"], [1, "p-3", "rounded-xl", "bg-white/70", "dark:bg-slate-900/60", "border", "border-purple-100", "dark:border-purple-900/40"], [1, "text-[11px]", "font-extrabold", "uppercase", "tracking-wider", "text-[#7054C8]", "dark:text-purple-300", "flex", "items-center", "gap-1.5", "mb-2"], [1, "pi", "pi-check-circle", "text-emerald-600"], [1, "space-y-1", "text-xs", "text-[#332747]", "dark:text-purple-200", "pl-4", "list-disc"], [1, "text-[11px]", "font-extrabold", "uppercase", "tracking-wider", "text-indigo-700", "dark:text-indigo-300", "flex", "items-center", "gap-1.5", "mb-2"], [1, "pi", "pi-compass", "text-indigo-600"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-4"], [1, "p-4", "sm:p-5", "rounded-2xl", "bg-white", "dark:bg-slate-900", "border-2", "border-purple-200", "dark:border-purple-800", "shadow-xs", "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#7054C8]", "dark:text-purple-300"], [1, "px-2", "py-0.5", "rounded-full", "bg-purple-100", "text-[#7054C8]", "text-[10px]", "font-extrabold"], [1, "flex", "items-baseline", "gap-1.5", "mt-1"], [1, "text-3xl", "sm:text-4xl", "font-black", "text-[#7054C8]", "dark:text-purple-200"], [1, "text-sm", "font-bold", "text-[#6b5d82]", "dark:text-purple-400"], [1, "text-[11px]", "text-[#6b5d82]", "dark:text-purple-300", "block", "mt-1"], [1, "text-right"], [1, "text-xs", "font-bold", "px-3", "py-1.5", "rounded-xl", "bg-purple-50", "text-[#7054C8]", "dark:bg-purple-950/60", "dark:text-purple-300", "border", "border-purple-200", "inline-block"], [1, "text-[10px]", "text-[#6b5d82]", "dark:text-purple-400", "block", "mt-1"], [1, "p-4", "sm:p-5", "rounded-2xl", "bg-white", "dark:bg-slate-900", "border-2", "border-indigo-200", "dark:border-indigo-800", "shadow-xs", "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-indigo-700", "dark:text-indigo-300"], [1, "px-2", "py-0.5", "rounded-full", "bg-indigo-100", "text-indigo-700", "text-[10px]", "font-extrabold"], [1, "text-3xl", "sm:text-4xl", "font-black", "text-indigo-700", "dark:text-indigo-300"], [1, "text-xs", "font-bold", "px-3", "py-1.5", "rounded-xl", "bg-indigo-50", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300", "border", "border-indigo-200", "inline-block"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "p-3.5", "rounded-xl", "bg-purple-50/70", "dark:bg-slate-800/80", "border", "border-purple-100", "dark:border-purple-900/40", "text-xs", "gap-2"], [1, "pi", "pi-bolt", "text-amber-500"], [1, "text-[#7054C8]", "dark:text-purple-200", "font-bold", "ml-1"], [1, "text-[11px]", "text-[#6b5d82]", "dark:text-purple-300"], [1, "rounded-2xl", "border", "border-purple-200", "dark:border-slate-800", "overflow-hidden", "shadow-xs", "bg-white", "dark:bg-slate-900"], [1, "p-4", "sm:p-5", "rounded-2xl", "bg-white", "dark:bg-slate-900", "border", "border-purple-200", "dark:border-purple-800", "shadow-xs"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-5"], [1, "p-5", "rounded-2xl", "bg-white", "dark:bg-slate-900", "border-2", "border-purple-200", "dark:border-purple-800", "shadow-xs", "flex", "flex-col", "justify-between"], [1, "flex", "items-center", "justify-between", "pb-3", "mb-3", "border-b", "border-purple-100", "dark:border-slate-800"], [1, "w-8", "h-8", "rounded-xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-xs", "shadow-xs"], [1, "font-extrabold", "text-[#332747]", "dark:text-purple-100", "text-sm"], [1, "text-[10px]", "text-[#6b5d82]", "dark:text-purple-300", "block"], [1, "flex", "items-center", "gap-1.5"], ["type", "button", "title", "Regenerate Gemini Response Only", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-[#7054C8]", "hover:bg-purple-100", "transition-colors", "cursor-pointer", "disabled:opacity-50", 3, "click", "disabled"], ["type", "button", "title", "Copy Gemini Plan to Clipboard", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-[#6b5d82]", "hover:bg-purple-100", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-copy"], [1, "flex", "items-center", "gap-2", "mb-3"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "px-2.5", "py-1", "rounded-full", "border", 3, "ngClass"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2.5", "py-1", "rounded-full", "border", 3, "ngClass"], [1, "mb-3"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#6b5d82]", "dark:text-purple-300", "block", "mb-1"], [1, "text-xs", "text-[#332747]", "dark:text-purple-100", "leading-relaxed", "bg-purple-50/50", "dark:bg-slate-800/40", "p-3", "rounded-xl", "border", "border-purple-100/60"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#7054C8]", "dark:text-purple-300", "block", "mb-1"], [1, "text-xs", "text-[#332747]", "dark:text-purple-100", "leading-relaxed", "bg-purple-50/80", "dark:bg-purple-950/40", "p-3", "rounded-xl", "border", "border-purple-200/80", "whitespace-pre-line", "font-mono", "text-[11px]"], [1, "space-y-2", "pt-2", "border-t", "border-purple-100", "dark:border-slate-800"], [1, "pt-4", "mt-3", "border-t", "border-purple-100", "dark:border-slate-800"], ["type", "button", 1, "w-full", "py-2", "px-3", "rounded-xl", "bg-purple-100", "text-[#7054C8]", "hover:bg-purple-200", "dark:bg-purple-950", "dark:text-purple-200", "text-xs", "font-bold", "transition-colors", "cursor-pointer", 3, "click"], [1, "p-5", "rounded-2xl", "bg-white", "dark:bg-slate-900", "border-2", "border-indigo-200", "dark:border-indigo-800", "shadow-xs", "flex", "flex-col", "justify-between"], [1, "flex", "items-center", "justify-between", "pb-3", "mb-3", "border-b", "border-indigo-100", "dark:border-slate-800"], [1, "w-8", "h-8", "rounded-xl", "bg-gradient-to-tr", "from-indigo-600", "to-slate-800", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-xs", "shadow-xs"], [1, "pi", "pi-bolt"], ["type", "button", "title", "Regenerate Grok Response Only", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-indigo-700", "hover:bg-indigo-100", "transition-colors", "cursor-pointer", "disabled:opacity-50", 3, "click", "disabled"], ["type", "button", "title", "Copy Grok Plan to Clipboard", 1, "p-2", "rounded-xl", "text-xs", "font-bold", "text-[#6b5d82]", "hover:bg-indigo-100", "transition-colors", "cursor-pointer", 3, "click"], [1, "text-xs", "text-[#332747]", "dark:text-purple-100", "leading-relaxed", "bg-indigo-50/50", "dark:bg-slate-800/40", "p-3", "rounded-xl", "border", "border-indigo-100/60"], [1, "text-[10px]", "uppercase", "font-bold", "text-indigo-700", "dark:text-indigo-300", "block", "mb-1"], [1, "text-xs", "text-[#332747]", "dark:text-purple-100", "leading-relaxed", "bg-indigo-50/80", "dark:bg-indigo-950/40", "p-3", "rounded-xl", "border", "border-indigo-200/80", "whitespace-pre-line", "font-mono", "text-[11px]"], [1, "space-y-2", "pt-2", "border-t", "border-indigo-100", "dark:border-slate-800"], [1, "pt-4", "mt-3", "border-t", "border-indigo-100", "dark:border-slate-800"], ["type", "button", 1, "w-full", "py-2", "px-3", "rounded-xl", "bg-indigo-100", "text-indigo-700", "hover:bg-indigo-200", "dark:bg-indigo-950", "dark:text-indigo-200", "text-xs", "font-bold", "transition-colors", "cursor-pointer", 3, "click"], [1, "p-5", "rounded-2xl", "bg-gradient-to-r", "from-purple-50/80", "via-pink-50/40", "to-indigo-50/80", "dark:from-slate-800", "dark:to-purple-950/40", "border", "border-purple-200", "dark:border-purple-800"], [1, "text-xs", "font-extrabold", "uppercase", "tracking-wider", "text-[#332747]", "dark:text-purple-200", "flex", "items-center", "gap-2", "mb-3"], [1, "pi", "pi-check-square", "text-[#7054C8]"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "p-3.5", "rounded-xl", "bg-white/80", "dark:bg-slate-900/80", "border", "border-emerald-200", "dark:border-emerald-900/40"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-emerald-800", "dark:text-emerald-300", "flex", "items-center", "gap-1.5", "mb-2"], [1, "pi", "pi-check", "text-emerald-600"], [1, "text-xs", "text-[#332747]", "dark:text-purple-200", "space-y-1.5", "pl-4", "list-disc"], [1, "p-3.5", "rounded-xl", "bg-white/80", "dark:bg-slate-900/80", "border", "border-amber-200", "dark:border-amber-900/40"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-amber-800", "dark:text-amber-300", "flex", "items-center", "gap-1.5", "mb-2"], [1, "pi", "pi-exclamation-triangle", "text-amber-600"], [1, "mt-4", "p-3.5", "rounded-xl", "bg-white", "dark:bg-slate-900", "border", "border-purple-200", "dark:border-purple-800"], [1, "text-[11px]", "font-extrabold", "uppercase", "tracking-wider", "text-[#7054C8]", "dark:text-purple-300", "block", "mb-1"], [1, "text-xs", "font-semibold", "text-[#332747]", "dark:text-purple-100", "leading-relaxed"], [1, "pt-4", "border-t", "border-purple-100", "dark:border-slate-800", "flex", "flex-col", "sm:flex-row", "items-center", "justify-between", "gap-3"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#7054C8]", "bg-purple-100", "hover:bg-purple-200", "dark:bg-purple-950", "dark:text-purple-200", "transition-colors", "flex", "items-center", "gap-1.5", "cursor-pointer", "disabled:opacity-50", 3, "disabled"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#332747]", "dark:text-purple-200", "bg-white", "dark:bg-slate-800", "border", "border-purple-200", "dark:border-slate-700", "hover:bg-purple-50", "transition-colors", "flex", "items-center", "gap-1.5", "cursor-pointer", "shadow-xs", 3, "click"], [1, "pi", "pi-save", "text-[#7054C8]"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-gradient-to-r", "from-[#7054C8]", "to-[#A5A0F5]", "hover:opacity-95", "transition-opacity", "flex", "items-center", "gap-1.5", "cursor-pointer", "shadow-xs", 3, "click"], [1, "pi", "pi-check"], ["type", "button", 1, "px-5", "py-2", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-[#7054C8]", "hover:bg-[#5e43b3]", "transition-colors", "cursor-pointer", 3, "click"], [1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "bg-white", "dark:bg-slate-900", "text-[#332747]", "dark:text-purple-200", "border", "border-purple-100", "dark:border-purple-800", "shadow-xs"], [1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "bg-rose-50", "text-rose-700", "border", "border-rose-200", "dark:bg-rose-950/40", "dark:text-rose-300", "shadow-xs"], [1, "px-3", "py-1.5", "rounded-xl", "text-xs", "font-bold", "bg-amber-50", "text-amber-700", "border", "border-amber-200", "dark:bg-amber-950/40", "dark:text-amber-300", "shadow-xs"], [1, "p-3.5", "bg-gradient-to-r", "from-purple-50", "to-indigo-50", "dark:from-slate-800", "dark:to-slate-800/90", "border-b", "border-purple-100", "dark:border-slate-800", "flex", "items-center", "justify-between"], [1, "text-xs", "font-extrabold", "uppercase", "tracking-wider", "text-[#332747]", "dark:text-purple-200", "flex", "items-center", "gap-2"], [1, "pi", "pi-table", "text-[#7054C8]"], [1, "w-full", "text-left", "border-collapse", "text-xs"], [1, "bg-purple-50/40", "dark:bg-slate-800/40", "text-[10px]", "font-extrabold", "uppercase", "text-[#6b5d82]", "dark:text-purple-300", "border-b", "border-purple-100", "dark:border-slate-800"], [1, "py-3", "px-4"], [1, "py-3", "px-3", "text-center"], [1, "py-3", "px-4", "text-center"], [1, "divide-y", "divide-purple-100/60", "dark:divide-slate-800/60", "font-medium"], [1, "hover:bg-purple-50/30"], [1, "py-2.5", "px-4", "font-bold", "text-[#332747]", "dark:text-purple-100"], [1, "block", "text-[10px]", "font-normal", "text-[#6b5d82]", "dark:text-purple-300"], [1, "py-2.5", "px-3", "text-center", "font-bold", "text-[#7054C8]"], [1, "py-2.5", "px-4", "text-center", "font-extrabold", "text-sm", 3, "ngClass"], [1, "py-2.5", "px-4", "text-center"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-extrabold", "bg-purple-100", "text-[#7054C8]"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-extrabold", "bg-indigo-100", "text-indigo-700"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-extrabold", "bg-gray-100", "text-gray-700"], [1, "flex", "items-center", "justify-between", "mb-3"], [1, "h-64", "sm:h-72", "w-full"], ["type", "bar", 1, "h-full", "w-full", "block", 3, "data", "options"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "text-emerald-700", "dark:text-emerald-400", "block", "mb-1"], [1, "text-[11px]", "text-[#332747]", "dark:text-purple-200", "space-y-1", "pl-4", "list-disc"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "text-rose-700", "dark:text-rose-400", "block", "mb-1"], [1, "text-[11px]", "text-[#6b5d82]", "dark:text-purple-300", "space-y-1", "pl-4", "list-disc"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#7054C8]", "bg-purple-100", "hover:bg-purple-200", "dark:bg-purple-950", "dark:text-purple-200", "transition-colors", "flex", "items-center", "gap-1.5", "cursor-pointer", "disabled:opacity-50", 3, "click", "disabled"], [1, "flex", "items-center", "justify-between", "p-4", "rounded-2xl", "bg-gradient-to-r", "from-purple-50", "via-pink-50/40", "to-indigo-50/60", "dark:from-slate-800", "dark:via-purple-950/40", "dark:to-indigo-950/40", "border", "border-purple-100", "dark:border-purple-900/50", "flex-wrap", "gap-3"], [1, "font-extrabold", "text-[#332747]", "dark:text-purple-100", "text-base", "leading-tight"], [1, "text-xs", "text-[#6b5d82]", "dark:text-purple-300"], [1, "flex", "items-center", "gap-2", "flex-wrap"], [1, "px-2.5", "py-1", "rounded-full", "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "bg-purple-100", "text-[#7054C8]", "dark:bg-purple-950", "dark:text-purple-300", "border", "border-purple-200/60", "dark:border-purple-800", "flex", "items-center", "gap-1", "shadow-2xs"], [1, "pi", "pi-sparkles", "text-[9px]"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "px-2.5", "py-1", "rounded-full", "border", "inline-flex", "items-center", "gap-1", "shadow-2xs", 3, "ngClass"], [1, "pi", "text-[9px]", 3, "ngClass"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "px-2.5", "py-1", "rounded-full", "border", "shadow-2xs", 3, "ngClass"], [1, "grid", "grid-cols-2", "sm:grid-cols-4", "gap-3"], [1, "p-3", "rounded-xl", "bg-white", "dark:bg-slate-900", "border", "border-purple-100", "dark:border-slate-800", "shadow-2xs"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-400", "block"], [1, "text-xl", "font-extrabold", "text-[#7054C8]", "dark:text-purple-200", "mt-0.5"], [1, "text-[10px]", "text-[#6b5d82]", "dark:text-purple-400"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-rose-500", "block"], [1, "text-xl", "font-extrabold", "text-rose-600", "mt-0.5"], [1, "text-[10px]", "text-rose-400"], [1, "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-amber-600", "block"], [1, "text-xl", "font-extrabold", "text-amber-600", "mt-0.5"], [1, "text-[10px]", "text-amber-400"], [1, "text-xl", "font-extrabold", "text-[#332747]", "dark:text-purple-200", "mt-0.5"], [1, "p-4", "sm:p-5", "rounded-2xl", "bg-gradient-to-r", "from-purple-50", "via-pink-50/50", "to-purple-50", "dark:from-slate-800", "dark:to-purple-950/40", "border", "border-purple-200", "dark:border-purple-800", "shadow-xs"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "text-[#7054C8]", "dark:text-purple-300", "block", "mb-1.5", "flex", "items-center", "gap-1.5"], [1, "text-xs", "sm:text-sm", "font-semibold", "text-[#332747]", "dark:text-purple-100", "leading-relaxed", "whitespace-pre-line"], [1, "p-4", "rounded-2xl", "bg-purple-50/50", "dark:bg-slate-800/60", "border", "border-purple-100", "dark:border-purple-900/40", "shadow-2xs"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-300", "block", "mb-1", "flex", "items-center", "gap-1.5"], [1, "pi", "pi-info-circle", "text-[#7054C8]"], [1, "text-xs", "text-[#332747]", "dark:text-purple-200", "leading-relaxed"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-[#6b5d82]", "dark:text-purple-300"], [1, "text-[11px]", "text-rose-500", "font-semibold"], [1, "max-h-60", "overflow-y-auto", "rounded-2xl", "border", "border-purple-100", "dark:border-slate-800"], [1, "bg-purple-50/80", "dark:bg-slate-800/80", "text-[10px]", "font-bold", "uppercase", "text-[#6b5d82]", "dark:text-purple-300", "sticky", "top-0"], [1, "py-2.5", "px-3"], [1, "py-2.5", "px-3", "text-center"], [1, "py-2.5", "px-3", "text-right"], [1, "divide-y", "divide-purple-100/50", "dark:divide-slate-800/60"], [1, "hover:bg-purple-50/20"], [1, "pt-4", "border-t", "border-purple-100", "dark:border-slate-800", "flex", "items-center", "justify-between", "flex-wrap", "gap-2"], ["type", "button", 1, "px-3.5", "py-2", "rounded-xl", "text-xs", "font-bold", "text-rose-700", "bg-rose-100", "hover:bg-rose-200", "transition-colors", "flex", "items-center", "gap-1.5", "cursor-pointer", 3, "click"], [1, "py-2.5", "px-3", "font-semibold", "text-[#332747]", "dark:text-purple-100"], [1, "text-[9px]", "font-bold", "uppercase", "px-1.5", "py-0.5", "rounded", 3, "ngClass"], [1, "py-2.5", "px-3", "text-[#6b5d82]", "dark:text-purple-300"], [1, "text-[#6b5d82]", "dark:text-purple-300"], [1, "ml-1", "text-[9px]", "font-extrabold", "uppercase", "px-1", "py-0.2", "rounded", "bg-rose-100", "text-rose-700", "border", "border-rose-200"], [1, "text-[9px]", "font-bold", "uppercase", "px-2", "py-0.5", "rounded-full", "bg-amber-100", "text-amber-800"], ["type", "button", "title", "Compare Gemini vs Grok for this specific task", 1, "px-2.5", "py-1", "rounded-lg", "text-[10px]", "font-extrabold", "text-[#7054C8]", "bg-purple-100", "hover:bg-purple-200", "dark:bg-purple-950", "dark:text-purple-200", "transition-colors", "cursor-pointer", "inline-flex", "items-center", "gap-1", 3, "click", "disabled"], [1, "pi", "pi-sparkles", "text-[9px]", 3, "ngClass"], [1, "p-4", "rounded-2xl", "bg-gradient-to-r", "from-purple-50", "via-white", "to-pink-50", "dark:from-slate-800", "dark:via-slate-800/80", "dark:to-slate-900", "border", "border-purple-100", "dark:border-slate-700", "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-3", "shadow-2xs"], [1, "w-10", "h-10", "rounded-xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "font-bold", "text-sm", "shadow-xs"], [1, "font-extrabold", "text-[#332747]", "dark:text-purple-100", "text-sm", "sm:text-base", "leading-tight"], [1, "text-xs", "font-bold", "px-3", "py-1", "rounded-full", "bg-purple-100", "dark:bg-purple-900/40", "text-[#7054C8]", "dark:text-purple-300"], [1, "text-xs", "font-bold", "px-3", "py-1", "rounded-full", "bg-rose-100", "dark:bg-rose-900/40", "text-rose-700", "dark:text-rose-300"], [1, "rounded-2xl", "border", "border-purple-100", "dark:border-slate-800", "overflow-hidden", "shadow-2xs"], [1, "max-h-80", "overflow-y-auto"], [1, "py-2.5", "px-4"], [1, "py-2.5", "px-4", "text-right"], [1, "font-bold", "text-[#332747]", "dark:text-purple-100", "text-xs"], [1, "text-[11px]", "text-[#6b5d82]", "dark:text-purple-400", "mt-0.5", "line-clamp-1"], [1, "py-3", "px-3"], [1, "text-[9px]", "font-bold", "uppercase", "px-2", "py-0.5", "rounded-md", 3, "ngClass"], [1, "py-3", "px-3", "text-[#6b5d82]", "dark:text-purple-300", "font-medium"], [1, "block", "text-[10px]", "text-[#7054C8]", "dark:text-purple-400"], [1, "py-3", "px-4", "text-right"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-emerald-100", "text-emerald-800"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-rose-100", "text-rose-700", "animate-pulse"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-amber-100", "text-amber-800"], ["colspan", "4", 1, "py-8", "text-center", "text-[#6b5d82]", "dark:text-purple-300", "text-xs"], [1, "flex", "items-center", "gap-3", "p-3.5", "rounded-2xl", "bg-rose-50", "dark:bg-rose-950/40", "border", "border-rose-200", "dark:border-rose-900/50"], [1, "pi", "pi-exclamation-triangle", "text-rose-600", "text-2xl"], [1, "font-bold", "text-rose-900", "dark:text-rose-200", "text-sm"], [1, "text-xs", "text-rose-700", "dark:text-rose-300"], [1, "p-3.5", "rounded-xl", "bg-purple-50/50", "dark:bg-slate-800", "text-xs", "space-y-1.5"], [1, "text-xs", "text-[#6b5d82]", "dark:text-purple-300", "leading-relaxed"], [1, "pt-3", "border-t", "border-purple-100", "dark:border-slate-800", "flex", "justify-end", "gap-2"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#6b5d82]", "hover:bg-purple-100", "transition-colors", 3, "click"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-white", "bg-rose-600", "hover:bg-rose-700", "transition-colors", 3, "click"], [1, "flex", "items-center", "gap-3", "p-3.5", "rounded-2xl", "bg-purple-50", "dark:bg-purple-950/40", "border", "border-purple-200", "dark:border-purple-900/50"], [1, "pi", "pi-shield", "text-[#7054C8]", "text-2xl"], [1, "font-bold", "text-[#332747]", "dark:text-purple-200", "text-sm"], [1, "p-4", "rounded-xl", "bg-purple-50/50", "dark:bg-slate-800", "text-xs", "space-y-2"], [1, "ml-1.5", "px-2", "py-0.5", "rounded", "text-[10px]", "font-bold", 3, "ngClass"], [1, "pt-2", "border-t", "border-purple-100", "dark:border-slate-700"], [1, "font-bold", "text-[#7054C8]", "dark:text-purple-300", "block", "mb-1"], [1, "text-xs", "text-[#332747]", "dark:text-purple-200", "bg-white/80", "dark:bg-slate-900", "p-2.5", "rounded-lg", "border", "border-purple-100", "dark:border-slate-700", "max-h-36", "overflow-y-auto"], ["type", "button", 1, "px-4", "py-2", "rounded-xl", "text-xs", "font-bold", "text-[#6b5d82]", "hover:bg-purple-100", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-inbox", "text-3xl", "text-purple-300", "mb-2", "block"], [1, "font-bold", "text-sm", "text-[#332747]", "dark:text-purple-200"], [1, "mt-1"], [1, "block", "text-[10px]", "font-normal", "text-[#6b5d82]", "dark:text-purple-400"], [1, "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "uppercase", 3, "ngClass"], [1, "py-2.5", "px-3", "text-center", "font-bold", "text-indigo-700"], [1, "flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "px-2.5", "py-1", "rounded-lg", "text-xs", "font-bold", "text-[#7054C8]", "bg-purple-100", "hover:bg-purple-200", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", "title", "Delete saved comparison", 1, "p-1", "rounded-lg", "text-xs", "font-bold", "text-rose-600", "hover:bg-rose-100", "transition-colors", "cursor-pointer", 3, "click"], [1, "pi", "pi-trash"], [1, "font-semibold", "mb-1"], [1, "flex", "gap-4"], [1, "whitespace-pre-wrap", "font-sans", "text-sm", "p-3", "rounded-lg", "border", "border-gray-300"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "px-4", "py-2", "rounded-lg", "border", 3, "click"], ["type", "button", 1, "px-4", "py-2", "rounded-lg", "bg-blue-600", "text-white", 3, "click", "disabled"]], template: function AdminDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "app-sidebar", 1);
      \u0275\u0275listener("closeSidebar", function AdminDashboardComponent_Template_app_sidebar_closeSidebar_1_listener() {
        return ctx.toggleSidebar();
      })("adminTabSelected", function AdminDashboardComponent_Template_app_sidebar_adminTabSelected_1_listener($event) {
        return ctx.activeTab.set($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "main", 2)(3, "app-navbar", 3);
      \u0275\u0275listener("toggleSidebar", function AdminDashboardComponent_Template_app_navbar_toggleSidebar_3_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "section", 4)(5, "div", 5)(6, "div")(7, "span", 6);
      \u0275\u0275text(8, "Total Users");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p", 7);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275element(14, "i", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 5)(16, "div")(17, "span", 6);
      \u0275\u0275text(18, "Total Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p", 11);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 8);
      \u0275\u0275text(22, "Platform-wide total");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 12);
      \u0275\u0275element(24, "i", 13);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 5)(26, "div")(27, "span", 6);
      \u0275\u0275text(28, "Pending Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p", 14);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "span", 15);
      \u0275\u0275text(32, "In-progress items");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 16);
      \u0275\u0275element(34, "i", 17);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 5)(36, "div")(37, "span", 6);
      \u0275\u0275text(38, "Completed Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "p", 18);
      \u0275\u0275text(40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "span", 19);
      \u0275\u0275text(42, "Resolved tasks");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 20);
      \u0275\u0275element(44, "i", 21);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "div", 22)(46, "button", 23);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_46_listener() {
        return ctx.activeTab.set("overview");
      });
      \u0275\u0275element(47, "i", 24);
      \u0275\u0275elementStart(48, "span");
      \u0275\u0275text(49, "Analytics Charts");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "button", 23);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_50_listener() {
        return ctx.activeTab.set("users");
      });
      \u0275\u0275element(51, "i", 25);
      \u0275\u0275elementStart(52, "span");
      \u0275\u0275text(53);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "button", 23);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_54_listener() {
        return ctx.activeTab.set("tasks");
      });
      \u0275\u0275element(55, "i", 26);
      \u0275\u0275elementStart(56, "span");
      \u0275\u0275text(57);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(58, "button", 23);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_58_listener() {
        return ctx.activeTab.set("ai-monitor");
      });
      \u0275\u0275element(59, "i", 27);
      \u0275\u0275elementStart(60, "span");
      \u0275\u0275text(61, "AI User Activity Monitor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "span", 28);
      \u0275\u0275text(63);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(64, AdminDashboardComponent_Conditional_64_Template, 28, 4, "section", 29);
      \u0275\u0275conditionalCreate(65, AdminDashboardComponent_Conditional_65_Template, 31, 14, "section", 30);
      \u0275\u0275conditionalCreate(66, AdminDashboardComponent_Conditional_66_Template, 45, 4, "section", 30);
      \u0275\u0275conditionalCreate(67, AdminDashboardComponent_Conditional_67_Template, 111, 38, "section", 31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "p-dialog", 32);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_68_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isUserDetailVisible, $event) || (ctx.isUserDetailVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(69, AdminDashboardComponent_Conditional_69_Template, 33, 8, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "p-dialog", 34);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_70_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isTaskDetailVisible, $event) || (ctx.isTaskDetailVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(71, AdminDashboardComponent_Conditional_71_Template, 39, 14, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "p-dialog", 35);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_72_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isAiCompareVisible, $event) || (ctx.isAiCompareVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(73, AdminDashboardComponent_Conditional_73_Template, 208, 66, "div", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "p-dialog", 37);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_74_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isAiDetailsVisible, $event) || (ctx.isAiDetailsVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(75, AdminDashboardComponent_Conditional_75_Template, 95, 22, "div", 38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "p-dialog", 39);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_76_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isUserTasksOnlyModalVisible, $event) || (ctx.isUserTasksOnlyModalVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(77, AdminDashboardComponent_Conditional_77_Template, 34, 6, "div", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "p-dialog", 41);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_78_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isDeactivateConfirmVisible, $event) || (ctx.isDeactivateConfirmVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(79, AdminDashboardComponent_Conditional_79_Template, 28, 5, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "p-dialog", 42);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_80_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isApplyPlanConfirmVisible, $event) || (ctx.isApplyPlanConfirmVisible = $event);
        return $event;
      });
      \u0275\u0275conditionalCreate(81, AdminDashboardComponent_Conditional_81_Template, 30, 4, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "p-dialog", 43);
      \u0275\u0275twoWayListener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_82_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.isHistoryDialogVisible, $event) || (ctx.isHistoryDialogVisible = $event);
        return $event;
      });
      \u0275\u0275elementStart(83, "div", 33)(84, "div", 44)(85, "span");
      \u0275\u0275text(86, "Stored benchmarks comparing Gemini and Grok for audit review:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "span", 45);
      \u0275\u0275text(88);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(89, AdminDashboardComponent_Conditional_89_Template, 6, 0, "div", 46)(90, AdminDashboardComponent_Conditional_90_Template, 19, 0, "div", 47);
      \u0275\u0275elementStart(91, "div", 48)(92, "button", 49);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_92_listener() {
        return ctx.isHistoryDialogVisible.set(false);
      });
      \u0275\u0275text(93, " Close ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(94, "p-dialog", 50);
      \u0275\u0275listener("visibleChange", function AdminDashboardComponent_Template_p_dialog_visibleChange_94_listener($event) {
        return ctx.isEmailPreviewVisible.set($event);
      });
      \u0275\u0275conditionalCreate(95, AdminDashboardComponent_Conditional_95_Template, 30, 7, "div", 51);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_25_0;
      let tmp_32_0;
      let tmp_39_0;
      let tmp_46_0;
      let tmp_53_0;
      let tmp_60_0;
      let tmp_67_0;
      let tmp_81_0;
      \u0275\u0275advance();
      \u0275\u0275property("isOpen", ctx.isSidebarOpen())("activeAdminTab", ctx.activeTab());
      \u0275\u0275advance(2);
      \u0275\u0275property("pageSubtitle", "Welcome, " + (ctx.authService.currentUser()?.name || "Administrator") + "! Platform analytics, user governance, and task oversight.");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", ctx.userService.totalUsers(), " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.userService.activeUsers(), " active accounts ");
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.taskService.adminTaskStatistics().totalTasks, " ");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", ctx.taskService.adminTaskStatistics().pendingTasks, " ");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", ctx.taskService.adminTaskStatistics().completedTasks, " ");
      \u0275\u0275advance(6);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(91, _c0, ctx.activeTab() === "overview", ctx.activeTab() !== "overview"));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(94, _c0, ctx.activeTab() === "users", ctx.activeTab() !== "users"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("User Management (", ctx.userService.totalUsers(), ")");
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(97, _c0, ctx.activeTab() === "tasks", ctx.activeTab() !== "tasks"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("All Platform Tasks (", ctx.taskService.allTasks().length, ")");
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(100, _c0, ctx.activeTab() === "ai-monitor", ctx.activeTab() !== "ai-monitor"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.aiMonitorService.summary().usersWithAtRiskTasks, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab() === "overview" ? 64 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab() === "users" ? 65 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab() === "tasks" ? 66 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab() === "ai-monitor" ? 67 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(103, _c1));
      \u0275\u0275twoWayProperty("visible", ctx.isUserDetailVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_25_0 = ctx.selectedUser()) ? 69 : -1, tmp_25_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(104, _c2));
      \u0275\u0275twoWayProperty("visible", ctx.isTaskDetailVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_32_0 = ctx.selectedTask()) ? 71 : -1, tmp_32_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(105, _c3));
      \u0275\u0275twoWayProperty("visible", ctx.isAiCompareVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_39_0 = ctx.activeComparison()) ? 73 : -1, tmp_39_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(106, _c4));
      \u0275\u0275twoWayProperty("visible", ctx.isAiDetailsVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_46_0 = ctx.selectedAtRiskUser()) ? 75 : -1, tmp_46_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(107, _c5));
      \u0275\u0275twoWayProperty("visible", ctx.isUserTasksOnlyModalVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_53_0 = ctx.userForTasksOnly()) ? 77 : -1, tmp_53_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(108, _c6));
      \u0275\u0275twoWayProperty("visible", ctx.isDeactivateConfirmVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_60_0 = ctx.userToDeactivate()) ? 79 : -1, tmp_60_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(109, _c7));
      \u0275\u0275twoWayProperty("visible", ctx.isApplyPlanConfirmVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_67_0 = ctx.planToApply()) ? 81 : -1, tmp_67_0);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(110, _c4));
      \u0275\u0275twoWayProperty("visible", ctx.isHistoryDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false)("resizable", false)("dismissableMask", true);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ctx.aiMonitorService.comparisonHistory().length, " Saved Records ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.aiMonitorService.comparisonHistory().length === 0 ? 89 : 90);
      \u0275\u0275advance(5);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(111, _c8));
      \u0275\u0275property("visible", ctx.isEmailPreviewVisible())("modal", true)("draggable", false)("resizable", false);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_81_0 = ctx.emailPreview()) ? 95 : -1, tmp_81_0);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    FormsModule,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    NgModel,
    UIChart,
    Dialog,
    NavbarComponent,
    SidebarComponent,
    DatePipe
  ], styles: ["\n/*# sourceMappingURL=admin-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admin-dashboard", standalone: true, imports: [
      CommonModule,
      FormsModule,
      UIChart,
      Dialog,
      NavbarComponent,
      SidebarComponent
    ], template: `<div class="min-h-screen flex bg-gradient-to-br from-[#EDE7FF] via-[#F5EEFF] to-[#FCE7F3] relative overflow-x-hidden">\r
\r
  <!-- Sidebar Component -->\r
  <app-sidebar\r
    [isOpen]="isSidebarOpen()"\r
    [activeAdminTab]="activeTab()"\r
    (closeSidebar)="toggleSidebar()"\r
    (adminTabSelected)="activeTab.set($event)"\r
  ></app-sidebar>\r
\r
  <!-- Main Content Area -->\r
  <main class="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">\r
\r
    <!-- Navbar Header -->\r
    <app-navbar\r
      pageTitle="System Administration"\r
      [pageSubtitle]="'Welcome, ' + (authService.currentUser()?.name || 'Administrator') + '! Platform analytics, user governance, and task oversight.'"\r
      (toggleSidebar)="toggleSidebar()"\r
    ></app-navbar>\r
\r
    <!-- ADMIN OVERVIEW STATISTICS CARDS -->\r
    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">\r
      <!-- Total Registered Users Card -->\r
      <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-sm hover:shadow-md transition-shadow">\r
        <div>\r
          <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82]">Total Users</span>\r
          <p class="text-2xl sm:text-3xl font-extrabold text-[#332747] mt-1">\r
            {{ userService.totalUsers() }}\r
          </p>\r
          <span class="text-[11px] text-[#7054C8] font-medium mt-1 inline-block">\r
            {{ userService.activeUsers() }} active accounts\r
          </span>\r
        </div>\r
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center shadow-md shadow-purple-500/20">\r
          <i class="pi pi-users text-xl"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Total Tasks Card -->\r
      <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-sm hover:shadow-md transition-shadow">\r
        <div>\r
          <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82]">Total Tasks</span>\r
          <p class="text-2xl sm:text-3xl font-extrabold text-[#7054C8] mt-1">\r
            {{ taskService.adminTaskStatistics().totalTasks }}\r
          </p>\r
          <span class="text-[11px] text-[#7054C8] font-medium mt-1 inline-block">Platform-wide total</span>\r
        </div>\r
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#A5A0F5] to-indigo-400 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">\r
          <i class="pi pi-check-square text-xl"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Pending Tasks Card -->\r
      <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-sm hover:shadow-md transition-shadow">\r
        <div>\r
          <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82]">Pending Tasks</span>\r
          <p class="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">\r
            {{ taskService.adminTaskStatistics().pendingTasks }}\r
          </p>\r
          <span class="text-[11px] text-amber-700 font-medium mt-1 inline-block">In-progress items</span>\r
        </div>\r
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-400 text-white flex items-center justify-center shadow-md shadow-amber-500/20">\r
          <i class="pi pi-clock text-xl"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Completed Tasks Card -->\r
      <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-sm hover:shadow-md transition-shadow">\r
        <div>\r
          <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82]">Completed Tasks</span>\r
          <p class="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">\r
            {{ taskService.adminTaskStatistics().completedTasks }}\r
          </p>\r
          <span class="text-[11px] text-emerald-700 font-medium mt-1 inline-block">Resolved tasks</span>\r
        </div>\r
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">\r
          <i class="pi pi-verified text-xl"></i>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- SECTION NAVIGATION TABS -->\r
    <div class="flex items-center gap-2 p-1.5 bg-white/80 rounded-2xl border border-purple-200/80 mb-6 shadow-xs max-w-fit">\r
      <button\r
        type="button"\r
        (click)="activeTab.set('overview')"\r
        class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"\r
        [ngClass]="{\r
          'bg-[#7054C8] text-white shadow-xs': activeTab() === 'overview',\r
          'text-[#6b5d82] hover:text-[#7054C8]': activeTab() !== 'overview'\r
        }"\r
      >\r
        <i class="pi pi-chart-pie"></i>\r
        <span>Analytics Charts</span>\r
      </button>\r
\r
      <button\r
        type="button"\r
        (click)="activeTab.set('users')"\r
        class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"\r
        [ngClass]="{\r
          'bg-[#7054C8] text-white shadow-xs': activeTab() === 'users',\r
          'text-[#6b5d82] hover:text-[#7054C8]': activeTab() !== 'users'\r
        }"\r
      >\r
        <i class="pi pi-users"></i>\r
        <span>User Management ({{ userService.totalUsers() }})</span>\r
      </button>\r
\r
      <button\r
        type="button"\r
        (click)="activeTab.set('tasks')"\r
        class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"\r
        [ngClass]="{\r
          'bg-[#7054C8] text-white shadow-xs': activeTab() === 'tasks',\r
          'text-[#6b5d82] hover:text-[#7054C8]': activeTab() !== 'tasks'\r
        }"\r
      >\r
        <i class="pi pi-list-check"></i>\r
        <span>All Platform Tasks ({{ taskService.allTasks().length }})</span>\r
      </button>\r
\r
      <button\r
        type="button"\r
        (click)="activeTab.set('ai-monitor')"\r
        class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"\r
        [ngClass]="{\r
          'bg-[#7054C8] text-white shadow-xs': activeTab() === 'ai-monitor',\r
          'text-[#6b5d82] hover:text-[#7054C8]': activeTab() !== 'ai-monitor'\r
        }"\r
      >\r
        <i class="pi pi-sparkles"></i>\r
        <span>AI User Activity Monitor</span>\r
        <span class="text-[10px] bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300 font-extrabold px-1.5 py-0.5 rounded-full">\r
          {{ aiMonitorService.summary().usersWithAtRiskTasks }}\r
        </span>\r
      </button>\r
    </div>\r
\r
    <!-- TAB 1: CHART.JS ANALYTICS OVERVIEW -->\r
    @if (activeTab() === 'overview') {\r
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 animate-fadeIn">\r
        <!-- Status Doughnut Chart -->\r
        <div class="glass-card p-6 rounded-3xl border border-white/80 shadow-sm flex flex-col justify-between">\r
          <div class="mb-4">\r
            <div class="flex items-center justify-between">\r
              <h2 class="text-base sm:text-lg font-bold text-[#332747] flex items-center gap-2">\r
                <i class="pi pi-chart-pie text-[#7054C8]"></i>\r
                <span>Task Status Breakdown</span>\r
              </h2>\r
              <span class="text-xs bg-purple-100 text-[#7054C8] font-bold px-2.5 py-1 rounded-full">\r
                {{ taskService.adminTaskStatistics().totalTasks }} Total\r
              </span>\r
            </div>\r
            <p class="text-xs text-[#6b5d82] mt-1">\r
              Distribution of pending versus completed tasks across all user accounts.\r
            </p>\r
          </div>\r
\r
          <div class="h-64 relative flex items-center justify-center">\r
            @if (taskService.adminTaskStatistics().totalTasks > 0) {\r
              <p-chart\r
                type="doughnut"\r
                [data]="statusChartData()"\r
                [options]="statusChartOptions"\r
                height="240px"\r
              ></p-chart>\r
            } @else {\r
              <div class="text-center text-sm text-[#6b5d82]">\r
                <i class="pi pi-chart-pie text-3xl mb-2 text-purple-300 block"></i>\r
                No task data to visualize\r
              </div>\r
            }\r
          </div>\r
        </div>\r
\r
        <!-- Priority Distribution Bar Chart -->\r
        <div class="glass-card p-6 rounded-3xl border border-white/80 shadow-sm flex flex-col justify-between">\r
          <div class="mb-4">\r
            <div class="flex items-center justify-between">\r
              <h2 class="text-base sm:text-lg font-bold text-[#332747] flex items-center gap-2">\r
                <i class="pi pi-chart-bar text-[#7054C8]"></i>\r
                <span>Task Priority Distribution</span>\r
              </h2>\r
              <span class="text-xs bg-purple-100 text-[#7054C8] font-bold px-2.5 py-1 rounded-full">\r
                By Urgency\r
              </span>\r
            </div>\r
            <p class="text-xs text-[#6b5d82] mt-1">\r
              Comparative breakdown of tasks by Low, Medium, and High priority tiers.\r
            </p>\r
          </div>\r
\r
          <div class="h-64 relative flex items-center justify-center">\r
            <p-chart\r
              type="bar"\r
              [data]="priorityChartData()"\r
              [options]="priorityChartOptions"\r
              height="240px"\r
            ></p-chart>\r
          </div>\r
        </div>\r
      </section>\r
    }\r
\r
    <!-- TAB 2: USER MANAGEMENT SECTION -->\r
    @if (activeTab() === 'users') {\r
      <section class="glass-card p-6 rounded-3xl border border-white/80 shadow-sm animate-fadeIn">\r
        <!-- Toolbar for Users -->\r
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">\r
          <!-- Search box -->\r
          <div class="relative flex-1 max-w-md">\r
            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">\r
              <i class="pi pi-search text-sm"></i>\r
            </div>\r
            <input\r
              type="text"\r
              [ngModel]="userSearchQuery()"\r
              (ngModelChange)="userSearchQuery.set($event)"\r
              placeholder="Search users by name or email..."\r
              class="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-purple-200 text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"\r
            />\r
          </div>\r
\r
          <!-- Status Filters -->\r
          <div class="flex items-center bg-white p-1 rounded-xl border border-purple-200 shadow-xs">\r
            <button\r
              type="button"\r
              (click)="userStatusFilter.set('ALL')"\r
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"\r
              [ngClass]="{\r
                'bg-[#7054C8] text-white shadow-xs': userStatusFilter() === 'ALL',\r
                'text-[#6b5d82] hover:text-[#7054C8]': userStatusFilter() !== 'ALL'\r
              }"\r
            >\r
              All\r
            </button>\r
            <button\r
              type="button"\r
              (click)="userStatusFilter.set('ACTIVE')"\r
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"\r
              [ngClass]="{\r
                'bg-emerald-600 text-white shadow-xs': userStatusFilter() === 'ACTIVE',\r
                'text-[#6b5d82] hover:text-emerald-600': userStatusFilter() !== 'ACTIVE'\r
              }"\r
            >\r
              Active\r
            </button>\r
            <button\r
              type="button"\r
              (click)="userStatusFilter.set('INACTIVE')"\r
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"\r
              [ngClass]="{\r
                'bg-rose-600 text-white shadow-xs': userStatusFilter() === 'INACTIVE',\r
                'text-[#6b5d82] hover:text-rose-600': userStatusFilter() !== 'INACTIVE'\r
              }"\r
            >\r
              Inactive\r
            </button>\r
          </div>\r
        </div>\r
\r
        <!-- Users Table -->\r
        <div class="overflow-x-auto rounded-2xl border border-purple-100 bg-white/80 shadow-xs">\r
          <table class="w-full text-left border-collapse text-sm">\r
            <thead>\r
              <tr class="bg-gradient-to-r from-purple-50 to-pink-50 text-xs font-bold uppercase tracking-wider text-[#6b5d82] border-b border-purple-100">\r
                <th class="py-3.5 px-4 sm:px-6">User Profile</th>\r
                <th class="py-3.5 px-4">Role</th>\r
                <th class="py-3.5 px-4">Account Status</th>\r
                <th class="py-3.5 px-4 hidden md:table-cell">Registered</th>\r
                <th class="py-3.5 px-4 sm:px-6 text-right">Actions</th>\r
              </tr>\r
            </thead>\r
            <tbody class="divide-y divide-purple-50">\r
              @for (user of filteredUsers(); track user.id) {\r
                <tr class="hover:bg-purple-50/50 transition-colors">\r
                  <!-- Name & Email -->\r
                  <td class="py-3.5 px-4 sm:px-6">\r
                    <div class="flex items-center gap-3">\r
                      <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">\r
                        {{ user.name.charAt(0).toUpperCase() }}\r
                      </div>\r
                      <div class="min-w-0">\r
                        <p class="font-bold text-[#332747] text-sm truncate">{{ user.name }}</p>\r
                        <p class="text-xs text-[#6b5d82] truncate">{{ user.email }}</p>\r
                      </div>\r
                    </div>\r
                  </td>\r
\r
                  <!-- Role Badge -->\r
                  <td class="py-3.5 px-4">\r
                    <span\r
                      class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"\r
                      [ngClass]="{\r
                        'bg-purple-100 text-[#7054C8]': user.role === 'USER',\r
                        'bg-indigo-100 text-indigo-700': user.role === 'ADMIN'\r
                      }"\r
                    >\r
                      {{ user.role }}\r
                    </span>\r
                  </td>\r
\r
                  <!-- Status Badge -->\r
                  <td class="py-3.5 px-4">\r
                    <span\r
                      class="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full"\r
                      [ngClass]="{\r
                        'bg-emerald-100 text-emerald-800': user.status === 'ACTIVE',\r
                        'bg-rose-100 text-rose-700': user.status === 'INACTIVE'\r
                      }"\r
                    >\r
                      <span\r
                        class="w-1.5 h-1.5 rounded-full"\r
                        [ngClass]="{\r
                          'bg-emerald-500': user.status === 'ACTIVE',\r
                          'bg-rose-500': user.status === 'INACTIVE'\r
                        }"\r
                      ></span>\r
                      {{ user.status }}\r
                    </span>\r
                  </td>\r
\r
                  <!-- Joined Date -->\r
                  <td class="py-3.5 px-4 text-xs text-[#6b5d82] hidden md:table-cell">\r
                    {{ user.createdAt | date: 'mediumDate' }}\r
                  </td>\r
\r
                  <!-- Actions -->\r
                  <td class="py-3.5 px-4 sm:px-6 text-right">\r
                    <div class="inline-flex items-center gap-2">\r
                      <button\r
                        type="button"\r
                        (click)="viewUserDetails(user)"\r
                        class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#7054C8] hover:bg-purple-100 transition-colors"\r
                        title="View user details"\r
                      >\r
                        <i class="pi pi-eye mr-1"></i>\r
                        <span>Details</span>\r
                      </button>\r
\r
                      @if (user.role !== 'ADMIN') {\r
                        <button\r
                          type="button"\r
                          (click)="toggleAccountStatus(user)"\r
                          class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"\r
                          [ngClass]="{\r
                            'text-rose-600 hover:bg-rose-50': user.status === 'ACTIVE',\r
                            'text-emerald-700 hover:bg-emerald-50': user.status === 'INACTIVE'\r
                          }"\r
                        >\r
                          <i [class]="user.status === 'ACTIVE' ? 'pi pi-ban' : 'pi pi-check'" class="mr-1"></i>\r
                          <span>{{ user.status === 'ACTIVE' ? 'Deactivate' : 'Activate' }}</span>\r
                        </button>\r
                      } @else {\r
                        <span class="text-[11px] text-[#6b5d82] italic px-2">Protected</span>\r
                      }\r
                    </div>\r
                  </td>\r
                </tr>\r
              } @empty {\r
                <tr>\r
                  <td colspan="5" class="py-8 text-center text-[#6b5d82] text-sm">\r
                    No users found matching your search.\r
                  </td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </section>\r
    }\r
\r
    <!-- TAB 3: ALL PLATFORM TASKS SECTION -->\r
    @if (activeTab() === 'tasks') {\r
      <section class="glass-card p-6 rounded-3xl border border-white/80 shadow-sm animate-fadeIn">\r
        <!-- Toolbar for All Tasks -->\r
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">\r
          <!-- Search box -->\r
          <div class="relative flex-1 max-w-md">\r
            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6b5d82]">\r
              <i class="pi pi-search text-sm"></i>\r
            </div>\r
            <input\r
              type="text"\r
              [ngModel]="taskSearchQuery()"\r
              (ngModelChange)="taskSearchQuery.set($event)"\r
              placeholder="Search tasks by title, keyword, or user..."\r
              class="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-purple-200 text-sm text-[#332747] placeholder-[#A5A0F5]/70 focus:outline-hidden focus:ring-3 focus:ring-[#7054C8]/20 focus:border-[#7054C8] transition-all"\r
            />\r
          </div>\r
\r
          <!-- Status & Priority Filters -->\r
          <div class="flex flex-wrap items-center gap-3">\r
            <!-- Priority selector -->\r
            <select\r
              [ngModel]="taskPriorityFilter()"\r
              (ngModelChange)="taskPriorityFilter.set($event)"\r
              class="px-3 py-2 bg-white rounded-xl border border-purple-200 text-xs font-bold text-[#332747] focus:outline-hidden"\r
            >\r
              <option value="ALL">All Priorities</option>\r
              <option value="High">High Priority</option>\r
              <option value="Medium">Medium Priority</option>\r
              <option value="Low">Low Priority</option>\r
            </select>\r
\r
            <!-- Status selector -->\r
            <select\r
              [ngModel]="taskStatusFilter()"\r
              (ngModelChange)="taskStatusFilter.set($event)"\r
              class="px-3 py-2 bg-white rounded-xl border border-purple-200 text-xs font-bold text-[#332747] focus:outline-hidden"\r
            >\r
              <option value="ALL">All Statuses</option>\r
              <option value="Pending">Pending</option>\r
              <option value="Completed">Completed</option>\r
              <option value="Overdue">Overdue</option>\r
            </select>\r
          </div>\r
        </div>\r
\r
        <!-- All Tasks Table -->\r
        <div class="overflow-x-auto rounded-2xl border border-purple-100 bg-white/80 shadow-xs">\r
          <table class="w-full text-left border-collapse text-sm">\r
            <thead>\r
              <tr class="bg-gradient-to-r from-purple-50 to-pink-50 text-xs font-bold uppercase tracking-wider text-[#6b5d82] border-b border-purple-100">\r
                <th class="py-3.5 px-4 sm:px-6">Task Title</th>\r
                <th class="py-3.5 px-4">Created By</th>\r
                <th class="py-3.5 px-4">Priority</th>\r
                <th class="py-3.5 px-4">Due Date</th>\r
                <th class="py-3.5 px-4">Status</th>\r
                <th class="py-3.5 px-4 sm:px-6 text-right">Action</th>\r
              </tr>\r
            </thead>\r
            <tbody class="divide-y divide-purple-50">\r
              @for (task of filteredAllTasks(); track task.id) {\r
                <tr class="hover:bg-purple-50/50 transition-colors">\r
                  <!-- Title & Description -->\r
                  <td class="py-3.5 px-4 sm:px-6">\r
                    <p class="font-bold text-[#332747] text-sm">{{ task.title }}</p>\r
                    <p class="text-xs text-[#6b5d82] truncate max-w-xs">{{ task.description }}</p>\r
                  </td>\r
\r
                  <!-- Creator / User Attribution -->\r
                  <td class="py-3.5 px-4">\r
                    <div class="flex items-center gap-2">\r
                      <div class="w-6 h-6 rounded-md bg-purple-100 text-[#7054C8] flex items-center justify-center font-bold text-[10px]">\r
                        {{ (task.userName || 'U').charAt(0).toUpperCase() }}\r
                      </div>\r
                      <span class="text-xs font-medium text-[#332747]">{{ task.userName || 'User' }}</span>\r
                    </div>\r
                  </td>\r
\r
                  <!-- Priority Badge -->\r
                  <td class="py-3.5 px-4">\r
                    <span\r
                      class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"\r
                      [ngClass]="{\r
                        'bg-rose-100 text-rose-700': task.priority === 'High',\r
                        'bg-amber-100 text-amber-800': task.priority === 'Medium',\r
                        'bg-emerald-100 text-emerald-800': task.priority === 'Low'\r
                      }"\r
                    >\r
                      {{ task.priority }}\r
                    </span>\r
                  </td>\r
\r
                  <!-- Due Date -->\r
                  <td class="py-3.5 px-4 text-xs text-[#6b5d82]">\r
                    <span class="font-medium text-[#332747]">{{ task.dueDate }}</span>\r
                    @if (task.dueTime) {\r
                      <span class="block text-[10px] text-[#7054C8] font-semibold">\u23F0 {{ task.dueTime }}</span>\r
                    }\r
                  </td>\r
\r
                  <!-- Status Badge -->\r
                  <td class="py-3.5 px-4">\r
                    @if (task.status === 'Completed') {\r
                      <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">\r
                        Completed\r
                      </span>\r
                    } @else if (taskService.isTaskOverdue(task)) {\r
                      <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 animate-pulse">\r
                        Overdue\r
                      </span>\r
                    } @else if (taskService.isTaskDueSoon(task)) {\r
                      <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">\r
                        Due in 1d\r
                      </span>\r
                    } @else {\r
                      <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">\r
                        Pending\r
                      </span>\r
                    }\r
                  </td>\r
\r
                  <!-- Actions -->\r
                  <td class="py-3.5 px-4 sm:px-6 text-right">\r
                    <button\r
                      type="button"\r
                      (click)="viewTaskDetails(task)"\r
                      class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#7054C8] hover:bg-purple-100 transition-colors cursor-pointer"\r
                    >\r
                      <i class="pi pi-eye mr-1"></i>\r
                      <span>Details</span>\r
                    </button>\r
                  </td>\r
                </tr>\r
              } @empty {\r
                <tr>\r
                  <td colspan="6" class="py-8 text-center text-[#6b5d82] text-sm">\r
                    No platform tasks matched your filters.\r
                  </td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </section>\r
    }\r
\r
    <!-- TAB 4: AI USER ACTIVITY MONITOR -->\r
    @if (activeTab() === 'ai-monitor') {\r
      <section class="space-y-6 mb-8 animate-fadeIn">\r
        <!-- Section Header -->\r
        <div class="glass-card p-6 rounded-3xl border border-white/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">\r
          <div class="space-y-2">\r
            <div class="flex flex-wrap items-center gap-3">\r
              <span class="p-2.5 rounded-2xl bg-purple-100 text-[#7054C8] dark:bg-purple-950/60 dark:text-purple-300 shadow-xs">\r
                <i class="pi" [ngClass]="selectedAiProvider() === 'gemini' ? 'pi-sparkles' : 'pi-bolt'"></i>\r
              </span>\r
              <h2 class="text-xl sm:text-2xl font-extrabold text-[#332747] dark:text-purple-100">\r
                AI User Activity Monitor\r
              </h2>\r
            </div>\r
            <p class="text-xs text-[#6b5d82] dark:text-purple-200/70 max-w-2xl leading-relaxed">\r
              Analyzes PostgreSQL task backlogs to detect users with 5 or more pending tasks and items dormant for 7+ days. Audited using your selected AI engine.\r
            </p>\r
          </div>\r
\r
          <!-- Controls: Choose AI Model (Gemini OR Grok - only one at a time) & Refresh -->\r
          <div class="flex flex-wrap items-center gap-3">\r
            <!-- Segmented AI Engine Toggle: Choose between Gemini and Grok -->\r
            <div class="p-1 rounded-2xl bg-white/90 dark:bg-slate-900 border border-purple-200/80 dark:border-purple-900/60 shadow-xs flex items-center gap-1">\r
              <span class="text-[11px] font-extrabold text-[#6b5d82] dark:text-purple-300 px-3 uppercase tracking-wider">\r
                Active AI:\r
              </span>\r
              <button\r
                type="button"\r
                (click)="setAiProvider('gemini')"\r
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"\r
                [ngClass]="{\r
                  'bg-gradient-to-r from-[#7054C8] to-[#9070ea] text-white shadow-xs font-extrabold': selectedAiProvider() === 'gemini',\r
                  'text-[#6b5d82] dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-slate-800': selectedAiProvider() !== 'gemini'\r
                }"\r
              >\r
                <i class="pi pi-sparkles text-xs text-[#FCE7F3]"></i>\r
                <span>Google Gemini</span>\r
                @if (selectedAiProvider() === 'gemini') {\r
                  <span class="w-1.5 h-1.5 rounded-full bg-white ml-0.5"></span>\r
                }\r
              </button>\r
\r
              <button\r
                type="button"\r
                (click)="setAiProvider('grok')"\r
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"\r
                [ngClass]="{\r
                  'bg-gradient-to-r from-indigo-600 to-slate-700 text-white shadow-xs font-extrabold': selectedAiProvider() === 'grok',\r
                  'text-[#6b5d82] dark:text-purple-200 hover:bg-indigo-50 dark:hover:bg-slate-800': selectedAiProvider() !== 'grok'\r
                }"\r
              >\r
                <i class="pi pi-bolt text-xs text-amber-200"></i>\r
                <span>xAI Grok</span>\r
                @if (selectedAiProvider() === 'grok') {\r
                  <span class="w-1.5 h-1.5 rounded-full bg-white ml-0.5"></span>\r
                }\r
              </button>\r
            </div>\r
\r
            <button\r
              type="button"\r
              (click)="loadAiMonitorData()"\r
              [disabled]="aiMonitorService.isLoading()"\r
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900 border border-purple-200/80 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-slate-800 text-[#7054C8] dark:text-purple-200 text-xs font-bold shadow-xs transition-all cursor-pointer disabled:opacity-50"\r
            >\r
              <i class="pi pi-sync" [ngClass]="{ 'animate-spin': aiMonitorService.isLoading() }"></i>\r
              <span>Refresh Audit</span>\r
            </button>\r
          </div>\r
        </div>\r
\r
        <!-- AI Summary Metric Cards -->\r
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">\r
          <!-- Total Active Users Card -->\r
          <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-xs hover:shadow-md transition-shadow">\r
            <div>\r
              <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-200/70">Total Active Users</span>\r
              <p class="text-2xl sm:text-3xl font-extrabold text-[#332747] dark:text-purple-100 mt-1">\r
                {{ aiMonitorService.summary().totalActiveUsers }}\r
              </p>\r
              <span class="text-[11px] text-[#7054C8] dark:text-purple-300 font-medium mt-1 inline-block">Eligible for monitoring</span>\r
            </div>\r
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center shadow-md shadow-purple-500/20">\r
              <i class="pi pi-users text-xl"></i>\r
            </div>\r
          </div>\r
\r
          <!-- Users With At-Risk Tasks Card -->\r
          <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-xs hover:shadow-md transition-shadow">\r
            <div>\r
              <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-200/70">At-Risk Users</span>\r
              <p class="text-2xl sm:text-3xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">\r
                {{ aiMonitorService.summary().usersWithAtRiskTasks }}\r
              </p>\r
              <span class="text-[11px] text-rose-500 font-medium mt-1 inline-block whitespace-nowrap">5+ pending tasks &bull; 7+ days inactive</span>\r
            </div>\r
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-400 text-white flex items-center justify-center shadow-md shadow-rose-500/20">\r
              <i class="pi pi-exclamation-triangle text-xl"></i>\r
            </div>\r
          </div>\r
\r
          <!-- Total Long-Pending Tasks Card -->\r
          <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-xs hover:shadow-md transition-shadow">\r
            <div>\r
              <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-200/70">Long-Pending Tasks</span>\r
              <p class="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">\r
                {{ aiMonitorService.summary().totalLongPendingTasks }}\r
              </p>\r
              <span class="text-[11px] text-amber-600 font-medium mt-1 inline-block">Incomplete for 7+ days</span>\r
            </div>\r
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-400 text-white flex items-center justify-center shadow-md shadow-amber-500/20">\r
              <i class="pi pi-clock text-xl"></i>\r
            </div>\r
          </div>\r
\r
          <!-- Users Recommended For Review Card -->\r
          <div class="glass-card p-5 rounded-2xl flex items-center justify-between border border-white/70 shadow-xs hover:shadow-md transition-shadow">\r
            <div>\r
              <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-200/70">Recommended for Review</span>\r
              <p class="text-2xl sm:text-3xl font-extrabold text-violet-600 dark:text-violet-400 mt-1">\r
                {{ aiMonitorService.summary().usersRecommendedForReview }}\r
              </p>\r
              <span class="text-[11px] text-violet-600 font-medium mt-1 inline-block">High/Medium priority attention</span>\r
            </div>\r
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#9070ea] to-[#d870c5] text-white flex items-center justify-center shadow-md shadow-pink-500/20">\r
              <i class="pi pi-flag text-xl"></i>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- Filter & Search Controls -->\r
        <div class="glass-card p-4 sm:p-5 rounded-3xl border border-white/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">\r
          <!-- Search Box -->\r
          <div class="relative flex-1 max-w-md">\r
            <i class="pi pi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7054C8]/70 text-sm"></i>\r
            <input\r
              type="text"\r
              [ngModel]="aiSearchQuery()"\r
              (ngModelChange)="aiSearchQuery.set($event)"\r
              placeholder="Search by user name or email..."\r
              class="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-purple-200/80 bg-white/90 dark:bg-slate-900/80 dark:border-purple-900/50 dark:text-purple-100 text-[#332747] placeholder:text-purple-300 focus:outline-none focus:ring-2 focus:ring-[#7054C8]/30 transition-all"\r
            />\r
          </div>\r
\r
          <!-- Risk Filters -->\r
          <div class="flex items-center gap-1.5 flex-wrap">\r
            <span class="text-xs font-bold text-[#6b5d82] dark:text-purple-200/70 mr-1">Risk Filter:</span>\r
            <button\r
              type="button"\r
              (click)="aiRiskFilter.set('ALL')"\r
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"\r
              [ngClass]="{\r
                'bg-[#7054C8] text-white shadow-xs': aiRiskFilter() === 'ALL',\r
                'bg-white/80 dark:bg-slate-800 text-[#6b5d82] dark:text-purple-200 hover:bg-purple-100': aiRiskFilter() !== 'ALL'\r
              }"\r
            >\r
              All Users ({{ aiMonitorService.atRiskUsers().length }})\r
            </button>\r
            <button\r
              type="button"\r
              (click)="aiRiskFilter.set('High')"\r
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"\r
              [ngClass]="{\r
                'bg-rose-600 text-white shadow-xs': aiRiskFilter() === 'High',\r
                'bg-white/80 dark:bg-slate-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50': aiRiskFilter() !== 'High'\r
              }"\r
            >\r
              High Risk\r
            </button>\r
            <button\r
              type="button"\r
              (click)="aiRiskFilter.set('Medium')"\r
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"\r
              [ngClass]="{\r
                'bg-amber-600 text-white shadow-xs': aiRiskFilter() === 'Medium',\r
                'bg-white/80 dark:bg-slate-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50': aiRiskFilter() !== 'Medium'\r
              }"\r
            >\r
              Medium Risk\r
            </button>\r
            <button\r
              type="button"\r
              (click)="aiRiskFilter.set('Low')"\r
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"\r
              [ngClass]="{\r
                'bg-emerald-600 text-white shadow-xs': aiRiskFilter() === 'Low',\r
                'bg-white/80 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50': aiRiskFilter() !== 'Low'\r
              }"\r
            >\r
              Low Risk\r
            </button>\r
          </div>\r
        </div>\r
\r
        <!-- At-Risk Users Table -->\r
        <div class="glass-card rounded-3xl border border-white/80 shadow-xs overflow-hidden">\r
          <div class="overflow-x-auto">\r
            <table class="w-full text-left border-collapse min-w-[850px]">\r
              <thead>\r
                <tr class="border-b border-purple-100/80 bg-purple-50/50 dark:bg-slate-800/60 text-[11px] font-extrabold uppercase tracking-wider text-[#6b5d82] dark:text-purple-200">\r
                  <th class="py-3.5 px-4 sm:px-6">User Name</th>\r
                  <th class="py-3.5 px-4">Email</th>\r
                  <th class="py-3.5 px-3">Status</th>\r
                  <th class="py-3.5 px-3 text-center">Total Pending</th>\r
                  <th class="py-3.5 px-3 text-center">7+ Days Pending</th>\r
                  <th class="py-3.5 px-4">Oldest Task</th>\r
                  <th class="py-3.5 px-3">AI Risk</th>\r
                  <th class="py-3.5 px-4">AI Recommendation</th>\r
                  <th class="py-3.5 px-4 sm:px-6 text-right">Actions</th>\r
                </tr>\r
              </thead>\r
              <tbody class="divide-y divide-purple-100/60 dark:divide-slate-800/80">\r
                @for (user of filteredAtRiskUsers(); track user.id) {\r
                  <tr class="hover:bg-purple-50/30 dark:hover:bg-slate-800/40 transition-colors">\r
                    <!-- User Name -->\r
                    <td class="py-4 px-4 sm:px-6">\r
                      <div class="flex items-center gap-3">\r
                        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-xs shadow-xs">\r
                          {{ user.name.charAt(0).toUpperCase() }}\r
                        </div>\r
                        <span class="font-bold text-[#332747] dark:text-purple-100 text-sm">\r
                          {{ user.name }}\r
                        </span>\r
                      </div>\r
                    </td>\r
\r
                    <!-- Email -->\r
                    <td class="py-4 px-4 text-xs text-[#6b5d82] dark:text-purple-200/80">\r
                      {{ user.email }}\r
                    </td>\r
\r
                    <!-- Account Status -->\r
                    <td class="py-4 px-3">\r
                      <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">\r
                        {{ user.status }}\r
                      </span>\r
                    </td>\r
\r
                    <!-- Total Pending Tasks -->\r
                    <td class="py-4 px-3 text-center">\r
                      <span class="inline-flex items-center justify-center min-w-6 h-6 px-2 text-xs font-extrabold rounded-lg bg-purple-100 text-[#7054C8] dark:bg-purple-950/40 dark:text-purple-300">\r
                        {{ user.totalPending }}\r
                      </span>\r
                    </td>\r
\r
                    <!-- Pending 7+ Days -->\r
                    <td class="py-4 px-3 text-center">\r
                      <span class="inline-flex items-center justify-center min-w-6 h-6 px-2 text-xs font-extrabold rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">\r
                        {{ user.pending7Days }}\r
                      </span>\r
                    </td>\r
\r
                    <!-- Oldest Pending Task -->\r
                    <td class="py-4 px-4 text-xs">\r
                      <span class="font-bold text-[#332747] dark:text-purple-100 block">\r
                        {{ user.oldestPendingDays }} days ago\r
                      </span>\r
                      @if (user.oldestPendingDate) {\r
                        <span class="text-[10px] text-[#6b5d82] dark:text-purple-300">\r
                          {{ user.oldestPendingDate | date:'mediumDate' }}\r
                        </span>\r
                      }\r
                    </td>\r
\r
                    <!-- AI Risk Level -->\r
                    <td class="py-4 px-3">\r
                      <span\r
                        class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5"\r
                        [ngClass]="getRiskBadgeClass(user.riskLevel)"\r
                      >\r
                        <i\r
                          class="pi"\r
                          [ngClass]="{\r
                            'pi-exclamation-triangle': user.riskLevel === 'High',\r
                            'pi-exclamation-circle': user.riskLevel === 'Medium',\r
                            'pi-check-circle': user.riskLevel === 'Low'\r
                          }"\r
                        ></i>\r
                        <span>{{ user.riskLevel }}</span>\r
                      </span>\r
                    </td>\r
\r
                    <!-- AI Recommendation (Clickable to open full recommendation) -->\r
                    <td class="py-4 px-4 text-xs max-w-xs">\r
                      <div\r
                        (click)="openRecommendationModal(user)"\r
                        class="p-2.5 rounded-xl transition-all cursor-pointer group hover:bg-purple-100/70 dark:hover:bg-purple-900/40 border border-transparent hover:border-purple-200 dark:hover:border-purple-800"\r
                        title="Click to view full recommendation and risk analysis"\r
                      >\r
                        <div class="flex items-center justify-between gap-1.5 mb-1">\r
                          <span\r
                            class="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border"\r
                            [ngClass]="getActionBadgeClass(user.suggestedAction)"\r
                          >\r
                            {{ user.suggestedAction }}\r
                          </span>\r
                          <span class="text-[10px] text-[#7054C8] dark:text-purple-300 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">\r
                            <span>Details</span>\r
                            <i class="pi pi-external-link text-[9px]"></i>\r
                          </span>\r
                        </div>\r
                        <p class="text-[#332747] dark:text-purple-200/90 text-[11px] leading-snug line-clamp-2 group-hover:text-[#7054C8] dark:group-hover:text-purple-200 transition-colors">\r
                          {{ user.recommendation }}\r
                        </p>\r
                      </div>\r
                    </td>\r
\r
                    <!-- Actions -->\r
                    <td class="py-4 px-4 sm:px-6 text-right">\r
                      <div class="flex items-center justify-end gap-1.5 flex-wrap">\r
                        <!-- Analyze with Active AI Engine (Gemini or Grok) -->\r
                        <button\r
                          type="button"\r
                          (click)="analyzeWithSelectedAi(user)"\r
                          [disabled]="getAuditState(user.id) === 'loading'"\r
                          [title]="getAuditButtonTitle(user)"\r
                          class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"\r
                          [ngClass]="getAuditButtonClass(user)"\r
                        >\r
                          <i\r
                            class="pi text-xs"\r
                            [ngClass]="getAuditIconClass(user)"\r
                          ></i>\r
                          <span>{{ getAuditButtonLabel(user) }}</span>\r
                        </button>\r
\r
                        <!-- Compare Both AI Models -->\r
                        <button\r
                          type="button"\r
                          (click)="compareBothModels(user)"\r
                          [disabled]="isComparingBoth()[user.id]"\r
                          title="Compare Gemini vs Grok Side-by-Side"\r
                          class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/40 dark:hover:bg-purple-900/60 text-[#7054C8] dark:text-purple-200 transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1"\r
                        >\r
                          <i class="pi" [ngClass]="isComparingBoth()[user.id] ? 'pi-spin pi-spinner' : 'pi-sliders-h'"></i>\r
                          <span class="hidden sm:inline">Compare</span>\r
                        </button>\r
\r
                        <!-- View Tasks (Eye Icon: shows only user tasks as previous) -->\r
                        <button\r
                          type="button"\r
                          (click)="viewAtRiskUserDetails(user)"\r
                          title="View user tasks only"\r
                          class="p-2 rounded-xl text-xs font-bold text-[#6b5d82] hover:bg-purple-100 dark:text-purple-300 dark:hover:bg-purple-950/60 transition-colors cursor-pointer"\r
                        >\r
                          <i class="pi pi-eye"></i>\r
                        </button>\r
\r
                        <!-- In-App Reminder (Bell Icon: sends persistent notification to user dashboard) -->\r
                        <button\r
                          type="button"\r
                          (click)="sendInAppReminder(user)"\r
                          [title]="inAppRemindersSent()[user.id] ? 'Reminder already sent to ' + user.name + '\\'s dashboard' : 'Send reminder notification to ' + user.name + '\\'s dashboard'"\r
                          class="p-2 rounded-xl text-xs font-bold transition-all cursor-pointer"\r
                          [ngClass]="inAppRemindersSent()[user.id]\r
                            ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40'\r
                            : 'text-violet-600 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-950/60'"\r
                        >\r
                          <i class="pi text-xs" [ngClass]="inAppRemindersSent()[user.id] ? 'pi-check' : 'pi-bell'"></i>\r
                        </button>\r
\r
                        <!-- Deactivate User (Manual Approval Required) -->\r
                        <button\r
                          type="button"\r
                          (click)="openDeactivateDialog(user)"\r
                          title="Deactivate user account (requires confirmation)"\r
                          class="p-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"\r
                        >\r
                          <i class="pi pi-ban"></i>\r
                        </button>\r
                      </div>\r
                    </td>\r
                  </tr>\r
                } @empty {\r
                  <tr>\r
                    <td colspan="9" class="py-12 text-center text-[#6b5d82] dark:text-purple-200/70 text-sm">\r
                      <div class="max-w-xs mx-auto text-center space-y-2">\r
                        <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300 flex items-center justify-center mx-auto">\r
                          <i class="pi pi-check text-xl"></i>\r
                        </div>\r
                        <p class="font-bold text-[#332747] dark:text-purple-100">No At-Risk Users Found</p>\r
                        <p class="text-xs">\r
                          Either all users have under 5 pending tasks, or their items are recent. The task backlog is currently healthy!\r
                        </p>\r
                      </div>\r
                    </td>\r
                  </tr>\r
                }\r
              </tbody>\r
            </table>\r
          </div>\r
        </div>\r
      </section>\r
    }\r
\r
  </main>\r
</div>\r
\r
<!-- USER DETAILS MODAL DIALOG -->\r
<p-dialog\r
  header="User Profile Details"\r
  [(visible)]="isUserDetailVisible"\r
  [modal]="true"\r
  [style]="{ width: '90vw', maxWidth: '480px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (selectedUser(); as user) {\r
    <div class="space-y-4 pt-2">\r
      <div class="flex items-center gap-3.5 p-4 rounded-2xl bg-purple-50/60 border border-purple-100">\r
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-lg shadow-xs">\r
          {{ user.name.charAt(0).toUpperCase() }}\r
        </div>\r
        <div>\r
          <h4 class="font-extrabold text-[#332747] text-base">{{ user.name }}</h4>\r
          <p class="text-xs text-[#6b5d82]">{{ user.email }}</p>\r
        </div>\r
      </div>\r
\r
      <div class="grid grid-cols-2 gap-3 text-xs">\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">User Role</span>\r
          <span class="font-bold text-[#332747]">{{ user.role }}</span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Account Status</span>\r
          <span\r
            class="font-bold"\r
            [ngClass]="user.status === 'ACTIVE' ? 'text-emerald-600' : 'text-rose-600'"\r
          >\r
            {{ user.status }}\r
          </span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100 col-span-2">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Account ID</span>\r
          <span class="font-mono text-[11px] text-[#332747]">{{ user.id }}</span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100 col-span-2">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Registration Timestamp</span>\r
          <span class="text-[#332747] font-medium">{{ user.createdAt }}</span>\r
        </div>\r
      </div>\r
\r
      <div class="pt-3 border-t border-purple-100 flex justify-end">\r
        <button\r
          type="button"\r
          (click)="isUserDetailVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors"\r
        >\r
          Close\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- TASK DETAILS MODAL DIALOG -->\r
<p-dialog\r
  header="Platform Task Details"\r
  [(visible)]="isTaskDetailVisible"\r
  [modal]="true"\r
  [style]="{ width: '90vw', maxWidth: '500px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (selectedTask(); as task) {\r
    <div class="space-y-4 pt-2">\r
      <div>\r
        <span\r
          class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md inline-block mb-2"\r
          [ngClass]="{\r
            'bg-rose-100 text-rose-700': task.priority === 'High',\r
            'bg-amber-100 text-amber-800': task.priority === 'Medium',\r
            'bg-emerald-100 text-emerald-800': task.priority === 'Low'\r
          }"\r
        >\r
          {{ task.priority }} Priority\r
        </span>\r
        <h4 class="font-extrabold text-[#332747] text-lg leading-tight">{{ task.title }}</h4>\r
      </div>\r
\r
      <div class="p-3.5 rounded-xl bg-white border border-purple-100 text-xs text-[#332747] leading-relaxed">\r
        <span class="text-[10px] uppercase font-bold text-[#6b5d82] block mb-1">Description</span>\r
        {{ task.description }}\r
      </div>\r
\r
      <div class="grid grid-cols-2 gap-3 text-xs">\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Creator</span>\r
          <span class="font-bold text-[#332747]">{{ task.userName || 'User' }}</span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Status</span>\r
          <span\r
            class="font-bold"\r
            [ngClass]="task.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'"\r
          >\r
            {{ task.status }}\r
          </span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Due Date & Time</span>\r
          <span class="font-medium text-[#332747]">\r
            {{ task.dueDate }}\r
            @if (task.dueTime) {\r
              <span class="text-[#7054C8] font-bold block text-[11px]">at {{ task.dueTime }}</span>\r
            }\r
          </span>\r
        </div>\r
        <div class="p-3 rounded-xl bg-white border border-purple-100">\r
          <span class="text-[#6b5d82] block mb-1 font-semibold uppercase tracking-wider text-[10px]">Task ID</span>\r
          <span class="font-mono text-[11px] text-[#332747]">{{ task.id }}</span>\r
        </div>\r
      </div>\r
\r
      <div class="pt-3 border-t border-purple-100 flex items-center justify-between">\r
        <button\r
          type="button"\r
          (click)="compareIndividualTask(task); isTaskDetailVisible.set(false)"\r
          class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#7054C8] bg-purple-100 hover:bg-purple-200 transition-colors flex items-center gap-1.5 cursor-pointer"\r
        >\r
          <i class="pi pi-sparkles"></i>\r
          <span>Compare Gemini vs Grok for Task</span>\r
        </button>\r
\r
        <button\r
          type="button"\r
          (click)="isTaskDetailVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors"\r
        >\r
          Close\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- ADVANCED AI COMPARISON SYSTEM: GEMINI VS GROK (Sections 5-15) -->\r
<p-dialog\r
  header="AI Model Evaluation & Comparison: Gemini vs Grok"\r
  [(visible)]="isAiCompareVisible"\r
  [modal]="true"\r
  [style]="{ width: '95vw', maxWidth: '1100px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (activeComparison(); as comp) {\r
    <div class="space-y-6 pt-2 pb-4">\r
      <!-- Target Context & Header Bar -->\r
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50 to-indigo-50 dark:from-slate-800 dark:via-purple-950/40 dark:to-indigo-950/40 border border-purple-100 dark:border-purple-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">\r
        <div>\r
          <div class="flex items-center gap-2 mb-1">\r
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#7054C8]/10 text-[#7054C8] dark:bg-purple-950 dark:text-purple-300">\r
              {{ comp.targetType === 'task' ? 'Task Evaluation Benchmark' : 'User Backlog Evaluation Benchmark' }}\r
            </span>\r
            <span class="text-[10px] text-[#6b5d82] dark:text-purple-300 font-medium">\r
              ID: {{ comp.id }}\r
            </span>\r
          </div>\r
          <h3 class="text-lg font-extrabold text-[#332747] dark:text-purple-100 flex items-center gap-2">\r
            {{ comp.userStats?.name || comp.targetTitle }}\r
            @if (comp.userStats?.email) {\r
              <span class="text-xs font-normal text-[#6b5d82] dark:text-purple-300">({{ comp.userStats?.email }})</span>\r
            }\r
          </h3>\r
        </div>\r
\r
        <div class="flex items-center flex-wrap gap-2">\r
          @if (comp.userStats) {\r
            <span class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 text-[#332747] dark:text-purple-200 border border-purple-100 dark:border-purple-800 shadow-xs">\r
              {{ comp.userStats.totalPending }} Pending Tasks\r
            </span>\r
            <span class="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 shadow-xs">\r
              {{ comp.userStats.pending7Days }} Dormant (7+ days)\r
            </span>\r
            @if (comp.userStats.overdueTasks > 0) {\r
              <span class="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 shadow-xs">\r
                {{ comp.userStats.overdueTasks }} Overdue\r
              </span>\r
            }\r
          }\r
          <button\r
            type="button"\r
            (click)="openHistoryModal()"\r
            class="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-100/80 text-[#7054C8] hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-300 flex items-center gap-1.5 cursor-pointer transition-colors"\r
          >\r
            <i class="pi pi-history"></i>\r
            <span>History ({{ aiMonitorService.comparisonHistory().length }})</span>\r
          </button>\r
        </div>\r
      </div>\r
\r
      <!-- Section 8: Winner Selection & Final Verdict Banner -->\r
      <div\r
        class="p-5 rounded-2xl border-2 shadow-xs"\r
        [ngClass]="{\r
          'bg-gradient-to-r from-purple-50 to-purple-100/50 border-purple-300 dark:from-purple-950/40 dark:to-slate-900 dark:border-purple-800': comp.verdict.winner === 'Gemini',\r
          'bg-gradient-to-r from-indigo-50 to-indigo-100/50 border-indigo-300 dark:from-indigo-950/40 dark:to-slate-900 dark:border-indigo-800': comp.verdict.winner === 'Grok',\r
          'bg-gradient-to-r from-amber-50 to-purple-50/50 border-amber-300 dark:from-amber-950/30 dark:to-slate-900 dark:border-amber-800': comp.verdict.winner === 'Tie',\r
          'bg-gray-50 border-gray-300 dark:bg-slate-800 dark:border-slate-700': comp.verdict.winner === 'Neither'\r
        }"\r
      >\r
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-black/5 dark:border-white/10">\r
          <div class="flex items-center gap-3">\r
            <div\r
              class="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-xs"\r
              [ngClass]="{\r
                'bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5]': comp.verdict.winner === 'Gemini',\r
                'bg-gradient-to-tr from-indigo-600 to-slate-800': comp.verdict.winner === 'Grok',\r
                'bg-gradient-to-tr from-amber-500 to-purple-600': comp.verdict.winner === 'Tie',\r
                'bg-gray-600': comp.verdict.winner === 'Neither'\r
              }"\r
            >\r
              @if (comp.verdict.winner === 'Gemini' || comp.verdict.winner === 'Grok') {\r
                <i class="pi pi-trophy"></i>\r
              } @else if (comp.verdict.winner === 'Tie') {\r
                <i class="pi pi-arrows-h"></i>\r
              } @else {\r
                <i class="pi pi-info"></i>\r
              }\r
            </div>\r
            <div>\r
              <span class="text-[10px] font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-300 block">\r
                Final Evaluation Verdict\r
              </span>\r
              <h4 class="text-base sm:text-lg font-extrabold text-[#332747] dark:text-purple-100">\r
                {{ comp.verdict.title }}\r
              </h4>\r
            </div>\r
          </div>\r
\r
          <div class="flex items-center gap-2">\r
            <span\r
              class="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider"\r
              [ngClass]="{\r
                'bg-[#7054C8] text-white': comp.verdict.winner === 'Gemini',\r
                'bg-indigo-600 text-white': comp.verdict.winner === 'Grok',\r
                'bg-amber-500 text-white': comp.verdict.winner === 'Tie',\r
                'bg-gray-600 text-white': comp.verdict.winner === 'Neither'\r
              }"\r
            >\r
              Winner: {{ comp.verdict.winner }}\r
            </span>\r
          </div>\r
        </div>\r
\r
        <p class="text-xs sm:text-sm text-[#332747] dark:text-purple-200 mt-3 leading-relaxed">\r
          {{ comp.verdict.summary }}\r
        </p>\r
\r
        <!-- Why Winner Won & Where Other Performed Better Grid -->\r
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-3 border-t border-black/5 dark:border-white/10">\r
          <div class="p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-purple-100 dark:border-purple-900/40">\r
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#7054C8] dark:text-purple-300 flex items-center gap-1.5 mb-2">\r
              <i class="pi pi-check-circle text-emerald-600"></i>\r
              Why {{ comp.verdict.winner === 'Tie' ? 'Models Tied' : comp.verdict.winner + ' Won' }}:\r
            </span>\r
            <ul class="space-y-1 text-xs text-[#332747] dark:text-purple-200 pl-4 list-disc">\r
              @for (reason of comp.verdict.whyWinnerWon; track reason) {\r
                <li>{{ reason }}</li>\r
              }\r
            </ul>\r
          </div>\r
\r
          <div class="p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-purple-100 dark:border-purple-900/40">\r
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 mb-2">\r
              <i class="pi pi-compass text-indigo-600"></i>\r
              Where {{ comp.verdict.winner === 'Gemini' ? 'Grok' : (comp.verdict.winner === 'Grok' ? 'Gemini' : 'Alternative Model') }} Performed Better:\r
            </span>\r
            <ul class="space-y-1 text-xs text-[#332747] dark:text-purple-200 pl-4 list-disc">\r
              @for (point of comp.verdict.whereOtherPerformedBetter; track point) {\r
                <li>{{ point }}</li>\r
              }\r
            </ul>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Section 7: Overall Performance Scores & Calculation Breakdown -->\r
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">\r
        <!-- Gemini Overall Score Card -->\r
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-purple-200 dark:border-purple-800 shadow-xs flex items-center justify-between">\r
          <div>\r
            <div class="flex items-center gap-2">\r
              <span class="text-xs font-bold uppercase tracking-wider text-[#7054C8] dark:text-purple-300">\r
                Google Gemini 1.5 Flash\r
              </span>\r
              @if (comp.verdict.winner === 'Gemini') {\r
                <span class="px-2 py-0.5 rounded-full bg-purple-100 text-[#7054C8] text-[10px] font-extrabold">Winner</span>\r
              }\r
            </div>\r
            <div class="flex items-baseline gap-1.5 mt-1">\r
              <span class="text-3xl sm:text-4xl font-black text-[#7054C8] dark:text-purple-200">\r
                {{ comp.gemini.evaluation?.overallScore ?? '8.8' }}\r
              </span>\r
              <span class="text-sm font-bold text-[#6b5d82] dark:text-purple-400">/ 10</span>\r
            </div>\r
            <span class="text-[11px] text-[#6b5d82] dark:text-purple-300 block mt-1">\r
              Weighted Rubric Performance\r
            </span>\r
          </div>\r
          <div class="text-right">\r
            <span class="text-xs font-bold px-3 py-1.5 rounded-xl bg-purple-50 text-[#7054C8] dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 inline-block">\r
              \u23F1 {{ comp.gemini.responseTimeMs }} ms\r
            </span>\r
            <span class="text-[10px] text-[#6b5d82] dark:text-purple-400 block mt-1">Response Latency</span>\r
          </div>\r
        </div>\r
\r
        <!-- Grok Overall Score Card -->\r
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-800 shadow-xs flex items-center justify-between">\r
          <div>\r
            <div class="flex items-center gap-2">\r
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">\r
                xAI Grok-beta\r
              </span>\r
              @if (comp.verdict.winner === 'Grok') {\r
                <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-extrabold">Winner</span>\r
              }\r
            </div>\r
            <div class="flex items-baseline gap-1.5 mt-1">\r
              <span class="text-3xl sm:text-4xl font-black text-indigo-700 dark:text-indigo-300">\r
                {{ comp.grok.evaluation?.overallScore ?? '8.5' }}\r
              </span>\r
              <span class="text-sm font-bold text-[#6b5d82] dark:text-purple-400">/ 10</span>\r
            </div>\r
            <span class="text-[11px] text-[#6b5d82] dark:text-purple-300 block mt-1">\r
              Weighted Rubric Performance\r
            </span>\r
          </div>\r
          <div class="text-right">\r
            <span class="text-xs font-bold px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 inline-block">\r
              \u23F1 {{ comp.grok.responseTimeMs }} ms\r
            </span>\r
            <span class="text-[10px] text-[#6b5d82] dark:text-purple-400 block mt-1">Response Latency</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Latency & Formula Callout -->\r
      <div class="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-purple-50/70 dark:bg-slate-800/80 border border-purple-100 dark:border-purple-900/40 text-xs gap-2">\r
        <div class="flex items-center gap-2">\r
          <i class="pi pi-bolt text-amber-500"></i>\r
          <span>\r
            <strong>Speed Winner:</strong>\r
            <span class="text-[#7054C8] dark:text-purple-200 font-bold ml-1">{{ comp.fasterModel }}</span>\r
            (faster by {{ comp.latencyDifferenceMs }}ms)\r
          </span>\r
        </div>\r
        <div class="text-[11px] text-[#6b5d82] dark:text-purple-300">\r
          Formula: (Quality\xD725%) + (Actionability\xD720%) + (Relevance\xD720%) + (Completeness\xD715%) + (Personalization\xD710%) + (Feasibility\xD710%)\r
        </div>\r
      </div>\r
\r
      <!-- Section 6: Comparison Scorecard Table -->\r
      @if (comp.gemini.evaluation && comp.grok.evaluation) {\r
        <div class="rounded-2xl border border-purple-200 dark:border-slate-800 overflow-hidden shadow-xs bg-white dark:bg-slate-900">\r
          <div class="p-3.5 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/90 border-b border-purple-100 dark:border-slate-800 flex items-center justify-between">\r
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-[#332747] dark:text-purple-200 flex items-center gap-2">\r
              <i class="pi pi-table text-[#7054C8]"></i>\r
              Multi-Criteria Scorecard\r
            </h4>\r
            <span class="text-[11px] text-[#6b5d82] dark:text-purple-300">\r
              Scored independently on 0\u201310 scale\r
            </span>\r
          </div>\r
\r
          <div class="overflow-x-auto">\r
            <table class="w-full text-left border-collapse text-xs">\r
              <thead class="bg-purple-50/40 dark:bg-slate-800/40 text-[10px] font-extrabold uppercase text-[#6b5d82] dark:text-purple-300 border-b border-purple-100 dark:border-slate-800">\r
                <tr>\r
                  <th class="py-3 px-4">Evaluation Metric</th>\r
                  <th class="py-3 px-3 text-center">Weight</th>\r
                  <th class="py-3 px-4 text-center">Google Gemini</th>\r
                  <th class="py-3 px-4 text-center">xAI Grok</th>\r
                  <th class="py-3 px-4 text-center">Category Winner</th>\r
                </tr>\r
              </thead>\r
              <tbody class="divide-y divide-purple-100/60 dark:divide-slate-800/60 font-medium">\r
                <!-- Response Quality -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Response Quality\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Clarity, grammar, depth, coherence</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">25%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.responseQuality > comp.grok.evaluation.scores.responseQuality }">\r
                    {{ comp.gemini.evaluation.scores.responseQuality }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.responseQuality > comp.gemini.evaluation.scores.responseQuality }">\r
                    {{ comp.grok.evaluation.scores.responseQuality }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.responseQuality > comp.grok.evaluation.scores.responseQuality) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.responseQuality > comp.gemini.evaluation.scores.responseQuality) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
\r
                <!-- Actionability -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Actionability\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Concrete steps for admin and user</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">20%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.actionability > comp.grok.evaluation.scores.actionability }">\r
                    {{ comp.gemini.evaluation.scores.actionability }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.actionability > comp.gemini.evaluation.scores.actionability }">\r
                    {{ comp.grok.evaluation.scores.actionability }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.actionability > comp.grok.evaluation.scores.actionability) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.actionability > comp.gemini.evaluation.scores.actionability) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
\r
                <!-- Task Relevance -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Task Relevance\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Accurate alignment with actual backlog data</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">20%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.taskRelevance > comp.grok.evaluation.scores.taskRelevance }">\r
                    {{ comp.gemini.evaluation.scores.taskRelevance }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.taskRelevance > comp.gemini.evaluation.scores.taskRelevance }">\r
                    {{ comp.grok.evaluation.scores.taskRelevance }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.taskRelevance > comp.grok.evaluation.scores.taskRelevance) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.taskRelevance > comp.gemini.evaluation.scores.taskRelevance) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
\r
                <!-- Completeness -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Completeness\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Coverage of overdue, dormant and risk context</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">15%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.completeness > comp.grok.evaluation.scores.completeness }">\r
                    {{ comp.gemini.evaluation.scores.completeness }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.completeness > comp.gemini.evaluation.scores.completeness }">\r
                    {{ comp.grok.evaluation.scores.completeness }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.completeness > comp.grok.evaluation.scores.completeness) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.completeness > comp.gemini.evaluation.scores.completeness) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
\r
                <!-- Personalization -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Personalization\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Contextual tone adapted to this individual user</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">10%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.personalization > comp.grok.evaluation.scores.personalization }">\r
                    {{ comp.gemini.evaluation.scores.personalization }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.personalization > comp.gemini.evaluation.scores.personalization }">\r
                    {{ comp.grok.evaluation.scores.personalization }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.personalization > comp.grok.evaluation.scores.personalization) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.personalization > comp.gemini.evaluation.scores.personalization) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
\r
                <!-- Feasibility -->\r
                <tr class="hover:bg-purple-50/30">\r
                  <td class="py-2.5 px-4 font-bold text-[#332747] dark:text-purple-100">\r
                    Feasibility\r
                    <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-300">Practicality without user burnout or confusion</span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">10%</td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.gemini.evaluation.scores.feasibility > comp.grok.evaluation.scores.feasibility }">\r
                    {{ comp.gemini.evaluation.scores.feasibility }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center font-extrabold text-sm" [ngClass]="{ 'text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20': comp.grok.evaluation.scores.feasibility > comp.gemini.evaluation.scores.feasibility }">\r
                    {{ comp.grok.evaluation.scores.feasibility }}/10\r
                  </td>\r
                  <td class="py-2.5 px-4 text-center">\r
                    @if (comp.gemini.evaluation.scores.feasibility > comp.grok.evaluation.scores.feasibility) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-[#7054C8]">Gemini</span>\r
                    } @else if (comp.grok.evaluation.scores.feasibility > comp.gemini.evaluation.scores.feasibility) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700">Grok</span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gray-100 text-gray-700">Tie</span>\r
                    }\r
                  </td>\r
                </tr>\r
              </tbody>\r
            </table>\r
          </div>\r
        </div>\r
      }\r
\r
      <!-- Section 11: Visual Score Comparison Chart -->\r
      @if (comparisonChartData()) {\r
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 shadow-xs">\r
          <div class="flex items-center justify-between mb-3">\r
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-[#332747] dark:text-purple-200 flex items-center gap-2">\r
              <i class="pi pi-chart-bar text-[#7054C8]"></i>\r
              Visual Dimension Comparison (0\u201310 Scale)\r
            </h4>\r
            <span class="text-[11px] text-[#6b5d82] dark:text-purple-300">\r
              Hover bars to inspect exact rubric ratings\r
            </span>\r
          </div>\r
          <div class="h-64 sm:h-72 w-full">\r
            <p-chart type="bar" [data]="comparisonChartData()" [options]="comparisonChartOptions" class="h-full w-full block"></p-chart>\r
          </div>\r
        </div>\r
      }\r
\r
      <!-- Section 9: Side-by-Side Model Analysis, Generated Plan & Strengths/Weaknesses -->\r
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">\r
        <!-- Gemini 1.5 Flash Detailed Card -->\r
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-purple-200 dark:border-purple-800 shadow-xs flex flex-col justify-between">\r
          <div>\r
            <!-- Header with Regenerate & Copy -->\r
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-purple-100 dark:border-slate-800">\r
              <div class="flex items-center gap-2">\r
                <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-xs shadow-xs">\r
                  <i class="pi pi-sparkles"></i>\r
                </div>\r
                <div>\r
                  <h4 class="font-extrabold text-[#332747] dark:text-purple-100 text-sm">Google Gemini 1.5 Flash</h4>\r
                  <span class="text-[10px] text-[#6b5d82] dark:text-purple-300 block">gemini-1.5-flash \u2022 {{ comp.gemini.responseTimeMs }}ms</span>\r
                </div>\r
              </div>\r
              <div class="flex items-center gap-1.5">\r
                <button\r
                  type="button"\r
                  (click)="regenerateComparisonModel('gemini')"\r
                  [disabled]="isRegeneratingModel() === 'gemini'"\r
                  class="p-2 rounded-xl text-xs font-bold text-[#7054C8] hover:bg-purple-100 transition-colors cursor-pointer disabled:opacity-50"\r
                  title="Regenerate Gemini Response Only"\r
                >\r
                  <i class="pi pi-sync" [ngClass]="{ 'animate-spin': isRegeneratingModel() === 'gemini' }"></i>\r
                </button>\r
                <button\r
                  type="button"\r
                  (click)="copyResponseToClipboard(comp.gemini.generatedPlan || comp.gemini.recommendation, 'Gemini')"\r
                  class="p-2 rounded-xl text-xs font-bold text-[#6b5d82] hover:bg-purple-100 transition-colors cursor-pointer"\r
                  title="Copy Gemini Plan to Clipboard"\r
                >\r
                  <i class="pi pi-copy"></i>\r
                </button>\r
              </div>\r
            </div>\r
\r
            <!-- Risk & Action Badges -->\r
            <div class="flex items-center gap-2 mb-3">\r
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border" [ngClass]="getRiskBadgeClass(comp.gemini.riskLevel)">\r
                Risk: {{ comp.gemini.riskLevel }}\r
              </span>\r
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border" [ngClass]="getActionBadgeClass(comp.gemini.suggestedAction)">\r
                Action: {{ comp.gemini.suggestedAction }}\r
              </span>\r
            </div>\r
\r
            <!-- Summary & Diagnosis -->\r
            <div class="mb-3">\r
              <span class="text-[10px] uppercase font-bold text-[#6b5d82] dark:text-purple-300 block mb-1">Diagnostic Summary</span>\r
              <p class="text-xs text-[#332747] dark:text-purple-100 leading-relaxed bg-purple-50/50 dark:bg-slate-800/40 p-3 rounded-xl border border-purple-100/60">\r
                {{ comp.gemini.summary }}\r
              </p>\r
            </div>\r
\r
            <!-- Generated Plan / Recommendation -->\r
            <div class="mb-3">\r
              <span class="text-[10px] uppercase font-bold text-[#7054C8] dark:text-purple-300 block mb-1">Generated Administrative Plan</span>\r
              <div class="text-xs text-[#332747] dark:text-purple-100 leading-relaxed bg-purple-50/80 dark:bg-purple-950/40 p-3 rounded-xl border border-purple-200/80 whitespace-pre-line font-mono text-[11px]">\r
                {{ comp.gemini.generatedPlan || comp.gemini.recommendation }}\r
              </div>\r
            </div>\r
\r
            <!-- Strengths & Weaknesses -->\r
            @if (comp.gemini.evaluation) {\r
              <div class="space-y-2 pt-2 border-t border-purple-100 dark:border-slate-800">\r
                <div>\r
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">\r
                    Gemini Strengths:\r
                  </span>\r
                  <ul class="text-[11px] text-[#332747] dark:text-purple-200 space-y-1 pl-4 list-disc">\r
                    @for (s of comp.gemini.evaluation.strengths; track s) {\r
                      <li>{{ s }}</li>\r
                    }\r
                  </ul>\r
                </div>\r
                <div>\r
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">\r
                    Gemini Weaknesses:\r
                  </span>\r
                  <ul class="text-[11px] text-[#6b5d82] dark:text-purple-300 space-y-1 pl-4 list-disc">\r
                    @for (w of comp.gemini.evaluation.weaknesses; track w) {\r
                      <li>{{ w }}</li>\r
                    }\r
                  </ul>\r
                </div>\r
              </div>\r
            }\r
          </div>\r
\r
          <div class="pt-4 mt-3 border-t border-purple-100 dark:border-slate-800">\r
            <button\r
              type="button"\r
              (click)="openApplyPlanModal('gemini')"\r
              class="w-full py-2 px-3 rounded-xl bg-purple-100 text-[#7054C8] hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-200 text-xs font-bold transition-colors cursor-pointer"\r
            >\r
              Use Gemini Plan\r
            </button>\r
          </div>\r
        </div>\r
\r
        <!-- xAI Grok Detailed Card -->\r
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-800 shadow-xs flex flex-col justify-between">\r
          <div>\r
            <!-- Header with Regenerate & Copy -->\r
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-indigo-100 dark:border-slate-800">\r
              <div class="flex items-center gap-2">\r
                <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-slate-800 text-white flex items-center justify-center font-bold text-xs shadow-xs">\r
                  <i class="pi pi-bolt"></i>\r
                </div>\r
                <div>\r
                  <h4 class="font-extrabold text-[#332747] dark:text-purple-100 text-sm">xAI Grok-beta</h4>\r
                  <span class="text-[10px] text-[#6b5d82] dark:text-purple-300 block">grok-beta \u2022 {{ comp.grok.responseTimeMs }}ms</span>\r
                </div>\r
              </div>\r
              <div class="flex items-center gap-1.5">\r
                <button\r
                  type="button"\r
                  (click)="regenerateComparisonModel('grok')"\r
                  [disabled]="isRegeneratingModel() === 'grok'"\r
                  class="p-2 rounded-xl text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-colors cursor-pointer disabled:opacity-50"\r
                  title="Regenerate Grok Response Only"\r
                >\r
                  <i class="pi pi-sync" [ngClass]="{ 'animate-spin': isRegeneratingModel() === 'grok' }"></i>\r
                </button>\r
                <button\r
                  type="button"\r
                  (click)="copyResponseToClipboard(comp.grok.generatedPlan || comp.grok.recommendation, 'Grok')"\r
                  class="p-2 rounded-xl text-xs font-bold text-[#6b5d82] hover:bg-indigo-100 transition-colors cursor-pointer"\r
                  title="Copy Grok Plan to Clipboard"\r
                >\r
                  <i class="pi pi-copy"></i>\r
                </button>\r
              </div>\r
            </div>\r
\r
            <!-- Risk & Action Badges -->\r
            <div class="flex items-center gap-2 mb-3">\r
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border" [ngClass]="getRiskBadgeClass(comp.grok.riskLevel)">\r
                Risk: {{ comp.grok.riskLevel }}\r
              </span>\r
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border" [ngClass]="getActionBadgeClass(comp.grok.suggestedAction)">\r
                Action: {{ comp.grok.suggestedAction }}\r
              </span>\r
            </div>\r
\r
            <!-- Summary & Diagnosis -->\r
            <div class="mb-3">\r
              <span class="text-[10px] uppercase font-bold text-[#6b5d82] dark:text-purple-300 block mb-1">Diagnostic Summary</span>\r
              <p class="text-xs text-[#332747] dark:text-purple-100 leading-relaxed bg-indigo-50/50 dark:bg-slate-800/40 p-3 rounded-xl border border-indigo-100/60">\r
                {{ comp.grok.summary }}\r
              </p>\r
            </div>\r
\r
            <!-- Generated Plan / Recommendation -->\r
            <div class="mb-3">\r
              <span class="text-[10px] uppercase font-bold text-indigo-700 dark:text-indigo-300 block mb-1">Generated Administrative Plan</span>\r
              <div class="text-xs text-[#332747] dark:text-purple-100 leading-relaxed bg-indigo-50/80 dark:bg-indigo-950/40 p-3 rounded-xl border border-indigo-200/80 whitespace-pre-line font-mono text-[11px]">\r
                {{ comp.grok.generatedPlan || comp.grok.recommendation }}\r
              </div>\r
            </div>\r
\r
            <!-- Strengths & Weaknesses -->\r
            @if (comp.grok.evaluation) {\r
              <div class="space-y-2 pt-2 border-t border-indigo-100 dark:border-slate-800">\r
                <div>\r
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">\r
                    Grok Strengths:\r
                  </span>\r
                  <ul class="text-[11px] text-[#332747] dark:text-purple-200 space-y-1 pl-4 list-disc">\r
                    @for (s of comp.grok.evaluation.strengths; track s) {\r
                      <li>{{ s }}</li>\r
                    }\r
                  </ul>\r
                </div>\r
                <div>\r
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">\r
                    Grok Weaknesses:\r
                  </span>\r
                  <ul class="text-[11px] text-[#6b5d82] dark:text-purple-300 space-y-1 pl-4 list-disc">\r
                    @for (w of comp.grok.evaluation.weaknesses; track w) {\r
                      <li>{{ w }}</li>\r
                    }\r
                  </ul>\r
                </div>\r
              </div>\r
            }\r
          </div>\r
\r
          <div class="pt-4 mt-3 border-t border-indigo-100 dark:border-slate-800">\r
            <button\r
              type="button"\r
              (click)="openApplyPlanModal('grok')"\r
              class="w-full py-2 px-3 rounded-xl bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 text-xs font-bold transition-colors cursor-pointer"\r
            >\r
              Use Grok Plan\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Section 10: AI Consensus & Decision Support -->\r
      <div class="p-5 rounded-2xl bg-gradient-to-r from-purple-50/80 via-pink-50/40 to-indigo-50/80 dark:from-slate-800 dark:to-purple-950/40 border border-purple-200 dark:border-purple-800">\r
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-[#332747] dark:text-purple-200 flex items-center gap-2 mb-3">\r
          <i class="pi pi-check-square text-[#7054C8]"></i>\r
          AI Consensus & Executive Decision Support\r
        </h4>\r
\r
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">\r
          <!-- Areas of Agreement -->\r
          <div class="p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-200 dark:border-emerald-900/40">\r
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 mb-2">\r
              <i class="pi pi-check text-emerald-600"></i>\r
              Areas of Agreement\r
            </span>\r
            <ul class="text-xs text-[#332747] dark:text-purple-200 space-y-1.5 pl-4 list-disc">\r
              @for (agree of comp.consensus.agreements; track agree) {\r
                <li>{{ agree }}</li>\r
              }\r
            </ul>\r
          </div>\r
\r
          <!-- Areas of Disagreement -->\r
          <div class="p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200 dark:border-amber-900/40">\r
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5 mb-2">\r
              <i class="pi pi-exclamation-triangle text-amber-600"></i>\r
              Areas of Disagreement & Divergence\r
            </span>\r
            <ul class="text-xs text-[#332747] dark:text-purple-200 space-y-1.5 pl-4 list-disc">\r
              @for (disagree of comp.consensus.disagreements; track disagree) {\r
                <li>{{ disagree }}</li>\r
              }\r
            </ul>\r
          </div>\r
        </div>\r
\r
        <!-- Recommended Decision -->\r
        <div class="mt-4 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800">\r
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#7054C8] dark:text-purple-300 block mb-1">\r
            Recommended Administrative Decision\r
          </span>\r
          <p class="text-xs font-semibold text-[#332747] dark:text-purple-100 leading-relaxed">\r
            \u{1F3AF} {{ comp.consensus.recommendedDecision }}\r
          </p>\r
        </div>\r
      </div>\r
\r
      <!-- Section 12 & 14: Action Controls & Footer Toolbar -->\r
      <div class="pt-4 border-t border-purple-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">\r
        <div class="flex items-center flex-wrap gap-2">\r
          @if (selectedAtRiskUser(); as user) {\r
            <button\r
              type="button"\r
              (click)="compareBothModels(user)"\r
              [disabled]="isComparingBoth()[user.id]"\r
              class="px-4 py-2 rounded-xl text-xs font-bold text-[#7054C8] bg-purple-100 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"\r
            >\r
              <i class="pi pi-sync" [ngClass]="{ 'animate-spin': isComparingBoth()[user.id] }"></i>\r
              <span>Compare Again</span>\r
            </button>\r
          }\r
\r
          <button\r
            type="button"\r
            (click)="saveCurrentComparison()"\r
            class="px-4 py-2 rounded-xl text-xs font-bold text-[#332747] dark:text-purple-200 bg-white dark:bg-slate-800 border border-purple-200 dark:border-slate-700 hover:bg-purple-50 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"\r
          >\r
            <i class="pi pi-save text-[#7054C8]"></i>\r
            <span>Save Comparison</span>\r
          </button>\r
\r
          <button\r
            type="button"\r
            (click)="openApplyPlanModal('best')"\r
            class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#7054C8] to-[#A5A0F5] hover:opacity-95 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-xs"\r
          >\r
            <i class="pi pi-check"></i>\r
            <span>Use Best Recommendation</span>\r
          </button>\r
        </div>\r
\r
        <div class="flex items-center gap-2">\r
          <button\r
            type="button"\r
            (click)="isAiCompareVisible.set(false)"\r
            class="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors cursor-pointer"\r
          >\r
            Done\r
          </button>\r
        </div>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- AT-RISK USER RECOMMENDATION & TASK BACKLOG DETAILS MODAL (Sections 1, 2 & 3) -->\r
<p-dialog\r
  header="AI Recommendation & User Activity Monitor"\r
  [(visible)]="isAiDetailsVisible"\r
  [modal]="true"\r
  [style]="{ width: '92vw', maxWidth: '850px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (selectedAtRiskUser(); as user) {\r
    <div class="space-y-4 pt-2 pb-2">\r
      <!-- User Profile & Status Header Bar -->\r
      <div class="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50/40 to-indigo-50/60 dark:from-slate-800 dark:via-purple-950/40 dark:to-indigo-950/40 border border-purple-100 dark:border-purple-900/50 flex-wrap gap-3">\r
        <div class="flex items-center gap-3">\r
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-lg shadow-xs">\r
            {{ user.name.charAt(0).toUpperCase() }}\r
          </div>\r
          <div>\r
            <h4 class="font-extrabold text-[#332747] dark:text-purple-100 text-base leading-tight">{{ user.name }}</h4>\r
            <span class="text-xs text-[#6b5d82] dark:text-purple-300">{{ user.email }}</span>\r
          </div>\r
        </div>\r
\r
        <div class="flex items-center gap-2 flex-wrap">\r
          <!-- AI Engine Used Badge -->\r
          <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 text-[#7054C8] dark:bg-purple-950 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800 flex items-center gap-1 shadow-2xs">\r
            <i class="pi pi-sparkles text-[9px]"></i>\r
            <span>{{ user.aiModelUsed ? (user.aiModelUsed === 'Gemini' ? 'Google Gemini' : 'xAI Grok') : (selectedAiProvider() === 'gemini' ? 'Google Gemini' : 'xAI Grok') }}</span>\r
          </span>\r
\r
          <!-- Risk Level Badge -->\r
          <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border inline-flex items-center gap-1 shadow-2xs" [ngClass]="getRiskBadgeClass(user.riskLevel)">\r
            <i\r
              class="pi text-[9px]"\r
              [ngClass]="{\r
                'pi-exclamation-triangle': user.riskLevel === 'High',\r
                'pi-exclamation-circle': user.riskLevel === 'Medium',\r
                'pi-check-circle': user.riskLevel === 'Low'\r
              }"\r
            ></i>\r
            <span>{{ user.riskLevel }} Risk</span>\r
          </span>\r
\r
          <!-- Suggested Action Badge -->\r
          <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-2xs" [ngClass]="getActionBadgeClass(user.suggestedAction)">\r
            {{ user.suggestedAction }}\r
          </span>\r
        </div>\r
      </div>\r
\r
      <!-- Key Metric Summary Tiles -->\r
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">\r
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-2xs">\r
          <span class="text-[10px] font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-400 block">Total Pending</span>\r
          <p class="text-xl font-extrabold text-[#7054C8] dark:text-purple-200 mt-0.5">{{ user.totalPending }}</p>\r
          <span class="text-[10px] text-[#6b5d82] dark:text-purple-400">incomplete tasks</span>\r
        </div>\r
\r
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-2xs">\r
          <span class="text-[10px] font-bold uppercase tracking-wider text-rose-500 block">Overdue Tasks</span>\r
          <p class="text-xl font-extrabold text-rose-600 mt-0.5">{{ user.overdueTasks }}</p>\r
          <span class="text-[10px] text-rose-400">past deadline</span>\r
        </div>\r
\r
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-2xs">\r
          <span class="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">Dormant (7+ days)</span>\r
          <p class="text-xl font-extrabold text-amber-600 mt-0.5">{{ user.pending7Days }}</p>\r
          <span class="text-[10px] text-amber-400">stalled backlog</span>\r
        </div>\r
\r
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 shadow-2xs">\r
          <span class="text-[10px] font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-400 block">Oldest Pending</span>\r
          <p class="text-xl font-extrabold text-[#332747] dark:text-purple-200 mt-0.5">{{ user.oldestPendingDays }}d</p>\r
          <span class="text-[10px] text-[#6b5d82] dark:text-purple-400">since creation</span>\r
        </div>\r
      </div>\r
\r
      <!-- Section 1: Complete AI-Generated Recommendation (No Truncation) -->\r
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50/50 to-purple-50 dark:from-slate-800 dark:to-purple-950/40 border border-purple-200 dark:border-purple-800 shadow-xs">\r
        <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#7054C8] dark:text-purple-300 block mb-1.5 flex items-center gap-1.5">\r
          <i class="pi pi-sparkles"></i>\r
          Complete AI-Generated Recommendation\r
        </span>\r
        <p class="text-xs sm:text-sm font-semibold text-[#332747] dark:text-purple-100 leading-relaxed whitespace-pre-line">\r
          {{ user.recommendation }}\r
        </p>\r
      </div>\r
\r
      <!-- Full Explanation of Risk -->\r
      <div class="p-4 rounded-2xl bg-purple-50/50 dark:bg-slate-800/60 border border-purple-100 dark:border-purple-900/40 shadow-2xs">\r
        <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#6b5d82] dark:text-purple-300 block mb-1 flex items-center gap-1.5">\r
          <i class="pi pi-info-circle text-[#7054C8]"></i>\r
          Full Explanation of Risk & Activity Diagnosis\r
        </span>\r
        <p class="text-xs text-[#332747] dark:text-purple-200 leading-relaxed">\r
          {{ user.explanation || user.reason || 'Backlog evaluation calculated from active PostgreSQL database metrics and task completion timelines.' }}\r
        </p>\r
      </div>\r
\r
      <!-- Pending Tasks Table -->\r
      <div>\r
        <div class="flex items-center justify-between mb-2">\r
          <span class="text-xs font-bold uppercase tracking-wider text-[#6b5d82] dark:text-purple-300">\r
            Full List of Pending and Overdue Tasks ({{ user.tasks.length }})\r
          </span>\r
          <span class="text-[11px] text-rose-500 font-semibold">\r
            {{ user.pending7Days }} tasks pending for 7+ days \u2022 {{ user.overdueTasks }} overdue\r
          </span>\r
        </div>\r
\r
        <div class="max-h-60 overflow-y-auto rounded-2xl border border-purple-100 dark:border-slate-800">\r
          <table class="w-full text-left border-collapse text-xs">\r
            <thead class="bg-purple-50/80 dark:bg-slate-800/80 text-[10px] font-bold uppercase text-[#6b5d82] dark:text-purple-300 sticky top-0">\r
              <tr>\r
                <th class="py-2.5 px-3">Title</th>\r
                <th class="py-2.5 px-3">Priority</th>\r
                <th class="py-2.5 px-3">Created</th>\r
                <th class="py-2.5 px-3">Due Date</th>\r
                <th class="py-2.5 px-3 text-center">Status</th>\r
                <th class="py-2.5 px-3 text-right">Action</th>\r
              </tr>\r
            </thead>\r
            <tbody class="divide-y divide-purple-100/50 dark:divide-slate-800/60">\r
              @for (task of user.tasks; track task.id) {\r
                <tr class="hover:bg-purple-50/20">\r
                  <td class="py-2.5 px-3 font-semibold text-[#332747] dark:text-purple-100">\r
                    {{ task.title }}\r
                  </td>\r
                  <td class="py-2.5 px-3">\r
                    <span\r
                      class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"\r
                      [ngClass]="{\r
                        'bg-rose-100 text-rose-700': task.priority === 'High',\r
                        'bg-amber-100 text-amber-800': task.priority === 'Medium',\r
                        'bg-emerald-100 text-emerald-800': task.priority === 'Low'\r
                      }"\r
                    >\r
                      {{ task.priority }}\r
                    </span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-[#6b5d82] dark:text-purple-300">{{ task.createdAt | date:'shortDate' }}</td>\r
                  <td class="py-2.5 px-3">\r
                    <span class="text-[#6b5d82] dark:text-purple-300">{{ task.dueDate }}</span>\r
                    @if (task.dueDate && task.dueDate < (todayDateString || '')) {\r
                      <span class="ml-1 text-[9px] font-extrabold uppercase px-1 py-0.2 rounded bg-rose-100 text-rose-700 border border-rose-200">\r
                        Overdue\r
                      </span>\r
                    }\r
                  </td>\r
                  <td class="py-2.5 px-3 text-center">\r
                    <span class="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">\r
                      Pending\r
                    </span>\r
                  </td>\r
                  <td class="py-2.5 px-3 text-right">\r
                    <button\r
                      type="button"\r
                      (click)="compareIndividualTask(task)"\r
                      [disabled]="isComparingBoth()[task.id]"\r
                      class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-[#7054C8] bg-purple-100 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-200 transition-colors cursor-pointer inline-flex items-center gap-1"\r
                      title="Compare Gemini vs Grok for this specific task"\r
                    >\r
                      <i class="pi pi-sparkles text-[9px]" [ngClass]="{ 'animate-spin': isComparingBoth()[task.id] }"></i>\r
                      <span>Compare AI</span>\r
                    </button>\r
                  </td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </div>\r
\r
      <!-- Quick Action Buttons Footer -->\r
      <div class="pt-4 border-t border-purple-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">\r
        <div class="flex items-center gap-2">\r
          <button\r
            type="button"\r
            (click)="openDeactivateDialog(user); isAiDetailsVisible.set(false)"\r
            class="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-700 bg-rose-100 hover:bg-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer"\r
          >\r
            <i class="pi pi-ban"></i>\r
            <span>Deactivate User</span>\r
          </button>\r
        </div>\r
\r
        <button\r
          type="button"\r
          (click)="isAiDetailsVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors cursor-pointer"\r
        >\r
          Close\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- USER TASKS ONLY MODAL (Eye Icon: shows only user tasks as previous) -->\r
<p-dialog\r
  header="User Task Backlog"\r
  [(visible)]="isUserTasksOnlyModalVisible"\r
  [modal]="true"\r
  [style]="{ width: '92vw', maxWidth: '720px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (userForTasksOnly(); as user) {\r
    <div class="space-y-4 pt-1">\r
      <!-- User Summary Header -->\r
      <div class="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-white to-pink-50 dark:from-slate-800 dark:via-slate-800/80 dark:to-slate-900 border border-purple-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">\r
        <div class="flex items-center gap-3">\r
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center font-bold text-sm shadow-xs">\r
            {{ user.name.charAt(0).toUpperCase() }}\r
          </div>\r
          <div>\r
            <h4 class="font-extrabold text-[#332747] dark:text-purple-100 text-sm sm:text-base leading-tight">\r
              {{ user.name }}\r
            </h4>\r
            <p class="text-xs text-[#6b5d82] dark:text-purple-300">{{ user.email }}</p>\r
          </div>\r
        </div>\r
\r
        <div class="flex items-center gap-2">\r
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-[#7054C8] dark:text-purple-300">\r
            {{ user.totalPending }} Pending Tasks\r
          </span>\r
          @if (user.overdueTasks > 0) {\r
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300">\r
              {{ user.overdueTasks }} Overdue\r
            </span>\r
          }\r
        </div>\r
      </div>\r
\r
      <!-- User's Individual Tasks Table -->\r
      <div class="rounded-2xl border border-purple-100 dark:border-slate-800 overflow-hidden shadow-2xs">\r
        <div class="max-h-80 overflow-y-auto">\r
          <table class="w-full text-left border-collapse text-xs">\r
            <thead class="bg-purple-50/80 dark:bg-slate-800/80 text-[10px] font-bold uppercase text-[#6b5d82] dark:text-purple-300 sticky top-0">\r
              <tr>\r
                <th class="py-2.5 px-4">Task Title & Description</th>\r
                <th class="py-2.5 px-3">Priority</th>\r
                <th class="py-2.5 px-3">Due Date</th>\r
                <th class="py-2.5 px-4 text-right">Status</th>\r
              </tr>\r
            </thead>\r
            <tbody class="divide-y divide-purple-100/50 dark:divide-slate-800/60">\r
              @for (task of user.tasks; track task.id) {\r
                <tr class="hover:bg-purple-50/30 dark:hover:bg-slate-800/40 transition-colors">\r
                  <td class="py-3 px-4">\r
                    <p class="font-bold text-[#332747] dark:text-purple-100 text-xs">{{ task.title }}</p>\r
                    @if (task.description) {\r
                      <p class="text-[11px] text-[#6b5d82] dark:text-purple-400 mt-0.5 line-clamp-1">\r
                        {{ task.description }}\r
                      </p>\r
                    }\r
                  </td>\r
                  <td class="py-3 px-3">\r
                    <span\r
                      class="text-[9px] font-bold uppercase px-2 py-0.5 rounded-md"\r
                      [ngClass]="{\r
                        'bg-rose-100 text-rose-700': task.priority === 'High',\r
                        'bg-amber-100 text-amber-800': task.priority === 'Medium',\r
                        'bg-emerald-100 text-emerald-800': task.priority === 'Low'\r
                      }"\r
                    >\r
                      {{ task.priority }}\r
                    </span>\r
                  </td>\r
                  <td class="py-3 px-3 text-[#6b5d82] dark:text-purple-300 font-medium">\r
                    {{ task.dueDate || 'No deadline' }}\r
                    @if (task.dueTime) {\r
                      <span class="block text-[10px] text-[#7054C8] dark:text-purple-400">\u23F0 {{ task.dueTime }}</span>\r
                    }\r
                  </td>\r
                  <td class="py-3 px-4 text-right">\r
                    @if (task.status === 'Completed') {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">\r
                        Completed\r
                      </span>\r
                    } @else if (isAiTaskOverdue(task)) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 animate-pulse">\r
                        Overdue\r
                      </span>\r
                    } @else if (isAiTaskDueSoon(task)) {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">\r
                        Due Soon\r
                      </span>\r
                    } @else {\r
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">\r
                        Pending\r
                      </span>\r
                    }\r
                  </td>\r
                </tr>\r
              } @empty {\r
                <tr>\r
                  <td colspan="4" class="py-8 text-center text-[#6b5d82] dark:text-purple-300 text-xs">\r
                    No active tasks currently registered for this user.\r
                  </td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </div>\r
\r
      <!-- Modal Footer -->\r
      <div class="pt-3 border-t border-purple-100 dark:border-slate-800 flex justify-end">\r
        <button\r
          type="button"\r
          (click)="isUserTasksOnlyModalVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors cursor-pointer"\r
        >\r
          Close\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- DEACTIVATE USER CONFIRMATION DIALOG -->\r
<p-dialog\r
  header="Confirm Account Deactivation"\r
  [(visible)]="isDeactivateConfirmVisible"\r
  [modal]="true"\r
  [style]="{ width: '90vw', maxWidth: '460px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (userToDeactivate(); as user) {\r
    <div class="space-y-4 pt-2">\r
      <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50">\r
        <i class="pi pi-exclamation-triangle text-rose-600 text-2xl"></i>\r
        <div>\r
          <h4 class="font-bold text-rose-900 dark:text-rose-200 text-sm">Action Requires Approval</h4>\r
          <p class="text-xs text-rose-700 dark:text-rose-300">\r
            Deactivating an account blocks the user from logging in until reactivated.\r
          </p>\r
        </div>\r
      </div>\r
\r
      <div class="p-3.5 rounded-xl bg-purple-50/50 dark:bg-slate-800 text-xs space-y-1.5">\r
        <div><strong>User:</strong> {{ user.name }} ({{ user.email }})</div>\r
        <div><strong>Pending Tasks:</strong> {{ user.totalPending }} items ({{ user.pending7Days }} stale for 7+ days)</div>\r
        <div><strong>Oldest Pending Task:</strong> {{ user.oldestPendingDays }} days ago</div>\r
      </div>\r
\r
      <p class="text-xs text-[#6b5d82] dark:text-purple-300 leading-relaxed">\r
        Are you sure you want to proceed with deactivation based on this AI backlog audit?\r
      </p>\r
\r
      <div class="pt-3 border-t border-purple-100 dark:border-slate-800 flex justify-end gap-2">\r
        <button\r
          type="button"\r
          (click)="isDeactivateConfirmVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-[#6b5d82] hover:bg-purple-100 transition-colors"\r
        >\r
          Cancel\r
        </button>\r
        <button\r
          type="button"\r
          (click)="confirmDeactivateAtRiskUser()"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors"\r
        >\r
          Confirm Deactivation\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- CONFIRM APPLY AI PLAN MODAL (Section 12 - Safeguard) -->\r
<p-dialog\r
  header="Confirm Action Plan Application"\r
  [(visible)]="isApplyPlanConfirmVisible"\r
  [modal]="true"\r
  [style]="{ width: '90vw', maxWidth: '520px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  @if (planToApply(); as plan) {\r
    <div class="space-y-4 pt-2">\r
      <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/50">\r
        <i class="pi pi-shield text-[#7054C8] text-2xl"></i>\r
        <div>\r
          <h4 class="font-bold text-[#332747] dark:text-purple-200 text-sm">Explicit Approval Required</h4>\r
          <p class="text-xs text-[#6b5d82] dark:text-purple-300">\r
            Applying an AI plan updates operational strategy and can issue user notifications.\r
          </p>\r
        </div>\r
      </div>\r
\r
      <div class="p-4 rounded-xl bg-purple-50/50 dark:bg-slate-800 text-xs space-y-2">\r
        <div><strong>Selected Model:</strong> {{ plan.modelName }}</div>\r
        <div>\r
          <strong>Recommended Action:</strong>\r
          <span class="ml-1.5 px-2 py-0.5 rounded text-[10px] font-bold" [ngClass]="getActionBadgeClass(plan.action)">\r
            {{ plan.action }}\r
          </span>\r
        </div>\r
        <div class="pt-2 border-t border-purple-100 dark:border-slate-700">\r
          <span class="font-bold text-[#7054C8] dark:text-purple-300 block mb-1">Strategy Overview:</span>\r
          <p class="text-xs text-[#332747] dark:text-purple-200 bg-white/80 dark:bg-slate-900 p-2.5 rounded-lg border border-purple-100 dark:border-slate-700 max-h-36 overflow-y-auto">\r
            {{ plan.text }}\r
          </p>\r
        </div>\r
      </div>\r
\r
      <p class="text-xs text-[#6b5d82] dark:text-purple-300">\r
        Do you approve executing this AI recommendation?\r
      </p>\r
\r
      <div class="pt-3 border-t border-purple-100 dark:border-slate-800 flex justify-end gap-2">\r
        <button\r
          type="button"\r
          (click)="isApplyPlanConfirmVisible.set(false)"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-[#6b5d82] hover:bg-purple-100 transition-colors cursor-pointer"\r
        >\r
          Cancel\r
        </button>\r
        <button\r
          type="button"\r
          (click)="confirmApplyPlan()"\r
          class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors cursor-pointer"\r
        >\r
          Approve & Apply Plan\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
\r
<!-- COMPARISON HISTORY MODAL DIALOG (Section 15) -->\r
<p-dialog\r
  header="Saved AI Model Comparisons History"\r
  [(visible)]="isHistoryDialogVisible"\r
  [modal]="true"\r
  [style]="{ width: '92vw', maxWidth: '850px' }"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [dismissableMask]="true"\r
>\r
  <div class="space-y-4 pt-2">\r
    <div class="flex items-center justify-between text-xs text-[#6b5d82] dark:text-purple-300">\r
      <span>Stored benchmarks comparing Gemini and Grok for audit review:</span>\r
      <span class="font-bold text-[#7054C8] dark:text-purple-200">\r
        {{ aiMonitorService.comparisonHistory().length }} Saved Records\r
      </span>\r
    </div>\r
\r
    @if (aiMonitorService.comparisonHistory().length === 0) {\r
      <div class="p-8 text-center rounded-2xl bg-purple-50/40 dark:bg-slate-800/40 border border-purple-100 dark:border-slate-800 text-xs text-[#6b5d82] dark:text-purple-300">\r
        <i class="pi pi-inbox text-3xl text-purple-300 mb-2 block"></i>\r
        <p class="font-bold text-sm text-[#332747] dark:text-purple-200">No Saved Comparisons Yet</p>\r
        <p class="mt-1">When running a comparison between Gemini and Grok, click "Save Comparison" to benchmark results here.</p>\r
      </div>\r
    } @else {\r
      <div class="max-h-96 overflow-y-auto rounded-2xl border border-purple-100 dark:border-slate-800">\r
        <table class="w-full text-left border-collapse text-xs">\r
          <thead class="bg-purple-50/80 dark:bg-slate-800/80 text-[10px] font-bold uppercase text-[#6b5d82] dark:text-purple-300 sticky top-0">\r
            <tr>\r
              <th class="py-2.5 px-3">Subject / Target</th>\r
              <th class="py-2.5 px-3">Date</th>\r
              <th class="py-2.5 px-3 text-center">Winner</th>\r
              <th class="py-2.5 px-3 text-center">Gemini</th>\r
              <th class="py-2.5 px-3 text-center">Grok</th>\r
              <th class="py-2.5 px-3 text-right">Actions</th>\r
            </tr>\r
          </thead>\r
          <tbody class="divide-y divide-purple-100/50 dark:divide-slate-800/60">\r
            @for (item of aiMonitorService.comparisonHistory(); track item.id) {\r
              <tr class="hover:bg-purple-50/20">\r
                <td class="py-2.5 px-3 font-semibold text-[#332747] dark:text-purple-100">\r
                  {{ item.userStats?.name || item.targetTitle }}\r
                  <span class="block text-[10px] font-normal text-[#6b5d82] dark:text-purple-400">\r
                    {{ item.targetType === 'task' ? 'Single Task' : 'User Backlog' }}\r
                  </span>\r
                </td>\r
                <td class="py-2.5 px-3 text-[#6b5d82] dark:text-purple-300">\r
                  {{ item.comparedAt | date:'short' }}\r
                </td>\r
                <td class="py-2.5 px-3 text-center">\r
                  <span\r
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"\r
                    [ngClass]="{\r
                      'bg-purple-100 text-[#7054C8]': item.verdict.winner === 'Gemini',\r
                      'bg-indigo-100 text-indigo-700': item.verdict.winner === 'Grok',\r
                      'bg-amber-100 text-amber-800': item.verdict.winner === 'Tie',\r
                      'bg-gray-100 text-gray-700': item.verdict.winner === 'Neither'\r
                    }"\r
                  >\r
                    {{ item.verdict.winner }}\r
                  </span>\r
                </td>\r
                <td class="py-2.5 px-3 text-center font-bold text-[#7054C8]">\r
                  {{ item.gemini.evaluation?.overallScore ?? '-' }}/10\r
                </td>\r
                <td class="py-2.5 px-3 text-center font-bold text-indigo-700">\r
                  {{ item.grok.evaluation?.overallScore ?? '-' }}/10\r
                </td>\r
                <td class="py-2.5 px-3 text-right">\r
                  <div class="flex items-center justify-end gap-1.5">\r
                    <button\r
                      type="button"\r
                      (click)="loadHistoricalComparison(item)"\r
                      class="px-2.5 py-1 rounded-lg text-xs font-bold text-[#7054C8] bg-purple-100 hover:bg-purple-200 transition-colors cursor-pointer"\r
                    >\r
                      Load\r
                    </button>\r
                    <button\r
                      type="button"\r
                      (click)="deleteHistoricalComparison(item.id)"\r
                      class="p-1 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"\r
                      title="Delete saved comparison"\r
                    >\r
                      <i class="pi pi-trash"></i>\r
                    </button>\r
                  </div>\r
                </td>\r
              </tr>\r
            }\r
          </tbody>\r
        </table>\r
      </div>\r
    }\r
\r
    <div class="pt-3 border-t border-purple-100 dark:border-slate-800 flex justify-end">\r
      <button\r
        type="button"\r
        (click)="isHistoryDialogVisible.set(false)"\r
        class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#7054C8] hover:bg-[#5e43b3] transition-colors cursor-pointer"\r
      >\r
        Close\r
      </button>\r
    </div>\r
  </div>\r
</p-dialog>\r
\r
<!-- Email Reminder Preview Dialog -->\r
<p-dialog\r
  header="Preview Email Reminder"\r
  [visible]="isEmailPreviewVisible()"\r
  (visibleChange)="isEmailPreviewVisible.set($event)"\r
  [modal]="true"\r
  [draggable]="false"\r
  [resizable]="false"\r
  [style]="{ width: 'min(600px, 95vw)' }"\r
>\r
  @if (emailPreview(); as preview) {\r
    <div class="flex flex-col gap-4">\r
      <div>\r
        <p class="font-semibold mb-1">Recipient</p>\r
        <p>{{ preview.recipientName }} ({{ preview.recipientEmail }})</p>\r
      </div>\r
\r
      <div>\r
        <p class="font-semibold mb-1">Subject</p>\r
        <p>{{ preview.subject }}</p>\r
      </div>\r
\r
      <div class="flex gap-4">\r
        <p>Pending tasks: <strong>{{ preview.pendingCount }}</strong></p>\r
        <p>Overdue tasks: <strong>{{ preview.overdueCount }}</strong></p>\r
      </div>\r
\r
      <div>\r
        <p class="font-semibold mb-1">Email Message</p>\r
        <pre class="whitespace-pre-wrap font-sans text-sm p-3 rounded-lg border border-gray-300">{{ preview.body }}</pre>\r
      </div>\r
\r
      <div class="flex justify-end gap-2">\r
        <button\r
          type="button"\r
          class="px-4 py-2 rounded-lg border"\r
          (click)="cancelEmailPreview()"\r
        >\r
          Cancel\r
        </button>\r
\r
        <button\r
          type="button"\r
          class="px-4 py-2 rounded-lg bg-blue-600 text-white"\r
          [disabled]="!emailPreviewUser() || emailSentForUser()[emailPreviewUser()!.id]"\r
          (click)="emailPreviewUser() && confirmAndSendEmail(emailPreviewUser()!)"\r
        >\r
          Confirm & Send Email\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</p-dialog>\r
`, styles: ["/* src/app/components/admin/admin-dashboard/admin-dashboard.component.css */\n/*# sourceMappingURL=admin-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src/app/components/admin/admin-dashboard/admin-dashboard.component.ts", lineNumber: 48 });
})();
export {
  AdminDashboardComponent
};
//# debugId=fb3abd01-b73d-58e7-aa6f-5d6d8d2f7a7d
//# sourceMappingURL=chunk-WQDNJQQK.js.map
