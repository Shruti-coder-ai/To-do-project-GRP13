import { Injectable, inject } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as ExcelJSNamespace from 'exceljs';
import { Task } from '../models/task.model';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';
import { TaskService } from './task.service';

export type ExportFileFormat = 'pdf' | 'xlsx';
export type ExportStatusOption = 'All' | 'Pending' | 'Completed' | 'Overdue';
export type ExportQuickDatePreset = 'today' | 'last7Days' | 'last30Days' | 'thisMonth';
export type ExportDateField = 'dueDate' | 'createdAt';
export type ExportResolvedStatus = 'Pending' | 'Completed' | 'Overdue';

export interface ExportOptions {
  format: ExportFileFormat;
  statuses: ExportStatusOption[];
  startDate: string;
  endDate: string;
  dateField?: ExportDateField;
}

export interface DateRangeValidation {
  valid: boolean;
  error: string | null;
}

export interface ExportSummary {
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
  overdueTasks: number;
  completionPercentage: number;
}

export interface ExportTaskRow {
  index: number;
  id: string;
  title: string;
  description: string;
  date: string;
  rawDate: string;
  time: string;
  status: ExportResolvedStatus;
  dueDate: string;
  rawDueDate: string;
  priority: string;
}

export interface ExportUserInfo {
  userName: string;
  userEmail: string;
}

export interface ExportPreviewData {
  tasks: Task[];
  rows: ExportTaskRow[];
  summary: ExportSummary;
  userInfo: ExportUserInfo;
  dateRangeLabel: string;
  statusLabel: string;
  dateValidation: DateRangeValidation;
  isReadyToExport: boolean;
}

export interface ExportExecutionResult {
  filename: string;
  format: ExportFileFormat;
  exportedCount: number;
  summary: ExportSummary;
}

const MONTH_ABBR = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
];

function resolveExcelJsWorkbookCtor(): typeof ExcelJSNamespace.Workbook {
  const mod = ExcelJSNamespace as unknown as {
    Workbook?: typeof ExcelJSNamespace.Workbook;
    default?: { Workbook?: typeof ExcelJSNamespace.Workbook };
  };
  const ctor = mod?.Workbook ?? mod?.default?.Workbook;
  if (!ctor) {
    throw new Error('ExcelJS Workbook constructor is unavailable.');
  }
  return ctor;
}

@Injectable({
  providedIn: 'root'
})
export class TaskExportService {
  private taskService = inject(TaskService);
  private authService = inject(AuthService);

  /**
   * Resolves the currently logged-in user's name and email from the authentication system.
   */
  resolveCurrentUserInfo(explicitUser?: Partial<User> | null): ExportUserInfo {
    const activeUser =
      explicitUser !== undefined ? explicitUser : this.authService.currentUser();

    if (!activeUser) {
      return {
        userName: 'Unavailable (Not signed in)',
        userEmail: 'Not available'
      };
    }

    const profile = activeUser as Partial<User> & {
      username?: string;
      fullName?: string;
    };
    const rawEmail = typeof profile.email === 'string' ? profile.email.trim() : '';
    const rawName = String(
      profile.name ?? profile.fullName ?? profile.username ?? ''
    ).trim();

    const userName =
      rawName ||
      rawEmail ||
      (profile.id ? `User (${profile.id})` : '') ||
      'Authenticated User';

    return {
      userName,
      userEmail: rawEmail || 'Not available'
    };
  }

