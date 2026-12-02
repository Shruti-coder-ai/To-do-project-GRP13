import { TaskPriority, TaskStatus } from './task.model';
import { UserStatus, UserRole } from './user.model';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type AdminAction = 'SEND_REMINDER' | 'DEACTIVATE' | 'MONITOR' | 'NO_ACTION';

export type RiskFilter = 'ALL' | RiskLevel;

export interface AiTaskInfo {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  dueTime?: string;
  status: TaskStatus;
  createdAt: string;
  userId?: string;
  userName?: string;
}

export interface EvaluationCriteriaScores {
  responseQuality: number; // 0-10 (25%)
  actionability: number;   // 0-10 (20%)
  taskRelevance: number;   // 0-10 (20%)
  completeness: number;    // 0-10 (15%)
  personalization: number; // 0-10 (10%)
  feasibility: number;     // 0-10 (10%)
}

export interface ModelEvaluationDetail {
  scores: EvaluationCriteriaScores;
  overallScore: number; // weighted sum (0 - 10)
  strengths: string[];
  weaknesses: string[];
}

export interface AiConsensus {
  agreements: string[];
  disagreements: string[];
  recommendedDecision: string;
}

export interface ComparisonVerdict {
  winner: 'Gemini' | 'Grok' | 'Tie' | 'Neither';
  title: string;
  summary: string;
  whyWinnerWon: string[];
  whereOtherPerformedBetter: string[];
}

export interface AiAnalysisResult {
  model: string;
  riskLevel: RiskLevel;
  summary: string;
  reason: string;
  suggestedAction: AdminAction;
  recommendation: string;
  generatedPlan?: string;
  responseTimeMs: number;
  analyzedAt: string;
  error?: string;
  isFallback?: boolean;
  note?: string;
  evaluation?: ModelEvaluationDetail;
}

export interface AdvancedComparisonResult {
  id: string;
  prompt: string;
  targetType: 'user' | 'task';
  targetId: string;
  targetTitle: string;
  userStats?: {
    id: string;
    name: string;
    email: string;
    totalPending: number;
    pending7Days: number;
    oldestPendingDays: number;
    overdueTasks: number;
  };
  gemini: AiAnalysisResult;
  grok: AiAnalysisResult;
  weights: {
    responseQuality: number;
    actionability: number;
    taskRelevance: number;
    completeness: number;
    personalization: number;
    feasibility: number;
  };
  consensus: AiConsensus;
  verdict: ComparisonVerdict;
  fasterModel: string;
  latencyDifferenceMs: number;
  comparedAt: string;
  evaluationDisclaimer: string;
}

// Backward-compatible alias for existing references
export type AiComparisonResult = AdvancedComparisonResult;

export interface EmailReminderPreview {
  recipientName: string;
  recipientEmail: string;
  subject: string;
  body: string;
  pendingCount: number;
  overdueCount: number;
}

export interface AtRiskUser {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  role: UserRole;
  totalPending: number;
  pending7Days: number;
  overdueTasks: number;
  oldestPendingDays: number;
  oldestPendingDate?: string;
  riskLevel: RiskLevel;
  recommendation: string;
  suggestedAction: AdminAction;
  explanation?: string;
  reason?: string;
  aiModelUsed?: 'Gemini' | 'Grok' | 'Gemini & Grok';
  emailSent?: boolean;
  emailSentAt?: string;
  tasks: AiTaskInfo[];
  geminiAnalysis?: AiAnalysisResult;
  grokAnalysis?: AiAnalysisResult;
  comparison?: AdvancedComparisonResult;
}

export interface AiMonitorSummary {
  totalActiveUsers: number;
  usersWithAtRiskTasks: number;
  totalLongPendingTasks: number;
  usersRecommendedForReview: number;
}

export interface AiMonitorResponse {
  summary: AiMonitorSummary;
  thresholds: {
    minPendingTasks: number;
    minDaysPending: number;
  };
  users: AtRiskUser[];
}
