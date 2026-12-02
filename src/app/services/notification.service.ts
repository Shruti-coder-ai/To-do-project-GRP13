import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AppNotification {
  id: number;
  user_id: number;
  type: string;
  title: string;
  message: string;
  pending_count: number;
  overdue_count: number;
  is_read: boolean;
  sent_by_admin_id: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface NotificationsResponse {
  notifications: AppNotification[];
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private http = inject(HttpClient);

  /** Fetch all unread notifications for the logged-in user */
  getNotifications(): Observable<NotificationsResponse> {
    return this.http.get<NotificationsResponse>('/api/user/notifications');
  }

  /** Mark a single notification as read */
  markAsRead(id: number): Observable<{ success: boolean }> {
    return this.http.patch<{ success: boolean }>(`/api/user/notifications/${id}/read`, {});
  }

  /** Delete / dismiss a notification permanently */
  dismiss(id: number): Observable<void> {
    return this.http.delete<void>(`/api/user/notifications/${id}`);
  }
}
