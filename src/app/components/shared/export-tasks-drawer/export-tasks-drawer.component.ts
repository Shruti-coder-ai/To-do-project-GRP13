import {
  Component,
  HostListener,
  computed,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { Task } from '../../../models/task.model';
import {
  ExportDateField,
  ExportFileFormat,
  ExportOptions,
  ExportPreviewData,
  ExportQuickDatePreset,
  ExportStatusOption,
  TaskExportService
} from '../../../services/task-export.service';

import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  ExportFilters,
  ExportService
} from '../../../services/export.service';

@Component({
  selector: 'app-export-tasks-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './export-tasks-drawer.component.html',
  styleUrl: './export-tasks-drawer.component.css'
})
export class ExportTasksDrawerComponent {
  private taskExportService = inject(TaskExportService);
  private exportService = inject(ExportService);
  private messageService = inject(MessageService, { optional: true });

  isOpen = input<boolean>(false);
  tasks = input<Task[]>([]);
  appName = input<string>('TaskFlow');

  close = output<void>();

  selectedFormat = signal<ExportFileFormat>('pdf');
  selectedStatuses = signal<ExportStatusOption[]>(['All']);
  startDate = signal<string>('');
  endDate = signal<string>('');
  dateField = signal<ExportDateField>('dueDate');
  activePreset = signal<ExportQuickDatePreset | null>(null);

  isPreviewVisible = signal<boolean>(false);
  isAdvancedFiltersOpen = signal(false);
  isStatusDropdownOpen = signal(false);
  isPreviewExpanded = signal(false);

selectedStatusLabel = computed(() => {
  const statuses = this.selectedStatuses();

  if (
    statuses.includes('All') ||
    (
      statuses.includes('Pending') &&
      statuses.includes('Completed')
    )
  ) {
    return 'All Tasks';
  }

  if (statuses.length === 0) {
    return 'Select task status';
  }

  return statuses.join(', ');
});
  isExporting = signal<boolean>(false);
  exportError = signal<string | null>(null);
  lastDownloadedFile = signal<string | null>(null);

  readonly statusOptions: Array<{
    value: ExportStatusOption;
    label: string;
    description: string;
    badgeClass: string;
  }> = [
    {
      value: 'All',
      label: 'All Tasks',
      description: 'Include pending, completed & overdue',
      badgeClass: 'bg-purple-100 text-[#7054C8]'
    },
    {
      value: 'Pending',
      label: 'Pending Tasks',
      description: 'Tasks not yet marked completed',
      badgeClass: 'bg-amber-100 text-amber-800'
    },
    {
      value: 'Completed',
      label: 'Completed Tasks',
      description: 'Finished tasks only',
      badgeClass: 'bg-emerald-100 text-emerald-800'
    },
    {
      value: 'Overdue',
      label: 'Overdue Tasks',
      description: 'Pending tasks past due deadline',
      badgeClass: 'bg-rose-100 text-rose-700'
    }
  ];

  readonly quickPresets: Array<{ id: ExportQuickDatePreset; label: string }> = [
    { id: 'today', label: 'Today' },
    { id: 'last7Days', label: 'Last 7 Days' },
    { id: 'last30Days', label: 'Last 30 Days' },
    { id: 'thisMonth', label: 'This Month' }
  ];

  currentOptions = computed<ExportOptions>(() => ({
    format: this.selectedFormat(),
    statuses: this.selectedStatuses(),
    startDate: this.startDate(),
    endDate: this.endDate(),
    dateField: this.dateField()
  }));

  preview = computed<ExportPreviewData>(() =>
    this.taskExportService.buildExportPreview(this.tasks(), this.currentOptions())
  );

  hasDateFilter = computed<boolean>(() => Boolean(this.startDate() || this.endDate()));

  statusCounts = computed<Record<ExportStatusOption, number>>(() => {
    const validation = this.taskExportService.validateDateRange(
      this.startDate(),
      this.endDate()
    );
    if (!validation.valid) {
      return { All: 0, Pending: 0, Completed: 0, Overdue: 0 };
    }

    const baseTasks = this.tasks();
    const field = this.dateField();
    const start = this.startDate();
    const end = this.endDate();

    return {
      All: this.taskExportService.filterTasksForExport(baseTasks, {
        format: this.selectedFormat(),
        statuses: ['All'],
        startDate: start,
        endDate: end,
        dateField: field
      }).length,
      Pending: this.taskExportService.filterTasksForExport(baseTasks, {
        format: this.selectedFormat(),
        statuses: ['Pending'],
        startDate: start,
        endDate: end,
        dateField: field
      }).length,
      Completed: this.taskExportService.filterTasksForExport(baseTasks, {
        format: this.selectedFormat(),
        statuses: ['Completed'],
        startDate: start,
        endDate: end,
        dateField: field
      }).length,
      Overdue: this.taskExportService.filterTasksForExport(baseTasks, {
        format: this.selectedFormat(),
        statuses: ['Overdue'],
        startDate: start,
        endDate: end,
        dateField: field
      }).length
    };
  });

private getBackendStatusFilter(): ExportFilters['status'] {
  const statuses = this.selectedStatuses();

  if (statuses.includes('All')) {
    return 'all';
  }

  const hasPending = statuses.includes('Pending');
  const hasCompleted = statuses.includes('Completed');
  const hasOverdue = statuses.includes('Overdue');

  // Pending already includes overdue tasks.
  if (hasPending) {
    return hasCompleted ? 'all' : 'pending';
  }

  // The backend cannot represent Completed + Overdue with one status.
  if (hasCompleted && hasOverdue) {
    throw new Error(
      'The backend currently cannot export Completed and Overdue tasks together. Please select one status or All Tasks.'
    );
  }

  if (hasCompleted) return 'completed';
  if (hasOverdue) return 'overdue';

  throw new Error('Please select at least one task status.');
}

