import {
  NavbarComponent,
  SidebarComponent
} from "./chunk-J5Z2VIE7.js";
import {
  TaskService
} from "./chunk-NT55EZFW.js";
import "./chunk-7YKP5DFM.js";
import {
  CommonModule,
  DatePipe,
  HttpClient,
  NgClass,
  Router,
  environment
} from "./chunk-7ZAZZXYT.js";
import {
  Component,
  Injectable,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-MEIOYS3R.js";
import "./chunk-7PLCLRNK.js";

// src/app/services/ai-summary.service.ts
var AiService = class _AiService {
  constructor(http) {
    this.http = http;
  }
  http;
  getInsights(provider, tasks, asOf, timeZone) {
    return this.http.post(`${environment.apiUrl}/ai/insights`, { provider, tasks, asOf, timeZone });
  }
  compareInsights() {
    return this.http.get(`${environment.apiUrl}/ai/insights/compare`);
  }
  static \u0275fac = function AiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AiService, factory: _AiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/components/user/ai-insights/ai-insights.component.ts
var _c0 = (a0, a1, a2, a3) => ({ "border-l-4 border-l-rose-500": a0, "border-l-4 border-l-orange-400": a1, "border-l-4 border-l-[#A5A0F5]": a2, "border-l-4 border-l-slate-400": a3 });
var _c1 = (a0, a1, a2) => ({ "bg-rose-50 text-rose-700": a0, "bg-orange-50 text-orange-700": a1, "bg-purple-100 text-[#7054C8]": a2 });
var _forTrack0 = ($index, $item) => $item.taskId;
function AiInsightsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.aiInputError());
  }
}
function AiInsightsComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.geminiError());
  }
}
function AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1, "Start here");
    \u0275\u0275elementEnd();
  }
}
function AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(2, _c1, task_r2.urgency === "overdue", task_r2.urgency === "due_today", task_r2.urgency === "approaching"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.urgencyLabel(task_r2.urgency));
  }
}
function AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", task_r2.priority, " priority");
  }
}
function AiInsightsComponent_Conditional_34_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 38)(1, "div", 39)(2, "h5", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 41);
    \u0275\u0275conditionalCreate(5, AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_5_Template, 2, 0, "span", 42);
    \u0275\u0275conditionalCreate(6, AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_6_Template, 2, 6, "span", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 44)(8, "span", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, AiInsightsComponent_Conditional_34_Conditional_9_For_2_Conditional_10_Template, 2, 1, "span", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 46)(12, "h6", 47);
    \u0275\u0275text(13, "Next step");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 48);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const \u0275$index_85_r3 = ctx.$index;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(7, _c0, task_r2.urgency === "overdue", task_r2.urgency === "due_today", task_r2.urgency === "approaching" || task_r2.urgency === "scheduled", task_r2.urgency === "no_due_date"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_85_r3 === 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r2.urgency === "overdue" || task_r2.urgency === "due_today" || task_r2.urgency === "approaching" ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Due: ", task_r2.dueDateLabel);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r2.priority ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(task_r2.nextStep);
  }
}
function AiInsightsComponent_Conditional_34_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, AiInsightsComponent_Conditional_34_Conditional_9_For_2_Template, 16, 12, "article", 38, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const insight_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(insight_r4.report.recommendations);
  }
}
function AiInsightsComponent_Conditional_34_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "No pending tasks require attention right now.");
    \u0275\u0275elementEnd();
  }
}
function AiInsightsComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "section", 17)(2, "h4", 30);
    \u0275\u0275text(3, "Daily Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "section", 17)(7, "h4", 32);
    \u0275\u0275text(8, "Priority Recommendations");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, AiInsightsComponent_Conditional_34_Conditional_9_Template, 3, 0, "div", 33)(10, AiInsightsComponent_Conditional_34_Conditional_10_Template, 2, 0, "p", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 35)(12, "p", 36);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 37);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const insight_r4 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(insight_r4.report.overview);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(insight_r4.report.recommendations.length ? 9 : 10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Response time: ", insight_r4.latencyMs, " ms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Last generated: ", \u0275\u0275pipeBind2(16, 4, ctx_r0.geminiGeneratedAt(), "h:mm a"));
  }
}
function AiInsightsComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.groqError());
  }
}
function AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1, "Start here");
    \u0275\u0275elementEnd();
  }
}
function AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(2, _c1, task_r5.urgency === "overdue", task_r5.urgency === "due_today", task_r5.urgency === "approaching"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.urgencyLabel(task_r5.urgency));
  }
}
function AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", task_r5.priority, " priority");
  }
}
function AiInsightsComponent_Conditional_50_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 38)(1, "div", 39)(2, "h5", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 41);
    \u0275\u0275conditionalCreate(5, AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_5_Template, 2, 0, "span", 42);
    \u0275\u0275conditionalCreate(6, AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_6_Template, 2, 6, "span", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 44)(8, "span", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, AiInsightsComponent_Conditional_50_Conditional_9_For_2_Conditional_10_Template, 2, 1, "span", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 46)(12, "h6", 47);
    \u0275\u0275text(13, "Next step");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 48);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r5 = ctx.$implicit;
    const \u0275$index_180_r6 = ctx.$index;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(7, _c0, task_r5.urgency === "overdue", task_r5.urgency === "due_today", task_r5.urgency === "approaching" || task_r5.urgency === "scheduled", task_r5.urgency === "no_due_date"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(\u0275$index_180_r6 === 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r5.urgency === "overdue" || task_r5.urgency === "due_today" || task_r5.urgency === "approaching" ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Due: ", task_r5.dueDateLabel);
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r5.priority ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(task_r5.nextStep);
  }
}
function AiInsightsComponent_Conditional_50_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, AiInsightsComponent_Conditional_50_Conditional_9_For_2_Template, 16, 12, "article", 38, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const insight_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(insight_r7.report.recommendations);
  }
}
function AiInsightsComponent_Conditional_50_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "No pending tasks require attention right now.");
    \u0275\u0275elementEnd();
  }
}
function AiInsightsComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "section", 17)(2, "h4", 30);
    \u0275\u0275text(3, "Daily Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "section", 17)(7, "h4", 32);
    \u0275\u0275text(8, "Priority Recommendations");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, AiInsightsComponent_Conditional_50_Conditional_9_Template, 3, 0, "div", 33)(10, AiInsightsComponent_Conditional_50_Conditional_10_Template, 2, 0, "p", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 35)(12, "p", 36);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 37);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const insight_r7 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(insight_r7.report.overview);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(insight_r7.report.recommendations.length ? 9 : 10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Response time: ", insight_r7.latencyMs, " ms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Last generated: ", \u0275\u0275pipeBind2(16, 4, ctx_r0.groqGeneratedAt(), "h:mm a"));
  }
}
function AiInsightsComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "table", 49)(2, "thead")(3, "tr", 37)(4, "th", 50);
    \u0275\u0275text(5, "Comparison");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 51);
    \u0275\u0275text(7, "Gemini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 51);
    \u0275\u0275text(9, "GroqCloud");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody", 52)(11, "tr")(12, "th", 53);
    \u0275\u0275text(13, "Response clarity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 54);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 54);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "tr")(19, "th", 53);
    \u0275\u0275text(20, "Suggestion quality & usefulness");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 54);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td", 54);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "tr")(26, "th", 53);
    \u0275\u0275text(27, "Level of detail");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td", 55);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "td", 55);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "tr")(33, "th", 53);
    \u0275\u0275text(34, "Response time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "td", 56);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "td", 56);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r0.getReport(ctx_r0.geminiInsight().summary));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.getReport(ctx_r0.groqInsight().summary));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.getSuggestions(ctx_r0.geminiInsight().summary));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.getSuggestions(ctx_r0.groqInsight().summary));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r0.getWordCount(ctx_r0.geminiInsight().summary), " words \xB7 ", ctx_r0.getSuggestionCount(ctx_r0.geminiInsight().summary), " suggestions");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.getWordCount(ctx_r0.groqInsight().summary), " words \xB7 ", ctx_r0.getSuggestionCount(ctx_r0.groqInsight().summary), " suggestions");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r0.geminiInsight().latencyMs, " ms");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.groqInsight().latencyMs, " ms");
  }
}
var AiInsightsComponent = class _AiInsightsComponent {
  taskService = inject(TaskService);
  aiService = inject(AiService);
  router = inject(Router);
  isSidebarOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "isSidebarOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  geminiInsight = signal(
    null,
    ...ngDevMode ? [{ debugName: "geminiInsight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  groqInsight = signal(
    null,
    ...ngDevMode ? [{ debugName: "groqInsight" }] : (
      /* istanbul ignore next */
      []
    )
  );
  geminiGeneratedAt = signal(
    null,
    ...ngDevMode ? [{ debugName: "geminiGeneratedAt" }] : (
      /* istanbul ignore next */
      []
    )
  );
  groqGeneratedAt = signal(
    null,
    ...ngDevMode ? [{ debugName: "groqGeneratedAt" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isGeminiLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isGeminiLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isGroqLoading = signal(
    false,
    ...ngDevMode ? [{ debugName: "isGroqLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  geminiError = signal(
    null,
    ...ngDevMode ? [{ debugName: "geminiError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  groqError = signal(
    null,
    ...ngDevMode ? [{ debugName: "groqError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  isAiInputLoading = signal(
    true,
    ...ngDevMode ? [{ debugName: "isAiInputLoading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  aiInputError = signal(
    null,
    ...ngDevMode ? [{ debugName: "aiInputError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  showAiComparison = signal(
    false,
    ...ngDevMode ? [{ debugName: "showAiComparison" }] : (
      /* istanbul ignore next */
      []
    )
  );
  aiInputSnapshot = signal(
    null,
    ...ngDevMode ? [{ debugName: "aiInputSnapshot" }] : (
      /* istanbul ignore next */
      []
    )
  );
  aiInputTasks = computed(
    () => this.aiInputSnapshot()?.tasks ?? this.taskService.userTasks().map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      dueTime: task.dueTime,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt
    })),
    ...ngDevMode ? [{ debugName: "aiInputTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  canCompareAiResults = computed(
    () => this.geminiInsight()?.aiGenerated === true && this.groqInsight()?.aiGenerated === true,
    ...ngDevMode ? [{ debugName: "canCompareAiResults" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.taskService.getTasks().subscribe({
      next: () => this.isAiInputLoading.set(false),
      error: () => {
        this.aiInputError.set("Could not load your task information. Refresh the page and try again.");
        this.isAiInputLoading.set(false);
      }
    });
  }
  generateAiInsights(provider) {
    if (!this.aiInputSnapshot()) {
      this.aiInputSnapshot.set({
        tasks: this.aiInputTasks(),
        asOf: (/* @__PURE__ */ new Date()).toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
      });
    }
    const snapshot = this.aiInputSnapshot();
    const loading = provider === "gemini" ? this.isGeminiLoading : this.isGroqLoading;
    const result = provider === "gemini" ? this.geminiInsight : this.groqInsight;
    const generatedAt = provider === "gemini" ? this.geminiGeneratedAt : this.groqGeneratedAt;
    const errorSignal = provider === "gemini" ? this.geminiError : this.groqError;
    loading.set(true);
    result.set(null);
    generatedAt.set(null);
    errorSignal.set(null);
    this.showAiComparison.set(false);
    this.aiService.getInsights(provider, snapshot.tasks, snapshot.asOf, snapshot.timeZone).subscribe({
      next: (insight) => {
        if (!insight.aiGenerated) {
          errorSignal.set(insight.note || `${provider === "groq" ? "GroqCloud" : "Gemini"} did not return an AI-generated report.`);
        } else {
          result.set(insight);
          generatedAt.set(/* @__PURE__ */ new Date());
        }
        loading.set(false);
      },
      error: (error) => {
        const message = error.error?.message;
        errorSignal.set(typeof message === "string" ? message : `Could not generate ${provider === "groq" ? "GroqCloud" : "Gemini"} insights. Check that the backend is running and you are signed in.`);
        loading.set(false);
      }
    });
  }
  getReport(summary) {
    return summary.split(/next steps:/i)[0].trim();
  }
  getSuggestions(summary) {
    const match = summary.match(/next steps:\s*([\s\S]*)/i);
    return match?.[1]?.trim() || "No separate suggestions were returned.";
  }
  getWordCount(summary) {
    return summary.trim().split(/\s+/).filter(Boolean).length;
  }
  getSuggestionCount(summary) {
    const suggestions = this.getSuggestions(summary);
    if (suggestions === "No separate suggestions were returned.")
      return 0;
    return suggestions.split(/\n/).filter((line) => line.trim().startsWith("-")).length;
  }
  urgencyLabel(urgency) {
    switch (urgency) {
      case "overdue":
        return "Overdue";
      case "due_today":
        return "Due today";
      case "approaching":
        return "Due soon";
      case "no_due_date":
        return "No due date";
      default:
        return "Scheduled";
    }
  }
  toggleSidebar() {
    this.isSidebarOpen.update((value) => !value);
  }
  navigateToDashboard() {
    this.router.navigate(["/user/dashboard"]);
  }
  static \u0275fac = function AiInsightsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiInsightsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiInsightsComponent, selectors: [["app-ai-insights"]], decls: 63, vars: 14, consts: [[1, "min-h-screen", "flex", "w-full", "max-w-full", "box-border", "bg-gradient-to-br", "from-[#EDE7FF]", "via-[#F5EEFF]", "to-[#FCE7F3]", "relative"], [3, "closeSidebar", "isOpen"], [1, "w-full", "max-w-full", "min-w-0", "box-border", "flex-1", "flex", "flex-col", "p-4", "sm:p-6", "lg:p-8", "overflow-y-auto"], ["pageTitle", "AI Productivity Insights", "pageSubtitle", "Generate and compare personalized productivity reports.", 1, "block", "w-full", "max-w-full", "min-w-0", 3, "toggleSidebar"], ["type", "button", 1, "self-start", "mb-5", "px-4", "py-2", "rounded-xl", "font-bold", "text-xs", "sm:text-sm", "text-[#7054C8]", "bg-white", "border", "border-purple-200", "hover:bg-purple-50", "transition-all", "flex", "items-center", "gap-2", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "glass-card", "w-full", "max-w-full", "min-w-0", "box-border", "p-5", "sm:p-6", "rounded-2xl", "mb-8", "border", "border-white/70", "shadow-sm"], [1, "flex", "min-w-0", "gap-3"], [1, "w-11", "h-11", "shrink-0", "rounded-2xl", "bg-gradient-to-tr", "from-[#7054C8]", "to-[#A5A0F5]", "text-white", "flex", "items-center", "justify-center", "shadow-md", "shadow-purple-500/20"], [1, "pi", "pi-sparkles", "text-lg"], [1, "min-w-0", "flex-1"], [1, "text-base", "font-extrabold", "text-[#332747]"], [1, "text-xs", "sm:text-sm", "text-[#6b5d82]", "mt-1", "max-w-2xl"], ["role", "alert", 1, "mt-4", "p-3", "rounded-xl", "bg-rose-50", "text-rose-700", "text-sm", "break-words", "[overflow-wrap:anywhere]"], [1, "mt-5", "grid", "w-full", "max-w-full", "min-w-0", "grid-cols-1", "gap-4"], [1, "w-full", "max-w-full", "min-w-0", "box-border", "p-4", "sm:p-5", "rounded-xl", "bg-white", "border", "border-purple-100"], [1, "flex", "min-w-0", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-3"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2", "font-bold", "text-sm", "text-[#332747]"], [1, "px-2", "py-0.5", "rounded-full", "bg-purple-100", "text-[#7054C8]", "text-[10px]", "font-semibold"], [1, "text-xs", "text-[#6b5d82]", "mt-1"], ["type", "button", 1, "px-4", "py-2.5", "rounded-xl", "font-bold", "text-xs", "sm:text-sm", "text-white", "bg-gradient-to-r", "from-[#7054C8]", "to-[#A5A0F5]", "hover:opacity-95", "disabled:opacity-60", "transition-all", "flex", "items-center", "justify-center", "gap-2", 3, "click", "disabled"], [1, "pi", 3, "ngClass"], ["role", "alert", 1, "mt-3", "p-3", "rounded-xl", "bg-rose-50", "text-rose-700", "text-sm", "break-words", "[overflow-wrap:anywhere]"], [1, "mt-4", "w-full", "max-w-full", "min-w-0", "box-border", "p-4", "sm:p-5", "rounded-xl", "bg-white", "border", "border-purple-100", "space-y-4"], [1, "mt-5", "w-full", "max-w-full", "min-w-0", "box-border", "p-4", "sm:p-5", "rounded-xl", "bg-white", "border", "border-purple-100"], [1, "font-bold", "text-sm", "text-[#332747]"], ["type", "button", 1, "px-4", "py-2.5", "rounded-xl", "font-bold", "text-xs", "sm:text-sm", "text-[#7054C8]", "bg-white", "border", "border-purple-200", "disabled:opacity-50", "disabled:cursor-not-allowed", "transition-all", "flex", "items-center", "justify-center", "gap-2", 3, "click", "disabled"], [1, "pi", "pi-chart-bar"], [1, "mt-4", "w-full", "max-w-full", "min-w-0"], [1, "text-sm", "font-bold", "text-[#332747]", "mb-2"], [1, "text-sm", "text-[#332747]", "leading-relaxed", "break-words", "[overflow-wrap:anywhere]"], [1, "text-sm", "font-bold", "text-[#332747]", "mb-3"], [1, "space-y-2"], [1, "text-sm", "text-[#6b5d82]"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-1", "mt-3"], [1, "text-xs", "font-semibold", "text-[#7054C8]"], [1, "text-xs", "text-[#6b5d82]"], [1, "w-full", "max-w-full", "min-w-0", "box-border", "p-3", "sm:p-4", "rounded-xl", "bg-white", "border", "border-purple-100", 3, "ngClass"], [1, "flex", "min-w-0", "flex-col", "sm:flex-row", "sm:items-start", "sm:justify-between", "gap-2"], [1, "min-w-0", "break-words", "[overflow-wrap:anywhere]", "text-sm", "font-bold", "text-[#332747]"], [1, "flex", "flex-wrap", "gap-1"], [1, "self-start", "px-2.5", "py-1", "rounded-full", "bg-purple-100", "text-[#7054C8]", "text-[11px]", "font-bold"], [1, "self-start", "px-2.5", "py-1", "rounded-full", "text-[11px]", "font-bold", 3, "ngClass"], [1, "flex", "flex-wrap", "gap-2", "mt-2"], [1, "px-2.5", "py-1", "rounded-lg", "bg-purple-100", "text-[#7054C8]", "text-xs", "font-semibold"], [1, "mt-3"], [1, "text-xs", "font-bold", "text-[#332747]"], [1, "text-sm", "text-[#332747]", "leading-relaxed", "mt-1", "break-words", "[overflow-wrap:anywhere]"], [1, "w-full", "max-w-full", "table-fixed", "text-left", "border-separate", "border-spacing-0"], [1, "w-[28%]", "p-2", "sm:p-3", "border-b", "border-purple-100", "break-words", "[overflow-wrap:anywhere]"], [1, "p-2", "sm:p-3", "border-b", "border-purple-100", "break-words", "[overflow-wrap:anywhere]"], [1, "text-sm", "text-[#332747]"], [1, "p-2", "sm:p-3", "w-[28%]", "align-top", "text-xs", "font-bold", "break-words", "[overflow-wrap:anywhere]"], [1, "p-2", "sm:p-3", "align-top", "whitespace-pre-line", "break-words", "[overflow-wrap:anywhere]"], [1, "p-2", "sm:p-3", "align-top", "break-words", "[overflow-wrap:anywhere]"], [1, "p-2", "sm:p-3", "align-top", "font-semibold", "text-[#7054C8]"]], template: function AiInsightsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "app-sidebar", 1);
      \u0275\u0275listener("closeSidebar", function AiInsightsComponent_Template_app_sidebar_closeSidebar_1_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "main", 2)(3, "app-navbar", 3);
      \u0275\u0275listener("toggleSidebar", function AiInsightsComponent_Template_app_navbar_toggleSidebar_3_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 4);
      \u0275\u0275listener("click", function AiInsightsComponent_Template_button_click_4_listener() {
        return ctx.navigateToDashboard();
      });
      \u0275\u0275element(5, "i", 5);
      \u0275\u0275elementStart(6, "span");
      \u0275\u0275text(7, "Back to Dashboard");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "section", 6)(9, "div", 7)(10, "div", 8);
      \u0275\u0275element(11, "i", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 10)(13, "h2", 11);
      \u0275\u0275text(14, "AI Productivity Insights");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p", 12);
      \u0275\u0275text(16, " Generate a productivity report with each provider separately, then compare their results. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(17, AiInsightsComponent_Conditional_17_Template, 2, 1, "p", 13);
      \u0275\u0275elementStart(18, "div", 14)(19, "article", 15)(20, "div", 16)(21, "div", 17)(22, "h3", 18)(23, "span");
      \u0275\u0275text(24, "Gemini Analysis");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "span", 19);
      \u0275\u0275text(26, "Gemini");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "p", 20);
      \u0275\u0275text(28, "Get a concise daily summary and priority recommendations with Gemini.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "button", 21);
      \u0275\u0275listener("click", function AiInsightsComponent_Template_button_click_29_listener() {
        return ctx.generateAiInsights("gemini");
      });
      \u0275\u0275element(30, "i", 22);
      \u0275\u0275elementStart(31, "span");
      \u0275\u0275text(32);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(33, AiInsightsComponent_Conditional_33_Template, 2, 1, "p", 23);
      \u0275\u0275conditionalCreate(34, AiInsightsComponent_Conditional_34_Template, 17, 7, "div", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "article", 15)(36, "div", 16)(37, "div", 17)(38, "h3", 18)(39, "span");
      \u0275\u0275text(40, "GroqCloud Analysis");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "span", 19);
      \u0275\u0275text(42, "GroqCloud");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "p", 20);
      \u0275\u0275text(44, "Get a concise daily summary and priority recommendations with GroqCloud.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "button", 21);
      \u0275\u0275listener("click", function AiInsightsComponent_Template_button_click_45_listener() {
        return ctx.generateAiInsights("groq");
      });
      \u0275\u0275element(46, "i", 22);
      \u0275\u0275elementStart(47, "span");
      \u0275\u0275text(48);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(49, AiInsightsComponent_Conditional_49_Template, 2, 1, "p", 23);
      \u0275\u0275conditionalCreate(50, AiInsightsComponent_Conditional_50_Template, 17, 7, "div", 24);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 25)(52, "div", 16)(53, "div", 17)(54, "h3", 26);
      \u0275\u0275text(55, "Compare Results");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "p", 20);
      \u0275\u0275text(57, "Review clarity, suggestion usefulness, level of detail, and actual response speed.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(58, "button", 27);
      \u0275\u0275listener("click", function AiInsightsComponent_Template_button_click_58_listener() {
        return ctx.showAiComparison.set(true);
      });
      \u0275\u0275element(59, "i", 28);
      \u0275\u0275elementStart(60, "span");
      \u0275\u0275text(61, "Compare Results");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(62, AiInsightsComponent_Conditional_62_Template, 39, 10, "div", 29);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_6_0;
      let tmp_11_0;
      \u0275\u0275advance();
      \u0275\u0275property("isOpen", ctx.isSidebarOpen());
      \u0275\u0275advance(16);
      \u0275\u0275conditional(ctx.aiInputError() ? 17 : -1);
      \u0275\u0275advance(12);
      \u0275\u0275property("disabled", ctx.isAiInputLoading() || !!ctx.aiInputError() || ctx.isGeminiLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.isGeminiLoading() ? "pi-spinner pi-spin" : "pi-sparkles");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isGeminiLoading() ? "Generating..." : "Generate Gemini Insights");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.geminiError() ? 33 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_6_0 = ctx.geminiInsight()) ? 34 : -1, tmp_6_0);
      \u0275\u0275advance(11);
      \u0275\u0275property("disabled", ctx.isAiInputLoading() || !!ctx.aiInputError() || ctx.isGroqLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.isGroqLoading() ? "pi-spinner pi-spin" : "pi-sparkles");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isGroqLoading() ? "Generating..." : "Generate GroqCloud Insights");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.groqError() ? 49 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_11_0 = ctx.groqInsight()) ? 50 : -1, tmp_11_0);
      \u0275\u0275advance(8);
      \u0275\u0275property("disabled", !ctx.canCompareAiResults());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.showAiComparison() && ctx.canCompareAiResults() ? 62 : -1);
    }
  }, dependencies: [CommonModule, NgClass, NavbarComponent, SidebarComponent, DatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiInsightsComponent, [{
    type: Component,
    args: [{ selector: "app-ai-insights", standalone: true, imports: [CommonModule, NavbarComponent, SidebarComponent], template: `<div class="min-h-screen flex w-full max-w-full box-border bg-gradient-to-br from-[#EDE7FF] via-[#F5EEFF] to-[#FCE7F3] relative">\r
  <app-sidebar\r
    [isOpen]="isSidebarOpen()"\r
    (closeSidebar)="toggleSidebar()"\r
  ></app-sidebar>\r
\r
  <main class="w-full max-w-full min-w-0 box-border flex-1 flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto">\r
    <app-navbar\r
      class="block w-full max-w-full min-w-0"\r
      pageTitle="AI Productivity Insights"\r
      pageSubtitle="Generate and compare personalized productivity reports."\r
      (toggleSidebar)="toggleSidebar()"\r
    ></app-navbar>\r
\r
    <button type="button" (click)="navigateToDashboard()"\r
      class="self-start mb-5 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-[#7054C8] bg-white border border-purple-200 hover:bg-purple-50 transition-all flex items-center gap-2">\r
      <i class="pi pi-arrow-left"></i>\r
      <span>Back to Dashboard</span>\r
    </button>\r
\r
    <section class="glass-card w-full max-w-full min-w-0 box-border p-5 sm:p-6 rounded-2xl mb-8 border border-white/70 shadow-sm">\r
      <div class="flex min-w-0 gap-3">\r
        <div class="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-tr from-[#7054C8] to-[#A5A0F5] text-white flex items-center justify-center shadow-md shadow-purple-500/20">\r
          <i class="pi pi-sparkles text-lg"></i>\r
        </div>\r
        <div class="min-w-0 flex-1">\r
          <h2 class="text-base font-extrabold text-[#332747]">AI Productivity Insights</h2>\r
          <p class="text-xs sm:text-sm text-[#6b5d82] mt-1 max-w-2xl">\r
            Generate a productivity report with each provider separately, then compare their results.\r
          </p>\r
        </div>\r
      </div>\r
\r
      @if (aiInputError()) {\r
        <p class="mt-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-sm break-words [overflow-wrap:anywhere]" role="alert">{{ aiInputError() }}</p>\r
      }\r
\r
      <div class="mt-5 grid w-full max-w-full min-w-0 grid-cols-1 gap-4">\r
        <article class="w-full max-w-full min-w-0 box-border p-4 sm:p-5 rounded-xl bg-white border border-purple-100">\r
          <div class="flex min-w-0 flex-col sm:flex-row sm:items-center justify-between gap-3">\r
            <div class="min-w-0">\r
              <h3 class="flex flex-wrap items-center gap-2 font-bold text-sm text-[#332747]">\r
                <span>Gemini Analysis</span>\r
                <span class="px-2 py-0.5 rounded-full bg-purple-100 text-[#7054C8] text-[10px] font-semibold">Gemini</span>\r
              </h3>\r
              <p class="text-xs text-[#6b5d82] mt-1">Get a concise daily summary and priority recommendations with Gemini.</p>\r
            </div>\r
            <button type="button" (click)="generateAiInsights('gemini')" [disabled]="isAiInputLoading() || !!aiInputError() || isGeminiLoading()"\r
              class="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#7054C8] to-[#A5A0F5] hover:opacity-95 disabled:opacity-60 transition-all flex items-center justify-center gap-2">\r
              <i class="pi" [ngClass]="isGeminiLoading() ? 'pi-spinner pi-spin' : 'pi-sparkles'"></i>\r
              <span>{{ isGeminiLoading() ? 'Generating...' : 'Generate Gemini Insights' }}</span>\r
            </button>\r
          </div>\r
          @if (geminiError()) {\r
            <p class="mt-3 p-3 rounded-xl bg-rose-50 text-rose-700 text-sm break-words [overflow-wrap:anywhere]" role="alert">{{ geminiError() }}</p>\r
          }\r
          @if (geminiInsight(); as insight) {\r
            <div class="mt-4 w-full max-w-full min-w-0 box-border p-4 sm:p-5 rounded-xl bg-white border border-purple-100 space-y-4">\r
              <section class="min-w-0">\r
                <h4 class="text-sm font-bold text-[#332747] mb-2">Daily Summary</h4>\r
                <p class="text-sm text-[#332747] leading-relaxed break-words [overflow-wrap:anywhere]">{{ insight.report.overview }}</p>\r
              </section>\r
\r
              <section class="min-w-0">\r
                <h4 class="text-sm font-bold text-[#332747] mb-3">Priority Recommendations</h4>\r
                @if (insight.report.recommendations.length) {\r
                  <div class="space-y-2">\r
                    @for (task of insight.report.recommendations; track task.taskId; let index = $index) {\r
                      <article\r
                        class="w-full max-w-full min-w-0 box-border p-3 sm:p-4 rounded-xl bg-white border border-purple-100"\r
                        [ngClass]="{\r
                          'border-l-4 border-l-rose-500': task.urgency === 'overdue',\r
                          'border-l-4 border-l-orange-400': task.urgency === 'due_today',\r
                          'border-l-4 border-l-[#A5A0F5]': task.urgency === 'approaching' || task.urgency === 'scheduled',\r
                          'border-l-4 border-l-slate-400': task.urgency === 'no_due_date'\r
                        }"\r
                      >\r
                        <div class="flex min-w-0 flex-col sm:flex-row sm:items-start sm:justify-between gap-2">\r
                          <h5 class="min-w-0 break-words [overflow-wrap:anywhere] text-sm font-bold text-[#332747]">{{ task.title }}</h5>\r
                          <div class="flex flex-wrap gap-1">\r
                            @if (index === 0) {\r
                              <span class="self-start px-2.5 py-1 rounded-full bg-purple-100 text-[#7054C8] text-[11px] font-bold">Start here</span>\r
                            }\r
                            @if (task.urgency === 'overdue' || task.urgency === 'due_today' || task.urgency === 'approaching') {\r
                              <span\r
                                class="self-start px-2.5 py-1 rounded-full text-[11px] font-bold"\r
                                [ngClass]="{\r
                                  'bg-rose-50 text-rose-700': task.urgency === 'overdue',\r
                                  'bg-orange-50 text-orange-700': task.urgency === 'due_today',\r
                                  'bg-purple-100 text-[#7054C8]': task.urgency === 'approaching'\r
                                }"\r
                              >{{ urgencyLabel(task.urgency) }}</span>\r
                            }\r
                          </div>\r
                        </div>\r
                        <div class="flex flex-wrap gap-2 mt-2">\r
                          <span class="px-2.5 py-1 rounded-lg bg-purple-100 text-[#7054C8] text-xs font-semibold">Due: {{ task.dueDateLabel }}</span>\r
                          @if (task.priority) {\r
                            <span class="px-2.5 py-1 rounded-lg bg-purple-100 text-[#7054C8] text-xs font-semibold">{{ task.priority }} priority</span>\r
                          }\r
                        </div>\r
                        <div class="mt-3">\r
                          <h6 class="text-xs font-bold text-[#332747]">Next step</h6>\r
                          <p class="text-sm text-[#332747] leading-relaxed mt-1 break-words [overflow-wrap:anywhere]">{{ task.nextStep }}</p>\r
                        </div>\r
                      </article>\r
                    }\r
                  </div>\r
                } @else {\r
                  <p class="text-sm text-[#6b5d82]">No pending tasks require attention right now.</p>\r
                }\r
              </section>\r
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mt-3">\r
                <p class="text-xs font-semibold text-[#7054C8]">Response time: {{ insight.latencyMs }} ms</p>\r
                <p class="text-xs text-[#6b5d82]">Last generated: {{ geminiGeneratedAt() | date:'h:mm a' }}</p>\r
              </div>\r
            </div>\r
          }\r
        </article>\r
\r
        <article class="w-full max-w-full min-w-0 box-border p-4 sm:p-5 rounded-xl bg-white border border-purple-100">\r
          <div class="flex min-w-0 flex-col sm:flex-row sm:items-center justify-between gap-3">\r
            <div class="min-w-0">\r
              <h3 class="flex flex-wrap items-center gap-2 font-bold text-sm text-[#332747]">\r
                <span>GroqCloud Analysis</span>\r
                <span class="px-2 py-0.5 rounded-full bg-purple-100 text-[#7054C8] text-[10px] font-semibold">GroqCloud</span>\r
              </h3>\r
              <p class="text-xs text-[#6b5d82] mt-1">Get a concise daily summary and priority recommendations with GroqCloud.</p>\r
            </div>\r
            <button type="button" (click)="generateAiInsights('groq')" [disabled]="isAiInputLoading() || !!aiInputError() || isGroqLoading()"\r
              class="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#7054C8] to-[#A5A0F5] hover:opacity-95 disabled:opacity-60 transition-all flex items-center justify-center gap-2">\r
              <i class="pi" [ngClass]="isGroqLoading() ? 'pi-spinner pi-spin' : 'pi-sparkles'"></i>\r
              <span>{{ isGroqLoading() ? 'Generating...' : 'Generate GroqCloud Insights' }}</span>\r
            </button>\r
          </div>\r
          @if (groqError()) {\r
            <p class="mt-3 p-3 rounded-xl bg-rose-50 text-rose-700 text-sm break-words [overflow-wrap:anywhere]" role="alert">{{ groqError() }}</p>\r
          }\r
          @if (groqInsight(); as insight) {\r
            <div class="mt-4 w-full max-w-full min-w-0 box-border p-4 sm:p-5 rounded-xl bg-white border border-purple-100 space-y-4">\r
              <section class="min-w-0">\r
                <h4 class="text-sm font-bold text-[#332747] mb-2">Daily Summary</h4>\r
                <p class="text-sm text-[#332747] leading-relaxed break-words [overflow-wrap:anywhere]">{{ insight.report.overview }}</p>\r
              </section>\r
\r
              <section class="min-w-0">\r
                <h4 class="text-sm font-bold text-[#332747] mb-3">Priority Recommendations</h4>\r
                @if (insight.report.recommendations.length) {\r
                  <div class="space-y-2">\r
                    @for (task of insight.report.recommendations; track task.taskId; let index = $index) {\r
                      <article\r
                        class="w-full max-w-full min-w-0 box-border p-3 sm:p-4 rounded-xl bg-white border border-purple-100"\r
                        [ngClass]="{\r
                          'border-l-4 border-l-rose-500': task.urgency === 'overdue',\r
                          'border-l-4 border-l-orange-400': task.urgency === 'due_today',\r
                          'border-l-4 border-l-[#A5A0F5]': task.urgency === 'approaching' || task.urgency === 'scheduled',\r
                          'border-l-4 border-l-slate-400': task.urgency === 'no_due_date'\r
                        }"\r
                      >\r
                        <div class="flex min-w-0 flex-col sm:flex-row sm:items-start sm:justify-between gap-2">\r
                          <h5 class="min-w-0 break-words [overflow-wrap:anywhere] text-sm font-bold text-[#332747]">{{ task.title }}</h5>\r
                          <div class="flex flex-wrap gap-1">\r
                            @if (index === 0) {\r
                              <span class="self-start px-2.5 py-1 rounded-full bg-purple-100 text-[#7054C8] text-[11px] font-bold">Start here</span>\r
                            }\r
                            @if (task.urgency === 'overdue' || task.urgency === 'due_today' || task.urgency === 'approaching') {\r
                              <span\r
                                class="self-start px-2.5 py-1 rounded-full text-[11px] font-bold"\r
                                [ngClass]="{\r
                                  'bg-rose-50 text-rose-700': task.urgency === 'overdue',\r
                                  'bg-orange-50 text-orange-700': task.urgency === 'due_today',\r
                                  'bg-purple-100 text-[#7054C8]': task.urgency === 'approaching'\r
                                }"\r
                              >{{ urgencyLabel(task.urgency) }}</span>\r
                            }\r
                          </div>\r
                        </div>\r
                        <div class="flex flex-wrap gap-2 mt-2">\r
                          <span class="px-2.5 py-1 rounded-lg bg-purple-100 text-[#7054C8] text-xs font-semibold">Due: {{ task.dueDateLabel }}</span>\r
                          @if (task.priority) {\r
                            <span class="px-2.5 py-1 rounded-lg bg-purple-100 text-[#7054C8] text-xs font-semibold">{{ task.priority }} priority</span>\r
                          }\r
                        </div>\r
                        <div class="mt-3">\r
                          <h6 class="text-xs font-bold text-[#332747]">Next step</h6>\r
                          <p class="text-sm text-[#332747] leading-relaxed mt-1 break-words [overflow-wrap:anywhere]">{{ task.nextStep }}</p>\r
                        </div>\r
                      </article>\r
                    }\r
                  </div>\r
                } @else {\r
                  <p class="text-sm text-[#6b5d82]">No pending tasks require attention right now.</p>\r
                }\r
              </section>\r
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mt-3">\r
                <p class="text-xs font-semibold text-[#7054C8]">Response time: {{ insight.latencyMs }} ms</p>\r
                <p class="text-xs text-[#6b5d82]">Last generated: {{ groqGeneratedAt() | date:'h:mm a' }}</p>\r
              </div>\r
            </div>\r
          }\r
        </article>\r
      </div>\r
\r
      <div class="mt-5 w-full max-w-full min-w-0 box-border p-4 sm:p-5 rounded-xl bg-white border border-purple-100">\r
        <div class="flex min-w-0 flex-col sm:flex-row sm:items-center justify-between gap-3">\r
          <div class="min-w-0">\r
            <h3 class="font-bold text-sm text-[#332747]">Compare Results</h3>\r
            <p class="text-xs text-[#6b5d82] mt-1">Review clarity, suggestion usefulness, level of detail, and actual response speed.</p>\r
          </div>\r
          <button type="button" (click)="showAiComparison.set(true)" [disabled]="!canCompareAiResults()"\r
            class="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-[#7054C8] bg-white border border-purple-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2">\r
            <i class="pi pi-chart-bar"></i>\r
            <span>Compare Results</span>\r
          </button>\r
        </div>\r
        @if (showAiComparison() && canCompareAiResults()) {\r
          <div class="mt-4 w-full max-w-full min-w-0">\r
            <table class="w-full max-w-full table-fixed text-left border-separate border-spacing-0">\r
              <thead>\r
                <tr class="text-xs text-[#6b5d82]">\r
                  <th class="w-[28%] p-2 sm:p-3 border-b border-purple-100 break-words [overflow-wrap:anywhere]">Comparison</th>\r
                  <th class="p-2 sm:p-3 border-b border-purple-100 break-words [overflow-wrap:anywhere]">Gemini</th>\r
                  <th class="p-2 sm:p-3 border-b border-purple-100 break-words [overflow-wrap:anywhere]">GroqCloud</th>\r
                </tr>\r
              </thead>\r
              <tbody class="text-sm text-[#332747]">\r
                <tr>\r
                  <th class="p-2 sm:p-3 w-[28%] align-top text-xs font-bold break-words [overflow-wrap:anywhere]">Response clarity</th>\r
                  <td class="p-2 sm:p-3 align-top whitespace-pre-line break-words [overflow-wrap:anywhere]">{{ getReport(geminiInsight()!.summary) }}</td>\r
                  <td class="p-2 sm:p-3 align-top whitespace-pre-line break-words [overflow-wrap:anywhere]">{{ getReport(groqInsight()!.summary) }}</td>\r
                </tr>\r
                <tr>\r
                  <th class="p-2 sm:p-3 w-[28%] align-top text-xs font-bold break-words [overflow-wrap:anywhere]">Suggestion quality &amp; usefulness</th>\r
                  <td class="p-2 sm:p-3 align-top whitespace-pre-line break-words [overflow-wrap:anywhere]">{{ getSuggestions(geminiInsight()!.summary) }}</td>\r
                  <td class="p-2 sm:p-3 align-top whitespace-pre-line break-words [overflow-wrap:anywhere]">{{ getSuggestions(groqInsight()!.summary) }}</td>\r
                </tr>\r
                <tr>\r
                  <th class="p-2 sm:p-3 w-[28%] align-top text-xs font-bold break-words [overflow-wrap:anywhere]">Level of detail</th>\r
                  <td class="p-2 sm:p-3 align-top break-words [overflow-wrap:anywhere]">{{ getWordCount(geminiInsight()!.summary) }} words &middot; {{ getSuggestionCount(geminiInsight()!.summary) }} suggestions</td>\r
                  <td class="p-2 sm:p-3 align-top break-words [overflow-wrap:anywhere]">{{ getWordCount(groqInsight()!.summary) }} words &middot; {{ getSuggestionCount(groqInsight()!.summary) }} suggestions</td>\r
                </tr>\r
                <tr>\r
                  <th class="p-2 sm:p-3 w-[28%] align-top text-xs font-bold break-words [overflow-wrap:anywhere]">Response time</th>\r
                  <td class="p-2 sm:p-3 align-top font-semibold text-[#7054C8]">{{ geminiInsight()!.latencyMs }} ms</td>\r
                  <td class="p-2 sm:p-3 align-top font-semibold text-[#7054C8]">{{ groqInsight()!.latencyMs }} ms</td>\r
                </tr>\r
              </tbody>\r
            </table>\r
          </div>\r
        }\r
      </div>\r
    </section>\r
  </main>\r
</div>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiInsightsComponent, { className: "AiInsightsComponent", filePath: "src/app/components/user/ai-insights/ai-insights.component.ts", lineNumber: 15 });
})();
export {
  AiInsightsComponent
};
//# debugId=cc567d04-8424-5de0-a7cb-95d721610e85
//# sourceMappingURL=chunk-CB27VJZG.js.map
