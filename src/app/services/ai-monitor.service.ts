import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  AtRiskUser,
  AiTaskInfo,
  AiMonitorSummary,
  AiMonitorResponse,
  AiAnalysisResult,
  AdvancedComparisonResult,
  ModelEvaluationDetail,
  AiConsensus,
  ComparisonVerdict,
  EmailReminderPreview
} from '../models/ai-monitor.model';
import { UserService } from './user.service';
import { TaskService } from './task.service';
import { Task } from '../models/task.model';
import { User } from '../models/user.model';

const COMPARISON_HISTORY_STORAGE_KEY = 'taskflow_ai_comparisons_history';

const EVALUATION_WEIGHTS = {
  responseQuality: 0.25,
  actionability: 0.20,
  taskRelevance: 0.20,
  completeness: 0.15,
  personalization: 0.10,
  feasibility: 0.10
};

@Injectable({
  providedIn: 'root'
})
export class AiMonitorService {
  private http = inject(HttpClient);
  private userService = inject(UserService);
  private taskService = inject(TaskService);

  // Reactive State Signals
  public readonly selectedProvider = signal<'gemini' | 'grok'>('gemini');

  public readonly summary = signal<AiMonitorSummary>({
    totalActiveUsers: 0,
    usersWithAtRiskTasks: 0,
    totalLongPendingTasks: 0,
    usersRecommendedForReview: 0
  });

  public readonly atRiskUsers = signal<AtRiskUser[]>([]);
  public readonly isLoading = signal<boolean>(false);
  public readonly isAnalyzing = signal<boolean>(false);

  // Saved Comparison History (Section 15)
  public readonly comparisonHistory = signal<AdvancedComparisonResult[]>(this.loadStoredComparisons());

  /**
   * Set active AI Provider (Admin chooses ONE at a time: Gemini or Grok)
   */
  setProvider(provider: 'gemini' | 'grok'): void {
    this.selectedProvider.set(provider);
  }

  /**
   * Analyze user with currently selected AI Provider
   */
  analyzeWithActiveProvider(user: AtRiskUser): Observable<AiAnalysisResult> {
    return this.selectedProvider() === 'gemini'
      ? this.analyzeWithGemini(user)
      : this.analyzeWithGrok(user);
  }

  /**
   * Fetch At-Risk Users from Backend or Mock Engine
   */
  getAtRiskUsers(): Observable<AiMonitorResponse> {
    this.isLoading.set(true);

    if (environment.useMockData) {
      const data = this.computeMockAtRiskUsers();
      this.summary.set(data.summary);
      this.atRiskUsers.set(data.users);
      this.isLoading.set(false);
      return of(data);
    }

    return this.http.get<AiMonitorResponse>(`${environment.apiUrl}/admin/ai/user-monitor`).pipe(
      tap((data) => {
        this.summary.set(data.summary);
        this.atRiskUsers.set(data.users);
        this.isLoading.set(false);
      }),
      catchError(() => {
        this.isLoading.set(false);
        const fallbackData = this.computeMockAtRiskUsers();
        this.summary.set(fallbackData.summary);
        this.atRiskUsers.set(fallbackData.users);
        return of(fallbackData);
      })
    );
  }