 @HostListener('document:keydown.escape')
onEscapeKey(): void {
  if (!this.isOpen() || this.isExporting()) {
    return;
  }

  if (this.isPreviewExpanded()) {
    this.isPreviewExpanded.set(false);
    return;
  }

  if (this.isStatusDropdownOpen()) {
    this.isStatusDropdownOpen.set(false);
    return;
  }

  this.onClose();
}

onClose(): void {
  this.exportError.set(null);
  this.isStatusDropdownOpen.set(false);
  this.isAdvancedFiltersOpen.set(false);
  this.isPreviewExpanded.set(false);
  this.isPreviewVisible.set(false);
  this.close.emit();
}

  selectFormat(format: ExportFileFormat): void {
    this.selectedFormat.set(format);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  isStatusSelected(status: ExportStatusOption): boolean {
    return this.selectedStatuses().includes(status);
  }

  toggleStatus(status: ExportStatusOption): void {
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);

    if (status === 'All') {
      if (this.selectedStatuses().includes('All')) {
        this.selectedStatuses.set([]);
      } else {
        this.selectedStatuses.set(['All']);
      }
      return;
    }

    const current = this.selectedStatuses().filter((s) => s !== 'All');
    if (current.includes(status)) {
      this.selectedStatuses.set(current.filter((s) => s !== status));
    } else {
      this.selectedStatuses.set([...current, status]);
    }
  }

  onStartDateChange(value: string): void {
    this.startDate.set(value || '');
    this.activePreset.set(null);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  onEndDateChange(value: string): void {
    this.endDate.set(value || '');
    this.activePreset.set(null);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  setDateField(field: ExportDateField): void {
    this.dateField.set(field);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  applyQuickPreset(preset: ExportQuickDatePreset): void {
    const range = this.taskExportService.getQuickDateRange(preset);
    this.startDate.set(range.startDate);
    this.endDate.set(range.endDate);
    this.activePreset.set(preset);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  clearDateRange(): void {
    this.startDate.set('');
    this.endDate.set('');
    this.activePreset.set(null);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);
  }

  toggleAdvancedFilters(): void {
  this.isAdvancedFiltersOpen.update(value => !value);
}

toggleStatusDropdown(): void {
  this.isStatusDropdownOpen.update(value => !value);
}

togglePreview(): void {
  this.isPreviewVisible.update(value => !value);

  if (!this.isPreviewVisible()) {
    this.isPreviewExpanded.set(false);
  }
}

toggleExpandedPreview(): void {
  this.isPreviewExpanded.update(value => !value);
}
  async onDownload(): Promise<void> {
    const currentPreview = this.preview();

    if (!currentPreview.dateValidation.valid) {
      this.exportError.set(currentPreview.dateValidation.error);
      return;
    }

    // The current backend filters dates using due_date only.
    if (this.hasDateFilter() && this.dateField() !== 'dueDate') {
      this.exportError.set(
        'Created Date filtering is not supported by the backend export API yet. Please select Due Date.'
      );
      return;
    }

    this.isExporting.set(true);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);

    try {
      const format = this.selectedFormat();
      const filters: ExportFilters = {
        status: this.getBackendStatusFilter(),
        from: this.startDate() || undefined,
        to: this.endDate() || undefined
      };

      const response = format === 'pdf'
        ? await firstValueFrom(this.exportService.exportPdf(filters))
        : await firstValueFrom(this.exportService.exportExcel(filters));

      if (!response.body || response.body.size === 0) {
        throw new Error('The server returned an empty export file.');
      }

      const extension = format === 'pdf' ? 'pdf' : 'xlsx';
      const filename = this.exportService.getFilename(response, extension);

      this.exportService.downloadFile(response.body, filename);
      this.lastDownloadedFile.set(filename);

      this.messageService?.add({
        severity: 'success',
        summary: format === 'pdf'
          ? 'PDF Report Downloaded'
          : 'Excel Report Downloaded',
        detail: `${filename} downloaded successfully.`,
        life: 3500
      });
    } catch (error) {
      let message = 'Failed to download the export file.';

      if (error instanceof HttpErrorResponse) {
        if (error.error instanceof Blob) {
          try {
            const errorText = await error.error.text();
            const errorData = JSON.parse(errorText);
            message = errorData.message || message;
          } catch {
            message = error.message || message;
          }
        } else if (error.error?.message) {
          message = error.error.message;
        } else {
          message = error.message || message;
        }
      } else if (error instanceof Error) {
        message = error.message;
      }

      this.exportError.set(message);

      this.messageService?.add({
        severity: 'error',
        summary: 'Export Failed',
        detail: message,
        life: 4000
      });
    } finally {
      this.isExporting.set(false);
    }
  }
}
