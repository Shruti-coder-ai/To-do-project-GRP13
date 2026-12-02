import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { AiInsightsResponse, AiService, AiTaskInput } from '../../../services/ai-summary.service';
import { TaskService } from '../../../services/task.service';

@Component({
  selector: 'app-ai-insights',
  standalone: true,
  imports: [CommonModule, NavbarComponent, SidebarComponent],
  templateUrl: './ai-insights.component.html'
})
export class AiInsightsComponent implements OnInit {
  public taskService = inject(TaskService);
  private aiService = inject(AiService);
  private router = inject(Router);

  isSidebarOpen = signal<boolean>(false);
  geminiInsight = signal<AiInsightsResponse | null>(null);
  groqInsight = signal<AiInsightsResponse | null>(null);
  geminiGeneratedAt = signal<Date | null>(null);
  groqGeneratedAt = signal<Date | null>(null);
  isGeminiLoading = signal<boolean>(false);
  isGroqLoading = signal<boolean>(false);
  geminiError = signal<string | null>(null);
  groqError = signal<string | null>(null);
  isAiInputLoading = signal<boolean>(true);
  aiInputError = signal<string | null>(null);
  showAiComparison = signal<boolean>(false);
  private aiInputSnapshot = signal<{ tasks: AiTaskInput[]; asOf: string; timeZone: string } | null>(null);
  private aiInputTasks = computed<AiTaskInput[]>(() =>
    this.aiInputSnapshot()?.tasks ?? this.taskService.userTasks().map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      dueTime: task.dueTime,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt
    }))
  );
  canCompareAiResults = computed(() =>
    this.geminiInsight()?.aiGenerated === true && this.groqInsight()?.aiGenerated === true
  );

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: () => this.isAiInputLoading.set(false),
      error: () => {
        this.aiInputError.set('Could not load your task information. Refresh the page and try again.');
        this.isAiInputLoading.set(false);
      }
    });
  }

  generateAiInsights(provider: 'gemini' | 'groq'): void {
    if (!this.aiInputSnapshot()) {
      this.aiInputSnapshot.set({
        tasks: this.aiInputTasks(),
        asOf: new Date().toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      });
    }
    const snapshot = this.aiInputSnapshot()!;
    const loading = provider === 'gemini' ? this.isGeminiLoading : this.isGroqLoading;
    const result = provider === 'gemini' ? this.geminiInsight : this.groqInsight;
    const generatedAt = provider === 'gemini' ? this.geminiGeneratedAt : this.groqGeneratedAt;
    const errorSignal = provider === 'gemini' ? this.geminiError : this.groqError;

    loading.set(true);
    result.set(null);
    generatedAt.set(null);
    errorSignal.set(null);
    this.showAiComparison.set(false);
    this.aiService.getInsights(provider, snapshot.tasks, snapshot.asOf, snapshot.timeZone).subscribe({
      next: (insight) => {
        if (!insight.aiGenerated) {
          errorSignal.set(insight.note || `${provider === 'groq' ? 'GroqCloud' : 'Gemini'} did not return an AI-generated report.`);
        } else {
          result.set(insight);
          generatedAt.set(new Date());
        }
        loading.set(false);
      },
      error: (error) => {
        const message = error.error?.message;
        errorSignal.set(
          typeof message === 'string'
            ? message
            : `Could not generate ${provider === 'groq' ? 'GroqCloud' : 'Gemini'} insights. Check that the backend is running and you are signed in.`
        );
        loading.set(false);
      }
    });
  }

  getReport(summary: string): string {
    return summary.split(/next steps:/i)[0].trim();
  }

  getSuggestions(summary: string): string {
    const match = summary.match(/next steps:\s*([\s\S]*)/i);
    return match?.[1]?.trim() || 'No separate suggestions were returned.';
  }

  getWordCount(summary: string): number {
    return summary.trim().split(/\s+/).filter(Boolean).length;
  }

  getSuggestionCount(summary: string): number {
    const suggestions = this.getSuggestions(summary);
    if (suggestions === 'No separate suggestions were returned.') return 0;
    return suggestions.split(/\n/).filter((line) => line.trim().startsWith('-')).length;
  }

  urgencyLabel(urgency: string): string {
    switch (urgency) {
      case 'overdue': return 'Overdue';
      case 'due_today': return 'Due today';
      case 'approaching': return 'Due soon';
      case 'no_due_date': return 'No due date';
      default: return 'Scheduled';
    }
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((value) => !value);
  }

  navigateToDashboard(): void {
    this.router.navigate(['/user/dashboard']);
  }
}
