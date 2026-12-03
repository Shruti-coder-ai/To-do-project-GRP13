import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
<<<<<<< HEAD
=======
import { Router, RouterLink } from '@angular/router';
>>>>>>> c8bc709fb806a81ca390f05a38814b1c60ac54cc
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { Dialog } from 'primeng/dialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { ExportTasksDrawerComponent } from '../../shared/export-tasks-drawer/export-tasks-drawer.component';
import { AuthService } from '../../../services/auth.service';
import { TaskService } from '../../../services/task.service';
import { TaskShieldService } from '../../../services/taskshield.service';
import { Task, TaskPriority, TaskFilter } from '../../../models/task.model';
import { TaskShieldProvider } from '../../../models/taskshield.model';
import { NotificationService, AppNotification } from '../../../services/notification.service';

import {
  AiService,
  AIService,
  AIProvider,
  TaskClarification
} from '../../../services/ai.service';
/**
 * Custom validator for task title:
 * - Trims the title before validation
 * - Rejects empty or whitespace-only inputs with { required: true } and { whitespace: true }
 * - Rejects titles shorter than min length with { minlength: { requiredLength: min, actualLength: trimmed.length } }
 * - Rejects titles longer than max length with { maxlength: { requiredLength: max, actualLength: trimmed.length } }
 */
export function taskTitleValidator(min: number = 3, max: number = 100): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined) {
      return { required: true };
    }
    const str = typeof value === 'string' ? value : String(value);
    const trimmed = str.trim();

    if (trimmed.length === 0) {
      return str.length > 0 ? { required: true, whitespace: true } : { required: true };
    }
    if (trimmed.length < min) {
      return { minlength: { requiredLength: min, actualLength: trimmed.length } };
    }
    if (trimmed.length > max) {
      return { maxlength: { requiredLength: max, actualLength: trimmed.length } };
    }
    return null;
  };
}

/**
 * UserDashboardComponent
 *
 * For Beginners:
 * - Manages personal tasks for normal logged-in users.
 * - Reactive Forms (`taskForm`) handles both "Add Task" and "Edit Task" via a modal dialog.
 * - Angular Signals provide instant UI updates when tasks are added, modified, or marked complete.
 */
