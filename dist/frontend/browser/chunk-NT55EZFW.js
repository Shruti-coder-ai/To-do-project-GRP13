import {
  AuthService,
  HttpClient,
  environment
} from "./chunk-7ZAZZXYT.js";
import {
  Injectable,
  computed,
  delay,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-MEIOYS3R.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-7PLCLRNK.js";

// src/app/services/task.service.ts
var TaskService = class _TaskService {
  constructor(http, authService) {
    this.http = http;
    this.authService = authService;
  }
  http;
  authService;
  STORAGE_KEY = "taskflow_tasks_store";
  // Master reactive task list (only pre-populated with local mock data when useMockData is true)
  tasksSignal = signal(
    environment.useMockData ? this.initializeTasks() : [],
    ...ngDevMode ? [{ debugName: "tasksSignal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Active filter state ('All' | 'Pending' | 'Completed')
  activeFilter = signal(
    "All",
    ...ngDevMode ? [{ debugName: "activeFilter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Search query state
  searchQuery = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchQuery" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Public readonly tasks signal
  allTasks = this.tasksSignal.asReadonly();
  // Tasks filtered by current logged-in user
  userTasks = computed(
    () => {
      const user = this.authService.currentUser();
      if (!user)
        return [];
      return this.tasksSignal().filter((task) => task.userId === user.id || user.name && task.userName === user.name);
    },
    ...ngDevMode ? [{ debugName: "userTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Filtered view for User Dashboard based on active filter and search text
  filteredUserTasks = computed(
    () => {
      const filter = this.activeFilter();
      const query = this.searchQuery().toLowerCase().trim();
      let tasks = this.userTasks();
      if (filter === "Pending") {
        tasks = tasks.filter((t) => t.status === "Pending");
      } else if (filter === "Completed") {
        tasks = tasks.filter((t) => t.status === "Completed");
      } else if (filter === "Overdue") {
        tasks = tasks.filter((t) => this.isTaskOverdue(t));
      }
      if (query) {
        tasks = tasks.filter((t) => t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query));
      }
      return tasks;
    },
    ...ngDevMode ? [{ debugName: "filteredUserTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Calculated statistics for the current user
  userStatistics = computed(
    () => {
      const tasks = this.userTasks();
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter((t) => t.status === "Completed").length;
      const pendingTasks = totalTasks - completedTasks;
      const overdueTasks = tasks.filter((t) => this.isTaskOverdue(t)).length;
      const highPriorityTasks = tasks.filter((t) => t.priority === "High" && t.status === "Pending").length;
      const completionRate = totalTasks > 0 ? Math.round(completedTasks / totalTasks * 100) : 0;
      return {
        totalTasks,
        pendingTasks,
        completedTasks,
        overdueTasks,
        highPriorityTasks,
        completionRate
      };
    },
    ...ngDevMode ? [{ debugName: "userStatistics" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Notification helpers & computed lists
  userOverdueTasks = computed(
    () => this.userTasks().filter((t) => this.isTaskOverdue(t)),
    ...ngDevMode ? [{ debugName: "userOverdueTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  userDueSoonTasks = computed(
    () => this.userTasks().filter((t) => this.isTaskDueSoon(t)),
    ...ngDevMode ? [{ debugName: "userDueSoonTasks" }] : (
      /* istanbul ignore next */
      []
    )
  );
  overdueCount = computed(
    () => this.userOverdueTasks().length,
    ...ngDevMode ? [{ debugName: "overdueCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dueSoonCount = computed(
    () => this.userDueSoonTasks().length,
    ...ngDevMode ? [{ debugName: "dueSoonCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  notificationCount = computed(
    () => this.overdueCount() + this.dueSoonCount(),
    ...ngDevMode ? [{ debugName: "notificationCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Platform-wide task statistics for Admin Dashboard
  adminTaskStatistics = computed(
    () => {
      const tasks = this.tasksSignal();
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter((t) => t.status === "Completed").length;
      const pendingTasks = totalTasks - completedTasks;
      return {
        totalTasks,
        pendingTasks,
        completedTasks,
        priorityDistribution: {
          low: tasks.filter((t) => t.priority === "Low").length,
          medium: tasks.filter((t) => t.priority === "Medium").length,
          high: tasks.filter((t) => t.priority === "High").length
        },
        statusDistribution: {
          pending: pendingTasks,
          completed: completedTasks
        }
      };
    },
    ...ngDevMode ? [{ debugName: "adminTaskStatistics" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Fetch all tasks (User gets own tasks, Admin gets all)
   */
  getTasks() {
    if (environment.useMockData) {
      return of(this.authService.isAdmin() ? this.tasksSignal() : this.userTasks()).pipe(delay(200));
    }
    const endpoint = this.authService.isAdmin() ? `${environment.apiUrl}/admin/tasks` : `${environment.apiUrl}/tasks`;
    return this.http.get(endpoint).pipe(tap((tasks) => this.tasksSignal.set(tasks)));
  }
  /**
   * Add a new task
   */
  addTask(dto) {
    const user = this.authService.currentUser();
    if (!user) {
      return throwError(() => new Error("You must be logged in to create a task."));
    }
    if (environment.useMockData) {
      const creatorName = user.role === "ADMIN" ? "Shruti Naik" : user.name;
      const creatorId = user.role === "ADMIN" ? "usr-shruti" : user.id;
      const newTask = {
        id: `tsk-${Date.now()}`,
        title: dto.title,
        description: dto.description,
        priority: dto.priority,
        dueDate: dto.dueDate,
        dueTime: dto.dueTime || void 0,
        status: "Pending",
        userId: creatorId,
        userName: creatorName,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      this.tasksSignal.update((tasks) => [newTask, ...tasks]);
      this.persistTasks();
      return of(newTask).pipe(delay(300));
    }
    return this.http.post(`${environment.apiUrl}/tasks`, dto).pipe(tap((created) => {
      this.tasksSignal.update((tasks) => [created, ...tasks]);
    }));
  }
  /**
   * Update an existing task
   */
  updateTask(id, updates) {
    if (environment.useMockData) {
      let updatedTask = null;
      this.tasksSignal.update((tasks) => tasks.map((t) => {
        if (t.id === id) {
          updatedTask = __spreadProps(__spreadValues(__spreadValues({}, t), updates), {
            updatedAt: (/* @__PURE__ */ new Date()).toISOString()
          });
          return updatedTask;
        }
        return t;
      }));
      if (!updatedTask) {
        return throwError(() => new Error("Task not found"));
      }
      this.persistTasks();
      return of(updatedTask).pipe(delay(300));
    }
    return this.http.put(`${environment.apiUrl}/tasks/${id}`, updates).pipe(tap((updated) => {
      this.tasksSignal.update((tasks) => tasks.map((t) => t.id === id ? updated : t));
    }));
  }
  /**
   * Toggle task completion status
   */
  toggleTaskStatus(task) {
    const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
    return this.updateTask(task.id, { status: nextStatus });
  }
  /**
   * Delete a task
   */
  deleteTask(id) {
    if (environment.useMockData) {
      this.tasksSignal.update((tasks) => tasks.filter((t) => t.id !== id));
      this.persistTasks();
      return of(true).pipe(delay(300));
    }
    return this.http.delete(`${environment.apiUrl}/tasks/${id}`).pipe(
      tap(() => {
        this.tasksSignal.update((tasks) => tasks.filter((t) => t.id !== id));
      }),
      // Return true after the backend confirms deletion
      map(() => true)
    );
  }
  /**
   * Checks whether a task is past its due date (and time, if provided).
   * Completed tasks are never overdue.
   */
  isTaskOverdue(task) {
    if (task.status === "Completed" || !task.dueDate)
      return false;
    const deadline = this.getTaskDeadline(task.dueDate, task.dueTime);
    return deadline.getTime() < Date.now();
  }
  /**
   * Sends a real task reminder email to the authenticated user's registered inbox.
   * Calls backend: POST /api/reminders/send
   */
  sendEmailReminder() {
    return this.http.post(`${environment.apiUrl}/reminders/send`, {});
  }
  /**
   * Checks whether a task is due within 24 hours (1 day), but not yet overdue.
   */
  isTaskDueSoon(task) {
    if (task.status === "Completed" || !task.dueDate)
      return false;
    const deadline = this.getTaskDeadline(task.dueDate, task.dueTime);
    const now = Date.now();
    const diffMs = deadline.getTime() - now;
    return diffMs >= 0 && diffMs <= 24 * 60 * 60 * 1e3;
  }
  /**
   * Calculates the exact Date deadline for a task given its dueDate and optional dueTime.
   */
  getTaskDeadline(dueDate, dueTime) {
    if (!dueDate)
      return /* @__PURE__ */ new Date(NaN);
    if (dueTime && dueTime.trim()) {
      const parts = dueTime.trim().split(":").map(Number);
      const hours = parts[0] ?? 23;
      const minutes = parts[1] ?? 59;
      const [year, month, day] = dueDate.split("-").map(Number);
      return new Date(year, month - 1, day, hours, minutes, 0, 0);
    } else {
      const [year, month, day] = dueDate.split("-").map(Number);
      return new Date(year, month - 1, day, 23, 59, 59, 999);
    }
  }
  // --- Mock Data Management ---
  initializeTasks() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        const tasks = JSON.parse(saved);
        let updated = false;
        tasks.forEach((t) => {
          if (t.userName === "angrevyas") {
            t.userName = "Shruti Naik";
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
        }
        return tasks;
      } catch {
      }
    }
    const sampleTasks = this.buildDefaultSampleTasks();
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sampleTasks));
    return sampleTasks;
  }
  buildDefaultSampleTasks() {
    const twelveDaysAgo = new Date(Date.now() - 12 * 864e5).toISOString();
    const eightDaysAgo = new Date(Date.now() - 8 * 864e5).toISOString();
    const twoDaysAgoDate = new Date(Date.now() - 2 * 864e5).toISOString().split("T")[0];
    const tomorrowDate = new Date(Date.now() + 864e5).toISOString().split("T")[0];
    const nextWeekDate = new Date(Date.now() + 7 * 864e5).toISOString().split("T")[0];
    const sampleTasks = [
      // Aarav Sharma (usr-1) - High Risk Backlog (6 pending tasks, dormant 12 days)
      {
        id: "tsk-aarav-1",
        title: "Complete PostgreSQL schema migration",
        description: "Verify migration scripts for user audit indices and foreign key cascades.",
        priority: "High",
        dueDate: twoDaysAgoDate,
        dueTime: "17:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      {
        id: "tsk-aarav-2",
        title: "Fastify endpoint authentication benchmark",
        description: "Measure JWT verification latency under simulated load spikes.",
        priority: "High",
        dueDate: twoDaysAgoDate,
        dueTime: "14:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      {
        id: "tsk-aarav-3",
        title: "Review Docker container resource boundaries",
        description: "Audit node runtime memory allocation in compose manifests.",
        priority: "Medium",
        dueDate: tomorrowDate,
        dueTime: "18:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      {
        id: "tsk-aarav-4",
        title: "Update Knex seed datasets for staging",
        description: "Generate realistic fixture data for multi-tenant organizations.",
        priority: "Medium",
        dueDate: nextWeekDate,
        dueTime: "12:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      {
        id: "tsk-aarav-5",
        title: "Configure automated DB backup cron job",
        description: "Implement daily automated pg_dump with retention rotation.",
        priority: "Low",
        dueDate: nextWeekDate,
        dueTime: "20:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      {
        id: "tsk-aarav-6",
        title: "Document API error contract specifications",
        description: "Ensure RFC 7807 compliant JSON problem details across routes.",
        priority: "Low",
        dueDate: nextWeekDate,
        dueTime: "16:00",
        status: "Pending",
        userId: "usr-1",
        userName: "Aarav Sharma",
        createdAt: twelveDaysAgo
      },
      // Shruti Naik (usr-shruti) - High Risk Backlog (5 pending tasks, dormant 8 days)
      {
        id: "tsk-1",
        title: "Design Dreamy Lavender UI Mockups",
        description: "Create high-fidelity screens for the user dashboard incorporating pastel pinks and soft violets.",
        priority: "High",
        dueDate: tomorrowDate,
        dueTime: "18:00",
        status: "Pending",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-2",
        title: "Implement Standalone Angular Routing",
        description: "Configure role-based guards for /user/dashboard and /admin/dashboard navigation.",
        priority: "High",
        dueDate: nextWeekDate,
        dueTime: "14:30",
        status: "Completed",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-3",
        title: "Review PrimeNG 22 Component Customization",
        description: "Style prime table, dialogs, and button ripple effects with the custom CSS design system.",
        priority: "Medium",
        dueDate: twoDaysAgoDate,
        dueTime: "15:00",
        status: "Pending",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-4",
        title: "Weekly Winter Internship Progress Report",
        description: "Document completed frontend deliverables, architecture decisions, and backend integration readiness.",
        priority: "Low",
        dueDate: nextWeekDate,
        dueTime: "17:00",
        status: "Pending",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-5",
        title: "College assignment for exam preparation",
        description: "Complete operating system concepts study and chapter questions.",
        priority: "Medium",
        dueDate: tomorrowDate,
        dueTime: "19:00",
        status: "Pending",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-6",
        title: "Drink 8 glasses of water daily",
        description: "Hydration goal for wellness routine.",
        priority: "Low",
        dueDate: tomorrowDate,
        dueTime: "21:00",
        status: "Pending",
        userId: "usr-shruti",
        userName: "Shruti Naik",
        createdAt: eightDaysAgo
      },
      // Neha Verma (usr-2) - Medium Risk Backlog (3 pending tasks)
      {
        id: "tsk-neha-1",
        title: "Design system typography audit",
        description: "Align heading scale with Plus Jakarta Sans specifications.",
        priority: "Medium",
        dueDate: tomorrowDate,
        dueTime: "11:00",
        status: "Pending",
        userId: "usr-2",
        userName: "Neha Verma",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-neha-2",
        title: "Optimize SVG icons for dark mode",
        description: "Ensure stroke contrast across lavender and dark slate themes.",
        priority: "Low",
        dueDate: nextWeekDate,
        dueTime: "15:00",
        status: "Pending",
        userId: "usr-2",
        userName: "Neha Verma",
        createdAt: eightDaysAgo
      },
      {
        id: "tsk-neha-3",
        title: "User profile avatar upload validation",
        description: "Enforce 2MB size cap and PNG/JPEG MIME type filtering.",
        priority: "Medium",
        dueDate: nextWeekDate,
        dueTime: "17:00",
        status: "Pending",
        userId: "usr-2",
        userName: "Neha Verma",
        createdAt: eightDaysAgo
      }
    ];
    return sampleTasks;
  }
  persistTasks() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasksSignal()));
  }
  static \u0275fac = function TaskService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TaskService, factory: _TaskService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TaskService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: AuthService }], null);
})();

export {
  TaskService
};
//# debugId=198017c4-dd27-5129-8c9a-63c80fc937f8
//# sourceMappingURL=chunk-NT55EZFW.js.map