  /**
   * Analyze User with Gemini API
   */
  analyzeWithGemini(user: AtRiskUser): Observable<AiAnalysisResult> {
    if (environment.useMockData) {
      const startTime = Date.now();
      const mockResult: AiAnalysisResult = this.generateMockGeminiResult(user, startTime);
      this.attachAnalysisToUser(user.id, 'gemini', mockResult);
      return of(mockResult);
    }

    return this.http.post<AiAnalysisResult>(`${environment.apiUrl}/admin/ai/analyze/gemini`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(
      tap((res) => this.attachAnalysisToUser(user.id, 'gemini', res))
    );
  }

  /**
   * Analyze User with Grok API (xAI)
   */
  analyzeWithGrok(user: AtRiskUser): Observable<AiAnalysisResult> {
    if (environment.useMockData) {
      const startTime = Date.now();
      const mockResult: AiAnalysisResult = this.generateMockGrokResult(user, startTime);
      this.attachAnalysisToUser(user.id, 'grok', mockResult);
      return of(mockResult);
    }

    return this.http.post<AiAnalysisResult>(`${environment.apiUrl}/admin/ai/analyze/grok`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(
      tap((res) => this.attachAnalysisToUser(user.id, 'grok', res))
    );
  }

  /**
   * Advanced Multi-Criteria Side-by-Side Model Comparison (Sections 5-12)
   */
  compareModels(target: AtRiskUser | Task | AiTaskInfo): Observable<AdvancedComparisonResult> {
    const isTask = !('totalPending' in target);
    const user: AtRiskUser = isTask
      ? this.convertTaskToAtRiskContext(target as (Task | AiTaskInfo))
      : (target as AtRiskUser);

    if (environment.useMockData) {
      const gemini = this.generateMockGeminiResult(user, Date.now() - 320);
      gemini.responseTimeMs = 320;
      const grok = this.generateMockGrokResult(user, Date.now() - 480);
      grok.responseTimeMs = 480;

      // Evaluate both independently
      const geminiEval = this.evaluateModel(gemini, user, 'Gemini 1.5 Flash');
      const grokEval = this.evaluateModel(grok, user, 'Grok-beta');

      gemini.evaluation = geminiEval;
      grok.evaluation = grokEval;

      const { verdict, consensus } = this.buildVerdictAndConsensus(geminiEval, grokEval, gemini, grok, user);

      const comparison: AdvancedComparisonResult = {
        id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        prompt: `Audit task backlog for ${user.name} (${user.totalPending} pending tasks, ${user.pending7Days} dormant for 7+ days).`,
        targetType: isTask ? 'task' : 'user',
        targetId: user.id,
        targetTitle: isTask ? (target as Task).title : user.name,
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
        fasterModel: gemini.responseTimeMs <= grok.responseTimeMs ? 'Gemini 1.5 Flash' : 'Grok-beta',
        latencyDifferenceMs: Math.abs(gemini.responseTimeMs - grok.responseTimeMs),
        comparedAt: new Date().toISOString(),
        evaluationDisclaimer: 'AI-generated scores are estimates based on the selected evaluation criteria. They help compare responses but are not absolute measures of AI intelligence or accuracy.'
      };

      this.attachAnalysisToUser(user.id, 'gemini', comparison.gemini);
      this.attachAnalysisToUser(user.id, 'grok', comparison.grok);
      this.attachComparisonToUser(user.id, comparison);
      return of(comparison);
    }

    return this.http.post<AdvancedComparisonResult>(`${environment.apiUrl}/admin/ai/compare`, {
      userId: user.id,
      name: user.name,
      email: user.email,
      totalPending: user.totalPending,
      pending7Days: user.pending7Days,
      oldestPendingDays: user.oldestPendingDays,
      overdueTasks: user.overdueTasks,
      sampleTasks: user.tasks.slice(0, 5).map((t) => t.title)
    }).pipe(
      tap((res) => {
        this.attachAnalysisToUser(user.id, 'gemini', res.gemini);
        this.attachAnalysisToUser(user.id, 'grok', res.grok);
        this.attachComparisonToUser(user.id, res);
      })
    );
  }

  /**
   * Regenerate only one model and re-evaluate both (Section 14)
   */
  regenerateSingleModel(model: 'gemini' | 'grok', current: AdvancedComparisonResult, user: AtRiskUser): Observable<AdvancedComparisonResult> {
    if (environment.useMockData) {
      const startTime = Date.now();
      let updatedGemini = { ...current.gemini };
      let updatedGrok = { ...current.grok };

      if (model === 'gemini') {
        updatedGemini = this.generateMockGeminiResult(user, startTime);
        updatedGemini.responseTimeMs = Math.floor(250 + Math.random() * 150);
      } else {
        updatedGrok = this.generateMockGrokResult(user, startTime);
        updatedGrok.responseTimeMs = Math.floor(300 + Math.random() * 200);
      }

      const geminiEval = this.evaluateModel(updatedGemini, user, 'Gemini 1.5 Flash');
      const grokEval = this.evaluateModel(updatedGrok, user, 'Grok-beta');

      updatedGemini.evaluation = geminiEval;
      updatedGrok.evaluation = grokEval;

      const { verdict, consensus } = this.buildVerdictAndConsensus(geminiEval, grokEval, updatedGemini, updatedGrok, user);

      const refreshed: AdvancedComparisonResult = {
        ...current,
        id: `comp-${Date.now()}`,
        gemini: updatedGemini,
        grok: updatedGrok,
        consensus,
        verdict,
        fasterModel: updatedGemini.responseTimeMs <= updatedGrok.responseTimeMs ? 'Gemini 1.5 Flash' : 'Grok-beta',
        latencyDifferenceMs: Math.abs(updatedGemini.responseTimeMs - updatedGrok.responseTimeMs),
        comparedAt: new Date().toISOString()
      };

      this.attachAnalysisToUser(user.id, 'gemini', refreshed.gemini);
      this.attachAnalysisToUser(user.id, 'grok', refreshed.grok);
      this.attachComparisonToUser(user.id, refreshed);
      return of(refreshed);
    }

    return this.http.post<AdvancedComparisonResult>(`${environment.apiUrl}/admin/ai/compare/regenerate`, {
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
  saveComparison(comparison: AdvancedComparisonResult): Observable<AdvancedComparisonResult> {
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

    return this.http.post<AdvancedComparisonResult>(`${environment.apiUrl}/admin/ai/comparisons`, comparison).pipe(
      tap((saved) => {
        this.comparisonHistory.update((list) => [saved, ...list.filter((c) => c.id !== saved.id)]);
      })
    );
  }

  /**
   * Delete Comparison from History
   */
  deleteComparison(id: string): Observable<boolean> {
    if (environment.useMockData) {
      const updated = this.loadStoredComparisons().filter((c) => c.id !== id);
      localStorage.setItem(COMPARISON_HISTORY_STORAGE_KEY, JSON.stringify(updated));
      this.comparisonHistory.set(updated);
      return of(true);
    }

    return this.http.delete<void>(`${environment.apiUrl}/admin/ai/comparisons/${id}`).pipe(
      tap(() => {
        this.comparisonHistory.update((list) => list.filter((c) => c.id !== id));
      }),
      map(() => true),
      catchError(() => of(false))
    );
  }

  /**
   * Generates formatted email reminder preview according to the exact required template (Section 3)
   */
  generateEmailPreview(user: AtRiskUser): EmailReminderPreview {
    const taskList = (user.tasks && user.tasks.length > 0)
      ? user.tasks.map(t => {
          const dueDate = t.dueDate || 'No deadline';
          const isOverdue = t.dueDate && new Date(t.dueDate) < new Date();
          return `- ${t.title} (Due: ${dueDate})${isOverdue ? ' [OVERDUE]' : ''}`;
        }).join('\n')
      : '- No pending tasks listed.';

    const subject = 'Action Required: Please Complete Your Pending Tasks';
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
  sendReminder(userId: string): Observable<{ success: boolean; message: string }> {
    if (environment.useMockData) {
      this.atRiskUsers.update((users) =>
        users.map((u) => u.id === userId ? { ...u, emailSent: true, emailSentAt: new Date().toISOString() } : u)
      );
      return of({
        success: true,
        message: 'Reminder notification successfully dispatched to user.'
      });
    }

    return this.http.post<{ success: boolean; message: string }>(
      `${environment.apiUrl}/admin/users/${userId}/remind`,
      {}
    ).pipe(
      tap(() => {
        this.atRiskUsers.update((users) =>
          users.map((u) => u.id === userId ? { ...u, emailSent: true, emailSentAt: new Date().toISOString() } : u)
        );
      })
    );
  }

  /**
   * Send In-App Reminder to User Dashboard
   */
  sendDashboardReminder(userId: string): Observable<{ success: boolean; message: string }> {
    if (environment.useMockData) {
      return of({
        success: true,
        message: 'In-app reminder recorded for user dashboard.'
      });
    }

    return this.http.post<{ success: boolean; message: string }>(
      `${environment.apiUrl}/admin/users/${userId}/dashboard-reminder`,
      {}
    );
  }

  /**
   * Deactivate User with Admin Safeguard
   */
  deactivateUser(userId: string): Observable<any> {
    const existsInUserService = this.userService.users().some((u) => u.id === userId);
    const operation$ = existsInUserService
      ? this.userService.toggleUserStatus(userId)
      : of({ id: userId, status: 'INACTIVE' });

    return operation$.pipe(
      tap(() => {
        this.atRiskUsers.update((users) => users.filter((u) => u.id !== userId));
        this.summary.update((s) => ({
          ...s,
          usersWithAtRiskTasks: Math.max(0, s.usersWithAtRiskTasks - 1),
          totalActiveUsers: Math.max(0, s.totalActiveUsers - 1)
        }));
      })
    );
  }

  private attachAnalysisToUser(userId: string, model: 'gemini' | 'grok', res: AiAnalysisResult): void {
    this.atRiskUsers.update((users) =>
      users.map((u) => {
        if (u.id === userId) {
          return {
            ...u,
            riskLevel: res.riskLevel,
            suggestedAction: res.suggestedAction,
            recommendation: res.recommendation,
            explanation: res.reason || res.summary,
            reason: res.reason,
            aiModelUsed: model === 'gemini' ? 'Gemini' : 'Grok',
            ...(model === 'gemini' ? { geminiAnalysis: res } : { grokAnalysis: res })
          };
        }
        return u;
      })
    );
  }

  private attachComparisonToUser(userId: string, comp: AdvancedComparisonResult): void {
    this.atRiskUsers.update((users) =>
      users.map((u) => (u.id === userId ? { ...u, comparison: comp } : u))
    );
  }

  /**
   * Load stored comparisons from localStorage
   */
  private loadStoredComparisons(): AdvancedComparisonResult[] {
    const raw = localStorage.getItem(COMPARISON_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  /**
   * Convert an individual Task into an evaluable context (Section 2.B)
   */
  private convertTaskToAtRiskContext(task: Task | AiTaskInfo): AtRiskUser {
    const isOverdue = 'userId' in task
      ? this.taskService.isTaskOverdue(task as Task)
      : (task.dueDate ? new Date(task.dueDate) < new Date() : false);

    return {
      id: task.userId || 'usr-task',
      name: task.userName || 'Task Owner',
      email: `${(task.userName || 'user').toLowerCase().replace(/\s+/g, '.')}@taskflow.dev`,
      status: 'ACTIVE',
      role: 'USER',
      totalPending: 1,
      pending7Days: 1,
      overdueTasks: isOverdue ? 1 : 0,
      oldestPendingDays: 7,
      oldestPendingDate: task.createdAt,
      riskLevel: 'Medium',
      recommendation: `Develop milestone execution plan for: ${task.title}`,
      suggestedAction: 'MONITOR',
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
  private evaluateModel(res: AiAnalysisResult, user: AtRiskUser, modelName: string): ModelEvaluationDetail {
    const isGemini = modelName.includes('Gemini');
    const totalPending = user.totalPending || 1;

    let responseQuality = isGemini ? 9.0 : 8.2;
    let actionability = isGemini ? 8.9 : 8.4;
    let taskRelevance = isGemini ? 8.6 : 9.1;
    let completeness = isGemini ? 9.1 : 8.5;
    let personalization = isGemini ? 8.4 : 9.0;
    let feasibility = isGemini ? 9.0 : 8.0;

    if (totalPending >= 5) {
      if (isGemini) actionability = 9.2;
      else taskRelevance = 9.3;
    }

    const scores = {
      responseQuality,
      actionability,
      taskRelevance,
      completeness,
      personalization,
      feasibility
    };

    const overallScore = Number((
      (scores.responseQuality * EVALUATION_WEIGHTS.responseQuality) +
      (scores.actionability * EVALUATION_WEIGHTS.actionability) +
      (scores.taskRelevance * EVALUATION_WEIGHTS.taskRelevance) +
      (scores.completeness * EVALUATION_WEIGHTS.completeness) +
      (scores.personalization * EVALUATION_WEIGHTS.personalization) +
      (scores.feasibility * EVALUATION_WEIGHTS.feasibility)
    ).toFixed(1));

    const strengths = isGemini
      ? [
          'Highly structured administrative diagnosis with clear governance steps',
          'Realistic execution sequencing respecting user workload and burnout thresholds',
          'Objective risk severity rating aligned with platform guidelines'
        ]
      : [
          'Immediate and practical urgency detection regarding overdue milestones',
          'High contextual personalization adapted to user task patterns',
          'Adaptive prompt tone encouraging rapid user re-engagement'
        ];

    const weaknesses = isGemini
      ? [
          'Slightly conservative suggestions; fewer creative task reorganization options',
          'Could explicitly cite individual task titles in the diagnosis'
        ]
      : [
          'Proposed timeline could benefit from more detailed intermediate check-ins',
          'Administrative action triggers need clearer escalation deadlines'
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
  private buildVerdictAndConsensus(
    geminiEval: ModelEvaluationDetail,
    grokEval: ModelEvaluationDetail,
    geminiRes: AiAnalysisResult,
    grokRes: AiAnalysisResult,
    user: AtRiskUser
  ): { verdict: ComparisonVerdict; consensus: AiConsensus } {
    const gScore = geminiEval.overallScore;
    const kScore = grokEval.overallScore;
    const diff = Number(Math.abs(gScore - kScore).toFixed(1));

    let winner: 'Gemini' | 'Grok' | 'Tie' | 'Neither' = 'Tie';
    let title = 'Result: Balanced Consensus (Tie)';
    let summary = `Both Gemini (${gScore}/10) and Grok (${kScore}/10) provided strong, complementary analyses.`;
    const whyWinnerWon: string[] = [];
    const whereOtherPerformedBetter: string[] = [];

    if (diff <= 0.3) {
      winner = 'Tie';
      title = 'Result: Tie — Both responses are similarly useful';
      summary = `Both models evaluated the backlog with nearly identical composite scores (${gScore}/10 vs ${kScore}/10), providing balanced administrative validation.`;
      whyWinnerWon.push('Harmonious risk rating across both model architectures');
      whyWinnerWon.push('Equally viable administrative next-steps');
      whereOtherPerformedBetter.push(
        geminiRes.responseTimeMs <= grokRes.responseTimeMs
          ? `Gemini was faster (${geminiRes.responseTimeMs}ms vs ${grokRes.responseTimeMs}ms)`
          : `Grok was faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)`
      );
    } else if (gScore > kScore) {
      winner = 'Gemini';
      title = 'Best Response for This User: Google Gemini';
      summary = `Gemini scored ${gScore}/10 vs Grok ${kScore}/10. Gemini produced a more structured, realistic, and actionable plan with clear governance priorities.`;
      whyWinnerWon.push('Clearer step-by-step administrative breakdown');
      whyWinnerWon.push('More realistic scheduling and feasibility safeguards');
      whyWinnerWon.push('Higher actionability for user retention');
      whereOtherPerformedBetter.push(
        geminiRes.responseTimeMs > grokRes.responseTimeMs
          ? `Grok generated its response faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)`
          : 'Grok captured subtle deadline urgency effectively'
      );
      whereOtherPerformedBetter.push('Grok offered alternative engagement framing');
    } else {
      winner = 'Grok';
      title = 'Best Response for This User: xAI Grok';
      summary = `Grok scored ${kScore}/10 vs Gemini ${gScore}/10. Grok demonstrated superior context agility and targeted personalization for this user.`;
      whyWinnerWon.push('Higher task relevance and contextual adaptation');
      whyWinnerWon.push('Direct focus on impending deadlines and stale task age');
      whyWinnerWon.push('Agile and creative re-engagement prompts');
      whereOtherPerformedBetter.push('Gemini maintained slightly cleaner structured formatting');
      whereOtherPerformedBetter.push('Gemini offered conservative retention risk safeguards');
    }

    const agreements = [
      `Both models agreed on evaluating ${user.name}'s task backlog urgency`,
      `Both models identified dormant tasks pending for $\\ge$ 7 days`,
      `Both models suggest an active follow-up action ("${geminiRes.suggestedAction}")`
    ];

    const disagreements = [
      geminiRes.riskLevel === grokRes.riskLevel
        ? `Both agreed on "${geminiRes.riskLevel}" risk level`
        : `Gemini rated risk as ${geminiRes.riskLevel}, while Grok rated as ${grokRes.riskLevel}`,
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
  private computeMockAtRiskUsers(): AiMonitorResponse {
    const rawUsers: User[] = this.userService.users();
    const rawTasks: Task[] = this.taskService.allTasks();

    const activeUsers = rawUsers.filter((u: User) => u.status === 'ACTIVE' && u.role !== 'ADMIN');
    const atRisk: AtRiskUser[] = [];
    let totalLongPendingCount = 0;

    for (const u of activeUsers) {
      // Accurately match tasks by userId OR case-insensitive userName
      const userTasks: Task[] = rawTasks.filter((t: Task) =>
        (t.userId === u.id || (u.name && t.userName && t.userName.toLowerCase() === u.name.toLowerCase())) &&
        t.status === 'Pending'
      );
      const totalPending = userTasks.length;

      const now = new Date();
      const longPending = userTasks.filter((t: Task) => {
        const created = new Date(t.createdAt);
        const daysOld = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
        return daysOld >= 7;
      });

      const pending7Days = longPending.length;
      totalLongPendingCount += pending7Days;

      const overdueCount = userTasks.filter((t: Task) => {
        if (!t.dueDate) return false;
        const due = new Date(t.dueDate);
        return due < new Date(now.getFullYear(), now.getMonth(), now.getDate());
      }).length;

      const sorted = [...userTasks].sort(
        (a: Task, b: Task) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      const oldestTask = sorted[0];
      const oldestDays = oldestTask
        ? Math.max(0, Math.floor((now.getTime() - new Date(oldestTask.createdAt).getTime()) / (1000 * 60 * 60 * 24)))
        : (totalPending > 0 ? 8 : 0);

      // Evaluate any active user who has pending tasks
      if (totalPending > 0) {
        let risk: 'Low' | 'Medium' | 'High' = 'Low';
        let suggestedAction: 'SEND_REMINDER' | 'DEACTIVATE' | 'MONITOR' | 'NO_ACTION' = 'NO_ACTION';
        let recommendation = '';

        if (totalPending >= 5 || pending7Days >= 3 || overdueCount >= 2 || oldestDays >= 14) {
          risk = 'High';
          suggestedAction = 'SEND_REMINDER';
          recommendation = `Urgent: ${totalPending} pending tasks with ${overdueCount} overdue. Issue task backlog reminder promptly.`;
        } else if (totalPending >= 3 || pending7Days >= 1 || overdueCount >= 1 || oldestDays >= 7) {
          risk = 'Medium';
          suggestedAction = 'MONITOR';
          recommendation = `Moderate backlog: ${totalPending} items pending. Monitor completion velocity over the next 3 days.`;
        } else {
          risk = 'Low';
          suggestedAction = 'NO_ACTION';
          recommendation = `Healthy task progression. Standard retention monitoring applies.`;
        }

        const explanation = risk === 'High'
          ? `User has accumulated ${totalPending} pending tasks with ${overdueCount} overdue and ${pending7Days} items dormant for ≥7 days. Immediate administrative backlog intervention recommended to prevent task abandonment.`
          : (risk === 'Medium'
            ? `User has ${totalPending} active pending tasks with ${pending7Days} items pending for 7+ days. Resolution pace has decelerated; active backlog monitoring advised.`
            : `User tasks are progressing normally within acceptable completion intervals.`);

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
          oldestPendingDate: oldestTask ? oldestTask.createdAt : undefined,
          riskLevel: risk,
          recommendation,
          explanation,
          reason: explanation,
          suggestedAction,
          aiModelUsed: 'Gemini',
          tasks: userTasks.map((t: Task) => ({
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

    // If registered users do not yet have seeded tasks, provide sample users so the dashboard demonstrates the features
    if (atRisk.length === 0) {
      atRisk.push(
        {
          id: 'usr-shruti',
          name: 'Shruti Naik',
          email: 'naikshruti015@gmail.com',
          status: 'ACTIVE',
          role: 'USER',
          totalPending: 8,
          pending7Days: 5,
          overdueTasks: 3,
          oldestPendingDays: 18,
          oldestPendingDate: '2026-11-09',
          riskLevel: 'High',
          recommendation: '8 pending tasks with 3 overdue deliverables. Issue automated reminder notification.',
          explanation: 'User has accumulated 8 pending tasks with 3 overdue items and 5 dormant for ≥7 days. Severe task abandonment risk.',
          reason: 'Backlog stagnation exceeds platform thresholds with multiple overdue project milestones.',
          aiModelUsed: 'Gemini',
          suggestedAction: 'SEND_REMINDER',
          tasks: [
            { id: 't1', title: '8 glass water for healthy life', description: 'Daily wellness tracking', priority: 'Low', dueDate: '2026-11-23', status: 'Pending', createdAt: '2026-11-09' },
            { id: 't2', title: 'to_do app for internship', description: 'Core deliverables review', priority: 'High', dueDate: '2026-11-20', status: 'Pending', createdAt: '2026-11-10' },
            { id: 't3', title: 'college assignment for exam preparation', description: 'Unit 3 syllabus notes', priority: 'Medium', dueDate: '2026-11-22', status: 'Pending', createdAt: '2026-11-12' },
            { id: 't4', title: 'walk 8000 steps', description: 'Fitness routine', priority: 'Low', dueDate: '2026-11-20', status: 'Pending', createdAt: '2026-11-14' },
            { id: 't5', title: 'drink water for health', description: 'Hydration reminders', priority: 'Low', dueDate: '2026-11-21', status: 'Pending', createdAt: '2026-11-15' }
          ]
        },
        {
          id: 'usr-demo',
          name: 'Demo User',
          email: 'user@taskflow.dev',
          status: 'ACTIVE',
          role: 'USER',
          totalPending: 5,
          pending7Days: 2,
          overdueTasks: 1,
          oldestPendingDays: 10,
          oldestPendingDate: '2026-11-17',
          riskLevel: 'Medium',
          recommendation: 'Moderate backlog stalling; recommend task prioritization check-in.',
          explanation: 'User has 5 pending tasks with 2 items dormant for 7+ days. Progress velocity requires monitoring.',
          reason: 'Mild accumulation of incomplete tasks with 1 past deadline milestone.',
          aiModelUsed: 'Gemini',
          suggestedAction: 'MONITOR',
          tasks: [
            { id: 't6', title: 'Draft Product Roadmap', description: 'Outline Q1 feature milestones', priority: 'High', dueDate: '2026-11-22', status: 'Pending', createdAt: '2026-11-17' },
            { id: 't7', title: 'Sprint Retrospective Notes', description: 'Collate team feedback', priority: 'Medium', dueDate: '2026-11-23', status: 'Pending', createdAt: '2026-11-18' },
            { id: 't8', title: 'Figma Design System Sync', description: 'Update color tokens', priority: 'Low', dueDate: '2026-11-25', status: 'Pending', createdAt: '2026-11-19' }
          ]
        },
        {
          id: 'usr-3',
          name: 'Rohan Verma',
          email: 'rohan.v@taskflow.dev',
          status: 'ACTIVE',
          role: 'USER',
          totalPending: 2,
          pending7Days: 0,
          overdueTasks: 0,
          oldestPendingDays: 3,
          oldestPendingDate: '2026-11-24',
          riskLevel: 'Low',
          recommendation: 'Steady task completion rate. No action required.',
          explanation: 'Low volume of pending tasks with zero overdue items. Normal task execution velocity.',
          reason: 'Backlog is healthy and within acceptable limits.',
          aiModelUsed: 'Gemini',
          suggestedAction: 'NO_ACTION',
          tasks: [
            { id: 't9', title: 'Prepare Unit Tests', description: 'Verify Angular components', priority: 'Medium', dueDate: '2026-11-30', status: 'Pending', createdAt: '2026-11-24' },
            { id: 't10', title: 'Documentation Pass', description: 'Update README and guide', priority: 'Low', dueDate: '2026-12-02', status: 'Pending', createdAt: '2026-11-25' }
          ]
        }
      );
      totalLongPendingCount = 7;
    }

    atRisk.sort((a, b) => b.totalPending - a.totalPending);

    const totalActive = Math.max(activeUsers.length, atRisk.length);
    const usersRecommended = atRisk.filter((u) => u.riskLevel === 'High' || u.riskLevel === 'Medium').length;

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

  private generateMockGeminiResult(user: AtRiskUser, startTime: number): AiAnalysisResult {
    const isHigh = user.totalPending >= 5 || user.pending7Days >= 3;
    const plan = isHigh
      ? `1. Dispatch immediate automated reminder email for overdue tasks.\n2. Schedule 15-minute priority review.\n3. Re-evaluate account status in 7 days.`
      : `1. Monitor task backlog resolution pace.\n2. Suggest daily priority checklist.\n3. No account action required.`;

    return {
      model: 'Gemini 1.5 Flash',
      riskLevel: isHigh ? 'High' : user.totalPending >= 3 ? 'Medium' : 'Low',
      summary: isHigh
        ? `${user.name} has accumulated ${user.totalPending} pending tasks with ${user.pending7Days} items dormant for $\\ge$ 7 days. Backlog velocity indicates stalled engagement.`
        : `${user.name} maintains an active workflow with a manageable pending task volume.`,
      reason: `Staleness metrics show ${user.overdueTasks} overdue items and an oldest pending item dating back ${user.oldestPendingDays} days.`,
      suggestedAction: isHigh ? 'SEND_REMINDER' : user.totalPending >= 3 ? 'MONITOR' : 'NO_ACTION',
      recommendation: isHigh
        ? 'Send an immediate backlog reminder. If no progress occurs in 7 days, conduct administrative workload review.'
        : 'Keep monitoring resolution velocity. Standard platform monitoring applies.',
      generatedPlan: plan,
      responseTimeMs: Math.max(160, Date.now() - startTime),
      analyzedAt: new Date().toISOString()
    };
  }

  private generateMockGrokResult(user: AtRiskUser, startTime: number): AiAnalysisResult {
    const isHigh = user.totalPending >= 5 || user.pending7Days >= 3;
    const plan = isHigh
      ? `1. Pin closest-deadline tasks to top of dashboard.\n2. Rebalance low priority items.\n3. Trigger notification for deadline compliance.`
      : `1. Keep tasks on current schedule.\n2. Check progress during next sprint cycle.`;

    return {
      model: 'Grok-beta',
      riskLevel: isHigh ? 'High' : user.totalPending >= 3 ? 'Medium' : 'Low',
      summary: isHigh
        ? `Task inertia detected: ${user.totalPending} incomplete items, ${user.overdueTasks} already past due date.`
        : `Normal activity profile. Backlog is within expected operational tolerance.`,
      reason: `Oldest task was created ${user.oldestPendingDays} days ago. Progress rate has dropped below average velocity.`,
      suggestedAction: isHigh ? 'SEND_REMINDER' : user.totalPending >= 3 ? 'MONITOR' : 'NO_ACTION',
      recommendation: isHigh
        ? 'Prompt user with direct task checklist. Help user re-prioritize overdue items before considering deactivation.'
        : 'Maintain standard sprint monitoring. No intervention needed.',
      generatedPlan: plan,
      responseTimeMs: Math.max(220, Date.now() - startTime),
      analyzedAt: new Date().toISOString()
    };
  }
}
