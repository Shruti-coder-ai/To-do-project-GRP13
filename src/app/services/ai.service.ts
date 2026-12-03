import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export type AIProvider = 'gemini' | 'groq';

export interface TaskClarification {
  clearerDescription: string;
  actionSteps: string[];
  definitionOfDone: string;
}

export interface AIClarificationResponse {
  provider: AIProvider;
  model: string;
  durationMs: number;
  result: TaskClarification;
}

export interface ParsedTask {
  title?: string;
  description?: string;
  priority?: string;
  dueDate?: string;
  dueTime?: string;
}

// AI Task Clarity Assistant
@Injectable({ providedIn: 'root' })
export class AIService {
  private readonly http = inject(HttpClient);

  clarifyTask(
    title: string,
    description: string,
    provider: AIProvider = 'gemini'
  ): Observable<AIClarificationResponse> {
    return this.http.post<AIClarificationResponse>(
      `${environment.apiUrl}/ai/clarify`,
      { title, description, provider }
    );
  }
}

// Smart Add AI feature
@Injectable({ providedIn: 'root' })
export class AiService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = (
    (environment as any).apiUrl || 'http://localhost:3000'
  )
    .replace(/\/+$/, '')
    .replace(/\/api$/, '');

  parseTask(
    text: string,
    provider: AIProvider
  ): Observable<ParsedTask> {
    const today = new Date().toISOString().slice(0, 10);

    return this.http
      .post<any>(`${this.baseUrl}/api/ai/parse-task`, {
        text,
        provider,
        today
      })
      .pipe(map((res) => res?.task ?? res?.data ?? res));
  }
}