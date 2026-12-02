import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TaskShieldService } from './taskshield.service';
import { environment } from '../../environments/environment';
import { TaskShieldAnalysisResponse } from '../models/taskshield.model';

describe('TaskShieldService', () => {
  let service: TaskShieldService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
    service = TestBed.inject(TaskShieldService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should default to gemini provider', () => {
    expect(service.selectedProvider()).toBe('gemini');
    expect(service.isAnalyzing()).toBe(false);
    expect(service.analysisResult()).toBeNull();
    expect(service.errorMessage()).toBeNull();
  });

  it('should send POST request to /ai/taskshield/analyze and store response', () => {
    const mockResponse: TaskShieldAnalysisResponse = {
      provider: 'grok',
      providerLabel: 'xAI Grok',
      model: 'grok-4.7',
      analyzedAt: '2026-11-28T12:00:00.000Z',
      responseTimeMs: 1450,
      taskSummary: {
        totalTasks: 3,
        pendingTasks: 3,
        completedTasks: 0,
        overdueTasks: 1,
        highPriorityPending: 2
      },
      deterministicFindings: [],
      overallSummary: 'High deadline pressure on 2026-11-30.',
      conflicts: [
        {
          title: 'Two High-Priority Tasks Due Together',
          description: 'Two high-priority tasks share 2026-11-30.',
          severity: 'High',
          reason: 'Competing urgent deliverables on one date.',
          recommendation: 'Move one deliverable earlier or split subtasks.',
          affectedTaskIds: ['1', '2'],
          affectedTaskTitles: ['Task A', 'Task B']
        }
      ]
    };

    let received: TaskShieldAnalysisResponse | undefined;
    service.analyzeTasks('grok').subscribe((res) => {
      received = res;
    });

    expect(service.isAnalyzing()).toBe(true);
    expect(service.selectedProvider()).toBe('grok');

    const req = httpMock.expectOne(`${environment.apiUrl}/ai/taskshield/analyze`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ provider: 'grok' });
    req.flush(mockResponse);

    expect(received).toEqual(mockResponse);
    expect(service.analysisResult()).toEqual(mockResponse);
    expect(service.isAnalyzing()).toBe(false);
    expect(service.errorMessage()).toBeNull();
  });

  it('should expose readable backend error messages on failure', () => {
    let capturedError: Error | undefined;
    service.analyzeTasks('gemini').subscribe({
      error: (err: Error) => {
        capturedError = err;
      }
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/ai/taskshield/analyze`);
    req.flush(
      { message: 'Google Gemini API key (GEMINI_API_KEY) is not configured in backend/.env.' },
      { status: 503, statusText: 'Service Unavailable' }
    );

    expect(capturedError?.message).toContain('GEMINI_API_KEY');
    expect(service.errorMessage()).toContain('GEMINI_API_KEY');
    expect(service.isAnalyzing()).toBe(false);
  });
});
