import {
  TaskService
} from "./chunk-NT55EZFW.js";
import {
  Toast
} from "./chunk-JQ5P6KK4.js";
import {
  Dialog
} from "./chunk-EYEPYGZ5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-J7F7AXT7.js";
import {
  ThemeService
} from "./chunk-7YKP5DFM.js";
import {
  MessageService
} from "./chunk-MRFW7QM6.js";
import {
  CommonModule,
  DatePipe,
  HttpClient,
  NgClass,
  RouterLink,
  UpperCasePipe,
  environment
} from "./chunk-7ZAZZXYT.js";
import {
  Component,
  Injectable,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MEIOYS3R.js";
import {
  __spreadValues
} from "./chunk-7PLCLRNK.js";

// src/app/services/ai-planner.service.ts
var AiPlannerService = class _AiPlannerService {
  constructor(http) {
    this.http = http;
  }
  http;
  apiUrl = `${environment.apiUrl}/ai`;
  // Generate an initial AI plan
  generatePlan(request) {
    return this.http.post(`${this.apiUrl}/generate-plan`, request);
  }
  // Save an approved initial plan
  savePlan(provider, plan, dailyMinutes, experience, challenges) {
    return this.http.post(`${this.apiUrl}/save-plan`, {
      provider,
      plan,
      dailyMinutes,
      experience,
      challenges
    });
  }
  // Retrieve saved goals
  getGoals() {
    return this.http.get(`${this.apiUrl}/goals`);
  }
  // Generate an adaptive revised plan
  reschedule(goalId, request) {
    return this.http.post(`${this.apiUrl}/goals/${goalId}/reschedule`, request);
  }
  // Apply an approved revised plan
  applyReschedule(goalId, proposal) {
    return this.http.post(`${this.apiUrl}/goals/${goalId}/apply-reschedule`, { proposal });
  }
  // Delete a goal and its associated tasks
  deleteGoal(goalId) {
    return this.http.delete(`${this.apiUrl}/goals/${goalId}`);
  }
  static \u0275fac = function AiPlannerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiPlannerService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AiPlannerService, factory: _AiPlannerService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiPlannerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/components/user/ai-planner/ai-planner.component.ts
var _c0 = () => ({ width: "94vw", maxWidth: "1000px" });
var _c1 = () => ({ maxHeight: "78vh", overflow: "auto" });
var _c2 = () => ({ width: "94vw", maxWidth: "1200px" });
var _c3 = () => ({ width: "92vw", maxWidth: "440px" });
var _forTrack0 = ($index, $item) => $item.id;
function AiPlannerComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AiPlannerComponent_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 93);
    \u0275\u0275element(2, "i", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5, "Processing your request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Please wait while your workspace is updated.");
    \u0275\u0275elementEnd()()();
  }
}
function AiPlannerComponent_Conditional_123_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 78);
  }
}
function AiPlannerComponent_Conditional_133_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 78);
  }
}
function AiPlannerComponent_Conditional_139_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 94);
    \u0275\u0275text(1, " Processing... ");
  }
}
function AiPlannerComponent_Conditional_140_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 10);
    \u0275\u0275text(1, " Generate AI Plan ");
    \u0275\u0275element(2, "i", 95);
  }
}
function AiPlannerComponent_Conditional_141_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102)(1, "div", 104)(2, "span");
    \u0275\u0275text(3, "DAY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "article", 105)(7, "div", 106)(8, "h3");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 107);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 108)(15, "span");
    \u0275\u0275element(16, "i", 109);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275element(19, "i", 16);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "date");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const task_r4 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(task_r4.day);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(task_r4.title);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-priority", task_r4.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r4.priority, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r4.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", task_r4.estimatedMinutes, " minutes ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(21, 7, task_r4.dueDate, "dd MMM yyyy"), " ");
  }
}
function AiPlannerComponent_Conditional_141_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AiPlannerComponent_Conditional_141_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 94);
    \u0275\u0275text(1, " Saving plan... ");
  }
}
function AiPlannerComponent_Conditional_141_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Approve & Save Plan ");
  }
}
function AiPlannerComponent_Conditional_141_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-dialog", 96);
    \u0275\u0275listener("visibleChange", function AiPlannerComponent_Conditional_141_Template_p_dialog_visibleChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!$event && ctx_r1.cancelGeneratedPlan());
    });
    \u0275\u0275elementStart(1, "section", 97)(2, "div", 59)(3, "div", 98);
    \u0275\u0275element(4, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Review your plan before saving.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 100)(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 101);
    \u0275\u0275repeaterCreate(23, AiPlannerComponent_Conditional_141_For_24_Template, 22, 10, "div", 102, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, AiPlannerComponent_Conditional_141_Conditional_25_Template, 2, 1, "div", 56);
    \u0275\u0275elementStart(26, "button", 103);
    \u0275\u0275listener("click", function AiPlannerComponent_Conditional_141_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.savePlan());
    });
    \u0275\u0275conditionalCreate(27, AiPlannerComponent_Conditional_141_Conditional_27_Template, 2, 0)(28, AiPlannerComponent_Conditional_141_Conditional_28_Template, 1, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const result_r5 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(21, _c0));
    \u0275\u0275property("visible", true)("modal", true)("draggable", false)("resizable", false)("closable", !ctx_r1.loading())("closeOnEscape", !ctx_r1.loading())("dismissableMask", false)("contentStyle", \u0275\u0275pureFunction0(22, _c1));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(result_r5.plan.goal);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Provider: ", \u0275\u0275pipeBind1(13, 19, result_r5.provider));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Model: ", result_r5.model);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Response time: ", result_r5.responseTime, "s");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Duration: ", result_r5.plan.totalDays, " days");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Deadline: ", result_r5.plan.endDate);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(result_r5.plan.tasks);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.error() ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 27 : 28);
  }
}
function AiPlannerComponent_For_156_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 116)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", task_r8.dueDate, " \xB7 ", task_r8.estimatedMinutes, " min ");
    \u0275\u0275advance();
    \u0275\u0275classProp("completed", task_r8.status === "Completed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r8.status, " ");
  }
}
function AiPlannerComponent_For_156_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 88)(1, "div", 110)(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 111)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 112);
    \u0275\u0275listener("click", function AiPlannerComponent_For_156_Template_button_click_7_listener() {
      const goal_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeleteGoal(goal_r7));
    });
    \u0275\u0275element(8, "i", 113);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 114);
    \u0275\u0275element(10, "div", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 100)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "details")(22, "summary");
    \u0275\u0275text(23, "View goal tasks");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(24, AiPlannerComponent_For_156_For_25_Template, 8, 6, "div", 116, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 117);
    \u0275\u0275listener("click", function AiPlannerComponent_For_156_Template_button_click_26_listener() {
      const goal_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReschedule(goal_r7));
    });
    \u0275\u0275element(27, "i", 18);
    \u0275\u0275text(28, " Adapt Schedule ");
    \u0275\u0275element(29, "i", 95);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const goal_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(goal_r7.goal);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", goal_r7.progress.progressPercentage, "% ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", goal_r7.progress.progressPercentage, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", goal_r7.progress.completedObjectives, " of ", goal_r7.progress.totalObjectives, " objectives completed ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Deadline: ", goal_r7.deadline);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", goal_r7.dailyMinutes, " min/day");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 11, goal_r7.provider));
    \u0275\u0275advance(5);
    \u0275\u0275repeater(goal_r7.tasks);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading() || goal_r7.progress.pendingObjectives === 0);
  }
}
function AiPlannerComponent_ForEmpty_157_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 118);
    \u0275\u0275element(2, "i", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Your journey starts here");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, " Create your first personalized plan and start working towards your goals. ");
    \u0275\u0275elementEnd()();
  }
}
function AiPlannerComponent_Conditional_158_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275element(1, "i", 94);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Updating your schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Please wait while AI processes your request.");
    \u0275\u0275elementEnd()();
  }
}
function AiPlannerComponent_Conditional_158_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Revised Schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Your updated schedule and feasibility analysis will appear here.");
    \u0275\u0275elementEnd()();
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 140);
    \u0275\u0275text(1, " Achievable ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 141);
    \u0275\u0275text(1, " Insufficient Time ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const proposal_r10 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", proposal_r10.message, " ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", plan_r12.limitations, " ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 105)(1, "div", 106)(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 107);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 108)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r13 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Day ", task_r13.day, " \u2014 ", task_r13.title, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-priority", task_r13.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r13.priority, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r13.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", task_r13.estimatedMinutes, " minutes");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Due: ", task_r13.dueDate);
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 94);
    \u0275\u0275text(1, " Applying plan... ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Approve & Apply Revised Plan ");
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Revised Schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 100)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p");
    \u0275\u0275text(13, "Completed tasks will be preserved.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_14_Template, 2, 1, "div", 142);
    \u0275\u0275elementStart(15, "div", 143);
    \u0275\u0275repeaterCreate(16, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_For_17_Template, 13, 7, "article", 105, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 144);
    \u0275\u0275listener("click", function AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.applyReschedule());
    });
    \u0275\u0275conditionalCreate(19, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_19_Template, 2, 0)(20, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Conditional_20_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r12 = ctx;
    const proposal_r10 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Provider: ", \u0275\u0275pipeBind1(5, 7, proposal_r10.provider));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Response time: ", proposal_r10.responseTime, "s");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Existing progress: ", proposal_r10.previousProgress, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Deadline: ", plan_r12.endDate);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(plan_r12.limitations ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(plan_r12.tasks);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 19 : 20);
  }
}
function AiPlannerComponent_Conditional_158_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 135)(1, "div", 136)(2, "h3");
    \u0275\u0275text(3, "Schedule Feasibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 137);
    \u0275\u0275conditionalCreate(5, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_5_Template, 2, 0)(6, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_6_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 138)(8, "div")(9, "span");
    \u0275\u0275text(10, "Required time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "span");
    \u0275\u0275text(15, "Available time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div")(19, "span");
    \u0275\u0275text(20, "Time shortage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div")(24, "span");
    \u0275\u0275text(25, "Recommended duration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "strong");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(28, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_28_Template, 2, 1, "div", 139)(29, AiPlannerComponent_Conditional_158_Conditional_50_Conditional_29_Template, 21, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_13_0;
    const proposal_r10 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275classProp("feasible", proposal_r10.feasibility.isFeasible)("infeasible", !proposal_r10.feasibility.isFeasible);
    \u0275\u0275advance();
    \u0275\u0275conditional(proposal_r10.feasibility.isFeasible ? 5 : 6);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", proposal_r10.feasibility.requiredMinutes, " min ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", proposal_r10.feasibility.availableMinutes, " min ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", proposal_r10.feasibility.shortageMinutes, " min ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", proposal_r10.feasibility.recommendedDays, " days ");
    \u0275\u0275advance();
    \u0275\u0275conditional(proposal_r10.status === "INSUFFICIENT_TIME" ? 28 : (tmp_13_0 = proposal_r10.revisedPlan) ? 29 : -1, tmp_13_0);
  }
}
function AiPlannerComponent_Conditional_158_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-dialog", 120);
    \u0275\u0275listener("visibleChange", function AiPlannerComponent_Conditional_158_Template_p_dialog_visibleChange_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!$event && ctx_r1.cancelReschedule());
    });
    \u0275\u0275elementStart(1, "section", 121)(2, "div", 59)(3, "div")(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 122);
    \u0275\u0275element(9, "i", 123);
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, " Your completed tasks and existing progress will be preserved. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 124)(13, "form", 63, 1);
    \u0275\u0275listener("ngSubmit", function AiPlannerComponent_Conditional_158_Template_form_ngSubmit_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.generateReschedule());
    });
    \u0275\u0275elementStart(15, "div", 64)(16, "div", 67)(17, "label");
    \u0275\u0275text(18, "Reschedule from");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 125);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Conditional_158_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rescheduleForm.currentDate, $event) || (ctx_r1.rescheduleForm.currentDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 67)(21, "label");
    \u0275\u0275text(22, "Revised deadline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 126);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Conditional_158_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rescheduleForm.deadline, $event) || (ctx_r1.rescheduleForm.deadline = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 67)(25, "label");
    \u0275\u0275text(26, "Daily availability (minutes)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "input", 69);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Conditional_158_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rescheduleForm.dailyMinutes, $event) || (ctx_r1.rescheduleForm.dailyMinutes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 67)(29, "label");
    \u0275\u0275text(30, "AI Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "select", 127);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Conditional_158_Template_select_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rescheduleForm.provider, $event) || (ctx_r1.rescheduleForm.provider = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(32, "option", 128);
    \u0275\u0275text(33, "Google Gemini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 129);
    \u0275\u0275text(35, "Groq");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 65)(37, "label");
    \u0275\u0275text(38, "Reason for rescheduling");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "textarea", 130);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Conditional_158_Template_textarea_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.rescheduleForm.reason, $event) || (ctx_r1.rescheduleForm.reason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(40, "                        ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 131)(42, "button", 132);
    \u0275\u0275text(43, " Generate Revised Plan ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "button", 133);
    \u0275\u0275listener("click", function AiPlannerComponent_Conditional_158_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelReschedule());
    });
    \u0275\u0275text(45, " Cancel ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 134);
    \u0275\u0275conditionalCreate(47, AiPlannerComponent_Conditional_158_Conditional_47_Template, 6, 0, "div", 89)(48, AiPlannerComponent_Conditional_158_Conditional_48_Template, 2, 1, "div", 56)(49, AiPlannerComponent_Conditional_158_Conditional_49_Template, 6, 0, "div", 89);
    \u0275\u0275conditionalCreate(50, AiPlannerComponent_Conditional_158_Conditional_50_Template, 30, 10, "div", 135);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_30_0;
    const goal_r14 = ctx;
    const adaptiveForm_r15 = \u0275\u0275reference(14);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(23, _c2));
    \u0275\u0275property("visible", true)("modal", true)("draggable", false)("resizable", false)("closable", !ctx_r1.loading())("closeOnEscape", !ctx_r1.loading())("dismissableMask", false)("contentStyle", \u0275\u0275pureFunction0(24, _c1));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(goal_r14.goal);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Current progress: ", goal_r14.progress.progressPercentage, "%");
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rescheduleForm.currentDate);
    \u0275\u0275property("min", goal_r14.startDate);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rescheduleForm.deadline);
    \u0275\u0275property("min", ctx_r1.rescheduleForm.currentDate);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rescheduleForm.dailyMinutes);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rescheduleForm.provider);
    \u0275\u0275control();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.rescheduleForm.reason);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", adaptiveForm_r15.invalid || ctx_r1.loading());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 47 : ctx_r1.error() ? 48 : !ctx_r1.revisedProposal() ? 49 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_30_0 = ctx_r1.revisedProposal()) ? 50 : -1, tmp_30_0);
  }
}
function AiPlannerComponent_Conditional_159_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function AiPlannerComponent_Conditional_159_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 94);
    \u0275\u0275text(1, " Deleting... ");
  }
}
function AiPlannerComponent_Conditional_159_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 113);
    \u0275\u0275text(1, " Delete Goal ");
  }
}
function AiPlannerComponent_Conditional_159_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-dialog", 145);
    \u0275\u0275listener("visibleChange", function AiPlannerComponent_Conditional_159_Template_p_dialog_visibleChange_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!$event && ctx_r1.cancelDeleteGoal());
    });
    \u0275\u0275elementStart(1, "div", 146)(2, "div", 147);
    \u0275\u0275element(3, "i", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Delete this goal?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11, "This action cannot be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, AiPlannerComponent_Conditional_159_Conditional_12_Template, 2, 1, "div", 139);
    \u0275\u0275elementStart(13, "div", 148)(14, "button", 133);
    \u0275\u0275listener("click", function AiPlannerComponent_Conditional_159_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelDeleteGoal());
    });
    \u0275\u0275text(15, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 149);
    \u0275\u0275listener("click", function AiPlannerComponent_Conditional_159_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteGoal());
    });
    \u0275\u0275conditionalCreate(17, AiPlannerComponent_Conditional_159_Conditional_17_Template, 2, 0)(18, AiPlannerComponent_Conditional_159_Conditional_18_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const goal_r17 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(15, _c3));
    \u0275\u0275property("visible", true)("modal", true)("draggable", false)("resizable", false)("closable", !ctx_r1.loading())("closeOnEscape", !ctx_r1.loading())("dismissableMask", false);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(goal_r17.goal);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" This will permanently delete this goal and all its ", goal_r17.tasks.length, " associated tasks, including completed tasks. ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.error() ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 17 : 18);
  }
}
var AiPlannerComponent = class _AiPlannerComponent {
  aiService = inject(AiPlannerService);
  taskService = inject(TaskService);
  messageService = inject(MessageService);
  themeService = inject(ThemeService);
  loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  error = signal(
    "",
    ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  success = signal(
    "",
    ...ngDevMode ? [{ debugName: "success" }] : (
      /* istanbul ignore next */
      []
    )
  );
  goals = signal(
    [],
    ...ngDevMode ? [{ debugName: "goals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  generatedPlan = signal(
    null,
    ...ngDevMode ? [{ debugName: "generatedPlan" }] : (
      /* istanbul ignore next */
      []
    )
  );
  revisedProposal = signal(
    null,
    ...ngDevMode ? [{ debugName: "revisedProposal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedGoal = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedGoal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  goalToDelete = signal(
    null,
    ...ngDevMode ? [{ debugName: "goalToDelete" }] : (
      /* istanbul ignore next */
      []
    )
  );
  generatedRequest = null;
  form = {
    provider: "gemini",
    goal: "",
    totalDays: 7,
    dailyMinutes: 30,
    experience: "Beginner",
    challenges: "",
    startDate: this.today()
  };
  rescheduleForm = {
    provider: "gemini",
    currentDate: this.today(),
    deadline: "",
    dailyMinutes: 30,
    reason: ""
  };
  ngOnInit() {
    this.loadGoals();
  }
  today() {
    const date = /* @__PURE__ */ new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  clearMessages() {
    this.error.set("");
    this.success.set("");
  }
  showSuccess(message) {
    this.messageService.add({
      severity: "success",
      summary: "Success",
      detail: message,
      life: 4e3
    });
  }
  loadGoals() {
    this.aiService.getGoals().subscribe({
      next: (goals) => this.goals.set(goals),
      error: (err) => this.error.set(err.error?.message || "Unable to load goals.")
    });
  }
  generatePlan() {
    if (this.loading())
      return;
    this.clearMessages();
    if (!this.form.goal.trim()) {
      this.error.set("Please enter your goal.");
      return;
    }
    this.generatedPlan.set(null);
    this.generatedRequest = null;
    this.loading.set(true);
    const request = __spreadValues({}, this.form);
    this.aiService.generatePlan(request).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.generatedRequest = request;
        this.generatedPlan.set(response);
      },
      error: (err) => this.error.set(err.error?.message || "Unable to generate plan.")
    });
  }
  cancelGeneratedPlan() {
    if (this.loading())
      return;
    this.generatedPlan.set(null);
    this.generatedRequest = null;
    this.clearMessages();
  }
  savePlan() {
    const result = this.generatedPlan();
    const request = this.generatedRequest;
    if (!result || !request || this.loading())
      return;
    this.clearMessages();
    this.loading.set(true);
    this.aiService.savePlan(result.provider, result.plan, request.dailyMinutes, request.experience, request.challenges || "None").pipe(finalize(() => this.loading.set(false))).subscribe({
      next: () => {
        this.generatedPlan.set(null);
        this.generatedRequest = null;
        this.showSuccess("Goal and tasks saved successfully.");
        this.loadGoals();
        this.refreshTasks();
      },
      error: (err) => this.error.set(err.error?.message || "Unable to save plan.")
    });
  }
  openReschedule(goal) {
    if (this.loading())
      return;
    this.clearMessages();
    this.selectedGoal.set(goal);
    this.revisedProposal.set(null);
    this.rescheduleForm = {
      provider: goal.provider,
      currentDate: this.today(),
      deadline: goal.deadline,
      dailyMinutes: goal.dailyMinutes,
      reason: ""
    };
  }
  generateReschedule() {
    const goal = this.selectedGoal();
    if (!goal || this.loading())
      return;
    this.clearMessages();
    this.revisedProposal.set(null);
    this.loading.set(true);
    this.aiService.reschedule(goal.id, __spreadValues({}, this.rescheduleForm)).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.revisedProposal.set(response);
      },
      error: (err) => this.error.set(err.error?.message || "Unable to generate revised plan.")
    });
  }
  applyReschedule() {
    const goal = this.selectedGoal();
    const proposal = this.revisedProposal();
    if (!goal || !proposal || proposal.status !== "SUCCESS" || this.loading())
      return;
    this.clearMessages();
    this.loading.set(true);
    this.aiService.applyReschedule(goal.id, proposal).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.selectedGoal.set(null);
        this.revisedProposal.set(null);
        this.showSuccess(response.message);
        this.loadGoals();
        this.refreshTasks();
      },
      error: (err) => this.error.set(err.error?.message || "Unable to apply revised plan.")
    });
  }
  cancelReschedule() {
    if (this.loading())
      return;
    this.selectedGoal.set(null);
    this.revisedProposal.set(null);
  }
  openDeleteGoal(goal) {
    if (this.loading())
      return;
    this.clearMessages();
    this.goalToDelete.set(goal);
  }
  cancelDeleteGoal() {
    if (this.loading())
      return;
    this.goalToDelete.set(null);
    this.clearMessages();
  }
  confirmDeleteGoal() {
    const goal = this.goalToDelete();
    if (!goal || this.loading())
      return;
    this.clearMessages();
    this.loading.set(true);
    this.aiService.deleteGoal(goal.id).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: () => {
        this.goalToDelete.set(null);
        this.goals.update((goals) => goals.filter((item) => item.id !== goal.id));
        this.showSuccess("Goal and associated tasks deleted successfully.");
        this.loadGoals();
        this.refreshTasks();
      },
      error: (err) => this.error.set(err.error?.message || "Unable to delete goal.")
    });
  }
  refreshTasks() {
    this.taskService.getTasks().subscribe({
      error: () => this.error.set("Changes saved, but dashboard refresh failed.")
    });
  }
  static \u0275fac = function AiPlannerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiPlannerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiPlannerComponent, selectors: [["app-ai-planner"]], features: [\u0275\u0275ProvidersFeature([MessageService])], decls: 166, vars: 28, consts: [["goalForm", "ngForm"], ["adaptiveForm", "ngForm"], ["position", "top-right"], [1, "planner-page"], [1, "planner-header"], [1, "workspace-nav"], ["routerLink", "/user/dashboard", "aria-label", "Back to dashboard", 1, "back-link", "floating-back"], [1, "pi", "pi-arrow-left"], [1, "workspace-actions"], [1, "workspace-label"], [1, "pi", "pi-sparkles"], ["type", "button", 1, "theme-toggle", 3, "click"], [1, "pi", 3, "ngClass"], [1, "planner-hero"], [1, "hero-content"], [1, "hero-tags"], [1, "pi", "pi-calendar"], [1, "pi", "pi-chart-line"], [1, "pi", "pi-sync"], ["aria-hidden", "true", 1, "hero-art"], ["viewBox", "0 0 420 260", "xmlns", "http://www.w3.org/2000/svg"], ["cx", "228", "cy", "236", "rx", "174", "ry", "12", "fill", "#241634", "opacity", ".25"], ["d", "M32 207 Q140 100 225 190 T408 130 L408 235 H32Z", "fill", "#f4a68e", "opacity", ".25"], ["transform", "translate(104 20) rotate(-6 100 100)"], ["x", "10", "y", "14", "width", "204", "height", "196", "rx", "16", "fill", "#49336e"], ["width", "204", "height", "196", "rx", "16", "fill", "#fff0e5"], ["d", "M16 0 H188 Q204 0 204 16 V48 H0 V16 Q0 0 16 0Z", "fill", "#aa91e3"], ["fill", "none", "stroke", "#58417f", "stroke-width", "8", "stroke-linecap", "round"], ["d", "M44 16 V-5 Q44 -17 55 -17 T66 -5 V16"], ["d", "M139 16 V-5 Q139 -17 150 -17 T161 -5 V16"], ["fill", "#e5cde4"], ["x", "20", "y", "65", "width", "45", "height", "32", "rx", "5"], ["x", "79", "y", "65", "width", "45", "height", "32", "rx", "5"], ["x", "138", "y", "65", "width", "45", "height", "32", "rx", "5"], ["x", "20", "y", "110", "width", "45", "height", "32", "rx", "5"], ["x", "79", "y", "110", "width", "45", "height", "32", "rx", "5"], ["x", "138", "y", "110", "width", "45", "height", "32", "rx", "5"], ["x", "20", "y", "155", "width", "45", "height", "23", "rx", "5"], ["x", "79", "y", "155", "width", "45", "height", "23", "rx", "5"], ["fill", "none", "stroke", "#6750a1", "stroke-width", "5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M30 80 l10 9 16 -18"], ["d", "M89 80 l10 9 16 -18"], ["d", "M148 125 l10 9 16 -18"], ["transform", "translate(293 117)"], ["x", "0", "y", "65", "width", "24", "height", "52", "rx", "5", "fill", "#82b9d5"], ["x", "34", "y", "38", "width", "24", "height", "79", "rx", "5", "fill", "#b5a2ee"], ["x", "68", "y", "4", "width", "24", "height", "113", "rx", "5", "fill", "#f1ad8b"], ["d", "M-7 119 H100", "stroke", "#f9dfdb", "stroke-width", "4", "stroke-linecap", "round"], ["transform", "translate(87 181)"], ["r", "57", "fill", "#63458b"], ["r", "49", "fill", "#f8d6b7"], ["r", "36", "fill", "#8d70c3"], ["r", "23", "fill", "#f8d6b7"], ["r", "10", "fill", "#63458b"], ["d", "M0 0 L49 -49", "stroke", "#49336e", "stroke-width", "6", "stroke-linecap", "round"], ["d", "M49 -49 l-3 18 19 -3 -5 -11Z", "fill", "#f4a68e"], ["role", "alert", 1, "alert", "error-alert"], ["role", "status", 1, "loading-banner"], [1, "planner-card", "creation-card"], [1, "section-heading"], [1, "section-icon"], [1, "pi", "pi-bullseye"], [1, "section-eyebrow"], [3, "ngSubmit"], [1, "form-grid"], [1, "form-field", "full-width"], ["name", "goal", "placeholder", "e.g. Learn Python programming", "maxlength", "1000", "required", "", 3, "ngModelChange", "ngModel"], [1, "form-field"], ["type", "number", "name", "totalDays", "min", "1", "max", "90", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "dailyMinutes", "min", "5", "max", "1440", "required", "", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "startDate", "required", "", 3, "ngModelChange", "ngModel", "min"], ["name", "experience", 3, "ngModelChange", "ngModel"], ["name", "challenges", "maxlength", "1000", "placeholder", "e.g. Difficulty understanding loops", 3, "ngModelChange", "ngModel"], [1, "provider-options"], ["type", "button", 1, "provider-card", "gemini-card", 3, "click", "disabled"], [1, "provider-top"], [1, "provider-logo", "gemini-logo"], [1, "selection-indicator"], [1, "pi", "pi-check"], [1, "provider-description"], ["type", "button", 1, "provider-card", "groq-card", 3, "click", "disabled"], [1, "provider-logo", "groq-logo"], [1, "pi", "pi-bolt"], ["type", "submit", 1, "primary-button", "generate-button", 3, "disabled"], ["header", "Generated Plan", 3, "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask", "style", "contentStyle"], [1, "planner-card", "goals-panel"], [1, "section-icon", "goals-icon"], [1, "goal-count"], [1, "goal-card"], [1, "empty-state"], ["header", "Adapt Schedule", 3, "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask", "style", "contentStyle"], ["header", "Delete Goal", 3, "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask", "style"], [1, "planner-footer"], [1, "loading-orb"], [1, "pi", "pi-spin", "pi-spinner"], [1, "pi", "pi-arrow-right"], ["header", "Generated Plan", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask", "contentStyle"], ["id", "generated-plan", 1, "planner-card", "roadmap-card"], [1, "section-icon", "roadmap-icon"], [1, "pi", "pi-map"], [1, "plan-metadata"], [1, "task-list", "timeline"], [1, "timeline-item"], ["type", "button", 1, "primary-button", 3, "click", "disabled"], [1, "timeline-marker"], [1, "plan-task"], [1, "task-heading"], [1, "priority"], [1, "task-metadata"], [1, "pi", "pi-clock"], [1, "goal-heading"], [1, "goal-heading-actions"], ["type", "button", "title", "Delete goal", "aria-label", "Delete goal", 1, "delete-goal-button", 3, "click", "disabled"], [1, "pi", "pi-trash"], [1, "progress-track"], [1, "progress-fill"], [1, "saved-task"], [1, "secondary-button", "adapt-button", 3, "click", "disabled"], [1, "empty-icon"], [1, "pi", "pi-flag"], ["header", "Adapt Schedule", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask", "contentStyle"], ["id", "adaptive-schedule", 1, "planner-card", "adaptive-card"], [1, "adaptive-note"], [1, "pi", "pi-shield"], [1, "adaptive-workspace"], ["type", "date", "name", "currentDate", "required", "", 3, "ngModelChange", "ngModel", "min"], ["type", "date", "name", "deadline", "required", "", 3, "ngModelChange", "ngModel", "min"], ["name", "provider", 3, "ngModelChange", "ngModel"], ["value", "gemini"], ["value", "groq"], ["name", "reason", "maxlength", "1000", "placeholder", "e.g. College exams and reduced availability", 3, "ngModelChange", "ngModel"], [1, "button-group"], ["type", "submit", 1, "primary-button", 3, "disabled"], ["type", "button", 1, "secondary-button", 3, "click", "disabled"], [1, "adaptive-preview"], ["id", "revised-proposal", 1, "proposal-section"], [1, "feasibility-heading"], [1, "feasibility-status"], [1, "feasibility-grid"], [1, "alert", "error-alert"], [1, "pi", "pi-check-circle"], [1, "pi", "pi-exclamation-triangle"], [1, "alert"], [1, "task-list"], [1, "primary-button", 3, "click", "disabled"], ["header", "Delete Goal", 3, "visibleChange", "visible", "modal", "draggable", "resizable", "closable", "closeOnEscape", "dismissableMask"], [1, "delete-confirmation"], [1, "delete-warning-icon"], [1, "delete-dialog-actions"], ["type", "button", 1, "confirm-delete-button", 3, "click", "disabled"]], template: function AiPlannerComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275element(0, "p-toast", 2);
      \u0275\u0275elementStart(1, "div", 3)(2, "header", 4)(3, "div", 5)(4, "a", 6);
      \u0275\u0275element(5, "i", 7);
      \u0275\u0275text(6, " Back\n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 8)(8, "span", 9);
      \u0275\u0275element(9, "i", 10);
      \u0275\u0275text(10, " AI Workspace ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 11);
      \u0275\u0275listener("click", function AiPlannerComponent_Template_button_click_11_listener() {
        return ctx.themeService.toggleTheme();
      });
      \u0275\u0275element(12, "i", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 13)(14, "div", 14)(15, "h1");
      \u0275\u0275text(16, "AI Goal Planner");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p");
      \u0275\u0275text(18, "Turn your goals into daily tasks, track your progress and adapt your schedule with AI.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 15)(20, "span");
      \u0275\u0275element(21, "i", 16);
      \u0275\u0275text(22, " Plan");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span");
      \u0275\u0275element(24, "i", 17);
      \u0275\u0275text(25, " Track");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span");
      \u0275\u0275element(27, "i", 18);
      \u0275\u0275text(28, " Adapt");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "div", 19);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(30, "svg", 20);
      \u0275\u0275element(31, "ellipse", 21)(32, "path", 22);
      \u0275\u0275elementStart(33, "g", 23);
      \u0275\u0275element(34, "rect", 24)(35, "rect", 25)(36, "path", 26);
      \u0275\u0275elementStart(37, "g", 27);
      \u0275\u0275element(38, "path", 28)(39, "path", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "g", 30);
      \u0275\u0275element(41, "rect", 31)(42, "rect", 32)(43, "rect", 33)(44, "rect", 34)(45, "rect", 35)(46, "rect", 36)(47, "rect", 37)(48, "rect", 38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "g", 39);
      \u0275\u0275element(50, "path", 40)(51, "path", 41)(52, "path", 42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "g", 43);
      \u0275\u0275element(54, "rect", 44)(55, "rect", 45)(56, "rect", 46)(57, "path", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "g", 48);
      \u0275\u0275element(59, "circle", 49)(60, "circle", 50)(61, "circle", 51)(62, "circle", 52)(63, "circle", 53)(64, "path", 54)(65, "path", 55);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275conditionalCreate(66, AiPlannerComponent_Conditional_66_Template, 2, 1, "div", 56);
      \u0275\u0275conditionalCreate(67, AiPlannerComponent_Conditional_67_Template, 8, 0, "div", 57);
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(68, "section", 58)(69, "div", 59)(70, "div", 60);
      \u0275\u0275element(71, "i", 61);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "div")(73, "span", 62);
      \u0275\u0275text(74, "YOUR NEXT MILESTONE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "h2");
      \u0275\u0275text(76, "Create a Goal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "p");
      \u0275\u0275text(78, "Define your ambition. Let AI structure the journey.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(79, "form", 63, 0);
      \u0275\u0275listener("ngSubmit", function AiPlannerComponent_Template_form_ngSubmit_79_listener() {
        return ctx.generatePlan();
      });
      \u0275\u0275elementStart(81, "div", 64)(82, "div", 65)(83, "label");
      \u0275\u0275text(84, "What is your goal?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "textarea", 66);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_textarea_ngModelChange_85_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.goal, $event) || (ctx.form.goal = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275text(86, "                    ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(87, "div", 67)(88, "label");
      \u0275\u0275text(89, "Duration (days)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "input", 68);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_input_ngModelChange_90_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.totalDays, $event) || (ctx.form.totalDays = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "div", 67)(92, "label");
      \u0275\u0275text(93, "Daily availability (minutes)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "input", 69);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_input_ngModelChange_94_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.dailyMinutes, $event) || (ctx.form.dailyMinutes = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 67)(96, "label");
      \u0275\u0275text(97, "Start date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "input", 70);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_input_ngModelChange_98_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.startDate, $event) || (ctx.form.startDate = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(99, "div", 67)(100, "label");
      \u0275\u0275text(101, "Experience level");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "select", 71);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_select_ngModelChange_102_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.experience, $event) || (ctx.form.experience = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(103, "option");
      \u0275\u0275text(104, "Beginner");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "option");
      \u0275\u0275text(106, "Intermediate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "option");
      \u0275\u0275text(108, "Advanced");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(109, "div", 65)(110, "label");
      \u0275\u0275text(111, "Challenges or preferences");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "textarea", 72);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function AiPlannerComponent_Template_textarea_ngModelChange_112_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.challenges, $event) || (ctx.form.challenges = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275text(113, "                    ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(114, "div", 65)(115, "label");
      \u0275\u0275text(116, "AI Provider");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "div", 73)(118, "button", 74);
      \u0275\u0275listener("click", function AiPlannerComponent_Template_button_click_118_listener() {
        return ctx.form.provider = "gemini";
      });
      \u0275\u0275elementStart(119, "div", 75)(120, "div", 76);
      \u0275\u0275element(121, "i", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "span", 77);
      \u0275\u0275conditionalCreate(123, AiPlannerComponent_Conditional_123_Template, 1, 0, "i", 78);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(124, "strong");
      \u0275\u0275text(125, "Google Gemini");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(126, "span", 79);
      \u0275\u0275text(127, " Powered by Google's Gemini models ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(128, "button", 80);
      \u0275\u0275listener("click", function AiPlannerComponent_Template_button_click_128_listener() {
        return ctx.form.provider = "groq";
      });
      \u0275\u0275elementStart(129, "div", 75)(130, "div", 81);
      \u0275\u0275element(131, "i", 82);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(132, "span", 77);
      \u0275\u0275conditionalCreate(133, AiPlannerComponent_Conditional_133_Template, 1, 0, "i", 78);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(134, "strong");
      \u0275\u0275text(135, "Groq");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(136, "span", 79);
      \u0275\u0275text(137, " Powered by Groq inference ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(138, "button", 83);
      \u0275\u0275conditionalCreate(139, AiPlannerComponent_Conditional_139_Template, 2, 0)(140, AiPlannerComponent_Conditional_140_Template, 3, 0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(141, AiPlannerComponent_Conditional_141_Template, 29, 23, "p-dialog", 84);
      \u0275\u0275elementStart(142, "section", 85)(143, "div", 59)(144, "div", 86);
      \u0275\u0275element(145, "i", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(146, "div")(147, "span", 62);
      \u0275\u0275text(148, "YOUR JOURNEY");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "h2");
      \u0275\u0275text(150, "My Goals");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(151, "p");
      \u0275\u0275text(152, "Track milestones and stay on course.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(153, "span", 87);
      \u0275\u0275text(154);
      \u0275\u0275elementEnd()();
      \u0275\u0275repeaterCreate(155, AiPlannerComponent_For_156_Template, 30, 13, "article", 88, _forTrack0, false, AiPlannerComponent_ForEmpty_157_Template, 7, 0, "div", 89);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(158, AiPlannerComponent_Conditional_158_Template, 51, 25, "p-dialog", 90);
      \u0275\u0275conditionalCreate(159, AiPlannerComponent_Conditional_159_Template, 19, 16, "p-dialog", 91);
      \u0275\u0275elementStart(160, "footer", 92)(161, "span");
      \u0275\u0275element(162, "i", 10);
      \u0275\u0275text(163, " TaskFlow AI Workspace ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(164, "span");
      \u0275\u0275text(165, "Powered by Gemini & Groq");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_28_0;
      let tmp_31_0;
      let tmp_32_0;
      const goalForm_r18 = \u0275\u0275reference(80);
      \u0275\u0275advance(11);
      \u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to light mode" : "Switch to dark mode");
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.themeService.isDarkMode() ? "pi-sun" : "pi-moon");
      \u0275\u0275advance(54);
      \u0275\u0275conditional(ctx.error() && !ctx.generatedPlan() && !ctx.selectedGoal() ? 66 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() && !ctx.generatedPlan() && !ctx.selectedGoal() ? 67 : -1);
      \u0275\u0275advance(18);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.goal);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.totalDays);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dailyMinutes);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.startDate);
      \u0275\u0275property("min", ctx.today());
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.experience);
      \u0275\u0275control();
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.challenges);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275classProp("selected", ctx.form.provider === "gemini");
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275attribute("aria-pressed", ctx.form.provider === "gemini");
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.provider === "gemini" ? 123 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("selected", ctx.form.provider === "groq");
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275attribute("aria-pressed", ctx.form.provider === "groq");
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.provider === "groq" ? 133 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", goalForm_r18.invalid || ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 139 : 140);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_28_0 = ctx.generatedPlan()) ? 141 : -1, tmp_28_0);
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate1(" ", ctx.goals().length, " ");
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.goals());
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_31_0 = ctx.selectedGoal()) ? 158 : -1, tmp_31_0);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_32_0 = ctx.goalToDelete()) ? 159 : -1, tmp_32_0);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    FormsModule,
    \u0275NgNoValidate,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    NumberValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MaxLengthValidator,
    MinValidator,
    MaxValidator,
    NgModel,
    NgForm,
    RouterLink,
    Dialog,
    Toast,
    UpperCasePipe,
    DatePipe
  ], styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  --%NS%planner-primary: #7054c8;\n  --%NS%planner-accent: #a5a0f5;\n  --%NS%planner-surface: rgba(255, 255, 255, 0.88);\n  --%NS%planner-input: #ffffff;\n  --%NS%planner-soft: #f3effc;\n  --%NS%planner-border: #e5ddf3;\n  --%NS%planner-text: #332747;\n  --%NS%planner-muted: #6b5d82;\n  --%NS%planner-shadow: 0 12px 40px rgba(112, 84, 200, 0.09);\n  background:\n    linear-gradient(\n      135deg,\n      #ede7ff 0%,\n      #f7f2ff 50%,\n      #fce7f3 100%);\n}\n.planner-page[_ngcontent-%COMP%] {\n  max-width: 1440px;\n  margin: 0 auto;\n  padding: 24px 40px 16px;\n  color: var(--%NS%planner-text);\n  display: grid;\n  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\n  gap: 24px;\n  align-items: start;\n}\n.planner-page[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  min-width: 0;\n  grid-column: 1 / -1;\n}\n.creation-card[_ngcontent-%COMP%] {\n  grid-column: 1;\n  grid-row: auto;\n}\n.goals-panel[_ngcontent-%COMP%] {\n  grid-column: 2;\n}\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%], \nh3[_ngcontent-%COMP%], \np[_ngcontent-%COMP%] {\n  margin: 0;\n}\nh2[_ngcontent-%COMP%] {\n  font-size: 23px;\n  font-weight: 800;\n  letter-spacing: -0.7px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n}\np[_ngcontent-%COMP%] {\n  color: var(--%NS%planner-muted);\n  font-size: 14px;\n  line-height: 1.7;\n}\n.planner-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.workspace-nav[_ngcontent-%COMP%], \n.workspace-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.workspace-nav[_ngcontent-%COMP%] {\n  justify-content: space-between;\n}\n.back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--%NS%planner-primary);\n  text-decoration: none;\n  font-size: 13px;\n  font-weight: 700;\n}\n.back-link[_ngcontent-%COMP%]:hover {\n  opacity: 0.75;\n}\n.workspace-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--%NS%planner-muted);\n  font-size: 12px;\n  font-weight: 700;\n}\n.theme-toggle[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  display: grid;\n  place-items: center;\n  background: var(--%NS%planner-surface);\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 14px;\n  color: var(--%NS%planner-primary);\n}\n.planner-hero[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  isolation: isolate;\n  min-height: 250px;\n  padding: 32px 44px;\n  border-radius: 26px;\n  background:\n    radial-gradient(\n      ellipse at 95% 95%,\n      #d88779 0%,\n      transparent 45%),\n    linear-gradient(\n      115deg,\n      #30234e 0%,\n      #4b326d 55%,\n      #a76592 100%);\n  box-shadow: 0 16px 36px rgba(70, 40, 100, .2);\n  color: white;\n  display: flex;\n  align-items: center;\n  gap: 24px;\n}\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  flex: 1;\n  min-width: 0;\n}\n.hero-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(30px, 4vw, 48px);\n  line-height: 1.15;\n  font-weight: 800;\n  letter-spacing: -1.5px;\n  margin: 0 0 14px;\n}\n.hero-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #f8efff;\n  max-width: 510px;\n  font-size: 15px;\n  line-height: 1.7;\n}\n.hero-tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 22px;\n}\n.hero-tags[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 14px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 700;\n  background: #ffffff15;\n  color: #fff;\n}\n.hero-tags[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1)   i[_ngcontent-%COMP%] {\n  color: #ffc5a6;\n}\n.hero-tags[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2)   i[_ngcontent-%COMP%] {\n  color: #a9dfef;\n}\n.hero-tags[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3)   i[_ngcontent-%COMP%] {\n  color: #c5b5ff;\n}\n.hero-art[_ngcontent-%COMP%] {\n  flex: 0 1 42%;\n  min-width: 0;\n  pointer-events: none;\n}\n.hero-art[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n  max-height: 240px;\n}\n.planner-card[_ngcontent-%COMP%] {\n  background: var(--%NS%planner-surface);\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 25px;\n  padding: 28px;\n  box-shadow: var(--%NS%planner-shadow);\n  -webkit-backdrop-filter: blur(16px);\n  backdrop-filter: blur(16px);\n  scroll-margin-top: 24px;\n  animation: _ngcontent-%COMP%_plannerReveal 0.35s ease-out;\n}\n@keyframes _ngcontent-%COMP%_plannerReveal {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 24px;\n}\n.section-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:nth-child(2) {\n  flex: 1;\n  min-width: 0;\n}\n.section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.section-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  flex-shrink: 0;\n  border-radius: 17px;\n  display: grid;\n  place-items: center;\n  font-size: 23px;\n  background: #eee6ff;\n  color: #7054c8;\n}\n.goals-icon[_ngcontent-%COMP%] {\n  background: #fce7f3;\n  color: #ae528d;\n}\n.roadmap-icon[_ngcontent-%COMP%] {\n  background: #e2f5ef;\n  color: #25836d;\n}\n.adaptive-icon[_ngcontent-%COMP%] {\n  background: #fff0db;\n  color: #b77b2d;\n}\n.section-eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  color: var(--%NS%planner-primary);\n  margin-bottom: 5px;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 18px;\n  margin: 20px 0 24px;\n}\n.form-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n}\n.full-width[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\nlabel[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--%NS%planner-text);\n}\ninput[_ngcontent-%COMP%], \ntextarea[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  background: var(--%NS%planner-input);\n  color: var(--%NS%planner-text);\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 12px;\n  padding: 12px 14px;\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\ninput[_ngcontent-%COMP%]:focus, \ntextarea[_ngcontent-%COMP%]:focus, \nselect[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%planner-primary);\n  box-shadow: 0 0 0 4px rgba(112, 84, 200, 0.1);\n}\ninput[_ngcontent-%COMP%]::placeholder, \ntextarea[_ngcontent-%COMP%]::placeholder {\n  color: #9b8eaf;\n}\ntextarea[_ngcontent-%COMP%] {\n  min-height: 76px;\n  resize: vertical;\n}\ntextarea[name=goal][_ngcontent-%COMP%] {\n  min-height: 90px;\n}\n.provider-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.provider-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  text-align: left;\n  gap: 8px;\n  padding: 16px;\n  min-width: 0;\n  border: 1.5px solid var(--%NS%planner-border);\n  border-radius: 17px;\n  background: var(--%NS%planner-input);\n  color: var(--%NS%planner-text);\n}\n.provider-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%planner-primary);\n  background: var(--%NS%planner-soft);\n  box-shadow: 0 0 0 2px rgba(112, 84, 200, 0.08);\n}\n.groq-card.selected[_ngcontent-%COMP%] {\n  border-color: #e28b59;\n  box-shadow: 0 0 0 2px rgba(226, 139, 89, 0.1);\n}\n.provider-top[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 5px;\n}\n.provider-logo[_ngcontent-%COMP%] {\n  width: 39px;\n  height: 39px;\n  display: grid;\n  place-items: center;\n  border-radius: 12px;\n  font-size: 20px;\n}\n.gemini-logo[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #e1e9ff,\n      #e9d9ff);\n  color: #7054c8;\n}\n.groq-logo[_ngcontent-%COMP%] {\n  background: #ffeadb;\n  color: #d36c32;\n}\n.provider-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n}\n.provider-description[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--%NS%planner-muted);\n  line-height: 1.6;\n}\n.selection-indicator[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-size: 10px;\n}\n.selected[_ngcontent-%COMP%]   .selection-indicator[_ngcontent-%COMP%] {\n  background: var(--%NS%planner-primary);\n  border-color: var(--%NS%planner-primary);\n  color: white;\n}\n.groq-card.selected[_ngcontent-%COMP%]   .selection-indicator[_ngcontent-%COMP%] {\n  background: #d36c32;\n  border-color: #d36c32;\n}\nbutton[_ngcontent-%COMP%] {\n  font: inherit;\n  cursor: pointer;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    background 0.2s;\n}\nbutton[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n}\nbutton[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\nbutton[_ngcontent-%COMP%]:focus-visible, \na[_ngcontent-%COMP%]:focus-visible, \nsummary[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%planner-primary);\n  outline-offset: 4px;\n}\n.primary-button[_ngcontent-%COMP%], \n.secondary-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 13px 20px;\n  border-radius: 13px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.primary-button[_ngcontent-%COMP%] {\n  border: none;\n  color: white;\n  background:\n    linear-gradient(\n      120deg,\n      #7054c8,\n      #9274de);\n  box-shadow: 0 7px 18px rgba(112, 84, 200, 0.2);\n}\n.primary-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  box-shadow: 0 10px 24px rgba(112, 84, 200, 0.3);\n}\n.secondary-button[_ngcontent-%COMP%] {\n  background: var(--%NS%planner-soft);\n  border: 1px solid var(--%NS%planner-border);\n  color: var(--%NS%planner-primary);\n}\n.generate-button[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px;\n}\n.generate-button[_ngcontent-%COMP%]   .pi-arrow-right[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.button-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.goal-count[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  min-width: 32px;\n  height: 32px;\n  padding: 0 8px;\n  border-radius: 11px;\n  background: var(--%NS%planner-soft);\n  color: var(--%NS%planner-primary);\n  font-size: 13px;\n  font-weight: 800;\n}\n.goal-card[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 19px;\n  padding: 22px;\n  margin-top: 16px;\n  background: var(--%NS%planner-input);\n  transition: box-shadow 0.2s;\n}\n.goal-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #a5a0f5,\n      #e5b5df);\n}\n.goal-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--%NS%planner-shadow);\n}\n.goal-heading[_ngcontent-%COMP%], \n.task-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n.goal-heading[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: -1px;\n  color: var(--%NS%planner-primary);\n}\n.progress-track[_ngcontent-%COMP%] {\n  height: 8px;\n  border-radius: 20px;\n  background: var(--%NS%planner-soft);\n  overflow: hidden;\n  margin: 17px 0 8px;\n}\n.progress-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      90deg,\n      #7054c8,\n      #bd9bea);\n  transition: width 0.5s ease;\n}\n.goal-card[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.adapt-button[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 8px;\n}\n.adapt-button[_ngcontent-%COMP%]   .pi-arrow-right[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.plan-metadata[_ngcontent-%COMP%], \n.task-metadata[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 14px 0;\n}\n.plan-metadata[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.task-metadata[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 10px;\n  border-radius: 8px;\n  background: var(--%NS%planner-soft);\n  color: var(--%NS%planner-muted);\n  font-size: 11px;\n  font-weight: 600;\n  overflow-wrap: anywhere;\n  max-width: 100%;\n}\n.task-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  margin: 24px 0;\n}\n.timeline[_ngcontent-%COMP%] {\n  position: relative;\n}\n.timeline[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 27px;\n  top: 28px;\n  bottom: 28px;\n  width: 2px;\n  background: var(--%NS%planner-border);\n}\n.timeline-item[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 56px minmax(0, 1fr);\n  align-items: start;\n  gap: 16px;\n}\n.timeline-marker[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  width: 56px;\n  height: 56px;\n  border-radius: 17px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background: var(--%NS%planner-soft);\n  border: 1px solid var(--%NS%planner-border);\n  color: var(--%NS%planner-primary);\n}\n.timeline-marker[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 1px;\n}\n.timeline-marker[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  line-height: 1.2;\n}\n.plan-task[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 17px;\n  background: var(--%NS%planner-input);\n  padding: 20px;\n}\n.plan-task[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 9px 0;\n  font-size: 13px;\n}\n.task-metadata[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.priority[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 9px;\n  font-weight: 800;\n  padding: 6px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.4px;\n}\n.priority[data-priority=HIGH][_ngcontent-%COMP%] {\n  background: #ffe5e9;\n  color: #b83b55;\n}\n.priority[data-priority=MEDIUM][_ngcontent-%COMP%] {\n  background: #fff1d6;\n  color: #a16a1c;\n}\n.priority[data-priority=LOW][_ngcontent-%COMP%] {\n  background: #def4e9;\n  color: #287a57;\n}\ndetails[_ngcontent-%COMP%] {\n  margin: 16px 0;\n}\nsummary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: var(--%NS%planner-primary);\n  font-size: 12px;\n  font-weight: 700;\n}\n.saved-task[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 0;\n  border-bottom: 1px solid var(--%NS%planner-border);\n  font-size: 12px;\n}\n.saved-task[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.saved-task[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-top: 4px;\n}\n.saved-task[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--%NS%planner-muted);\n  font-size: 10px;\n  font-weight: 700;\n}\n.saved-task[_ngcontent-%COMP%]   .completed[_ngcontent-%COMP%] {\n  color: #23856c;\n}\n.adaptive-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: var(--%NS%planner-soft);\n  color: var(--%NS%planner-primary);\n  font-size: 12px;\n  font-weight: 600;\n}\n.proposal-section[_ngcontent-%COMP%] {\n  margin-top: 28px;\n  padding-top: 25px;\n  border-top: 1px solid var(--%NS%planner-border);\n  scroll-margin-top: 24px;\n}\n.feasibility-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.feasibility-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 8px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.feasible[_ngcontent-%COMP%] {\n  background: #def4e9;\n  color: #287a57;\n}\n.infeasible[_ngcontent-%COMP%] {\n  background: #ffe5e9;\n  color: #b83b55;\n}\n.feasibility-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 14px;\n  margin: 20px 0 28px;\n}\n.feasibility-grid[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 20px;\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 16px;\n  background: var(--%NS%planner-soft);\n}\n.feasibility-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%planner-muted);\n  font-size: 11px;\n  font-weight: 600;\n}\n.feasibility-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: var(--%NS%planner-primary);\n  font-weight: 800;\n  letter-spacing: -0.6px;\n}\n.alert[_ngcontent-%COMP%], \n.loading-banner[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  border: 1px solid var(--%NS%planner-border);\n  border-radius: 15px;\n  font-size: 13px;\n  line-height: 1.7;\n  background: var(--%NS%planner-surface);\n}\n.error-alert[_ngcontent-%COMP%] {\n  background: #fff0f2;\n  border-color: #f5ccd4;\n  color: #a8324b;\n}\n.success-alert[_ngcontent-%COMP%] {\n  background: #e7f8ef;\n  border-color: #c0e9d5;\n  color: #23704f;\n}\n.loading-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  color: var(--%NS%planner-primary);\n  box-shadow: var(--%NS%planner-shadow);\n}\n.loading-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.loading-orb[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 43px;\n  height: 43px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  background: var(--%NS%planner-soft);\n  font-size: 22px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 38px 20px;\n  border: 1px dashed var(--%NS%planner-border);\n  border-radius: 18px;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 18px;\n  border-radius: 22px;\n  background: var(--%NS%planner-soft);\n  color: var(--%NS%planner-primary);\n  font-size: 26px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 12px;\n}\n.planner-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 10px 4px;\n  color: var(--%NS%planner-muted);\n  font-size: 11px;\n}\n.planner-footer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 5px;\n  color: var(--%NS%planner-primary);\n}\nhtml.dark[_nghost-%COMP%], html.dark   [_nghost-%COMP%] {\n  --%NS%planner-primary: #bba8ff;\n  --%NS%planner-accent: #a5a0f5;\n  --%NS%planner-surface: rgba(26, 21, 40, 0.94);\n  --%NS%planner-input: #231c38;\n  --%NS%planner-soft: #2d2445;\n  --%NS%planner-border: rgba(165, 160, 245, 0.2);\n  --%NS%planner-text: #f5f0ff;\n  --%NS%planner-muted: #b5a8d0;\n  --%NS%planner-shadow: 0 12px 40px rgba(0, 0, 0, 0.24);\n  background:\n    linear-gradient(\n      135deg,\n      #0e0b19,\n      #151026,\n      #1b1229);\n  color-scheme: dark;\n}\nhtml.dark[_nghost-%COMP%]   .planner-hero[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .planner-hero[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      ellipse at 95% 95%,\n      #b66e72 0%,\n      transparent 48%),\n    linear-gradient(\n      115deg,\n      #29203f,\n      #453064 55%,\n      #8d547e);\n}\nhtml.dark[_nghost-%COMP%]   .section-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .section-icon[_ngcontent-%COMP%] {\n  background: #382b54;\n  color: #c4afff;\n}\nhtml.dark[_nghost-%COMP%]   .goals-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .goals-icon[_ngcontent-%COMP%] {\n  background: #442b46;\n  color: #edb2df;\n}\nhtml.dark[_nghost-%COMP%]   .roadmap-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .roadmap-icon[_ngcontent-%COMP%] {\n  background: #203d38;\n  color: #9ae4cc;\n}\nhtml.dark[_nghost-%COMP%]   .adaptive-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .adaptive-icon[_ngcontent-%COMP%] {\n  background: #493726;\n  color: #efc48d;\n}\nhtml.dark[_nghost-%COMP%]   .error-alert[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .error-alert[_ngcontent-%COMP%], \nhtml.dark[_nghost-%COMP%]   .infeasible[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .infeasible[_ngcontent-%COMP%], \nhtml.dark[_nghost-%COMP%]   .priority[data-priority=HIGH][_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .priority[data-priority=HIGH][_ngcontent-%COMP%] {\n  background: #492534;\n  border-color: #704052;\n  color: #ffb5c7;\n}\nhtml.dark[_nghost-%COMP%]   .success-alert[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .success-alert[_ngcontent-%COMP%], \nhtml.dark[_nghost-%COMP%]   .feasible[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .feasible[_ngcontent-%COMP%], \nhtml.dark[_nghost-%COMP%]   .priority[data-priority=LOW][_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .priority[data-priority=LOW][_ngcontent-%COMP%] {\n  background: #203d35;\n  border-color: #345a4d;\n  color: #a0e7c5;\n}\nhtml.dark[_nghost-%COMP%]   .priority[data-priority=MEDIUM][_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .priority[data-priority=MEDIUM][_ngcontent-%COMP%] {\n  background: #493726;\n  color: #efc48d;\n}\nhtml.dark[_nghost-%COMP%]   .saved-task[_ngcontent-%COMP%]   .completed[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .saved-task[_ngcontent-%COMP%]   .completed[_ngcontent-%COMP%] {\n  color: #a0e7c5;\n}\n@media (max-width: 1050px) {\n  .planner-page[_ngcontent-%COMP%] {\n    padding: 22px;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .creation-card[_ngcontent-%COMP%], \n   .goals-panel[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n  }\n  .hero-art[_ngcontent-%COMP%] {\n    flex-basis: 38%;\n  }\n  .hero-content[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n}\n@media (max-width: 650px) {\n  .planner-page[_ngcontent-%COMP%] {\n    padding: 14px;\n    gap: 18px;\n  }\n  .workspace-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .back-link[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .planner-hero[_ngcontent-%COMP%] {\n    padding: 28px 24px;\n    min-height: auto;\n    border-radius: 23px;\n  }\n  .hero-content[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n  .hero-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 34px;\n    letter-spacing: -1.3px;\n  }\n  .hero-art[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hero-tags[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .planner-card[_ngcontent-%COMP%] {\n    padding: 20px;\n    border-radius: 20px;\n  }\n  .section-heading[_ngcontent-%COMP%] {\n    gap: 11px;\n  }\n  .section-icon[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n    font-size: 19px;\n  }\n  h2[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n  .provider-card[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .feasibility-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .feasibility-grid[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .feasibility-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 19px;\n  }\n  .timeline-item[_ngcontent-%COMP%] {\n    grid-template-columns: 42px minmax(0, 1fr);\n    gap: 10px;\n  }\n  .timeline-marker[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 48px;\n    border-radius: 12px;\n  }\n  .timeline[_ngcontent-%COMP%]::before {\n    left: 20px;\n  }\n  .plan-task[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .task-heading[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .primary-button[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .goal-card[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n  .planner-footer[_ngcontent-%COMP%] {\n    justify-content: center;\n    text-align: center;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], \n   *[_ngcontent-%COMP%]::before, \n   *[_ngcontent-%COMP%]::after {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@media (min-width: 1051px) {\n  .planner-page[_ngcontent-%COMP%]    > .creation-card[_ngcontent-%COMP%] {\n    grid-column: 1;\n  }\n  .planner-page[_ngcontent-%COMP%]    > .goals-panel[_ngcontent-%COMP%] {\n    grid-column: 2;\n  }\n}\n.adaptive-card[_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n.adaptive-workspace[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.1fr;\n  gap: 24px;\n  align-items: start;\n}\n.adaptive-workspace[_ngcontent-%COMP%]    > form[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.adaptive-preview[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 20px;\n  border: 1px solid rgba(139, 92, 246, 0.2);\n  border-radius: 16px;\n  background: rgba(139, 92, 246, 0.04);\n  min-height: 300px;\n}\n.adaptive-preview[_ngcontent-%COMP%]   .proposal-section[_ngcontent-%COMP%] {\n  margin-top: 0;\n  padding-top: 0;\n  border-top: none;\n}\n.adaptive-preview[_ngcontent-%COMP%]   .feasibility-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 900px) {\n  .adaptive-workspace[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .adaptive-preview[_ngcontent-%COMP%] {\n    min-height: 180px;\n  }\n}\n@media (max-width: 600px) {\n  .adaptive-workspace[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n  .adaptive-preview[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n}\n.roadmap-card[_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n@media (min-width: 1051px) {\n  .goals-panel[_ngcontent-%COMP%] {\n    max-height: 850px;\n    overflow-y: auto;\n    align-self: start;\n    scrollbar-width: thin;\n    scrollbar-color: #9b87cf transparent;\n  }\n}\n.creation-card[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ffe0d1,\n      #ffc2b6);\n  color: #a83f32;\n}\n.goals-panel[_ngcontent-%COMP%]   .goals-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #dbe9ff,\n      #c5c8ff);\n  color: #4053a8;\n}\n.gemini-logo[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #d7edff,\n      #e7d5ff);\n  color: #5147b8;\n}\n.gemini-logo[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #2563eb,\n      #8050c8,\n      #c33e75);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.groq-logo[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ffe5c5,\n      #ffc6ae);\n  color: #a63d16;\n}\nhtml.dark[_nghost-%COMP%]   .creation-card[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .creation-card[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%] {\n  background: #573039;\n  color: #ffb8a1;\n}\nhtml.dark[_nghost-%COMP%]   .goals-panel[_ngcontent-%COMP%]   .goals-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .goals-panel[_ngcontent-%COMP%]   .goals-icon[_ngcontent-%COMP%] {\n  background: #303e68;\n  color: #b6ceff;\n}\n.back-link.floating-back[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 24px;\n  left: 24px;\n  z-index: 100;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      #f3eaff,\n      #e4d7fa);\n  border: 1px solid #d4c5ef;\n  color: #6549be;\n  font-size: 15px;\n  font-weight: 800;\n  text-decoration: none;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  transition: background 0.2s, transform 0.2s;\n}\n.back-link.floating-back[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 900;\n  -webkit-text-stroke: 0.6px currentColor;\n}\n.back-link.floating-back[_ngcontent-%COMP%]:hover {\n  background: #e3d8fa;\n  transform: translateY(-2px);\n}\nhtml.dark[_nghost-%COMP%]   .back-link.floating-back[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .back-link.floating-back[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #39294f,\n      #2c2342);\n  border-color: #594779;\n  color: #e0caff;\n}\nhtml.dark[_nghost-%COMP%]   .back-link.floating-back[_ngcontent-%COMP%]:hover, html.dark   [_nghost-%COMP%]   .back-link.floating-back[_ngcontent-%COMP%]:hover {\n  background: #40315c;\n}\n.workspace-nav[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  min-height: 46px;\n}\n@media (max-width: 640px) {\n  .back-link.floating-back[_ngcontent-%COMP%] {\n    top: 16px;\n    left: 16px;\n    padding: 10px 16px;\n  }\n}\n.goal-heading-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.delete-goal-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 10px;\n  background: #fee2e2;\n  color: #dc2626;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.delete-goal-button[_ngcontent-%COMP%]:hover {\n  background: #fecaca;\n  transform: translateY(-2px);\n}\n.delete-confirmation[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 12px 4px;\n}\n.delete-warning-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 18px;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #dc2626;\n  font-size: 26px;\n}\n.delete-confirmation[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 21px;\n  font-weight: 700;\n  margin-bottom: 12px;\n}\n.delete-confirmation[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.7;\n  margin: 12px 0;\n}\n.delete-dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 24px;\n}\n.confirm-delete-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 12px 20px;\n  border: none;\n  border-radius: 12px;\n  background: #dc2626;\n  color: white;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.confirm-delete-button[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n}\n.delete-goal-button[_ngcontent-%COMP%]:disabled, \n.confirm-delete-button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\nhtml.dark[_nghost-%COMP%]   .delete-goal-button[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .delete-goal-button[_ngcontent-%COMP%], \nhtml.dark[_nghost-%COMP%]   .delete-warning-icon[_ngcontent-%COMP%], html.dark   [_nghost-%COMP%]   .delete-warning-icon[_ngcontent-%COMP%] {\n  background: #422333;\n  color: #fb7185;\n}\nhtml.dark[_nghost-%COMP%]   .delete-goal-button[_ngcontent-%COMP%]:hover, html.dark   [_nghost-%COMP%]   .delete-goal-button[_ngcontent-%COMP%]:hover {\n  background: #593044;\n}\n/*# sourceMappingURL=ai-planner.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiPlannerComponent, [{
    type: Component,
    args: [{ selector: "app-ai-planner", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      Dialog,
      Toast
    ], providers: [MessageService], template: `<p-toast position="top-right"></p-toast>\r
\r
<div class="planner-page">\r
\r
    <header class="planner-header">\r
\r
    <div class="workspace-nav">\r
        <a routerLink="/user/dashboard"\r
   class="back-link floating-back"\r
   aria-label="Back to dashboard">\r
    <i class="pi pi-arrow-left"></i>\r
    Back\r
</a>\r
\r
        <div class="workspace-actions">\r
            <span class="workspace-label">\r
                <i class="pi pi-sparkles"></i>\r
                AI Workspace\r
            </span>\r
\r
            <button type="button"\r
                    class="theme-toggle"\r
                    [attr.aria-label]="themeService.isDarkMode()\r
                        ? 'Switch to light mode'\r
                        : 'Switch to dark mode'"\r
                    (click)="themeService.toggleTheme()">\r
                <i class="pi"\r
                   [ngClass]="themeService.isDarkMode()\r
                       ? 'pi-sun'\r
                       : 'pi-moon'">\r
                </i>\r
            </button>\r
        </div>\r
    </div>\r
\r
    <div class="planner-hero">\r
    <div class="hero-content">\r
        <h1>AI Goal Planner</h1>\r
        <p>Turn your goals into daily tasks, track your progress and adapt your schedule with AI.</p>\r
        <div class="hero-tags">\r
            <span><i class="pi pi-calendar"></i> Plan</span>\r
            <span><i class="pi pi-chart-line"></i> Track</span>\r
            <span><i class="pi pi-sync"></i> Adapt</span>\r
        </div>\r
    </div>\r
    <div class="hero-art" aria-hidden="true">\r
        <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">\r
            <ellipse cx="228" cy="236" rx="174" ry="12" fill="#241634" opacity=".25"/>\r
            <path d="M32 207 Q140 100 225 190 T408 130 L408 235 H32Z" fill="#f4a68e" opacity=".25"/>\r
            <!-- Calendar -->\r
            <g transform="translate(104 20) rotate(-6 100 100)">\r
                <rect x="10" y="14" width="204" height="196" rx="16" fill="#49336e"/>\r
                <rect width="204" height="196" rx="16" fill="#fff0e5"/>\r
                <path d="M16 0 H188 Q204 0 204 16 V48 H0 V16 Q0 0 16 0Z" fill="#aa91e3"/>\r
                <g fill="none" stroke="#58417f" stroke-width="8" stroke-linecap="round"><path d="M44 16 V-5 Q44 -17 55 -17 T66 -5 V16"/><path d="M139 16 V-5 Q139 -17 150 -17 T161 -5 V16"/></g>\r
                <g fill="#e5cde4"><rect x="20" y="65" width="45" height="32" rx="5"/><rect x="79" y="65" width="45" height="32" rx="5"/><rect x="138" y="65" width="45" height="32" rx="5"/><rect x="20" y="110" width="45" height="32" rx="5"/><rect x="79" y="110" width="45" height="32" rx="5"/><rect x="138" y="110" width="45" height="32" rx="5"/><rect x="20" y="155" width="45" height="23" rx="5"/><rect x="79" y="155" width="45" height="23" rx="5"/></g>\r
                <g fill="none" stroke="#6750a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M30 80 l10 9 16 -18"/><path d="M89 80 l10 9 16 -18"/><path d="M148 125 l10 9 16 -18"/></g>\r
            </g>\r
            <!-- Progress chart -->\r
            <g transform="translate(293 117)"><rect x="0" y="65" width="24" height="52" rx="5" fill="#82b9d5"/><rect x="34" y="38" width="24" height="79" rx="5" fill="#b5a2ee"/><rect x="68" y="4" width="24" height="113" rx="5" fill="#f1ad8b"/><path d="M-7 119 H100" stroke="#f9dfdb" stroke-width="4" stroke-linecap="round"/></g>\r
            <!-- Target -->\r
            <g transform="translate(87 181)"><circle r="57" fill="#63458b"/><circle r="49" fill="#f8d6b7"/><circle r="36" fill="#8d70c3"/><circle r="23" fill="#f8d6b7"/><circle r="10" fill="#63458b"/><path d="M0 0 L49 -49" stroke="#49336e" stroke-width="6" stroke-linecap="round"/><path d="M49 -49 l-3 18 19 -3 -5 -11Z" fill="#f4a68e"/></g>\r
        </svg>\r
    </div>\r
</div>\r
\r
</header>\r
\r
    @if (error() && !generatedPlan() && !selectedGoal()) {\r
        <div class="alert error-alert" role="alert">{{ error() }}</div>\r
    }\r
\r
    @if (loading() && !generatedPlan() && !selectedGoal()) {\r
    <div class="loading-banner" role="status">\r
\r
        <div class="loading-orb">\r
            <i class="pi pi-spin pi-spinner"></i>\r
        </div>\r
\r
        <div>\r
            <strong>Processing your request</strong>\r
            <p>Please wait while your workspace is updated.</p>\r
        </div>\r
\r
    </div>\r
}\r
\r
<!-- Create Goal -->\r
<section class="planner-card creation-card">\r
\r
    <div class="section-heading">\r
        <div class="section-icon">\r
            <i class="pi pi-bullseye"></i>\r
        </div>\r
\r
        <div>\r
            <span class="section-eyebrow">YOUR NEXT MILESTONE</span>\r
            <h2>Create a Goal</h2>\r
            <p>Define your ambition. Let AI structure the journey.</p>\r
        </div>\r
    </div>\r
\r
        <form #goalForm="ngForm"\r
              (ngSubmit)="generatePlan()">\r
\r
            <div class="form-grid">\r
\r
                <div class="form-field full-width">\r
                    <label>What is your goal?</label>\r
                    <textarea\r
                        name="goal"\r
                        [(ngModel)]="form.goal"\r
                        placeholder="e.g. Learn Python programming"\r
                        maxlength="1000"\r
                        required>\r
                    </textarea>\r
                </div>\r
\r
                <div class="form-field">\r
                    <label>Duration (days)</label>\r
                    <input type="number"\r
                           name="totalDays"\r
                           [(ngModel)]="form.totalDays"\r
                           min="1" max="90" required>\r
                </div>\r
\r
                <div class="form-field">\r
                    <label>Daily availability (minutes)</label>\r
                    <input type="number"\r
                           name="dailyMinutes"\r
                           [(ngModel)]="form.dailyMinutes"\r
                           min="5" max="1440" required>\r
                </div>\r
\r
                <div class="form-field">\r
                    <label>Start date</label>\r
                    <input type="date"\r
                           name="startDate"\r
                           [(ngModel)]="form.startDate"\r
                           [min]="today()"\r
                           required>\r
                </div>\r
\r
                <div class="form-field">\r
                    <label>Experience level</label>\r
                    <select name="experience"\r
                            [(ngModel)]="form.experience">\r
                        <option>Beginner</option>\r
                        <option>Intermediate</option>\r
                        <option>Advanced</option>\r
                    </select>\r
                </div>\r
\r
                <div class="form-field full-width">\r
                    <label>Challenges or preferences</label>\r
                    <textarea\r
                        name="challenges"\r
                        [(ngModel)]="form.challenges"\r
                        maxlength="1000"\r
                        placeholder="e.g. Difficulty understanding loops">\r
                    </textarea>\r
                </div>\r
\r
                <div class="form-field full-width">\r
                    <label>AI Provider</label>\r
\r
                    <div class="provider-options">\r
\r
    <button type="button"\r
            class="provider-card gemini-card"\r
            [class.selected]="form.provider === 'gemini'"\r
            [attr.aria-pressed]="form.provider === 'gemini'"\r
            [disabled]="loading()"\r
            (click)="form.provider = 'gemini'">\r
\r
        <div class="provider-top">\r
            <div class="provider-logo gemini-logo">\r
                <i class="pi pi-sparkles"></i>\r
            </div>\r
\r
            <span class="selection-indicator">\r
                @if (form.provider === 'gemini') {\r
                    <i class="pi pi-check"></i>\r
                }\r
            </span>\r
        </div>\r
\r
        <strong>Google Gemini</strong>\r
        <span class="provider-description">\r
            Powered by Google's Gemini models\r
        </span>\r
\r
    </button>\r
\r
    <button type="button"\r
            class="provider-card groq-card"\r
            [class.selected]="form.provider === 'groq'"\r
            [attr.aria-pressed]="form.provider === 'groq'"\r
            [disabled]="loading()"\r
            (click)="form.provider = 'groq'">\r
\r
        <div class="provider-top">\r
            <div class="provider-logo groq-logo">\r
                <i class="pi pi-bolt"></i>\r
            </div>\r
\r
            <span class="selection-indicator">\r
                @if (form.provider === 'groq') {\r
                    <i class="pi pi-check"></i>\r
                }\r
            </span>\r
        </div>\r
\r
        <strong>Groq</strong>\r
        <span class="provider-description">\r
            Powered by Groq inference\r
        </span>\r
\r
    </button>\r
\r
</div>\r
                </div>\r
\r
            </div>\r
\r
            <button type="submit"\r
        class="primary-button generate-button"\r
        [disabled]="goalForm.invalid || loading()">\r
\r
    @if (loading()) {\r
        <i class="pi pi-spin pi-spinner"></i>\r
        Processing...\r
    } @else {\r
        <i class="pi pi-sparkles"></i>\r
        Generate AI Plan\r
        <i class="pi pi-arrow-right"></i>\r
    }\r
\r
</button>\r
\r
        </form>\r
    </section>\r
\r
    <!-- Initial Plan Preview -->\r
@if (generatedPlan(); as result) {\r
\r
    <p-dialog\r
        header="Generated Plan"\r
        [visible]="true"\r
        [modal]="true"\r
        [draggable]="false"\r
        [resizable]="false"\r
        [closable]="!loading()"\r
        [closeOnEscape]="!loading()"\r
        [dismissableMask]="false"\r
        [style]="{ width: '94vw', maxWidth: '1000px' }"\r
        [contentStyle]="{ maxHeight: '78vh', overflow: 'auto' }"\r
        (visibleChange)="!$event && cancelGeneratedPlan()">\r
\r
        <section class="planner-card roadmap-card" id="generated-plan">\r
\r
    <div class="section-heading">\r
        <div class="section-icon roadmap-icon">\r
            <i class="pi pi-map"></i>\r
        </div>\r
\r
        <div>\r
            <h2>{{ result.plan.goal }}</h2>\r
<p>Review your plan before saving.</p>\r
        </div>\r
    </div>\r
\r
            <div class="plan-metadata">\r
                <span>Provider: {{ result.provider | uppercase }}</span>\r
                <span>Model: {{ result.model }}</span>\r
                <span>Response time: {{ result.responseTime }}s</span>\r
                <span>Duration: {{ result.plan.totalDays }} days</span>\r
                <span>Deadline: {{ result.plan.endDate }}</span>\r
            </div>\r
\r
            <div class="task-list timeline">\r
\r
    @for (task of result.plan.tasks; track $index) {\r
\r
        <div class="timeline-item">\r
\r
            <div class="timeline-marker">\r
                <span>DAY</span>\r
                <strong>{{ task.day }}</strong>\r
            </div>\r
\r
            <article class="plan-task">\r
\r
                <div class="task-heading">\r
                    <h3>{{ task.title }}</h3>\r
\r
                    <span class="priority"\r
                          [attr.data-priority]="task.priority">\r
                        {{ task.priority }}\r
                    </span>\r
                </div>\r
\r
                <p>{{ task.description }}</p>\r
\r
                <div class="task-metadata">\r
                    <span>\r
                        <i class="pi pi-clock"></i>\r
                        {{ task.estimatedMinutes }} minutes\r
                    </span>\r
\r
                    <span>\r
                        <i class="pi pi-calendar"></i>\r
                        {{ task.dueDate | date:'dd MMM yyyy' }}\r
                    </span>\r
                </div>\r
\r
            </article>\r
\r
        </div>\r
\r
    }\r
\r
</div>\r
            @if (error()) {\r
                <div class="alert error-alert" role="alert">{{ error() }}</div>\r
            }\r
            <button type="button" class="primary-button"\r
                    [disabled]="loading()"\r
                    (click)="savePlan()">\r
                @if (loading()) {\r
                    <i class="pi pi-spin pi-spinner"></i>\r
                    Saving plan...\r
                } @else {\r
                    Approve &amp; Save Plan\r
                }\r
            </button>\r
\r
                </section>\r
\r
    </p-dialog>\r
    }\r
\r
    <!-- Saved Goals -->\r
<section class="planner-card goals-panel">\r
\r
    <div class="section-heading">\r
        <div class="section-icon goals-icon">\r
            <i class="pi pi-chart-line"></i>\r
        </div>\r
\r
        <div>\r
            <span class="section-eyebrow">YOUR JOURNEY</span>\r
            <h2>My Goals</h2>\r
            <p>Track milestones and stay on course.</p>\r
        </div>\r
\r
        <span class="goal-count">\r
            {{ goals().length }}\r
        </span>\r
    </div>\r
\r
        @for (goal of goals(); track goal.id) {\r
\r
            <article class="goal-card">\r
\r
                <div class="goal-heading">\r
    <h3>{{ goal.goal }}</h3>\r
\r
    <div class="goal-heading-actions">\r
        <strong>\r
            {{ goal.progress.progressPercentage }}%\r
        </strong>\r
\r
        <button type="button"\r
                class="delete-goal-button"\r
                title="Delete goal"\r
                aria-label="Delete goal"\r
                [disabled]="loading()"\r
                (click)="openDeleteGoal(goal)">\r
            <i class="pi pi-trash"></i>\r
        </button>\r
    </div>\r
</div>\r
\r
                <div class="progress-track">\r
                    <div class="progress-fill"\r
                         [style.width.%]="goal.progress.progressPercentage">\r
                    </div>\r
                </div>\r
\r
                <p>\r
                    {{ goal.progress.completedObjectives }}\r
                    of {{ goal.progress.totalObjectives }}\r
                    objectives completed\r
                </p>\r
\r
                <div class="plan-metadata">\r
                    <span>Deadline: {{ goal.deadline }}</span>\r
                    <span>{{ goal.dailyMinutes }} min/day</span>\r
                    <span>{{ goal.provider | uppercase }}</span>\r
                </div>\r
\r
                <details>\r
                    <summary>View goal tasks</summary>\r
\r
                    @for (task of goal.tasks; track task.id) {\r
\r
                        <div class="saved-task">\r
                            <div>\r
                                <strong>{{ task.title }}</strong>\r
                                <p>\r
                                    {{ task.dueDate }} \xB7\r
                                    {{ task.estimatedMinutes }} min\r
                                </p>\r
                            </div>\r
\r
                            <span [class.completed]="task.status === 'Completed'">\r
                                {{ task.status }}\r
                            </span>\r
                        </div>\r
                    }\r
\r
                </details>\r
\r
                <button class="secondary-button adapt-button"\r
        [disabled]="loading() || goal.progress.pendingObjectives === 0"\r
        (click)="openReschedule(goal)">\r
\r
    <i class="pi pi-sync"></i>\r
    Adapt Schedule\r
    <i class="pi pi-arrow-right"></i>\r
\r
</button>\r
            </article>\r
\r
        } @empty {\r
\r
            <div class="empty-state">\r
\r
    <div class="empty-icon">\r
        <i class="pi pi-flag"></i>\r
    </div>\r
\r
    <h3>Your journey starts here</h3>\r
\r
    <p>\r
        Create your first personalized plan\r
        and start working towards your goals.\r
    </p>\r
\r
</div>\r
\r
        }\r
\r
    </section>\r
\r
   <!-- Adaptive Rescheduling -->\r
@if (selectedGoal(); as goal) {\r
\r
    <p-dialog\r
        header="Adapt Schedule"\r
        [visible]="true"\r
        [modal]="true"\r
        [draggable]="false"\r
        [resizable]="false"\r
        [closable]="!loading()"\r
        [closeOnEscape]="!loading()"\r
        [dismissableMask]="false"\r
        [style]="{ width: '94vw', maxWidth: '1200px' }"\r
        [contentStyle]="{ maxHeight: '78vh', overflow: 'auto' }"\r
        (visibleChange)="!$event && cancelReschedule()">\r
\r
        <section class="planner-card adaptive-card" id="adaptive-schedule">\r
\r
    <div class="section-heading">\r
    <div>\r
        <h2>{{ goal.goal }}</h2>\r
        <p>Current progress: {{ goal.progress.progressPercentage }}%</p>\r
    </div>\r
</div>\r
\r
    <div class="adaptive-note">\r
        <i class="pi pi-shield"></i>\r
        <span>\r
            Your completed tasks and existing progress\r
            will be preserved.\r
        </span>\r
    </div>\r
            <div class="adaptive-workspace">\r
            <form #adaptiveForm="ngForm"\r
                  (ngSubmit)="generateReschedule()">\r
\r
                <div class="form-grid">\r
\r
                    <div class="form-field">\r
                        <label>Reschedule from</label>\r
                        <input type="date"\r
                               name="currentDate"\r
                               [(ngModel)]="rescheduleForm.currentDate"\r
                               [min]="goal.startDate"\r
                               required>\r
                    </div>\r
\r
                    <div class="form-field">\r
                        <label>Revised deadline</label>\r
                        <input type="date"\r
                               name="deadline"\r
                               [(ngModel)]="rescheduleForm.deadline"\r
                               [min]="rescheduleForm.currentDate"\r
                               required>\r
                    </div>\r
\r
                    <div class="form-field">\r
                        <label>Daily availability (minutes)</label>\r
                        <input type="number"\r
                               name="dailyMinutes"\r
                               [(ngModel)]="rescheduleForm.dailyMinutes"\r
                               min="5" max="1440" required>\r
                    </div>\r
\r
                    <div class="form-field">\r
                        <label>AI Provider</label>\r
                        <select name="provider"\r
                                [(ngModel)]="rescheduleForm.provider">\r
                            <option value="gemini">Google Gemini</option>\r
                            <option value="groq">Groq</option>\r
                        </select>\r
                    </div>\r
\r
                    <div class="form-field full-width">\r
                        <label>Reason for rescheduling</label>\r
                        <textarea\r
                            name="reason"\r
                            [(ngModel)]="rescheduleForm.reason"\r
                            maxlength="1000"\r
                            placeholder="e.g. College exams and reduced availability">\r
                        </textarea>\r
                    </div>\r
\r
                </div>\r
\r
                <div class="button-group">\r
\r
                    <button type="submit"\r
                            class="primary-button"\r
                            [disabled]="adaptiveForm.invalid || loading()">\r
                        Generate Revised Plan\r
                    </button>\r
\r
                    <button type="button"\r
                            class="secondary-button"\r
                            [disabled]="loading()"\r
                            (click)="cancelReschedule()">\r
                        Cancel\r
                    </button>\r
\r
                </div>\r
\r
            </form>\r
<div class="adaptive-preview">\r
\r
    @if (loading()) {\r
        <div class="empty-state">\r
            <i class="pi pi-spin pi-spinner"></i>\r
            <h3>Updating your schedule</h3>\r
            <p>Please wait while AI processes your request.</p>\r
        </div>\r
    } @else if (error()) {\r
        <div class="alert error-alert" role="alert">\r
            {{ error() }}\r
        </div>\r
    } @else if (!revisedProposal()) {\r
        <div class="empty-state">\r
            <i class="pi pi-calendar"></i>\r
            <h3>Revised Schedule</h3>\r
            <p>Your updated schedule and feasibility analysis\r
               will appear here.</p>\r
        </div>\r
    }\r
            <!-- Revised Proposal Preview -->\r
            @if (revisedProposal(); as proposal) {\r
\r
                <div class="proposal-section" id="revised-proposal">\r
\r
    <div class="feasibility-heading">\r
        <h3>Schedule Feasibility</h3>\r
\r
        <span class="feasibility-status"\r
              [class.feasible]="proposal.feasibility.isFeasible"\r
              [class.infeasible]="!proposal.feasibility.isFeasible">\r
\r
            @if (proposal.feasibility.isFeasible) {\r
                <i class="pi pi-check-circle"></i>\r
                Achievable\r
            } @else {\r
                <i class="pi pi-exclamation-triangle"></i>\r
                Insufficient Time\r
            }\r
\r
        </span>\r
    </div>\r
\r
                    <div class="feasibility-grid">\r
\r
                        <div>\r
                            <span>Required time</span>\r
                            <strong>\r
                                {{ proposal.feasibility.requiredMinutes }} min\r
                            </strong>\r
                        </div>\r
\r
                        <div>\r
                            <span>Available time</span>\r
                            <strong>\r
                                {{ proposal.feasibility.availableMinutes }} min\r
                            </strong>\r
                        </div>\r
\r
                        <div>\r
                            <span>Time shortage</span>\r
                            <strong>\r
                                {{ proposal.feasibility.shortageMinutes }} min\r
                            </strong>\r
                        </div>\r
\r
                        <div>\r
                            <span>Recommended duration</span>\r
                            <strong>\r
                                {{ proposal.feasibility.recommendedDays }} days\r
                            </strong>\r
                        </div>\r
\r
                    </div>\r
\r
                    @if (proposal.status === 'INSUFFICIENT_TIME') {\r
\r
                        <div class="alert error-alert">\r
                            {{ proposal.message }}\r
                        </div>\r
\r
                    } @else if (proposal.revisedPlan; as plan) {\r
\r
                        <h3>Revised Schedule</h3>\r
\r
                        <div class="plan-metadata">\r
                            <span>Provider: {{ proposal.provider | uppercase }}</span>\r
                            <span>Response time: {{ proposal.responseTime }}s</span>\r
                            <span>Existing progress: {{ proposal.previousProgress }}%</span>\r
                            <span>Deadline: {{ plan.endDate }}</span>\r
                        </div>\r
\r
                        <p>Completed tasks will be preserved.</p>\r
\r
                        @if (plan.limitations) {\r
                            <div class="alert">\r
                                {{ plan.limitations }}\r
                            </div>\r
                        }\r
\r
                        <div class="task-list">\r
\r
                            @for (task of plan.tasks; track $index) {\r
\r
                                <article class="plan-task">\r
\r
                                    <div class="task-heading">\r
                                        <h3>\r
                                            Day {{ task.day }} \u2014 {{ task.title }}\r
                                        </h3>\r
\r
                                        <span class="priority"\r
                                              [attr.data-priority]="task.priority">\r
                                            {{ task.priority }}\r
                                        </span>\r
                                    </div>\r
\r
                                    <p>{{ task.description }}</p>\r
\r
                                    <div class="task-metadata">\r
                                        <span>{{ task.estimatedMinutes }} minutes</span>\r
                                        <span>Due: {{ task.dueDate }}</span>\r
                                    </div>\r
\r
                                </article>\r
\r
                            }\r
\r
                        </div>\r
\r
                        <button class="primary-button"\r
                                [disabled]="loading()"\r
                                (click)="applyReschedule()">\r
                            @if (loading()) {\r
                                <i class="pi pi-spin pi-spinner"></i>\r
                                Applying plan...\r
                            } @else {\r
                                Approve &amp; Apply Revised Plan\r
                            }\r
                        </button>\r
\r
                    }\r
\r
                           </div>\r
\r
            }\r
\r
            </div> <!-- adaptive-preview -->\r
        </div> <!-- adaptive-workspace -->\r
\r
        </section>\r
\r
    </p-dialog>\r
    }\r
\r
    <!-- Delete Goal Confirmation -->\r
@if (goalToDelete(); as goal) {\r
    <p-dialog\r
        header="Delete Goal"\r
        [visible]="true"\r
        [modal]="true"\r
        [draggable]="false"\r
        [resizable]="false"\r
        [closable]="!loading()"\r
        [closeOnEscape]="!loading()"\r
        [dismissableMask]="false"\r
        [style]="{ width: '92vw', maxWidth: '440px' }"\r
        (visibleChange)="!$event && cancelDeleteGoal()">\r
\r
        <div class="delete-confirmation">\r
\r
            <div class="delete-warning-icon">\r
                <i class="pi pi-trash"></i>\r
            </div>\r
\r
            <h3>Delete this goal?</h3>\r
\r
            <strong>{{ goal.goal }}</strong>\r
\r
            <p>\r
                This will permanently delete this goal\r
                and all its {{ goal.tasks.length }} associated\r
                tasks, including completed tasks.\r
            </p>\r
\r
            <p>This action cannot be undone.</p>\r
\r
            @if (error()) {\r
                <div class="alert error-alert">\r
                    {{ error() }}\r
                </div>\r
            }\r
\r
            <div class="delete-dialog-actions">\r
                <button type="button"\r
                        class="secondary-button"\r
                        [disabled]="loading()"\r
                        (click)="cancelDeleteGoal()">\r
                    Cancel\r
                </button>\r
\r
                <button type="button"\r
                        class="confirm-delete-button"\r
                        [disabled]="loading()"\r
                        (click)="confirmDeleteGoal()">\r
\r
                    @if (loading()) {\r
                        <i class="pi pi-spin pi-spinner"></i>\r
                        Deleting...\r
                    } @else {\r
                        <i class="pi pi-trash"></i>\r
                        Delete Goal\r
                    }\r
                </button>\r
            </div>\r
\r
        </div>\r
    </p-dialog>\r
}\r
\r
<footer class="planner-footer">\r
\r
    <span>\r
        <i class="pi pi-sparkles"></i>\r
        TaskFlow AI Workspace\r
    </span>\r
\r
    <span>Powered by Gemini &amp; Groq</span>\r
\r
</footer>\r
</div>`, styles: ['/* src/app/components/user/ai-planner/ai-planner.component.css */\n:host {\n  display: block;\n  min-height: 100vh;\n  --planner-primary: #7054c8;\n  --planner-accent: #a5a0f5;\n  --planner-surface: rgba(255, 255, 255, 0.88);\n  --planner-input: #ffffff;\n  --planner-soft: #f3effc;\n  --planner-border: #e5ddf3;\n  --planner-text: #332747;\n  --planner-muted: #6b5d82;\n  --planner-shadow: 0 12px 40px rgba(112, 84, 200, 0.09);\n  background:\n    linear-gradient(\n      135deg,\n      #ede7ff 0%,\n      #f7f2ff 50%,\n      #fce7f3 100%);\n}\n.planner-page {\n  max-width: 1440px;\n  margin: 0 auto;\n  padding: 24px 40px 16px;\n  color: var(--planner-text);\n  display: grid;\n  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\n  gap: 24px;\n  align-items: start;\n}\n.planner-page > * {\n  min-width: 0;\n  grid-column: 1 / -1;\n}\n.creation-card {\n  grid-column: 1;\n  grid-row: auto;\n}\n.goals-panel {\n  grid-column: 2;\n}\nh1,\nh2,\nh3,\np {\n  margin: 0;\n}\nh2 {\n  font-size: 23px;\n  font-weight: 800;\n  letter-spacing: -0.7px;\n}\nh3 {\n  font-size: 16px;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n}\np {\n  color: var(--planner-muted);\n  font-size: 14px;\n  line-height: 1.7;\n}\n.planner-header {\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.workspace-nav,\n.workspace-actions {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.workspace-nav {\n  justify-content: space-between;\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--planner-primary);\n  text-decoration: none;\n  font-size: 13px;\n  font-weight: 700;\n}\n.back-link:hover {\n  opacity: 0.75;\n}\n.workspace-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--planner-muted);\n  font-size: 12px;\n  font-weight: 700;\n}\n.theme-toggle {\n  width: 42px;\n  height: 42px;\n  display: grid;\n  place-items: center;\n  background: var(--planner-surface);\n  border: 1px solid var(--planner-border);\n  border-radius: 14px;\n  color: var(--planner-primary);\n}\n.planner-hero {\n  position: relative;\n  overflow: hidden;\n  isolation: isolate;\n  min-height: 250px;\n  padding: 32px 44px;\n  border-radius: 26px;\n  background:\n    radial-gradient(\n      ellipse at 95% 95%,\n      #d88779 0%,\n      transparent 45%),\n    linear-gradient(\n      115deg,\n      #30234e 0%,\n      #4b326d 55%,\n      #a76592 100%);\n  box-shadow: 0 16px 36px rgba(70, 40, 100, .2);\n  color: white;\n  display: flex;\n  align-items: center;\n  gap: 24px;\n}\n.hero-content {\n  position: relative;\n  z-index: 2;\n  flex: 1;\n  min-width: 0;\n}\n.hero-content h1 {\n  font-size: clamp(30px, 4vw, 48px);\n  line-height: 1.15;\n  font-weight: 800;\n  letter-spacing: -1.5px;\n  margin: 0 0 14px;\n}\n.hero-content p {\n  color: #f8efff;\n  max-width: 510px;\n  font-size: 15px;\n  line-height: 1.7;\n}\n.hero-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 22px;\n}\n.hero-tags span {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 14px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 700;\n  background: #ffffff15;\n  color: #fff;\n}\n.hero-tags span:nth-child(1) i {\n  color: #ffc5a6;\n}\n.hero-tags span:nth-child(2) i {\n  color: #a9dfef;\n}\n.hero-tags span:nth-child(3) i {\n  color: #c5b5ff;\n}\n.hero-art {\n  flex: 0 1 42%;\n  min-width: 0;\n  pointer-events: none;\n}\n.hero-art svg {\n  display: block;\n  width: 100%;\n  height: auto;\n  max-height: 240px;\n}\n.planner-card {\n  background: var(--planner-surface);\n  border: 1px solid var(--planner-border);\n  border-radius: 25px;\n  padding: 28px;\n  box-shadow: var(--planner-shadow);\n  -webkit-backdrop-filter: blur(16px);\n  backdrop-filter: blur(16px);\n  scroll-margin-top: 24px;\n  animation: plannerReveal 0.35s ease-out;\n}\n@keyframes plannerReveal {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section-heading {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 24px;\n}\n.section-heading > div:nth-child(2) {\n  flex: 1;\n  min-width: 0;\n}\n.section-heading p {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.section-icon {\n  width: 50px;\n  height: 50px;\n  flex-shrink: 0;\n  border-radius: 17px;\n  display: grid;\n  place-items: center;\n  font-size: 23px;\n  background: #eee6ff;\n  color: #7054c8;\n}\n.goals-icon {\n  background: #fce7f3;\n  color: #ae528d;\n}\n.roadmap-icon {\n  background: #e2f5ef;\n  color: #25836d;\n}\n.adaptive-icon {\n  background: #fff0db;\n  color: #b77b2d;\n}\n.section-eyebrow {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  color: var(--planner-primary);\n  margin-bottom: 5px;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 18px;\n  margin: 20px 0 24px;\n}\n.form-field {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n}\n.full-width {\n  grid-column: 1 / -1;\n}\nlabel {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--planner-text);\n}\ninput,\ntextarea,\nselect {\n  width: 100%;\n  box-sizing: border-box;\n  background: var(--planner-input);\n  color: var(--planner-text);\n  border: 1px solid var(--planner-border);\n  border-radius: 12px;\n  padding: 12px 14px;\n  font: inherit;\n  font-size: 13px;\n  outline: none;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\ninput:focus,\ntextarea:focus,\nselect:focus {\n  border-color: var(--planner-primary);\n  box-shadow: 0 0 0 4px rgba(112, 84, 200, 0.1);\n}\ninput::placeholder,\ntextarea::placeholder {\n  color: #9b8eaf;\n}\ntextarea {\n  min-height: 76px;\n  resize: vertical;\n}\ntextarea[name=goal] {\n  min-height: 90px;\n}\n.provider-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.provider-card {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  text-align: left;\n  gap: 8px;\n  padding: 16px;\n  min-width: 0;\n  border: 1.5px solid var(--planner-border);\n  border-radius: 17px;\n  background: var(--planner-input);\n  color: var(--planner-text);\n}\n.provider-card.selected {\n  border-color: var(--planner-primary);\n  background: var(--planner-soft);\n  box-shadow: 0 0 0 2px rgba(112, 84, 200, 0.08);\n}\n.groq-card.selected {\n  border-color: #e28b59;\n  box-shadow: 0 0 0 2px rgba(226, 139, 89, 0.1);\n}\n.provider-top {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 5px;\n}\n.provider-logo {\n  width: 39px;\n  height: 39px;\n  display: grid;\n  place-items: center;\n  border-radius: 12px;\n  font-size: 20px;\n}\n.gemini-logo {\n  background:\n    linear-gradient(\n      135deg,\n      #e1e9ff,\n      #e9d9ff);\n  color: #7054c8;\n}\n.groq-logo {\n  background: #ffeadb;\n  color: #d36c32;\n}\n.provider-card strong {\n  font-size: 13px;\n  font-weight: 800;\n}\n.provider-description {\n  font-size: 10px;\n  color: var(--planner-muted);\n  line-height: 1.6;\n}\n.selection-indicator {\n  width: 20px;\n  height: 20px;\n  border: 1px solid var(--planner-border);\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-size: 10px;\n}\n.selected .selection-indicator {\n  background: var(--planner-primary);\n  border-color: var(--planner-primary);\n  color: white;\n}\n.groq-card.selected .selection-indicator {\n  background: #d36c32;\n  border-color: #d36c32;\n}\nbutton {\n  font: inherit;\n  cursor: pointer;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    background 0.2s;\n}\nbutton:hover:not(:disabled) {\n  transform: translateY(-2px);\n}\nbutton:active:not(:disabled) {\n  transform: translateY(0);\n}\nbutton:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\nbutton:focus-visible,\na:focus-visible,\nsummary:focus-visible {\n  outline: 2px solid var(--planner-primary);\n  outline-offset: 4px;\n}\n.primary-button,\n.secondary-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 13px 20px;\n  border-radius: 13px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.primary-button {\n  border: none;\n  color: white;\n  background:\n    linear-gradient(\n      120deg,\n      #7054c8,\n      #9274de);\n  box-shadow: 0 7px 18px rgba(112, 84, 200, 0.2);\n}\n.primary-button:hover:not(:disabled) {\n  box-shadow: 0 10px 24px rgba(112, 84, 200, 0.3);\n}\n.secondary-button {\n  background: var(--planner-soft);\n  border: 1px solid var(--planner-border);\n  color: var(--planner-primary);\n}\n.generate-button {\n  width: 100%;\n  padding: 16px;\n}\n.generate-button .pi-arrow-right {\n  margin-left: auto;\n}\n.button-group {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.goal-count {\n  display: grid;\n  place-items: center;\n  min-width: 32px;\n  height: 32px;\n  padding: 0 8px;\n  border-radius: 11px;\n  background: var(--planner-soft);\n  color: var(--planner-primary);\n  font-size: 13px;\n  font-weight: 800;\n}\n.goal-card {\n  position: relative;\n  overflow: hidden;\n  border: 1px solid var(--planner-border);\n  border-radius: 19px;\n  padding: 22px;\n  margin-top: 16px;\n  background: var(--planner-input);\n  transition: box-shadow 0.2s;\n}\n.goal-card::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #a5a0f5,\n      #e5b5df);\n}\n.goal-card:hover {\n  box-shadow: var(--planner-shadow);\n}\n.goal-heading,\n.task-heading {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n.goal-heading strong {\n  font-size: 26px;\n  font-weight: 800;\n  letter-spacing: -1px;\n  color: var(--planner-primary);\n}\n.progress-track {\n  height: 8px;\n  border-radius: 20px;\n  background: var(--planner-soft);\n  overflow: hidden;\n  margin: 17px 0 8px;\n}\n.progress-fill {\n  height: 100%;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      90deg,\n      #7054c8,\n      #bd9bea);\n  transition: width 0.5s ease;\n}\n.goal-card > p {\n  font-size: 12px;\n}\n.adapt-button {\n  width: 100%;\n  margin-top: 8px;\n}\n.adapt-button .pi-arrow-right {\n  margin-left: auto;\n}\n.plan-metadata,\n.task-metadata {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 14px 0;\n}\n.plan-metadata span,\n.task-metadata span {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 10px;\n  border-radius: 8px;\n  background: var(--planner-soft);\n  color: var(--planner-muted);\n  font-size: 11px;\n  font-weight: 600;\n  overflow-wrap: anywhere;\n  max-width: 100%;\n}\n.task-list {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  margin: 24px 0;\n}\n.timeline {\n  position: relative;\n}\n.timeline::before {\n  content: "";\n  position: absolute;\n  left: 27px;\n  top: 28px;\n  bottom: 28px;\n  width: 2px;\n  background: var(--planner-border);\n}\n.timeline-item {\n  position: relative;\n  display: grid;\n  grid-template-columns: 56px minmax(0, 1fr);\n  align-items: start;\n  gap: 16px;\n}\n.timeline-marker {\n  position: relative;\n  z-index: 1;\n  width: 56px;\n  height: 56px;\n  border-radius: 17px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background: var(--planner-soft);\n  border: 1px solid var(--planner-border);\n  color: var(--planner-primary);\n}\n.timeline-marker span {\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 1px;\n}\n.timeline-marker strong {\n  font-size: 22px;\n  line-height: 1.2;\n}\n.plan-task {\n  min-width: 0;\n  border: 1px solid var(--planner-border);\n  border-radius: 17px;\n  background: var(--planner-input);\n  padding: 20px;\n}\n.plan-task p {\n  margin: 9px 0;\n  font-size: 13px;\n}\n.task-metadata {\n  margin-bottom: 0;\n}\n.priority {\n  flex-shrink: 0;\n  font-size: 9px;\n  font-weight: 800;\n  padding: 6px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.4px;\n}\n.priority[data-priority=HIGH] {\n  background: #ffe5e9;\n  color: #b83b55;\n}\n.priority[data-priority=MEDIUM] {\n  background: #fff1d6;\n  color: #a16a1c;\n}\n.priority[data-priority=LOW] {\n  background: #def4e9;\n  color: #287a57;\n}\ndetails {\n  margin: 16px 0;\n}\nsummary {\n  cursor: pointer;\n  color: var(--planner-primary);\n  font-size: 12px;\n  font-weight: 700;\n}\n.saved-task {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 0;\n  border-bottom: 1px solid var(--planner-border);\n  font-size: 12px;\n}\n.saved-task > div {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.saved-task p {\n  font-size: 11px;\n  margin-top: 4px;\n}\n.saved-task > span {\n  color: var(--planner-muted);\n  font-size: 10px;\n  font-weight: 700;\n}\n.saved-task .completed {\n  color: #23856c;\n}\n.adaptive-note {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: var(--planner-soft);\n  color: var(--planner-primary);\n  font-size: 12px;\n  font-weight: 600;\n}\n.proposal-section {\n  margin-top: 28px;\n  padding-top: 25px;\n  border-top: 1px solid var(--planner-border);\n  scroll-margin-top: 24px;\n}\n.feasibility-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.feasibility-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 8px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.feasible {\n  background: #def4e9;\n  color: #287a57;\n}\n.infeasible {\n  background: #ffe5e9;\n  color: #b83b55;\n}\n.feasibility-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 14px;\n  margin: 20px 0 28px;\n}\n.feasibility-grid > div {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 20px;\n  border: 1px solid var(--planner-border);\n  border-radius: 16px;\n  background: var(--planner-soft);\n}\n.feasibility-grid span {\n  color: var(--planner-muted);\n  font-size: 11px;\n  font-weight: 600;\n}\n.feasibility-grid strong {\n  font-size: 24px;\n  color: var(--planner-primary);\n  font-weight: 800;\n  letter-spacing: -0.6px;\n}\n.alert,\n.loading-banner {\n  padding: 16px 20px;\n  border: 1px solid var(--planner-border);\n  border-radius: 15px;\n  font-size: 13px;\n  line-height: 1.7;\n  background: var(--planner-surface);\n}\n.error-alert {\n  background: #fff0f2;\n  border-color: #f5ccd4;\n  color: #a8324b;\n}\n.success-alert {\n  background: #e7f8ef;\n  border-color: #c0e9d5;\n  color: #23704f;\n}\n.loading-banner {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  color: var(--planner-primary);\n  box-shadow: var(--planner-shadow);\n}\n.loading-banner p {\n  font-size: 12px;\n}\n.loading-orb {\n  display: grid;\n  place-items: center;\n  width: 43px;\n  height: 43px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  background: var(--planner-soft);\n  font-size: 22px;\n}\n.empty-state {\n  text-align: center;\n  padding: 38px 20px;\n  border: 1px dashed var(--planner-border);\n  border-radius: 18px;\n}\n.empty-icon {\n  display: grid;\n  place-items: center;\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 18px;\n  border-radius: 22px;\n  background: var(--planner-soft);\n  color: var(--planner-primary);\n  font-size: 26px;\n}\n.empty-state p {\n  margin-top: 8px;\n  font-size: 12px;\n}\n.planner-footer {\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 10px 4px;\n  color: var(--planner-muted);\n  font-size: 11px;\n}\n.planner-footer i {\n  margin-right: 5px;\n  color: var(--planner-primary);\n}\n:host-context(html.dark) {\n  --planner-primary: #bba8ff;\n  --planner-accent: #a5a0f5;\n  --planner-surface: rgba(26, 21, 40, 0.94);\n  --planner-input: #231c38;\n  --planner-soft: #2d2445;\n  --planner-border: rgba(165, 160, 245, 0.2);\n  --planner-text: #f5f0ff;\n  --planner-muted: #b5a8d0;\n  --planner-shadow: 0 12px 40px rgba(0, 0, 0, 0.24);\n  background:\n    linear-gradient(\n      135deg,\n      #0e0b19,\n      #151026,\n      #1b1229);\n  color-scheme: dark;\n}\n:host-context(html.dark) .planner-hero {\n  background:\n    radial-gradient(\n      ellipse at 95% 95%,\n      #b66e72 0%,\n      transparent 48%),\n    linear-gradient(\n      115deg,\n      #29203f,\n      #453064 55%,\n      #8d547e);\n}\n:host-context(html.dark) .section-icon {\n  background: #382b54;\n  color: #c4afff;\n}\n:host-context(html.dark) .goals-icon {\n  background: #442b46;\n  color: #edb2df;\n}\n:host-context(html.dark) .roadmap-icon {\n  background: #203d38;\n  color: #9ae4cc;\n}\n:host-context(html.dark) .adaptive-icon {\n  background: #493726;\n  color: #efc48d;\n}\n:host-context(html.dark) .error-alert,\n:host-context(html.dark) .infeasible,\n:host-context(html.dark) .priority[data-priority=HIGH] {\n  background: #492534;\n  border-color: #704052;\n  color: #ffb5c7;\n}\n:host-context(html.dark) .success-alert,\n:host-context(html.dark) .feasible,\n:host-context(html.dark) .priority[data-priority=LOW] {\n  background: #203d35;\n  border-color: #345a4d;\n  color: #a0e7c5;\n}\n:host-context(html.dark) .priority[data-priority=MEDIUM] {\n  background: #493726;\n  color: #efc48d;\n}\n:host-context(html.dark) .saved-task .completed {\n  color: #a0e7c5;\n}\n@media (max-width: 1050px) {\n  .planner-page {\n    padding: 22px;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .creation-card,\n  .goals-panel {\n    grid-column: 1 / -1;\n  }\n  .hero-art {\n    flex-basis: 38%;\n  }\n  .hero-content {\n    max-width: none;\n  }\n}\n@media (max-width: 650px) {\n  .planner-page {\n    padding: 14px;\n    gap: 18px;\n  }\n  .workspace-label {\n    display: none;\n  }\n  .back-link {\n    font-size: 11px;\n  }\n  .planner-hero {\n    padding: 28px 24px;\n    min-height: auto;\n    border-radius: 23px;\n  }\n  .hero-content {\n    max-width: 100%;\n  }\n  .hero-content h1 {\n    font-size: 34px;\n    letter-spacing: -1.3px;\n  }\n  .hero-art {\n    display: none;\n  }\n  .hero-tags {\n    gap: 12px;\n  }\n  .planner-card {\n    padding: 20px;\n    border-radius: 20px;\n  }\n  .section-heading {\n    gap: 11px;\n  }\n  .section-icon {\n    width: 42px;\n    height: 42px;\n    font-size: 19px;\n  }\n  h2 {\n    font-size: 20px;\n  }\n  .form-grid {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n  .provider-card {\n    padding: 12px;\n  }\n  .feasibility-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .feasibility-grid > div {\n    padding: 14px;\n  }\n  .feasibility-grid strong {\n    font-size: 19px;\n  }\n  .timeline-item {\n    grid-template-columns: 42px minmax(0, 1fr);\n    gap: 10px;\n  }\n  .timeline-marker {\n    width: 42px;\n    height: 48px;\n    border-radius: 12px;\n  }\n  .timeline::before {\n    left: 20px;\n  }\n  .plan-task {\n    padding: 14px;\n  }\n  .task-heading {\n    flex-wrap: wrap;\n  }\n  .primary-button {\n    width: 100%;\n  }\n  .goal-card {\n    padding: 18px;\n  }\n  .planner-footer {\n    justify-content: center;\n    text-align: center;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@media (min-width: 1051px) {\n  .planner-page > .creation-card {\n    grid-column: 1;\n  }\n  .planner-page > .goals-panel {\n    grid-column: 2;\n  }\n}\n.adaptive-card {\n  padding: 0;\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n.adaptive-workspace {\n  display: grid;\n  grid-template-columns: 1fr 1.1fr;\n  gap: 24px;\n  align-items: start;\n}\n.adaptive-workspace > form {\n  min-width: 0;\n}\n.adaptive-preview {\n  min-width: 0;\n  padding: 20px;\n  border: 1px solid rgba(139, 92, 246, 0.2);\n  border-radius: 16px;\n  background: rgba(139, 92, 246, 0.04);\n  min-height: 300px;\n}\n.adaptive-preview .proposal-section {\n  margin-top: 0;\n  padding-top: 0;\n  border-top: none;\n}\n.adaptive-preview .feasibility-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n@media (max-width: 900px) {\n  .adaptive-workspace {\n    grid-template-columns: 1fr;\n  }\n  .adaptive-preview {\n    min-height: 180px;\n  }\n}\n@media (max-width: 600px) {\n  .adaptive-workspace {\n    gap: 16px;\n  }\n  .adaptive-preview {\n    padding: 14px;\n  }\n}\n.roadmap-card {\n  padding: 0;\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n@media (min-width: 1051px) {\n  .goals-panel {\n    max-height: 850px;\n    overflow-y: auto;\n    align-self: start;\n    scrollbar-width: thin;\n    scrollbar-color: #9b87cf transparent;\n  }\n}\n.creation-card .section-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #ffe0d1,\n      #ffc2b6);\n  color: #a83f32;\n}\n.goals-panel .goals-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #dbe9ff,\n      #c5c8ff);\n  color: #4053a8;\n}\n.gemini-logo {\n  background:\n    linear-gradient(\n      135deg,\n      #d7edff,\n      #e7d5ff);\n  color: #5147b8;\n}\n.gemini-logo i {\n  background:\n    linear-gradient(\n      135deg,\n      #2563eb,\n      #8050c8,\n      #c33e75);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.groq-logo {\n  background:\n    linear-gradient(\n      135deg,\n      #ffe5c5,\n      #ffc6ae);\n  color: #a63d16;\n}\n:host-context(html.dark) .creation-card .section-icon {\n  background: #573039;\n  color: #ffb8a1;\n}\n:host-context(html.dark) .goals-panel .goals-icon {\n  background: #303e68;\n  color: #b6ceff;\n}\n.back-link.floating-back {\n  position: fixed;\n  top: 24px;\n  left: 24px;\n  z-index: 100;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  background:\n    linear-gradient(\n      135deg,\n      #f3eaff,\n      #e4d7fa);\n  border: 1px solid #d4c5ef;\n  color: #6549be;\n  font-size: 15px;\n  font-weight: 800;\n  text-decoration: none;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n  transition: background 0.2s, transform 0.2s;\n}\n.back-link.floating-back i {\n  font-size: 18px;\n  font-weight: 900;\n  -webkit-text-stroke: 0.6px currentColor;\n}\n.back-link.floating-back:hover {\n  background: #e3d8fa;\n  transform: translateY(-2px);\n}\n:host-context(html.dark) .back-link.floating-back {\n  background:\n    linear-gradient(\n      135deg,\n      #39294f,\n      #2c2342);\n  border-color: #594779;\n  color: #e0caff;\n}\n:host-context(html.dark) .back-link.floating-back:hover {\n  background: #40315c;\n}\n.workspace-nav {\n  justify-content: flex-end;\n  min-height: 46px;\n}\n@media (max-width: 640px) {\n  .back-link.floating-back {\n    top: 16px;\n    left: 16px;\n    padding: 10px 16px;\n  }\n}\n.goal-heading-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.delete-goal-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 10px;\n  background: #fee2e2;\n  color: #dc2626;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.delete-goal-button:hover {\n  background: #fecaca;\n  transform: translateY(-2px);\n}\n.delete-confirmation {\n  text-align: center;\n  padding: 12px 4px;\n}\n.delete-warning-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 18px;\n  border-radius: 50%;\n  background: #fee2e2;\n  color: #dc2626;\n  font-size: 26px;\n}\n.delete-confirmation h3 {\n  font-size: 21px;\n  font-weight: 700;\n  margin-bottom: 12px;\n}\n.delete-confirmation p {\n  font-size: 14px;\n  line-height: 1.7;\n  margin: 12px 0;\n}\n.delete-dialog-actions {\n  display: flex;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 24px;\n}\n.confirm-delete-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 12px 20px;\n  border: none;\n  border-radius: 12px;\n  background: #dc2626;\n  color: white;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.confirm-delete-button:hover {\n  background: #b91c1c;\n}\n.delete-goal-button:disabled,\n.confirm-delete-button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n:host-context(html.dark) .delete-goal-button,\n:host-context(html.dark) .delete-warning-icon {\n  background: #422333;\n  color: #fb7185;\n}\n:host-context(html.dark) .delete-goal-button:hover {\n  background: #593044;\n}\n/*# sourceMappingURL=ai-planner.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiPlannerComponent, { className: "AiPlannerComponent", filePath: "src/app/components/user/ai-planner/ai-planner.component.ts", lineNumber: 36 });
})();
export {
  AiPlannerComponent
};
//# debugId=81218f59-d194-5dab-b541-52721a386237
//# sourceMappingURL=chunk-H4NAG7XP.js.map
