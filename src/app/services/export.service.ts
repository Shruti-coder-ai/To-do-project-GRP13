
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ExportFilters {
  status?: string;
  from?: string;
  to?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  private readonly exportUrl = `${environment.apiUrl}/tasks/export`;

  constructor(private http: HttpClient) {}

  exportPdf(filters: ExportFilters = {}): Observable<Blob> {
    return this.http.get(`${this.exportUrl}/pdf`, {
      params: this.buildParams(filters),
      responseType: 'blob'
    });
  }

  exportExcel(filters: ExportFilters = {}): Observable<Blob> {
    return this.http.get(`${this.exportUrl}/excel`, {
      params: this.buildParams(filters),
      responseType: 'blob'
    });
  }

  downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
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
