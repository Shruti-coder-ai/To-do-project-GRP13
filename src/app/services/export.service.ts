import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpParams,
  HttpResponse
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ExportFilters {
  status?: 'all' | 'pending' | 'completed' | 'overdue';
  from?: string;
  to?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExportService {
  private readonly exportUrl = `${environment.apiUrl}/tasks/export`;

  constructor(private http: HttpClient) {}

  exportPdf(filters: ExportFilters = {}): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.exportUrl}/pdf`, {
      params: this.buildParams(filters),
      responseType: 'blob',
      observe: 'response'
    });
  }

  exportExcel(filters: ExportFilters = {}): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.exportUrl}/excel`, {
      params: this.buildParams(filters),
      responseType: 'blob',
      observe: 'response'
    });
  }

  getFilename(response: HttpResponse<Blob>, extension: 'pdf' | 'xlsx'): string {
    const disposition = response.headers.get('Content-Disposition');
    const match = disposition?.match(/filename="?([^";]+)"?/i);

    return match?.[1] || `task-report.${extension}`;
  }

  downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Give the browser time to start the download before releasing the URL.
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  }

  private buildParams(filters: ExportFilters): HttpParams {
    let params = new HttpParams();

    if (filters.status) {
      params = params.set('status', filters.status);
    }

    if (filters.from) {
      params = params.set('from', filters.from);
    }

    if (filters.to) {
      params = params.set('to', filters.to);
    }

    return params;
  }
}
