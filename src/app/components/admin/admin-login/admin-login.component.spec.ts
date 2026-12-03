import { describe, it, expect, beforeEach, vi } from 'vitest';
import { of } from 'rxjs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AdminLoginComponent } from './admin-login.component';
import { AuthService } from '../../../services/auth.service';

describe('AdminLoginComponent', () => {
  let component: AdminLoginComponent;
  let fixture: ComponentFixture<AdminLoginComponent>;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [AdminLoginComponent],
      providers: [
        provideHttpClient(),
        provideRouter([]),
        MessageService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the AdminLogin component', () => {
    expect(component).toBeTruthy();
  });

  it('should NOT render any Dev Demo Mode bypass shortcuts on admin login page', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).not.toContain('Dev Demo Mode');
    expect(el.textContent).not.toContain('Open Admin Dashboard');
    expect(el.textContent).not.toContain('Open User Dashboard');
  });

  it('should toggle password visibility flag', () => {
    expect(component.showPassword()).toBe(false);
    component.togglePasswordVisibility();
    expect(component.showPassword()).toBe(true);
    component.togglePasswordVisibility();
    expect(component.showPassword()).toBe(false);
  });

  it('should successfully submit with valid admin credentials', () => {
    component.loginForm.setValue({
      email: 'admin@taskflow.dev',
      password: 'Password123!'
    });
    expect(component.loginForm.valid).toBe(true);
    component.onSubmit();
    expect(component.errorMessage()).toBeNull();
  });

  it('should deny access when a normal USER logs in on the admin login page', () => {
    const authService = TestBed.inject(AuthService);
    vi.spyOn(authService, 'login').mockReturnValue(
      of({
        token: 'test-token',
        user: {
          id: '3',
          name: 'Standard User',
          email: 'user@taskflow.dev',
          role: 'USER',
          status: 'ACTIVE',
          createdAt: new Date().toISOString()
        }
      }) as any
    );
    const logoutSpy = vi.spyOn(authService, 'logout').mockImplementation(() => {});

    component.loginForm.setValue({ email: 'user@taskflow.dev', password: 'User@123' });
    component.onSubmit();

    expect(logoutSpy).toHaveBeenCalled();
    expect(component.errorMessage()).toBe('This account does not have administrator access.');
  });
});