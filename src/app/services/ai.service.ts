import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ParsedTask {
  title?: string;
  description?: string;
  priority?: string;
  dueDate?: string;
  dueTime?: string;
}

@Injectable({ providedIn: 'root' })
export class AiService {
  private http = inject(HttpClient);

  private baseUrl = ((environment as any).apiUrl || 'http://localhost:3000')
    .replace(/\/+$/, '')
    .replace(/\/api$/, '');

  parseTask(text: string, provider: 'gemini' | 'groq'): Observable<ParsedTask> {
    const today = new Date().toISOString().slice(0, 10);
    return this.http
      .post<any>(`${this.baseUrl}/api/ai/parse-task`, { text, provider, today })
      .pipe(map((res) => res?.task ?? res?.data ?? res));
  }
}