  /**
   * Formats a local Date instance as YYYY-MM-DD without UTC shifting.
   */
  formatLocalIsoDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Safely extracts a local calendar YYYY-MM-DD string from a task date or ISO timestamp.
   * Prevents off-by-one UTC timezone shifts for plain date strings and midnight timestamps.
   */
  extractIsoDate(rawValue?: string | null): string {
    if (!rawValue) {
      return '';
    }
    const trimmed = String(rawValue).trim();
    if (!trimmed) {
      return '';
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return trimmed;
    }

    const midnightIsoMatch = trimmed.match(
      /^(\d{4}-\d{2}-\d{2})T00:00:00(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$/i
    );
    if (midnightIsoMatch) {
      return midnightIsoMatch[1];
    }

    const plainPrefixMatch = trimmed.match(/^(\d{4}-\d{2}-\d{2})(?:[T\s].*)?$/);
    if (plainPrefixMatch && !/(Z|[+-]\d{2}:?\d{2})$/i.test(trimmed)) {
      return plainPrefixMatch[1];
    }

    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return this.formatLocalIsoDate(parsed);
  }

  /**
   * Formats a YYYY-MM-DD calendar string (or ISO timestamp) into DD MMM YYYY (e.g. 03 Dec 2026).
   */
  formatDisplayDate(rawValue?: string | null, fallback: string = '—'): string {
    const iso = this.extractIsoDate(rawValue);
    if (!iso) {
      return fallback;
    }
    const [year, monthStr, day] = iso.split('-');
    const monthIdx = Number(monthStr) - 1;
    const monthName = MONTH_ABBR[monthIdx] ?? monthStr;
    return `${day} ${monthName} ${year}`;
  }

  /**
   * Formats 24h HH:mm time strings into 12h clock display (e.g. 14:30 -> 02:30 PM).
   */
  formatDisplayTime(rawTime?: string | null): string {
    if (!rawTime) {
      return '—';
    }
    const trimmed = String(rawTime).trim();
    if (!trimmed) {
      return '—';
    }
    const match = trimmed.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
    if (!match) {
      return trimmed;
    }
    const hours = Number(match[1]);
    const minutes = match[2];
    if (Number.isNaN(hours) || hours < 0 || hours > 23) {
      return trimmed;
    }
    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 === 0 ? 12 : hours % 12;
    return `${String(hour12).padStart(2, '0')}:${minutes} ${period}`;
  }

  /**
   * Formats generation timestamp for report headers (e.g. 03 Dec 2026, 04:15 PM).
   */
  formatDateTimeLabel(date: Date = new Date()): string {
    const datePart = this.formatDisplayDate(this.formatLocalIsoDate(date));
    const hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 === 0 ? 12 : hours % 12;
    return `${datePart}, ${String(hour12).padStart(2, '0')}:${minutes} ${period}`;
  }

  /**
   * Generates a standardized download filename (e.g. Task_Report_03_Dec_2026.pdf).
   */
  buildExportFilename(format: ExportFileFormat, date: Date = new Date()): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = MONTH_ABBR[date.getMonth()];
    const year = date.getFullYear();
    return `Task_Report_${day}_${month}_${year}.${format}`;
  }

  /**
   * Computes inclusive YYYY-MM-DD boundaries for quick date filter presets in local time.
   */
  getQuickDateRange(
    preset: ExportQuickDatePreset,
    referenceDate: Date = new Date()
  ): { startDate: string; endDate: string } {
    const localToday = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate()
    );

