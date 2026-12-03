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

@Component({
  selector: 'app-export-tasks-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './export-tasks-drawer.component.html',
  styleUrl: './export-tasks-drawer.component.css'
})
export class ExportTasksDrawerComponent {
  private taskExportService = inject(TaskExportService);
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
    if (currentPreview.rows.length === 0) {
      this.exportError.set('No matching tasks available to export.');
      return;
    }

    this.isExporting.set(true);
    this.exportError.set(null);
    this.lastDownloadedFile.set(null);

    try {
      const format = this.selectedFormat();
      const result =
        format === 'pdf'
          ? this.taskExportService.exportToPdf(
              this.tasks(),
              this.currentOptions(),
              this.appName()
            )
          : await this.taskExportService.exportToExcel(
              this.tasks(),
              this.currentOptions(),
              this.appName()
            );

      this.lastDownloadedFile.set(result.filename);
      this.messageService?.add({
        severity: 'success',
        summary: format === 'pdf' ? 'PDF Report Downloaded' : 'Excel Report Downloaded',
        detail: `${result.filename} (${result.exportedCount} task${result.exportedCount === 1 ? '' : 's'})`,
        life: 3500
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to generate export file.';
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
