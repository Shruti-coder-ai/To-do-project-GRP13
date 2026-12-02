import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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

@Injectable({
  providedIn: 'root'
})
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