@Component({
  selector: 'app-user-dashboard',
  standalone: true,
    imports: [
    CommonModule,
    ReactiveFormsModule,
    Dialog,
    NavbarComponent,
    SidebarComponent,
<<<<<<< HEAD
    ExportTasksDrawerComponent
=======
    RouterLink
>>>>>>> c8bc709fb806a81ca390f05a38814b1c60ac54cc
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {
  public authService = inject(AuthService);
  public taskService = inject(TaskService);
public taskShieldService = inject(TaskShieldService);
  private fb = inject(FormBuilder);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  private aiService = inject(AIService);
  private smartAddService = inject(AiService);
  private notificationService = inject(NotificationService);
  // Mobile sidebar drawer state
  isSidebarOpen = signal<boolean>(false);
  isExportDrawerOpen = signal<boolean>(false);

  // In-app notifications from Admin (persistent, from PostgreSQL)
  adminNotifications = signal<AppNotification[]>([]);

  // Automatic task summary banner dismissed for current session
  isAutoReminderDismissed = signal<boolean>(false);

  // Send Email Reminder Status State ('idle' | 'loading' | 'success' | 'error')
  emailReminderStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  emailReminderErrorMessage = signal<string>('');

  // Convenience: first unread notification (shown as banner)
  get adminReminder(): AppNotification | null {
    return this.adminNotifications()[0] ?? null;
  }

  // Dialog state
  isDialogVisible = signal<boolean>(false);
  isEditing = signal<boolean>(false);
  editingTaskId = signal<string | null>(null);
  isSubmitting = signal<boolean>(false);

  // AI Task Clarity Assistant state
  isAIVisible = signal<boolean>(false);
  isAILoading = signal<boolean>(false);
  isAIApplying = signal<boolean>(false);
  aiProvider = signal<AIProvider>('gemini');
  aiResult = signal<TaskClarification | null>(null);
  aiError = signal<string | null>(null);
  aiTaskId = signal<string | null>(null);

  // Smart Add AI state
  smartText = signal<string>('');
  isFilling = signal<boolean>(false);
  smartError = signal<string>('');

  // Priority options for dropdown
  readonly priorities: TaskPriority[] = ['Low', 'Medium', 'High'];

  // Reactive Task Form definition
  taskForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, taskTitleValidator(3, 100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    priority: ['Medium' as TaskPriority, [Validators.required]],
    dueDate: [new Date().toISOString().split('T')[0], [Validators.required]],
    dueTime: ['']
  });

  get f() {
    return this.taskForm.controls;
  }

  ngOnInit(): void {
    // Load personal tasks on component initialization
    this.taskShieldService.clearResult();
    this.taskService.getTasks().subscribe({
      error: (err: any) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Connection Error',
          detail: err?.error?.message || err?.message || 'Unable to load tasks from the backend server.',
          life: 5000
        });
      }
    });
    // Load unread admin notifications
    this.loadAdminNotifications();
  }

  private loadAdminNotifications(): void {
    this.notificationService.getNotifications().subscribe({
      next: (res) => this.adminNotifications.set(res.notifications ?? []),
      error: () => this.adminNotifications.set([])
    });
  }

  dismissReminder(notificationId?: number): void {
    const id = notificationId ?? this.adminReminder?.id;
    if (!id) return;
    this.notificationService.markAsRead(id).subscribe({
      next: () => {
        this.adminNotifications.update(list => list.filter(n => n.id !== id));
      }
    });
  }

  /**
   * Dispatches a real task reminder email to the authenticated user's registered inbox
   */
  sendEmailReminder(): void {
    if (this.emailReminderStatus() === 'loading') return;

    this.emailReminderStatus.set('loading');
    this.emailReminderErrorMessage.set('');

    this.taskService.sendEmailReminder().subscribe({
      next: (res) => {
        this.emailReminderStatus.set('success');
        this.messageService.add({
          severity: 'success',
          summary: 'Email Reminder Sent',
          detail: res.message || 'Task reminder email successfully dispatched to your inbox!',
          life: 5000
        });
      },
      error: (err) => {
        this.emailReminderStatus.set('error');
        const errorMsg =
          err?.error?.message ||
          err?.message ||
          'Failed to send email reminder. Please verify SMTP configuration.';
        this.emailReminderErrorMessage.set(errorMsg);
        this.messageService.add({
          severity: 'error',
          summary: 'Email Delivery Failed',
          detail: errorMsg,
          life: 7000
        });
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((val) => !val);
  }

  openExportDrawer(): void {
    this.isExportDrawerOpen.set(true);
  }

  closeExportDrawer(): void {
    this.isExportDrawerOpen.set(false);
  }

  setFilter(filter: TaskFilter): void {
    this.taskService.activeFilter.set(filter);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.taskService.searchQuery.set(input.value);
  }

  selectTaskShieldProvider(provider: TaskShieldProvider): void {
    this.taskShieldService.setProvider(provider);
  }

  onAnalyzeWithTaskShield(): void {
    this.taskShieldService.analyzeTasks().subscribe({
      next: (result) => {
        const count = result.conflicts.length;
        this.messageService.add({
          severity: count > 0 ? 'warn' : 'success',
          summary: `TaskShield (${result.providerLabel})`,
          detail:
            count > 0
              ? `Detected ${count} potential conflict(s) in ${this.formatResponseSeconds(result.responseTimeMs)}s.`
              : `No schedule conflicts detected (${this.formatResponseSeconds(result.responseTimeMs)}s).`,
          life: 3500
        });
      },
      error: () => {
        // Error banner is displayed inline inside the TaskShield card via taskShieldService.errorMessage()
      }
    });
  }

  formatResponseSeconds(ms: number): string {
    return (ms / 1000).toFixed(2);
  }

  openAddTaskDialog(): void {
    this.isEditing.set(false);
    this.editingTaskId.set(null);
    this.smartText.set('');
    this.smartError.set('');
    this.taskForm.reset({
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: new Date().toISOString().split('T')[0],
      dueTime: ''
    });
    this.isDialogVisible.set(true);
  }

  openEditTaskDialog(task: Task): void {
    this.isEditing.set(true);
    this.editingTaskId.set(task.id);
    this.taskForm.patchValue({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      dueTime: task.dueTime || ''
    });
    this.isDialogVisible.set(true);
  }

  openAIClarity(task: Task): void {
    this.aiTaskId.set(task.id);
    this.aiResult.set(null);
    this.aiError.set(null);
    this.isAIVisible.set(true);
    this.requestAIClarification(task);
  }

  requestAIClarification(task: Task): void {
    this.isAILoading.set(true);
    this.aiError.set(null);
    this.aiResult.set(null);

    this.aiService.clarifyTask(
      task.title,
      task.description || '',
      this.aiProvider()
    ).subscribe({
      next: (response) => {
        this.aiResult.set(response.result);
        this.isAILoading.set(false);
      },
      error: (err) => {
        this.aiError.set(
          err.error?.message || 'Unable to generate suggestions. Please try again.'
        );
        this.isAILoading.set(false);
      }
    });
  }

  changeAIProvider(provider: AIProvider): void {
    this.aiProvider.set(provider);

    const taskId = this.aiTaskId();
    const task = this.taskService.userTasks().find(t => t.id === taskId);

    if (task) {
      this.requestAIClarification(task);
    }
  }

  applyAISuggestions(): void {
    const taskId = this.aiTaskId();
    const result = this.aiResult();

    if (!taskId || !result || this.isAIApplying()) {
      return;
    }

    this.isAIApplying.set(true);

    this.taskService.updateTask(taskId, {
      description: result.clearerDescription
    }).subscribe({
      next: () => {
        this.isAIApplying.set(false);

        this.messageService.add({
          severity: 'success',
          summary: 'Suggestions Applied',
          detail: 'The improved task description has been saved.',
          life: 3000
        });

        this.isAIVisible.set(false);
      },
      error: (err: Error) => {
        this.isAIApplying.set(false);

        this.messageService.add({
          severity: 'error',
          summary: 'Update Failed',
          detail: err.message,
          life: 4000
        });
      }
    });
  }

  closeDialog(): void {
    this.isDialogVisible.set(false);
    this.taskForm.reset();
  }

  // Sends the Smart add text to the backend and fills the form
  onSmartFill(): void {
    const text = this.smartText().trim();
    if (!text || this.isFilling()) return;

    this.isFilling.set(true);
    this.smartError.set('');

    this.smartAddService.parseTask(text, this.aiProvider()).subscribe({
      next: (res: any) => {
        const patch: Record<string, string> = {};
        if (res.title) patch['title'] = String(res.title).slice(0, 100);
        if (res.description) patch['description'] = res.description;

        // Backend may send dueDate, or "due" as YYYY-MM-DD or YYYY-MM-DDTHH:mm
        const due: string = res.dueDate || res.due || '';
        const m = due.match(/^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/);
        if (m) {
          patch['dueDate'] = m[1];
          if (m[2]) patch['dueTime'] = m[2];
        }
        if (res.dueTime) patch['dueTime'] = res.dueTime;

        const p = res.priority
          ? String(res.priority).charAt(0).toUpperCase() + String(res.priority).slice(1).toLowerCase()
          : '';
        if (['Low', 'Medium', 'High'].includes(p)) patch['priority'] = p;

        this.taskForm.patchValue(patch);
        this.isFilling.set(false);
      },
      error: (err: any) => {
        this.smartError.set(
          err?.error?.error || 'Could not fill the form. Check that the backend is running and try again.'
        );
        this.isFilling.set(false);
      }
    });
  }

  onSaveTask(): void {
    // Trim the task title before validation
    const titleControl = this.taskForm.get('title');
    if (titleControl && typeof titleControl.value === 'string') {
      const raw = titleControl.value;
      const trimmed = raw.trim();
      titleControl.setValue(trimmed);
      if (raw.length > 0 && trimmed.length === 0) {
        titleControl.setErrors({ required: true, whitespace: true });
      }
    }

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formValues = {
      ...this.taskForm.value,
      title: this.taskForm.value.title?.trim()
    };

    if (this.isEditing() && this.editingTaskId()) {
      // Update existing task
      this.taskService.updateTask(this.editingTaskId()!, formValues).subscribe({
        next: (updated) => {
          this.isSubmitting.set(false);
          this.closeDialog();
          this.messageService.add({
            severity: 'success',
            summary: 'Task Updated',
            detail: `"${updated.title}" has been updated.`,
            life: 3000
          });
        },
        error: (err: Error) => {
          this.isSubmitting.set(false);
          this.messageService.add({
            severity: 'error',
            summary: 'Update Failed',
            detail: err.message,
            life: 4000
          });
        }
      });
    } else {
      // Create new task
      this.taskService.addTask(formValues).subscribe({
        next: (created) => {
          this.isSubmitting.set(false);
          this.closeDialog();
          this.messageService.add({
            severity: 'success',
            summary: 'Task Created',
            detail: `"${created.title}" added to your tasks!`,
            life: 3000
          });
        },
        error: (err: Error) => {
          this.isSubmitting.set(false);
          this.messageService.add({
            severity: 'error',
            summary: 'Creation Failed',
            detail: err.message,
            life: 4000
          });
        }
      });
    }
  }

  onToggleStatus(task: Task, event: Event): void {
    event.stopPropagation();
    this.taskService.toggleTaskStatus(task).subscribe({
      next: (updated) => {
        const isDone = updated.status === 'Completed';
        this.messageService.add({
          severity: isDone ? 'success' : 'info',
          summary: isDone ? 'Task Completed! 🎉' : 'Task Reopened',
          detail: `"${updated.title}" marked as ${updated.status}.`,
          life: 2500
        });
      }
    });
  }

  onDeleteTask(task: Task, event: Event): void {
    event.stopPropagation();
    this.confirmationService.confirm({
      message: `Are you sure you want to delete the task "${task.title}"? This action cannot be undone.`,
      header: 'Delete Task Confirmation',
      icon: 'pi pi-exclamation-triangle text-rose-500',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.taskService.deleteTask(task.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Task Deleted',
              detail: `"${task.title}" was removed.`,
              life: 3000
            });
          }
        });
      }
    });
  }
}