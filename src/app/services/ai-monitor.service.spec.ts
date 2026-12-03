import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { AiMonitorService } from './ai-monitor.service';
import { UserService } from './user.service';
import { TaskService } from './task.service';
import { environment } from '../../environments/environment';
import { AtRiskUser } from '../models/ai-monitor.model';

describe('AiMonitorService', () => {
  let service: AiMonitorService;
  let userService: UserService;
  let taskService: TaskService;
  const originalUseMockData = environment.useMockData;

  beforeEach(() => {
    environment.useMockData = true;
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        AiMonitorService,
        UserService,
        TaskService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(AiMonitorService);
    userService = TestBed.inject(UserService);
    taskService = TestBed.inject(TaskService);
  });

  afterAll(() => {
    environment.useMockData = originalUseMockData;
  });

  it('should be created and have initial state', () => {
    expect(service).toBeTruthy();
    expect(service.summary().totalActiveUsers).toBe(0);
    expect(service.atRiskUsers()).toEqual([]);
  });

  it('should fetch at-risk users and update reactive signals', async () => {
    const response = await firstValueFrom(service.getAtRiskUsers());
    expect(response).toBeDefined();
    expect(response.summary.totalActiveUsers).toBeGreaterThan(0);
    expect(response.users.length).toBeGreaterThan(0);
    expect(service.atRiskUsers().length).toBe(response.users.length);

    // Verify first at-risk user structure
    const user = response.users[0];
    expect(user.totalPending).toBeGreaterThanOrEqual(5);
    expect(user.pending7Days).toBeGreaterThanOrEqual(1);
    expect(['Low', 'Medium', 'High']).toContain(user.riskLevel);
  });

  it('should analyze user with Gemini', async () => {
    const res = await firstValueFrom(service.getAtRiskUsers());
    const user = res.users[0];

    const geminiResult = await firstValueFrom(service.analyzeWithGemini(user));
    expect(geminiResult.model).toContain('Gemini');
    expect(['Low', 'Medium', 'High']).toContain(geminiResult.riskLevel);
    expect(geminiResult.summary).toBeTruthy();
    expect(geminiResult.reason).toBeTruthy();
    expect(geminiResult.suggestedAction).toBeDefined();
    expect(geminiResult.responseTimeMs).toBeGreaterThan(0);
  });

  it('should analyze user with Grok', async () => {
    const res = await firstValueFrom(service.getAtRiskUsers());
    const user = res.users[0];

    const grokResult = await firstValueFrom(service.analyzeWithGrok(user));
    expect(grokResult.model).toContain('Grok');
    expect(['Low', 'Medium', 'High']).toContain(grokResult.riskLevel);
    expect(grokResult.summary).toBeTruthy();
    expect(grokResult.reason).toBeTruthy();
    expect(grokResult.suggestedAction).toBeDefined();
    expect(grokResult.responseTimeMs).toBeGreaterThan(0);
  });

  it('should switch active AI provider between Gemini and Grok (only one at a time)', async () => {
    expect(service.selectedProvider()).toBe('gemini');

    service.setProvider('grok');
    expect(service.selectedProvider()).toBe('grok');

    const res = await firstValueFrom(service.getAtRiskUsers());
    const user = res.users[0];

    const result = await firstValueFrom(service.analyzeWithActiveProvider(user));
    expect(result.model).toContain('Grok');

    service.setProvider('gemini');
    expect(service.selectedProvider()).toBe('gemini');
    const geminiRes = await firstValueFrom(service.analyzeWithActiveProvider(user));
    expect(geminiRes.model).toContain('Gemini');
  });

  it('should compare Gemini vs Grok side-by-side with multi-criteria rubric', async () => {
    const res = await firstValueFrom(service.getAtRiskUsers());
    const user = res.users[0];

    const comparison = await firstValueFrom(service.compareModels(user));
    expect(comparison.targetId).toBe(user.id);
    expect(comparison.gemini).toBeDefined();
    expect(comparison.grok).toBeDefined();
    expect(comparison.gemini.evaluation).toBeDefined();
    expect(comparison.grok.evaluation).toBeDefined();
    expect(comparison.verdict).toBeDefined();
    expect(comparison.consensus).toBeDefined();
    expect(comparison.fasterModel).toBeDefined();
    expect(comparison.latencyDifferenceMs).toBeGreaterThanOrEqual(0);
  });

  it('should generate formatted email reminder preview with user tasks and placeholders replaced', async () => {
    const res = await firstValueFrom(service.getAtRiskUsers());
    const user = res.users[0];
    const preview = service.generateEmailPreview(user);

    expect(preview.recipientName).toBe(user.name);
    expect(preview.recipientEmail).toBe(user.email);
    expect(preview.subject).toBe('Action Required: Please Complete Your Pending Tasks');
    expect(preview.body).toContain(`Dear ${user.name}`);
    expect(preview.body).toContain(`Total pending tasks: ${user.totalPending}`);
    expect(preview.body).toContain(`Overdue tasks: ${user.overdueTasks}`);
    expect(preview.body).toContain('TaskFlow Administration Team');
  });

  it('should send backlog reminder to user', async () => {
    const result = await firstValueFrom<{ success: boolean; message: string }>(service.sendReminder('mock-user-1'));
    expect(result.success).toBe(true);
    expect(result.message).toContain('Reminder notification');
  });

  it('should deactivate user and remove from at-risk list', async () => {
    await firstValueFrom(service.getAtRiskUsers());
    const initialCount = service.atRiskUsers().length;
    expect(initialCount).toBeGreaterThan(0);

    const targetUser = service.atRiskUsers()[0];
    await firstValueFrom(service.deactivateUser(targetUser.id));

    const remaining = service.atRiskUsers();
    expect(remaining.find((u) => u.id === targetUser.id)).toBeUndefined();
  });
});