    switch (preset) {
      case 'today': {
        const iso = this.formatLocalIsoDate(localToday);
        return { startDate: iso, endDate: iso };
      }
      case 'last7Days': {
        const start = new Date(localToday);
        start.setDate(start.getDate() - 6);
        return {
          startDate: this.formatLocalIsoDate(start),
          endDate: this.formatLocalIsoDate(localToday)
        };
      }
      case 'last30Days': {
        const start = new Date(localToday);
        start.setDate(start.getDate() - 29);
        return {
          startDate: this.formatLocalIsoDate(start),
          endDate: this.formatLocalIsoDate(localToday)
        };
      }
      case 'thisMonth': {
        const monthStart = new Date(localToday.getFullYear(), localToday.getMonth(), 1);
        const monthEnd = new Date(localToday.getFullYear(), localToday.getMonth() + 1, 0);
        return {
          startDate: this.formatLocalIsoDate(monthStart),
          endDate: this.formatLocalIsoDate(monthEnd)
        };
      }
    }
  }

  /**
   * Validates custom Start Date and End Date inputs.
   */
  validateDateRange(startDate?: string | null, endDate?: string | null): DateRangeValidation {
    const normalizedStart = this.extractIsoDate(startDate);
    const normalizedEnd = this.extractIsoDate(endDate);

    if (normalizedStart && normalizedEnd && normalizedStart > normalizedEnd) {
      return {
        valid: false,
        error: 'End date cannot be earlier than start date.'
      };
    }

    return { valid: true, error: null };
  }

  /**
   * Resolves a task's display/export status as Overdue, Pending, or Completed.
   */
  resolveTaskStatus(task: Task): ExportResolvedStatus {
    if (task.status === 'Completed') {
      return 'Completed';
    }
    if (this.taskService.isTaskOverdue(task)) {
      return 'Overdue';
    }
    return 'Pending';
  }

  /**
   * Checks whether a task satisfies the multi-select status filter.
   */
  matchesStatusSelection(task: Task, statuses: ExportStatusOption[]): boolean {
    if (!statuses || statuses.length === 0) {
      return false;
    }
    if (statuses.includes('All')) {
      return true;
    }

    const matchesCompleted = statuses.includes('Completed') && task.status === 'Completed';
    const matchesPending = statuses.includes('Pending') && task.status === 'Pending';
    const matchesOverdue = statuses.includes('Overdue') && this.taskService.isTaskOverdue(task);

    return matchesCompleted || matchesPending || matchesOverdue;
  }

  /**
   * Checks whether a task falls inclusively inside the selected date range.
   */
  matchesDateRange(
    task: Task,
    startDate?: string | null,
    endDate?: string | null,
    dateField: ExportDateField = 'dueDate'
  ): boolean {
    const start = this.extractIsoDate(startDate);
    const end = this.extractIsoDate(endDate);

    if (!start && !end) {
      return true;
    }

    const rawTaskDate = dateField === 'createdAt' ? task.createdAt : task.dueDate;
    const taskIso = this.extractIsoDate(rawTaskDate);

    if (!taskIso) {
      return false;
    }
    if (start && taskIso < start) {
      return false;
    }
    if (end && taskIso > end) {
      return false;
    }
    return true;
  }

  /**
   * Filters and deterministically sorts tasks for preview, PDF, and Excel exports.
   */
  filterTasksForExport(tasks: Task[], options: ExportOptions): Task[] {
    const validation = this.validateDateRange(options.startDate, options.endDate);
    if (!validation.valid) {
      return [];
    }

    const dateField = options.dateField ?? 'dueDate';
    const filtered = tasks.filter(
      (task) =>
        this.matchesStatusSelection(task, options.statuses) &&
        this.matchesDateRange(task, options.startDate, options.endDate, dateField)
    );

    return [...filtered].sort((a, b) => {
      const aIso =
        this.extractIsoDate(dateField === 'createdAt' ? a.createdAt : a.dueDate) || '9999-12-31';
      const bIso =
        this.extractIsoDate(dateField === 'createdAt' ? b.createdAt : b.dueDate) || '9999-12-31';
      if (aIso !== bIso) {
        return aIso.localeCompare(bIso);
      }
      const aTime = a.dueTime || '99:99';
      const bTime = b.dueTime || '99:99';
      if (aTime !== bTime) {
        return aTime.localeCompare(bTime);
      }
      return (a.title || '').localeCompare(b.title || '');
    });
  }

  /**
   * Computes summary statistics exclusively from the filtered task list.
   */
  buildExportSummary(tasks: Task[]): ExportSummary {
    const totalTasks = tasks.length;
    let completedTasks = 0;
    let pendingTasks = 0;
    let overdueTasks = 0;

    for (const task of tasks) {
      if (task.status === 'Completed') {
        completedTasks++;
      } else {
        pendingTasks++;
        if (this.taskService.isTaskOverdue(task)) {
          overdueTasks++;
        }
      }
    }

    const completionPercentage =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalTasks,
      pendingTasks,
      completedTasks,
      overdueTasks,
      completionPercentage
    };
  }

  /**
   * Maps filtered Task models into display-safe rows shared by Preview, PDF, and Excel.
   */
  mapTasksToExportRows(tasks: Task[], dateField: ExportDateField = 'dueDate'): ExportTaskRow[] {
    return tasks.map((task, idx) => {
      const rawDueIso = this.extractIsoDate(task.dueDate);
      const rawCreatedIso = this.extractIsoDate(task.createdAt);
      const rawPrimaryIso =
        dateField === 'createdAt' ? rawCreatedIso || rawDueIso : rawDueIso || rawCreatedIso;

      return {
        index: idx + 1,
        id: task.id,
        title: task.title?.trim() || 'Untitled Task',
        description: task.description?.trim() || 'No description provided',
        rawDate: rawPrimaryIso,
        date: this.formatDisplayDate(rawPrimaryIso, 'Not set'),
        time: this.formatDisplayTime(task.dueTime),
        status: this.resolveTaskStatus(task),
        rawDueDate: rawDueIso,
        dueDate: this.formatDisplayDate(rawDueIso, 'Not set'),
        priority: task.priority || 'Not set'
      };
    });
  }

  formatDateRangeLabel(
    startDate?: string | null,
    endDate?: string | null,
    dateField: ExportDateField = 'dueDate'
  ): string {
    const start = this.extractIsoDate(startDate);
    const end = this.extractIsoDate(endDate);
    const fieldLabel = dateField === 'createdAt' ? 'Created Date' : 'Due Date';

    if (start && end) {
      return `${this.formatDisplayDate(start)} - ${this.formatDisplayDate(end)} (${fieldLabel})`;
    }
    if (start) {
      return `From ${this.formatDisplayDate(start)} (${fieldLabel})`;
    }
    if (end) {
      return `Until ${this.formatDisplayDate(end)} (${fieldLabel})`;
    }
    return `All Dates (${fieldLabel})`;
  }

  formatStatusSelectionLabel(statuses: ExportStatusOption[]): string {
    if (!statuses || statuses.length === 0) {
      return 'None selected';
    }
    if (statuses.includes('All')) {
      return 'All Tasks';
    }
    return statuses.map((s) => `${s} Tasks`).join(', ');
  }

  /**
   * Produces complete preview payload dynamically derived from existing tasks & current options.
   */
  buildExportPreview(tasks: Task[], options: ExportOptions): ExportPreviewData {
    const dateValidation = this.validateDateRange(options.startDate, options.endDate);
    const dateField = options.dateField ?? 'dueDate';
    const filteredTasks = dateValidation.valid ? this.filterTasksForExport(tasks, options) : [];
    const rows = this.mapTasksToExportRows(filteredTasks, dateField);
    const summary = this.buildExportSummary(filteredTasks);
    const userInfo = this.resolveCurrentUserInfo();

    return {
      tasks: filteredTasks,
      rows,
      summary,
      userInfo,
      dateRangeLabel: this.formatDateRangeLabel(options.startDate, options.endDate, dateField),
      statusLabel: this.formatStatusSelectionLabel(options.statuses),
      dateValidation,
      isReadyToExport: dateValidation.valid && rows.length > 0
    };
  }

  /**
   * Builds a multi-page formatted jsPDF report for unit verification and real download.
   */
  buildPdfDocument(
    tasks: Task[],
    options: ExportOptions,
    appName: string = 'TaskFlow',
    generatedAt: Date = new Date()
  ): { doc: jsPDF; preview: ExportPreviewData; filename: string } {
    const preview = this.buildExportPreview(tasks, options);
    if (!preview.dateValidation.valid) {
      throw new Error(preview.dateValidation.error || 'Invalid date range selected.');
    }
    if (preview.rows.length === 0) {
      throw new Error('No tasks match the selected filters to export.');
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 12;
    const contentWidth = pageWidth - marginX * 2;
    const dateField = options.dateField ?? 'dueDate';

    // Top branded header banner
    doc.setFillColor(112, 84, 200);
    doc.roundedRect(marginX, 10, contentWidth, 19, 3, 3, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(appName, marginX + 5, 18.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text('TASK REPORT', marginX + 5, 24.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(
      `Generated On: ${this.formatDateTimeLabel(generatedAt)}`,
      pageWidth - marginX - 5,
      18.5,
      { align: 'right' }
    );
    doc.text(
      `Filtered Tasks: ${preview.summary.totalTasks}`,
      pageWidth - marginX - 5,
      24.8,
      { align: 'right' }
    );

    // User & Report Details box placed below application name and above Task Summary
    const startLabel = options.startDate
      ? this.formatDisplayDate(options.startDate)
      : 'All Dates (No Start)';
    const endLabel = options.endDate
      ? this.formatDisplayDate(options.endDate)
      : 'All Dates (No End)';
    const dateFieldLabel = dateField === 'createdAt' ? 'Created Date' : 'Due Date';
    const dateRangeSummary =
      options.startDate && options.endDate
        ? `${startLabel} – ${endLabel} (${dateFieldLabel})`
        : preview.dateRangeLabel;

    doc.setFillColor(245, 238, 255);
    doc.setDrawColor(221, 214, 254);
    doc.roundedRect(marginX, 32, contentWidth, 23, 2.5, 2.5, 'FD');

    const rightColX = marginX + contentWidth * 0.46;

    doc.setTextColor(51, 39, 71);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('Application:', marginX + 4, 38.5);
    doc.text('Generated By:', marginX + 4, 44.5);
    doc.text('Email:', marginX + 4, 50.5);

    doc.text('Generated On:', rightColX, 38.5);
    doc.text('Date Range:', rightColX, 44.5);
    doc.text('Task Status:', rightColX, 50.5);

    doc.setFont('helvetica', 'normal');
    doc.text(appName, marginX + 30, 38.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(112, 84, 200);
    doc.text(preview.userInfo.userName, marginX + 30, 44.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 39, 71);
    doc.text(preview.userInfo.userEmail, marginX + 30, 50.5);

    doc.text(this.formatDateTimeLabel(generatedAt), rightColX + 27, 38.5);
    doc.text(dateRangeSummary, rightColX + 27, 44.5);
    doc.text(preview.statusLabel, rightColX + 27, 50.5);

    // Summary metrics cards
    const cardGap = 4;
    const cardWidth = (contentWidth - cardGap * 4) / 5;
    const summaryCards = [
      {
        label: 'Total Tasks',
        value: String(preview.summary.totalTasks),
        bg: [237, 231, 255] as [number, number, number],
        text: [112, 84, 200] as [number, number, number]
      },
      {
        label: 'Pending Tasks',
        value: String(preview.summary.pendingTasks),
        bg: [254, 243, 199] as [number, number, number],
        text: [180, 83, 9] as [number, number, number]
      },
      {
        label: 'Completed Tasks',
        value: String(preview.summary.completedTasks),
        bg: [209, 250, 229] as [number, number, number],
        text: [4, 120, 87] as [number, number, number]
      },
      {
        label: 'Overdue Tasks',
        value: String(preview.summary.overdueTasks),
        bg: [255, 228, 230] as [number, number, number],
        text: [190, 18, 60] as [number, number, number]
      },
      {
        label: 'Completion Rate',
        value: `${preview.summary.completionPercentage}%`,
        bg: [252, 231, 243] as [number, number, number],
        text: [157, 23, 77] as [number, number, number]
      }
    ];

    summaryCards.forEach((card, index) => {
      const x = marginX + index * (cardWidth + cardGap);
      doc.setFillColor(...card.bg);
      doc.roundedRect(x, 58, cardWidth, 16, 2, 2, 'F');
      doc.setTextColor(107, 93, 130);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(card.label.toUpperCase(), x + 4, 63.5);
      doc.setTextColor(...card.text);
      doc.setFontSize(12);
      doc.text(card.value, x + 4, 70.5);
    });

    // Detailed Task Table with automatic pagination & repeating headers
    autoTable(doc, {
      startY: 78,
      tableWidth: contentWidth,
      margin: { top: 16, right: marginX, bottom: 16, left: marginX },
      showHead: 'everyPage',
      rowPageBreak: 'auto',
      head: [['No.', 'Task Name', 'Description', 'Date', 'Time', 'Due Date', 'Priority', 'Status']],
      body: preview.rows.map((row) => [
        row.index,
        row.title,
        row.description,
        row.date,
        row.time,
        row.dueDate,
        row.priority,
        row.status
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 8.5,
        cellPadding: 2.8,
        overflow: 'linebreak',
        valign: 'top',
        textColor: [51, 39, 71],
        lineColor: [233, 213, 255],
        lineWidth: 0.2
      },
      headStyles: {
        fillColor: [112, 84, 200],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8.5,
        halign: 'left'
      },
      alternateRowStyles: {
        fillColor: [249, 246, 255]
      },
      columnStyles: {
        0: { cellWidth: 11, halign: 'center' },
        1: { cellWidth: 44, fontStyle: 'bold' },
        2: { cellWidth: 'auto' },
        3: { cellWidth: 25 },
        4: { cellWidth: 21 },
        5: { cellWidth: 25 },
        6: { cellWidth: 21, halign: 'center' },
        7: { cellWidth: 25, halign: 'center', fontStyle: 'bold' }
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 7) {
          const val = String(data.cell.raw || '');
          if (val === 'Completed') {
            data.cell.styles.textColor = [4, 120, 87];
          } else if (val === 'Overdue') {
            data.cell.styles.textColor = [190, 18, 60];
          } else {
            data.cell.styles.textColor = [112, 84, 200];
          }
        }
        if (data.section === 'body' && data.column.index === 6) {
          const val = String(data.cell.raw || '');
          if (val === 'High') {
            data.cell.styles.textColor = [190, 18, 60];
          } else if (val === 'Medium') {
            data.cell.styles.textColor = [180, 83, 9];
          } else if (val === 'Low') {
            data.cell.styles.textColor = [4, 120, 87];
          }
        }
      }
    });

    // Render consistent footer and "Page X of Y" on every page
    const totalPages = doc.getNumberOfPages();
    for (let page = 1; page <= totalPages; page++) {
      doc.setPage(page);
      doc.setDrawColor(233, 213, 255);
      doc.line(marginX, pageHeight - 11, pageWidth - marginX, pageHeight - 11);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(107, 93, 130);
      doc.text(`${appName} • Task Report (${preview.dateRangeLabel})`, marginX, pageHeight - 6.5);
      doc.text(`Page ${page} of ${totalPages}`, pageWidth - marginX, pageHeight - 6.5, {
        align: 'right'
      });
    }

    return {
      doc,
      preview,
      filename: this.buildExportFilename('pdf', generatedAt)
    };
  }

  /**
   * Generates a real PDF Blob and triggers browser file download.
   */
  exportToPdf(
    tasks: Task[],
    options: ExportOptions,
    appName: string = 'TaskFlow',
    generatedAt: Date = new Date()
  ): ExportExecutionResult {
    const { doc, preview, filename } = this.buildPdfDocument(tasks, options, appName, generatedAt);
    const pdfBlob = doc.output('blob');
    this.downloadBlob(pdfBlob, filename);

    return {
      filename,
      format: 'pdf',
      exportedCount: preview.rows.length,
      summary: preview.summary
    };
  }

  /**
   * Builds a genuine ExcelJS workbook (.xlsx) buffer containing Summary, Filter Range, and Task Details.
   */
  async buildExcelWorkbook(
    tasks: Task[],
    options: ExportOptions,
    appName: string = 'TaskFlow',
    generatedAt: Date = new Date()
  ): Promise<{ buffer: ArrayBuffer; preview: ExportPreviewData; filename: string }> {
    const preview = this.buildExportPreview(tasks, options);
    if (!preview.dateValidation.valid) {
      throw new Error(preview.dateValidation.error || 'Invalid date range selected.');
    }
    if (preview.rows.length === 0) {
      throw new Error('No tasks match the selected filters to export.');
    }

    const WorkbookCtor = resolveExcelJsWorkbookCtor();
    const workbook = new WorkbookCtor();
    workbook.creator = appName;
    workbook.created = generatedAt;

    const sheet = workbook.addWorksheet('Task Report', {
      views: [{ showGridLines: true }]
    });

    sheet.columns = [
      { key: 'index', width: 8 },
      { key: 'title', width: 30 },
      { key: 'description', width: 52 },
      { key: 'date', width: 16 },
      { key: 'time', width: 14 },
      { key: 'status', width: 15 },
      { key: 'priority', width: 14 },
      { key: 'dueDate', width: 16 }
    ];

    // Title Banner
    const titleRow = sheet.addRow([`${appName} - Task Report`]);
    sheet.mergeCells('A1:H1');
    titleRow.height = 28;
    const titleCell = titleRow.getCell(1);
    titleCell.font = { name: 'Calibri', size: 15, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7054C8' } };
    titleCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

    // Report Metadata & Selected Date Range (including authenticated user identity)
    const dateFieldLabel = options.dateField === 'createdAt' ? 'Created Date' : 'Due Date';
    const metadataRows: Array<[string, string, string, string]> = [
      [
        'Application',
        appName,
        'Generated On',
        this.formatDateTimeLabel(generatedAt)
      ],
      [
        'Generated By',
        preview.userInfo.userName,
        'Email',
        preview.userInfo.userEmail
      ],
      [
        'Selected Start Date',
        options.startDate ? this.formatDisplayDate(options.startDate) : 'All Dates (No Start)',
        'Selected End Date',
        options.endDate ? this.formatDisplayDate(options.endDate) : 'All Dates (No End)'
      ],
      ['Date Range Filter', preview.dateRangeLabel, 'Selected Status', `${preview.statusLabel} (${dateFieldLabel})`]
    ];

    metadataRows.forEach(([k1, v1, k2, v2]) => {
      const row = sheet.addRow([k1, v1, '', k2, v2]);
      row.height = 20;
      row.getCell(1).font = { bold: true, color: { argb: 'FF332747' } };
      row.getCell(4).font = { bold: true, color: { argb: 'FF332747' } };
      row.eachCell((cell) => {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF5EEFF' } };
        cell.alignment = { vertical: 'middle' };
      });
    });

    sheet.addRow([]);

    // Summary Section
    const summaryHeading = sheet.addRow(['Task Summary']);
    const summaryHeadingIdx = summaryHeading.number;
    sheet.mergeCells(`A${summaryHeadingIdx}:H${summaryHeadingIdx}`);
    summaryHeading.height = 22;
    summaryHeading.getCell(1).font = { bold: true, size: 11, color: { argb: 'FF332747' } };
    summaryHeading.getCell(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFEDE7FF' }
    };
    summaryHeading.getCell(1).alignment = { vertical: 'middle', indent: 1 };

    const summaryHeaders = sheet.addRow([
      'Total Tasks',
      'Pending Tasks',
      'Completed Tasks',
      'Overdue Tasks',
      'Completion Percentage'
    ]);
    summaryHeaders.height = 20;
    for (let col = 1; col <= 5; col++) {
      const cell = summaryHeaders.getCell(col);
      cell.font = { bold: true, size: 10, color: { argb: 'FF6B5D82' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF9F6FF' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFD8B4FE' } },
        bottom: { style: 'thin', color: { argb: 'FFD8B4FE' } },
        left: { style: 'thin', color: { argb: 'FFD8B4FE' } },
        right: { style: 'thin', color: { argb: 'FFD8B4FE' } }
      };
    }

    const summaryValues = sheet.addRow([
      preview.summary.totalTasks,
      preview.summary.pendingTasks,
      preview.summary.completedTasks,
      preview.summary.overdueTasks,
      `${preview.summary.completionPercentage}%`
    ]);
    summaryValues.height = 22;
    for (let col = 1; col <= 5; col++) {
      const cell = summaryValues.getCell(col);
      cell.font = { bold: true, size: 11, color: { argb: 'FF332747' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = {
        bottom: { style: 'thin', color: { argb: 'FFD8B4FE' } },
        left: { style: 'thin', color: { argb: 'FFD8B4FE' } },
        right: { style: 'thin', color: { argb: 'FFD8B4FE' } }
      };
    }

    sheet.addRow([]);

    // Detailed Task Report Header Row
    const tableHeaderRow = sheet.addRow([
      'No.',
      'Task Name',
      'Description',
      'Date',
      'Time',
      'Status',
      'Priority',
      'Due Date'
    ]);
    tableHeaderRow.height = 24;
    tableHeaderRow.eachCell((cell) => {
      cell.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7054C8' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FF7054C8' } },
        bottom: { style: 'thin', color: { argb: 'FF7054C8' } }
      };
    });

    // Detailed Task Rows
    preview.rows.forEach((row, idx) => {
      const dataRow = sheet.addRow([
        row.index,
        row.title,
        row.description,
        row.date,
        row.time,
        row.status,
        row.priority,
        row.dueDate
      ]);

      const bgColor = idx % 2 === 1 ? 'FFF9F6FF' : 'FFFFFFFF';
      dataRow.eachCell((cell, colNumber) => {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } };
        cell.alignment = {
          vertical: 'top',
          horizontal:
            colNumber === 1 || colNumber === 6 || colNumber === 7 ? 'center' : 'left',
          wrapText: true
        };
        cell.font = {
          size: 10,
          bold: colNumber === 2 || colNumber === 6,
          color: { argb: 'FF332747' }
        };
        cell.border = {
          bottom: { style: 'thin', color: { argb: 'FFEDE9FE' } },
          left: { style: 'thin', color: { argb: 'FFF3E8FF' } },
          right: { style: 'thin', color: { argb: 'FFF3E8FF' } }
        };
      });

      const statusCell = dataRow.getCell(6);
      if (row.status === 'Completed') {
        statusCell.font = { bold: true, color: { argb: 'FF047857' } };
      } else if (row.status === 'Overdue') {
        statusCell.font = { bold: true, color: { argb: 'FFBE123C' } };
      } else {
        statusCell.font = { bold: true, color: { argb: 'FF7054C8' } };
      }
    });

    const rawBuffer = await workbook.xlsx.writeBuffer();
    const buffer =
      rawBuffer instanceof ArrayBuffer
        ? rawBuffer
        : (rawBuffer as Uint8Array).slice().buffer;

    return {
      buffer,
      preview,
      filename: this.buildExportFilename('xlsx', generatedAt)
    };
  }

  /**
   * Generates a real .xlsx Blob using ExcelJS and triggers browser file download.
   */
  async exportToExcel(
    tasks: Task[],
    options: ExportOptions,
    appName: string = 'TaskFlow',
    generatedAt: Date = new Date()
  ): Promise<ExportExecutionResult> {
    const { buffer, preview, filename } = await this.buildExcelWorkbook(
      tasks,
      options,
      appName,
      generatedAt
    );
    const excelBlob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    this.downloadBlob(excelBlob, filename);

    return {
      filename,
      format: 'xlsx',
      exportedCount: preview.rows.length,
      summary: preview.summary
    };
  }

  /**
   * Executes a real browser file download for any generated Blob.
   */
  downloadBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
