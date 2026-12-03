import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  TaskShieldAnalysisResponse,
  TaskShieldProvider
} from '../models/taskshield.model';
import { AuthService } from './auth.service';

/**
 * TaskShieldService
 *
 * Sends conflict-detection requests for the currently authenticated user
 * to the Fastify backend (`POST /api/ai/taskshield/analyze`).
 * Authentication JWTs are attached automatically by `authInterceptor`.
 */
@Injectable({
  providedIn: 'root'
})
export class TaskShieldService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  public readonly selectedProvider = signal<TaskShieldProvider>('gemini');
  public readonly isAnalyzing = signal<boolean>(false);
  public readonly analysisResult = signal<TaskShieldAnalysisResponse | null>(null);
  public readonly errorMessage = signal<string | null>(null);

  setProvider(provider: TaskShieldProvider): void {
    this.selectedProvider.set(provider);
    this.errorMessage.set(null);
  }

  clearError(): void {
    this.errorMessage.set(null);
  }

  clearResult(): void {
    this.analysisResult.set(null);
    this.errorMessage.set(null);
  }

  analyzeTasks(provider: TaskShieldProvider = this.selectedProvider()): Observable<TaskShieldAnalysisResponse> {
    this.selectedProvider.set(provider);
    this.isAnalyzing.set(true);
    this.errorMessage.set(null);

    return this.http
      .post<TaskShieldAnalysisResponse>(`${environment.apiUrl}/ai/taskshield/analyze`, {
        provider
      })
      .pipe(
        tap((result) => {
          this.analysisResult.set(result);
        }),
        catchError((err: HttpErrorResponse) => {
          const message = this.extractReadableError(err);
          this.errorMessage.set(message);
          return throwError(() => new Error(message));
        }),
        finalize(() => {
          this.isAnalyzing.set(false);
        })
      );
  }

  private extractReadableError(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return `Unable to reach the backend server (${environment.apiUrl}). Please ensure the Fastify backend is running.`;
    }

    const token = this.authService.getToken();
    if (err.status === 401 && token?.startsWith('mock-jwt-token-')) {
      return 'Your current session uses mock auth data. Set useMockData: false in src/environments/environment.ts and sign in with a backend account to use TaskShield.';
    }

    if (err.status === 401) {
      return 'Your session is missing or expired. Please log in again to analyze your tasks.';
    }

    if (err.error && typeof err.error === 'object' && typeof err.error.message === 'string' && err.error.message.trim()) {
      return err.error.message.trim();
    }

    if (typeof err.error === 'string' && err.error.trim()) {
      return err.error.trim();
    }

    return err.message || 'Failed to analyze tasks with TaskShield. Please try again.';
  }
}
