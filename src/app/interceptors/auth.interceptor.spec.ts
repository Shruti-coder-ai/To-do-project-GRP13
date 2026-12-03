import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let authServiceMock: {
    getToken: ReturnType<typeof vi.fn>;
    logout: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    authServiceMock = {
      getToken: vi.fn().mockReturnValue('real-jwt-token'),
      logout: vi.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: authServiceMock }
      ]
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('attaches Authorization header when token exists and does not logout on network/CORS error (status 0)', async () => {
    const promise = firstValueFrom(http.get(`${environment.apiUrl}/tasks`));
    const req = httpMock.expectOne(`${environment.apiUrl}/tasks`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer real-jwt-token');

    req.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 0 && err.error.message.includes('Unable to connect to the backend server');
    });
    expect(authServiceMock.logout).not.toHaveBeenCalled();
  });

  it('reports incorrect API URL / missing route on 404 without logging out', async () => {
    const promise = firstValueFrom(http.get(`${environment.apiUrl}/wrong-route`));
    const req = httpMock.expectOne(`${environment.apiUrl}/wrong-route`);
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 404 && err.error.code === 'API_URL_NOT_FOUND';
    });
    expect(authServiceMock.logout).not.toHaveBeenCalled();
  });

  it('reports database connection failure on 503 without logging out', async () => {
    const promise = firstValueFrom(http.get(`${environment.apiUrl}/tasks`));
    const req = httpMock.expectOne(`${environment.apiUrl}/tasks`);
    req.flush(
      { code: 'DATABASE_UNAVAILABLE', message: 'Cannot connect to PostgreSQL.' },
      { status: 503, statusText: 'Service Unavailable' }
    );

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 503 && err.error.code === 'DATABASE_UNAVAILABLE';
    });
    expect(authServiceMock.logout).not.toHaveBeenCalled();
  });

  it('logs out on expired session 401 for protected routes', async () => {
    const promise = firstValueFrom(http.get(`${environment.apiUrl}/tasks`));
    const req = httpMock.expectOne(`${environment.apiUrl}/tasks`);
    req.flush(
      { code: 'SESSION_EXPIRED', message: 'Your authentication session has expired.' },
      { status: 401, statusText: 'Unauthorized' }
    );

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 401 && err.error.code === 'SESSION_EXPIRED';
    });
    expect(authServiceMock.logout).toHaveBeenCalledTimes(1);
  });

  it('does not log out on invalid credentials 401 at login endpoint', async () => {
    const promise = firstValueFrom(http.post(`${environment.apiUrl}/auth/login`, {}));
    const req = httpMock.expectOne(`${environment.apiUrl}/auth/login`);
    req.flush(
      { message: 'Invalid email or password.' },
      { status: 401, statusText: 'Unauthorized' }
    );

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 401 && err.error.message === 'Invalid email or password.';
    });
    expect(authServiceMock.logout).not.toHaveBeenCalled();
  });

  it('handles 500 internal server error without logging out', async () => {
    const promise = firstValueFrom(http.get(`${environment.apiUrl}/tasks`));
    const req = httpMock.expectOne(`${environment.apiUrl}/tasks`);
    req.flush({ message: 'Internal failure' }, { status: 500, statusText: 'Internal Server Error' });

    await expect(promise).rejects.toSatisfy((err: HttpErrorResponse) => {
      return err.status === 500 && err.error.code === 'INTERNAL_SERVER_ERROR';
    });
    expect(authServiceMock.logout).not.toHaveBeenCalled();
  });
});
