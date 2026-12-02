import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AiInsightsComponent } from './ai-insights.component';
import { AiService } from '../../../services/ai-summary.service';
import { TaskService } from '../../../services/task.service';

describe('AiInsightsComponent', () => {
  let component: AiInsightsComponent;
  let fixture: ComponentFixture<AiInsightsComponent>;
  let aiService: AiService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AiInsightsComponent],
      providers: [provideHttpClient(), provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AiInsightsComponent);
    component = fixture.componentInstance;
    const taskService = TestBed.inject(TaskService);
    vi.spyOn(taskService, 'getTasks').mockReturnValue(of([]));
    aiService = TestBed.inject(AiService);
    fixture.detectChanges();
  });

  it('generates each provider independently with the same frozen task snapshot', () => {
    const request = vi.spyOn(aiService, 'getInsights').mockImplementation((provider) => of({
      summary: `${provider} report`,
      report: {
        overview: 'Overview',
        recommendations: []
      },
      aiGenerated: true,
      provider,
      latencyMs: provider === 'gemini' ? 1200 : 900
    }));

    component.generateAiInsights('gemini');
    expect(request).toHaveBeenCalledTimes(1);
    expect(component.canCompareAiResults()).toBe(false);
    expect(component.geminiGeneratedAt()).toBeInstanceOf(Date);

    component.generateAiInsights('groq');
    expect(request).toHaveBeenCalledTimes(2);
    const [geminiCall, groqCall] = request.mock.calls;
    expect(geminiCall[0]).toBe('gemini');
    expect(groqCall[0]).toBe('groq');
    expect(geminiCall[1]).toEqual(groqCall[1]);
    expect(geminiCall[2]).toBe(groqCall[2]);
    expect(component.groqGeneratedAt()).toBeInstanceOf(Date);
    expect(component.canCompareAiResults()).toBe(true);
  });
});
