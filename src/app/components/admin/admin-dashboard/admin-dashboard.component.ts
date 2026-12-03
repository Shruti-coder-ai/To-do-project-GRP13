import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UIChart } from 'primeng/chart';
import { Dialog } from 'primeng/dialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user.service';
import { TaskService } from '../../../services/task.service';
import { AiMonitorService } from '../../../services/ai-monitor.service';
import { User, UserStatus } from '../../../models/user.model';
import { Task, TaskPriority, TaskStatus } from '../../../models/task.model';
import {
  AtRiskUser,
  AiTaskInfo,
  RiskFilter,
  AiAnalysisResult,
  AiComparisonResult,
  AdvancedComparisonResult,
  EmailReminderPreview
} from '../../../models/ai-monitor.model';

/**
 * AdminDashboardComponent
 *
 * For Beginners:
 * - Provides system administrators with a comprehensive control panel.
 * - Manages registered user accounts (viewing user details, activating/deactivating accounts).
 * - Displays all tasks created across the entire organization.
 * - Visualizes analytics using Chart.js (status doughnut chart and priority bar chart).
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UIChart,
    Dialog,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  public authService = inject(AuthService);
  public userService = inject(UserService);
  public taskService = inject(TaskService);
  public aiMonitorService = inject(AiMonitorService);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  // Mobile sidebar drawer state
  isSidebarOpen = signal<boolean>(false);

  // Active view tab ('overview' | 'users' | 'tasks' | 'ai-monitor')
  activeTab = signal<'overview' | 'users' | 'tasks' | 'ai-monitor'>('overview');

  // Search & Filter signals for User Management
  userSearchQuery = signal<string>('');
  userStatusFilter = signal<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');

  // Search & Filter signals for All Tasks view
  taskSearchQuery = signal<string>('');
  taskStatusFilter = signal<'ALL' | 'Pending' | 'Completed' | 'Overdue'>('ALL');
  taskPriorityFilter = signal<'ALL' | TaskPriority>('ALL');

  // AI User Activity Monitor Signals
  aiSearchQuery = signal<string>('');
  aiRiskFilter = signal<RiskFilter>('ALL');
  selectedAiProvider = this.aiMonitorService.selectedProvider;

  // AI Dialog & Analysis States
  selectedAtRiskUser = signal<AtRiskUser | null>(null);
  isAiDetailsVisible = signal<boolean>(false);
  isAiCompareVisible = signal<boolean>(false);
  activeComparison = signal<AiComparisonResult | null>(null);
  isDeactivateConfirmVisible = signal<boolean>(false);
  userToDeactivate = signal<AtRiskUser | null>(null);

  isAnalyzingGemini = signal<Record<string, boolean>>({});
  isAnalyzingGrok = signal<Record<string, boolean>>({});
  isComparingBoth = signal<Record<string, boolean>>({});

  // Audit state per user ('idle' | 'loading' | 'success' | 'error')
  userAuditState = signal<Record<string, 'idle' | 'loading' | 'success' | 'error'>>({});

  // Advanced AI Comparison States (Sections 8-15)
  isRegeneratingModel = signal<'gemini' | 'grok' | null>(null);
  isHistoryDialogVisible = signal<boolean>(false);
  planToApply = signal<{ type: 'gemini' | 'grok' | 'best'; modelName: string; text: string; action: string } | null>(null);
  isApplyPlanConfirmVisible = signal<boolean>(false);

  // User Tasks Only Modal (Eye Icon)
  isUserTasksOnlyModalVisible = signal<boolean>(false);
  userForTasksOnly = signal<AtRiskUser | null>(null);
  todayDateString = new Date().toISOString().split('T')[0];

  // In-App Dashboard Reminders (Send Icon)
  inAppRemindersSent = signal<Record<string, boolean>>(this.loadSentInAppReminders());
    // Email Reminder Preview & Sending
  isEmailPreviewVisible = signal<boolean>(false);
  emailPreview = signal<EmailReminderPreview | null>(null);
  emailPreviewUser = signal<AtRiskUser | null>(null);
  emailSentForUser = signal<Record<string, boolean>>({});

  // Computed PrimeNG / Chart.js Score Breakdown Chart Data
  comparisonChartData = computed(() => {
    const comp = this.activeComparison();
    if (!comp || !comp.gemini?.evaluation?.scores || !comp.grok?.evaluation?.scores) {
      return undefined;
    }
    const gScores = comp.gemini.evaluation.scores;
    const kScores = comp.grok.evaluation.scores;

    return {
      labels: [
        'Quality (25%)',
        'Actionability (20%)',
        'Relevance (20%)',
        'Completeness (15%)',
        'Personalization (10%)',
        'Feasibility (10%)'
      ],
      datasets: [
        {
          label: 'Google Gemini 1.5 Flash',
          backgroundColor: 'rgba(112, 84, 200, 0.85)',
          borderColor: '#7054C8',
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
          label: 'xAI Grok-beta',
          backgroundColor: 'rgba(79, 70, 229, 0.85)',
          borderColor: '#4F46E5',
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
  });

  comparisonChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#332747',
          font: { family: 'Plus Jakarta Sans', weight: 'bold' }
        }
      },
      tooltip: {
        callbacks: {
          label: (context: any) => ` ${context.dataset.label}: ${context.raw}/10`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#6b5d82', font: { family: 'Plus Jakarta Sans', size: 10 } }
      },
      y: {
        min: 0,
        max: 10,
        ticks: { stepSize: 2, color: '#6b5d82', font: { family: 'Plus Jakarta Sans' } },
        grid: { color: 'rgba(112, 84, 200, 0.1)' }
      }
    }
  };

  // Filtered At-Risk Users for AI Monitor
  filteredAtRiskUsers = computed(() => {
    let users = this.aiMonitorService.atRiskUsers();
    const query = this.aiSearchQuery().toLowerCase().trim();
    const risk = this.aiRiskFilter();

    if (risk !== 'ALL') {
      users = users.filter((u) => u.riskLevel === risk);
    }

    if (query) {
      users = users.filter(
        (u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
      );
    }

    return users;
  });

  // Detail Modal dialog state
  selectedUser = signal<User | null>(null);
  isUserDetailVisible = signal<boolean>(false);

  selectedTask = signal<Task | null>(null);
  isTaskDetailVisible = signal<boolean>(false);

  // Chart configuration signals
  statusChartData = computed(() => {
    const stats = this.taskService.adminTaskStatistics();
    return {
      labels: ['Pending Tasks', 'Completed Tasks'],
      datasets: [
        {
          data: [stats.statusDistribution.pending, stats.statusDistribution.completed],
          backgroundColor: ['#A5A0F5', '#7054C8'],
          hoverBackgroundColor: ['#8C86EF', '#5B3EB2'],
          borderColor: '#FFF9F2',
          borderWidth: 3
        }
      ]
    };
  });

  statusChartOptions: any = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#332747',
          font: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold', size: 12 },
          usePointStyle: true,
          padding: 18
        }
      }
    },
    cutout: '68%',
    responsive: true,
    maintainAspectRatio: false
  };

  priorityChartData = computed(() => {
    const stats = this.taskService.adminTaskStatistics();
    return {
      labels: ['Low Priority', 'Medium Priority', 'High Priority'],
      datasets: [
        {
          label: 'Number of Tasks',
          data: [
            stats.priorityDistribution.low,
            stats.priorityDistribution.medium,
            stats.priorityDistribution.high
          ],
          backgroundColor: ['#10B981', '#F59E0B', '#F43F5E'],
          borderRadius: 8,
          borderSkipped: false
        }
      ]
    };
  });

  priorityChartOptions: any = {
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: { color: '#6b5d82', font: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold' } },
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#6b5d82', precision: 0 },
        grid: { color: 'rgba(165, 160, 245, 0.15)' }
      }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  // Filtered Users List
  filteredUsers = computed(() => {
    let users = this.userService.users();
    const query = this.userSearchQuery().toLowerCase().trim();
    const status = this.userStatusFilter();

    if (status !== 'ALL') {
      users = users.filter((u) => u.status === status);
    }

    if (query) {
      users = users.filter(
        (u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
      );
    }

    return users;
  });

  // Filtered All-Platform Tasks List
  filteredAllTasks = computed(() => {
    let tasks = this.taskService.allTasks();
    const query = this.taskSearchQuery().toLowerCase().trim();
    const status = this.taskStatusFilter();
    const priority = this.taskPriorityFilter();

    if (status !== 'ALL') {
      if (status === 'Overdue') {
        tasks = tasks.filter((t) => this.taskService.isTaskOverdue(t));
      } else {
        tasks = tasks.filter((t) => t.status === status);
      }
    }

    if (priority !== 'ALL') {
      tasks = tasks.filter((t) => t.priority === priority);
    }

    if (query) {
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          (t.userName && t.userName.toLowerCase().includes(query))
      );
    }

    return tasks;
  });

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      error: (err: any) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to Load Users',
          detail: err?.error?.message || err?.message || 'Unable to fetch users from the backend server.',
          life: 5000
        });
      }
    });
    this.taskService.getTasks().subscribe({
      error: (err: any) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Failed to Load Tasks',
          detail: err?.error?.message || err?.message || 'Unable to fetch tasks from the backend server.',
          life: 5000
        });
      }
    });
    this.loadAiMonitorData();
  }

  loadAiMonitorData(): void {
    // 1. Reset previous audit status and all checkmarks to original default state
    this.userAuditState.set({});
    this.inAppRemindersSent.set({});
    try {
      localStorage.removeItem('taskflow_in_app_reminders');
    } catch {}

    // 2. Set loading indicator
    this.aiMonitorService.isLoading.set(true);

    // 3. Start fresh audit
    this.aiMonitorService.getAtRiskUsers().subscribe({
      next: (data) => {
        this.aiMonitorService.isLoading.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'AI Audit Refreshed',
          detail: `Audited ${data.users.length} at-risk user(s) across ${data.summary.totalActiveUsers} active accounts.`,
          life: 3000
        });
      },
      error: (err: any) => {
        this.aiMonitorService.isLoading.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Audit Refresh Failed',
          detail: err?.error?.message || err?.message || 'Could not refresh AI monitor data.',
          life: 4000
        });
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((val) => !val);
  }

  // --- AI USER ACTIVITY MONITOR ACTIONS ---

  setAiProvider(provider: 'gemini' | 'grok'): void {
    this.aiMonitorService.setProvider(provider);
    this.userAuditState.set({});
    this.messageService.add({
      severity: 'info',
      summary: 'Active AI Engine Selected',
      detail: provider === 'gemini' ? 'Google Gemini 1.5 Flash is now active.' : 'xAI Grok-beta is now active.',
      life: 2500
    });
  }

  // Audit state helpers
  getAuditState(userId: string): 'idle' | 'loading' | 'success' | 'error' {
    return this.userAuditState()[userId] || 'idle';
  }

  getAuditIconClass(user: AtRiskUser): string {
    const state = this.getAuditState(user.id);
    if (state === 'loading') {
      return 'pi-spin pi-spinner';
    }
    if (state === 'success') {
      return 'pi-check text-emerald-300';
    }
    if (state === 'error') {
      return 'pi-times-circle text-rose-300';
    }
    return this.selectedAiProvider() === 'gemini' ? 'pi-sparkles' : 'pi-bolt';
  }

  getAuditButtonClass(user: AtRiskUser): string {
    const state = this.getAuditState(user.id);
    if (state === 'success') {
      return 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs';
    }
    if (state === 'error') {
      return 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs';
    }
    return this.selectedAiProvider() === 'gemini'
      ? 'bg-gradient-to-r from-[#7054C8] to-[#9070ea] hover:from-[#5e43b3] hover:to-[#7c5cd6] text-white shadow-xs'
      : 'bg-gradient-to-r from-indigo-600 to-slate-700 hover:from-indigo-700 hover:to-slate-800 text-white shadow-xs';
  }

  getAuditButtonLabel(user: AtRiskUser): string {
    const state = this.getAuditState(user.id);
    if (state === 'loading') {
      return 'Auditing...';
    }
    if (state === 'success') {
      return 'Audited';
    }
    if (state === 'error') {
      return 'Retry Audit';
    }
    return this.selectedAiProvider() === 'gemini' ? 'Gemini Audit' : 'Grok Audit';
  }

  getAuditButtonTitle(user: AtRiskUser): string {
    const state = this.getAuditState(user.id);
    if (state === 'loading') {
      return 'Audit in progress...';
    }
    if (state === 'success') {
      return 'Audit completed successfully. Click to re-run audit.';
    }
    if (state === 'error') {
      return 'Audit failed. Click to retry.';
    }
    return this.selectedAiProvider() === 'gemini' ? 'Analyze with Google Gemini 1.5 Flash' : 'Analyze with xAI Grok';
  }

  analyzeWithSelectedAi(user?: AtRiskUser): void {
    if (!user) return;
    if (this.selectedAiProvider() === 'gemini') {
      this.analyzeWithGemini(user);
    } else {
      this.analyzeWithGrok(user);
    }
  }

  analyzeWithGemini(user?: AtRiskUser): void {
    if (!user) return;
    this.userAuditState.update((map) => ({ ...map, [user.id]: 'loading' }));
    this.isAnalyzingGemini.update((map) => ({ ...map, [user.id]: true }));
    this.aiMonitorService.analyzeWithGemini(user).subscribe({
      next: (result) => {
        this.isAnalyzingGemini.update((map) => ({ ...map, [user.id]: false }));
        this.userAuditState.update((map) => ({ ...map, [user.id]: 'success' }));
        this.messageService.add({
          severity: 'success',
          summary: 'Gemini Analysis Ready',
          detail: `Classified as ${result.riskLevel} risk (${result.responseTimeMs}ms).`,
          life: 3000
        });
      },
      error: (err) => {
        this.isAnalyzingGemini.update((map) => ({ ...map, [user.id]: false }));
        this.userAuditState.update((map) => ({ ...map, [user.id]: 'error' }));
        this.messageService.add({
          severity: 'error',
          summary: 'Gemini Analysis Failed',
          detail: err?.message || 'Could not complete Gemini audit.',
          life: 4000
        });
      }
    });
  }

  analyzeWithGrok(user?: AtRiskUser): void {
    if (!user) return;
    this.userAuditState.update((map) => ({ ...map, [user.id]: 'loading' }));
    this.isAnalyzingGrok.update((map) => ({ ...map, [user.id]: true }));
    this.aiMonitorService.analyzeWithGrok(user).subscribe({
      next: (result) => {
        this.isAnalyzingGrok.update((map) => ({ ...map, [user.id]: false }));
        this.userAuditState.update((map) => ({ ...map, [user.id]: 'success' }));
        this.messageService.add({
          severity: 'success',
          summary: 'Grok Analysis Ready',
          detail: `Classified as ${result.riskLevel} risk (${result.responseTimeMs}ms).`,
          life: 3000
        });
      },
      error: (err) => {
        this.isAnalyzingGrok.update((map) => ({ ...map, [user.id]: false }));
        this.userAuditState.update((map) => ({ ...map, [user.id]: 'error' }));
        this.messageService.add({
          severity: 'error',
          summary: 'Grok Analysis Failed',
          detail: err?.message || 'Could not complete Grok audit.',
          life: 4000
        });
      }
    });
  }

  compareBothModels(user?: AtRiskUser): void {
    if (!user) return;
    this.isComparingBoth.update((map) => ({ ...map, [user.id]: true }));
    this.aiMonitorService.compareModels(user).subscribe({
      next: (comparison) => {
        this.isComparingBoth.update((map) => ({ ...map, [user.id]: false }));
        this.selectedAtRiskUser.set(user);
        this.activeComparison.set(comparison);
        this.isAiCompareVisible.set(true);
      },
      error: (err) => {
        this.isComparingBoth.update((map) => ({ ...map, [user.id]: false }));
        this.messageService.add({
          severity: 'error',
          summary: 'Comparison Failed',
          detail: err?.message || 'Could not compare AI models.',
          life: 4000
        });
      }
    });
  }

    openEmailPreview(user: AtRiskUser): void {
    this.emailPreviewUser.set(user);
    this.emailPreview.set(this.aiMonitorService.generateEmailPreview(user));
    this.isEmailPreviewVisible.set(true);
  }

  cancelEmailPreview(): void {
    this.isEmailPreviewVisible.set(false);
    this.emailPreview.set(null);
    this.emailPreviewUser.set(null);
  }

  confirmAndSendEmail(user: AtRiskUser): void {
    this.aiMonitorService.sendReminder(user.id).subscribe({
      next: (response) => {
        this.emailSentForUser.update((sent) => ({
          ...sent,
          [user.id]: true
        }));

        this.cancelEmailPreview();

        this.messageService.add({
          severity: 'success',
          summary: 'Reminder Sent',
          detail: response.message || `Email reminder sent to ${user.email}.`
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Email Failed',
          detail: `Unable to send an email reminder to ${user.email}. Please try again.`
        });
      }
    });
  }

  private loadSentInAppReminders(): Record<string, boolean> {
    try {
      const stored = localStorage.getItem('taskflow_in_app_reminders');
      if (stored) {
        const parsed = JSON.parse(stored);
        const map: Record<string, boolean> = {};
        for (const k of Object.keys(parsed)) {
          if (parsed[k] && !parsed[k].dismissed) {
            map[k] = true;
          }
        }
        return map;
      }
    } catch {}
    return {};
  }

  viewAtRiskUserDetails(user: AtRiskUser): void {
    this.userForTasksOnly.set(user);
    this.isUserTasksOnlyModalVisible.set(true);
  }

  openRecommendationModal(user: AtRiskUser): void {
    this.selectedAtRiskUser.set(user);
    this.isAiDetailsVisible.set(true);
  }

  sendInAppReminder(user: AtRiskUser): void {
    if (!user) return;

    const reminderData = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      pendingCount: user.totalPending,
      overdueCount: user.overdueTasks,
      sentAt: new Date().toISOString(),
      dismissed: false
    };

    // Store in localStorage for instant sign-in detection on user dashboard
    try {
      const stored = localStorage.getItem('taskflow_in_app_reminders');
      const all = stored ? JSON.parse(stored) : {};
      all[user.id] = reminderData;
      all[user.email.toLowerCase()] = reminderData;
      localStorage.setItem('taskflow_in_app_reminders', JSON.stringify(all));
    } catch {}

    // Call backend endpoint to register reminder
    this.aiMonitorService.sendDashboardReminder(user.id).subscribe();

    // Mark as sent in signal
    this.inAppRemindersSent.update((map) => ({ ...map, [user.id]: true }));

    // Success toast to admin
    this.messageService.add({
      severity: 'success',
      summary: 'Reminder Sent to User Dashboard',
      detail: `In-app reminder sent to ${user.name}'s dashboard. They will receive a notification showing ${user.totalPending} pending tasks when they sign in.`,
      life: 4500
    });
  }

  sendUserReminder(user: AtRiskUser): void {
    this.sendInAppReminder(user);
  }

  /** Check if an AiTaskInfo is overdue (past due_date, still pending) */
  isAiTaskOverdue(task: AiTaskInfo): boolean {
    if (task.status === 'Completed' || !task.dueDate) return false;
    return new Date(task.dueDate).getTime() < Date.now();
  }

  /** Check if an AiTaskInfo is due within the next 24 hours */
  isAiTaskDueSoon(task: AiTaskInfo): boolean {
    if (task.status === 'Completed' || !task.dueDate) return false;
    const diff = new Date(task.dueDate).getTime() - Date.now();
    return diff >= 0 && diff <= 24 * 60 * 60 * 1000;
  }

  // --- ADVANCED AI MODEL COMPARISON INTERACTIVE CONTROLS (Sections 8-15) ---

  regenerateComparisonModel(model: 'gemini' | 'grok'): void {
    const comp = this.activeComparison();
    const user = this.selectedAtRiskUser();
    if (!comp || !user) return;

    this.isRegeneratingModel.set(model);
    this.aiMonitorService.regenerateSingleModel(model, comp, user).subscribe({
      next: (refreshed) => {
        this.isRegeneratingModel.set(null);
        this.activeComparison.set(refreshed);
        this.messageService.add({
          severity: 'info',
          summary: `${model === 'gemini' ? 'Gemini' : 'Grok'} Regenerated`,
          detail: `Updated performance score: ${model === 'gemini' ? refreshed.gemini.evaluation?.overallScore : refreshed.grok.evaluation?.overallScore}/10.`,
          life: 3000
        });
      },
      error: (err) => {
        this.isRegeneratingModel.set(null);
        this.messageService.add({
          severity: 'error',
          summary: 'Regeneration Failed',
          detail: err?.message || 'Unable to regenerate model response.',
          life: 4000
        });
      }
    });
  }

  copyResponseToClipboard(text: string, modelName: string): void {
    if (!navigator?.clipboard) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Clipboard Unavailable',
        detail: 'Clipboard write access is not supported in this environment.',
        life: 2500
      });
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Copied to Clipboard',
        detail: `${modelName} analysis copied successfully.`,
        life: 2500
      });
    }).catch(() => {
      this.messageService.add({
        severity: 'error',
        summary: 'Copy Failed',
        detail: 'Could not write text to clipboard.',
        life: 2500
      });
    });
  }

  saveCurrentComparison(): void {
    const comp = this.activeComparison();
    if (!comp) return;

    this.aiMonitorService.saveComparison(comp).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Comparison Saved',
          detail: 'Comparison benchmark saved to audit history.',
          life: 3000
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Save Failed',
          detail: 'Could not persist comparison record.',
          life: 3500
        });
      }
    });
  }

  openHistoryModal(): void {
    this.isHistoryDialogVisible.set(true);
  }

  loadHistoricalComparison(comp: AdvancedComparisonResult): void {
    this.activeComparison.set(comp);
    this.isHistoryDialogVisible.set(false);
    this.isAiCompareVisible.set(true);
    this.messageService.add({
      severity: 'info',
      summary: 'Historical Comparison Loaded',
      detail: `Benchmark record from ${new Date(comp.comparedAt).toLocaleString()} loaded.`,
      life: 2500
    });
  }

  deleteHistoricalComparison(id: string): void {
    this.aiMonitorService.deleteComparison(id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Comparison Removed',
          detail: 'Historical record removed.',
          life: 2500
        });
      }
    });
  }

  openApplyPlanModal(type: 'gemini' | 'grok' | 'best'): void {
    const comp = this.activeComparison();
    if (!comp) return;

    let chosenModel = 'Google Gemini 1.5 Flash';
    let planText = '';
    let action = 'MONITOR';

    if (type === 'best') {
      const winner = comp.verdict?.winner;
      if (winner === 'Grok') {
        chosenModel = 'xAI Grok-beta (Rubric Winner)';
        planText = comp.grok.generatedPlan || comp.grok.recommendation;
        action = comp.grok.suggestedAction;
      } else {
        chosenModel = 'Google Gemini 1.5 Flash (Rubric Winner)';
        planText = comp.gemini.generatedPlan || comp.gemini.recommendation;
        action = comp.gemini.suggestedAction;
      }
    } else if (type === 'gemini') {
      chosenModel = 'Google Gemini 1.5 Flash';
      planText = comp.gemini.generatedPlan || comp.gemini.recommendation;
      action = comp.gemini.suggestedAction;
    } else {
      chosenModel = 'xAI Grok-beta';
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

  confirmApplyPlan(): void {
    const plan = this.planToApply();
    const user = this.selectedAtRiskUser();
    if (!plan) return;

    this.isApplyPlanConfirmVisible.set(false);

    if (user && plan.action === 'SEND_REMINDER') {
      this.sendUserReminder(user);
    }

    this.messageService.add({
      severity: 'success',
      summary: 'Action Plan Applied',
      detail: `Applied plan from ${plan.modelName}. Strategy set to ${plan.action}.`,
      life: 3500
    });
    this.planToApply.set(null);
  }

  compareIndividualTask(task: Task | AiTaskInfo): void {
    this.isAiDetailsVisible.set(false);
    this.isComparingBoth.update((map) => ({ ...map, [task.id]: true }));

    this.aiMonitorService.compareModels(task).subscribe({
      next: (comparison) => {
        this.isComparingBoth.update((map) => ({ ...map, [task.id]: false }));
        this.activeComparison.set(comparison);
        this.isAiCompareVisible.set(true);
      },
      error: (err) => {
        this.isComparingBoth.update((map) => ({ ...map, [task.id]: false }));
        this.messageService.add({
          severity: 'error',
          summary: 'Task Comparison Failed',
          detail: err?.message || 'Could not evaluate AI models for this task.',
          life: 4000
        });
      }
    });
  }

  openDeactivateDialog(user: AtRiskUser): void {
    if (user.role === 'ADMIN') {
      this.messageService.add({
        severity: 'warn',
        summary: 'Protected Account',
        detail: 'System Administrator accounts cannot be deactivated.',
        life: 3500
      });
      return;
    }
    const currentUser = this.authService.currentUser();
    if (currentUser && currentUser.id === user.id) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Action Not Allowed',
        detail: 'You cannot deactivate your own administrative account.',
        life: 3500
      });
      return;
    }
    this.userToDeactivate.set(user);
    this.isDeactivateConfirmVisible.set(true);
  }

  confirmDeactivateAtRiskUser(): void {
    const user = this.userToDeactivate();
    if (!user) return;

    this.aiMonitorService.deactivateUser(user.id).subscribe({
      next: () => {
        this.isDeactivateConfirmVisible.set(false);
        this.userToDeactivate.set(null);
        this.messageService.add({
          severity: 'warn',
          summary: 'Account Deactivated',
          detail: `Account for ${user.name} has been deactivated.`,
          life: 3500
        });
      },
      error: (err: any) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Deactivation Failed',
          detail: err?.message || 'Failed to deactivate account.',
          life: 4000
        });
      }
    });
  }

  getRiskBadgeClass(risk: string): string {
    switch (risk) {
      case 'High':
        return 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/40';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40';
      case 'Low':
      default:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40';
    }
  }

  getActionBadgeClass(action: string): string {
    switch (action) {
      case 'DEACTIVATE':
        return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300';
      case 'SEND_REMINDER':
        return 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/30 dark:text-violet-300';
      case 'MONITOR':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300';
      case 'NO_ACTION':
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300';
    }
  }

  viewUserDetails(user: User): void {
    this.selectedUser.set(user);
    this.isUserDetailVisible.set(true);
  }

  viewTaskDetails(task: Task): void {
    this.selectedTask.set(task);
    this.isTaskDetailVisible.set(true);
  }

  toggleAccountStatus(user: User): void {
    if (user.role === 'ADMIN') {
      this.messageService.add({
        severity: 'warn',
        summary: 'Action Not Allowed',
        detail: 'System Administrator accounts cannot be deactivated.',
        life: 3500
      });
      return;
    }

    const actionText = user.status === 'ACTIVE' ? 'deactivate' : 'activate';
    this.confirmationService.confirm({
      message: `Are you sure you want to ${actionText} the account for "${user.name}" (${user.email})?`,
      header: `Confirm Account ${actionText.toUpperCase()}`,
      icon: 'pi pi-exclamation-triangle text-amber-500',
      acceptLabel: user.status === 'ACTIVE' ? 'Deactivate' : 'Activate',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: user.status === 'ACTIVE' ? 'p-button-danger' : 'p-button-success',
      accept: () => {
        this.userService.toggleUserStatus(user.id).subscribe({
          next: (updated) => {
            const isNowActive = updated.status === 'ACTIVE';
            this.messageService.add({
              severity: isNowActive ? 'success' : 'warn',
              summary: isNowActive ? 'Account Activated' : 'Account Deactivated',
              detail: `${updated.name}'s account is now ${updated.status}.`,
              life: 3000
            });
          },
          error: (err: Error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Action Failed',
              detail: err.message,
              life: 4000
            });
          }
        });
      }
    });
  }
}
