export type TaskShieldProvider = 'gemini' | 'grok';

export type ConflictSeverity = 'Low' | 'Medium' | 'High';

export interface TaskShieldConflict {
  title: string;
  description: string;
  severity: ConflictSeverity;
  reason: string;
  recommendation: string;
  affectedTaskIds: string[];
  affectedTaskTitles: string[];
}

export interface TaskShieldDeterministicFinding {
  type: string;
  severity: ConflictSeverity;
  date?: string;
  taskIds: string[];
  taskTitles: string[];
  summary: string;
}

export interface TaskShieldTaskSummary {
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
  overdueTasks: number;
  highPriorityPending: number;
}

export interface TaskShieldAnalysisResponse {
  provider: TaskShieldProvider;
  providerLabel: string;
  model: string;
  analyzedAt: string;
  responseTimeMs: number;
  taskSummary: TaskShieldTaskSummary;
  deterministicFindings: TaskShieldDeterministicFinding[];
  overallSummary: string;
  conflicts: TaskShieldConflict[];
}
