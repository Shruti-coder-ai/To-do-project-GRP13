import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

function extractServerMessage(err: HttpErrorResponse): string {
  if (err.error && typeof err.error === 'object' && typeof err.error.message === 'string') {
    return err.error.message.trim();
  }
  if (typeof err.error === 'string' && err.error.trim()) {
    return err.error.trim();
  }
  return '';
}

function isAuthEndpoint(url: string): boolean {
  return url.includes('/auth/login') || url.includes('/auth/register');
}

function classifyHttpError(
  err: HttpErrorResponse,
  requestUrl: string,
  authService: AuthService
): { code: string; message: string } {
  const serverMessage = extractServerMessage(err);
  const serverCode =
    err.error && typeof err.error === 'object' && typeof err.error.code === 'string'
      ? err.error.code
      : '';

  // 1. Network / Backend Server Unavailable / CORS Error (status 0)
  // Note: Never log the user out on ordinary network errors.
  if (err.status === 0) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return {
        code: 'NETWORK_OFFLINE',
        message: 'Network appears offline. Check your connection and ensure the backend server is running.'
      };
    }

    const apiTarget = environment.apiUrl;
    const isCrossOrigin = /^https?:\/\//i.test(apiTarget);
    if (isCrossOrigin) {
      return {
        code: 'BACKEND_UNAVAILABLE_OR_CORS',
        message: `Unable to connect to the backend server (${apiTarget}). Ensure Fastify is running and CORS allows this origin.`
      };
    }

    return {
      code: 'BACKEND_UNAVAILABLE',
      message: `Unable to connect to the backend server (${apiTarget}). Please ensure the backend server is running.`
    };
  }

  // 2. Incorrect API URL / Missing Route (404)
  if (err.status === 404) {
    return {
      code: 'API_URL_NOT_FOUND',
      message:
        serverMessage ||
        `API endpoint not found (404) at ${requestUrl}. Please verify the backend route and API base URL (${environment.apiUrl}).`
    };
  }

  // 3. Database Connection Failure (503 or explicit DB error code)
  // Note: Never log the user out on database outages.
  if (
    err.status === 503 ||
    serverCode === 'DATABASE_UNAVAILABLE' ||
    serverCode === 'DATABASE_SCHEMA_MISSING'
  ) {
    return {
      code: serverCode || 'DATABASE_UNAVAILABLE',
      message:
        serverMessage ||
        'Database connection failed. Please ensure PostgreSQL is running and configured in backend/.env.'
    };
  }

  // 4. Unauthorized / Expired Session (401)
  if (err.status === 401) {
    if (isAuthEndpoint(requestUrl)) {
      return {
        code: 'INVALID_CREDENTIALS',
        message: serverMessage || 'Invalid email or password. Please verify your credentials.'
      };
    }

    const token = authService.getToken();
    if (token?.startsWith('mock-jwt-token-')) {
      authService.logout();
      return {
        code: 'MOCK_TOKEN_REJECTED',
        message: 'Your session used an offline mock token. Please log in again using a real backend account.'
      };
    }

    const isExpired =
      serverCode === 'SESSION_EXPIRED' ||
      serverMessage.toLowerCase().includes('expired');

    authService.logout();

    if (isExpired) {
      return {
        code: 'SESSION_EXPIRED',
        message: serverMessage || 'Your authentication session has expired. Please log in again.'
      };
    }

    return {
      code: 'UNAUTHORIZED',
      message: serverMessage || 'Unauthorized request. Please log in to continue.'
    };
  }

  // 5. Forbidden / Account Inactive (403)
  if (err.status === 403) {
    if (serverCode === 'ACCOUNT_INACTIVE' && !isAuthEndpoint(requestUrl)) {
      authService.logout();
    }
    return {
      code: serverCode || 'FORBIDDEN',
      message: serverMessage || 'Access denied: you do not have permission for this action.'
    };
  }

  // 6. Internal Server Error (500+)
  if (err.status >= 500) {
    return {
      code: serverCode || 'INTERNAL_SERVER_ERROR',
      message:
        serverMessage ||
        'Internal server error occurred on the backend. Please check the backend terminal logs.'
    };
  }

  // 7. Validation or other client error (400, 409, etc.)
  return {
    code: serverCode || `HTTP_${err.status}`,
    message: serverMessage || err.message || 'Request failed. Please try again.'
  };
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    catchError((err: unknown) => {
      if (!(err instanceof HttpErrorResponse)) {
        return throwError(() => err);
      }

      const classified = classifyHttpError(err, req.url, authService);
      const existingErrorBody =
        err.error && typeof err.error === 'object' ? err.error : {};

      const normalizedError = new HttpErrorResponse({
        error: {
          ...existingErrorBody,
          code: classified.code,
          message: classified.message
        },
        headers: err.headers,
        status: err.status,
        statusText: err.statusText,
        url: err.url || req.url
      });

      return throwError(() => normalizedError);
    })
  );
};
