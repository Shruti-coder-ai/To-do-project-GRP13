import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { environment } from '../../environments/environment';
import { AiService, AiTaskInput } from './ai-summary.service';

describe('AiService', () => {
  let service: AiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AiService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('requests a provider report using the supplied task snapshot', () => {
    const tasks: AiTaskInput[] = [{
      id: 'task-1',
      title: 'Finish report',
      description: 'Write the summary',
      priority: 'High',
      dueDate: '2026-12-01',
      status: 'Pending',
      createdAt: '2026-11-28T00:00:00.000Z'
    }];
    const response = {
      summary: 'You have 2 pending tasks.',
      report: {
        overview: 'Progress overview.',
        recommendations: []
      },
      aiGenerated: true,
      provider: 'gemini' as const
    };

    service.getInsights('gemini', tasks, '2026-11-28T00:00:00.000Z', 'Asia/Kolkata').subscribe((insight) => {
      expect(insight).toEqual(response);
    });

    const request = httpMock.expectOne(`${environment.apiUrl}/ai/insights`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      provider: 'gemini',
      tasks,
      asOf: '2026-11-28T00:00:00.000Z',
      timeZone: 'Asia/Kolkata'
    });
    request.flush(response);
  });

  it('can request GroqCloud independently with the same task snapshot', () => {
    const tasks: AiTaskInput[] = [];

    service.getInsights('groq', tasks, '2026-11-28T00:00:00.000Z', 'Asia/Kolkata').subscribe();

    const request = httpMock.expectOne(`${environment.apiUrl}/ai/insights`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      provider: 'groq',
      tasks,
      asOf: '2026-11-28T00:00:00.000Z',
      timeZone: 'Asia/Kolkata'
    });
    request.flush({
      summary: 'GroqCloud report',
      report: {
        overview: 'Progress overview.',
        recommendations: []
      },
      aiGenerated: true,
      provider: 'groq',
      latencyMs: 730
    });
  });

  it('requests comparison results from Gemini and GroqCloud', () => {
    const response = {
      results: [
        { provider: 'gemini' as const, aiGenerated: true, summary: 'Gemini report', latencyMs: 1200 },
        { provider: 'groq' as const, aiGenerated: true, summary: 'GroqCloud report', latencyMs: 900 }
      ]
    };

    service.compareInsights().subscribe((comparison) => {
      expect(comparison).toEqual(response);
    });

    const request = httpMock.expectOne(`${environment.apiUrl}/ai/insights/compare`);
    expect(request.request.method).toBe('GET');
    request.flush(response);
  });
});
