import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { Component } from '@angular/core';
import { SidebarComponent } from './sidebar.component';
import { AuthService } from '../../../services/auth.service';
import { TaskService } from '../../../services/task.service';

@Component({ selector: 'app-dummy-dashboard', standalone: true, template: '' })
class DummyDashboardComponent {}

@Component({ selector: 'app-dummy-ai-insights', standalone: true, template: '' })
class DummyAiInsightsComponent {}

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;
  let authService: AuthService;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [
        provideHttpClient(),
        provideRouter([
          { path: 'user/dashboard', component: DummyDashboardComponent },
          { path: 'user/ai-insights', component: DummyAiInsightsComponent }
        ])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    taskService = TestBed.inject(TaskService);
    vi.spyOn(authService, 'isUser').mockReturnValue(true);
    fixture.detectChanges();
  });

  it('should create the sidebar component', () => {
    expect(component).toBeTruthy();
  });

  it('should render AI Productivity Insights directly below Task Board and exclude Dev Demo Switcher', () => {
    const el: HTMLElement = fixture.nativeElement;
    const navLinks = Array.from(el.querySelectorAll('nav ul li a'));
    expect(navLinks.length).toBe(2);
    expect(navLinks[0].textContent).toContain('Task Board');
    expect(navLinks[1].textContent).toContain('AI Productivity Insights');
    expect(navLinks[1].getAttribute('href')).toContain('/user/ai-insights');
    expect(el.textContent).not.toContain('Dev Demo Switcher');
    expect(el.textContent).not.toContain('Open User Dashboard');
    expect(el.textContent).not.toContain('Open Admin Dashboard');
    expect(el.textContent).not.toContain('Exit Demo Mode');
    expect(el.textContent).not.toContain('demo-user@local.preview');
  });

  it('should update active task filter and emit close on filter selection', () => {
    let closed = false;
    component.closeSidebar.subscribe(() => (closed = true));

    component.setFilter('Completed');
    expect(taskService.activeFilter()).toBe('Completed');
    expect(closed).toBe(true);
  });
});
