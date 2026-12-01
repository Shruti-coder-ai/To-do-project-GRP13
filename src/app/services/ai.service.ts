import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AiInsightsResponse {
  summary: string;
  report: AiProductivityReport;
  aiGenerated: boolean;
  provider: 'gemini' | 'groq' | null;
  note?: string;
  latencyMs?: number;
}

export interface AiReportTask {
  taskId: string;
  title: string;
  dueDate: string | null;
  dueDateLabel: string;
  priority: 'Low' | 'Medium' | 'High' | null;
  urgency: 'overdue' | 'due_today' | 'approaching' | 'scheduled' | 'no_due_date';
}

export interface AiTaskRecommendation extends AiReportTask {
  nextStep: string;
}

export interface AiProductivityReport {
  overview: string;
  recommendations: AiTaskRecommendation[];
}

export interface AiTaskInput {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  dueTime?: string;
  status: 'Pending' | 'Completed';
  createdAt: string;
  updatedAt?: string;
}

export interface AiProviderComparison {
  provider: 'gemini' | 'groq';
  aiGenerated: boolean;
  summary?: string;
  note?: string;
  latencyMs?: number;
}

export interface AiComparisonResponse {
  results: AiProviderComparison[];
}

@Injectable({
  providedIn: 'root'
})
export class AiService {
  constructor(private http: HttpClient) {}

  getInsights(provider: 'gemini' | 'groq', tasks: AiTaskInput[], asOf: string, timeZone: string): Observable<AiInsightsResponse> {
    return this.http.post<AiInsightsResponse>(`${environment.apiUrl}/ai/insights`, { provider, tasks, asOf, timeZone });
  }


  compareInsights(): Observable<AiComparisonResponse> {
    return this.http.get<AiComparisonResponse>(`${environment.apiUrl}/ai/insights/compare`);
  }
}