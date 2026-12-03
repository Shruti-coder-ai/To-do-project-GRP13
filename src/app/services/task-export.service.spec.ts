import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import * as ExcelJSNamespace from 'exceljs';
import { Task } from '../models/task.model';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';
import { TaskService } from './task.service';
import { ExportOptions, TaskExportService } from './task-export.service';

function getWorkbookCtor(): typeof ExcelJSNamespace.Workbook {
  const mod = ExcelJSNamespace as unknown as {
    Workbook?: typeof ExcelJSNamespace.Workbook;
    default?: { Workbook?: typeof ExcelJSNamespace.Workbook };
  };
  return (mod?.Workbook ?? mod?.default?.Workbook)!;
}

describe('TaskExportService', () => {
  let service: TaskExportService;
  let taskService: TaskService;
  let authService: AuthService;

  const authenticatedUser: User = {
    id: 'u1',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@company.com',
    role: 'USER',
    status: 'ACTIVE',
    createdAt: '2026-11-01T08:00:00.000Z'
  };

  const sampleTasks: Task[] = [
    {
      id: 't1',
      title: 'Overdue Security Review',
      description: 'Review all pending firewall policies before release.',
      priority: 'High',
      dueDate: '2026-11-28',
      dueTime: '09:30',
      status: 'Pending',
      userId: 'u1',
      createdAt: '2026-11-20T08:00:00.000Z'
    },
    {
      id: 't2',
      title: 'Boundary Start Task',
      description: '',
      priority: 'Medium',
      dueDate: '2026-12-01',
      dueTime: '',
      status: 'Completed',
      userId: 'u1',
      createdAt: '2026-11-29T10:15:00.000Z'
    },
    {
      id: 't3',
      title: 'Boundary End Pending Task',
      description:
        'A very long task description intended to span multiple wrapped lines cleanly inside jsPDF autotable cells without truncation or overflowing page borders across A4 landscape layout.',
      priority: 'Low',
      dueDate: '2026-12-10',
      dueTime: '17:45',
      status: 'Pending',
      userId: 'u1',
      createdAt: '2026-12-02T11:30:00.000Z'
    },
    {
      id: 't4',
      title: 'Future Completed Task',
      description: 'Prepare Q1 roadmap slides.',
      priority: 'Medium',
      dueDate: '2026-12-20',
      status: 'Completed',
      userId: 'u1',
      createdAt: '2026-12-03T12:00:00.000Z'
    },
    {
      id: 't5',
      title: 'Undated Pending Task',
      description: 'Needs scheduling',
      priority: 'Low',
      dueDate: '',
      status: 'Pending',
      userId: 'u1',
      createdAt: '2026-12-01T09:00:00.000Z'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        AuthService,
        TaskService,
        TaskExportService
      ]
    });

    authService = TestBed.inject(AuthService);
    taskService = TestBed.inject(TaskService);
    service = TestBed.inject(TaskExportService);

    vi.spyOn(authService, 'currentUser').mockReturnValue(authenticatedUser);

    vi.spyOn(taskService, 'isTaskOverdue').mockImplementation((task: Task) => {
      return task.id === 't1';
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('extracts ISO calendar dates without timezone drift', () => {
    expect(service.extractIsoDate('2026-12-03')).toBe('2026-12-03');
    expect(service.extractIsoDate('2026-12-03T00:00:00.000Z')).toBe('2026-12-03');
    expect(service.extractIsoDate('')).toBe('');
    expect(service.extractIsoDate(null)).toBe('');
  });

  it('computes accurate quick date presets in local calendar time', () => {
    const ref = new Date(2026, 11, 10, 15, 30); // Dec 10, 2026
    expect(service.getQuickDateRange('today', ref)).toEqual({
      startDate: '2026-12-10',
      endDate: '2026-12-10'
    });
    expect(service.getQuickDateRange('last7Days', ref)).toEqual({
      startDate: '2026-12-04',
      endDate: '2026-12-10'
    });
    expect(service.getQuickDateRange('last30Days', ref)).toEqual({
      startDate: '2026-11-11',
      endDate: '2026-12-10'
    });
    expect(service.getQuickDateRange('thisMonth', ref)).toEqual({
      startDate: '2026-12-01',
      endDate: '2026-12-31'
    });
  });

  it('validates startDate <= endDate and handles single-sided ranges', () => {
    expect(service.validateDateRange('2026-12-05', '2026-12-01')).toEqual({
      valid: false,
      error: 'End date cannot be earlier than start date.'
    });
    expect(service.validateDateRange('2026-12-01', '2026-12-01').valid).toBe(true);
    expect(service.validateDateRange('2026-12-01', '').valid).toBe(true);
    expect(service.validateDateRange('', '2026-12-10').valid).toBe(true);
  });

  it('filters accurately by All, Pending, Completed, Overdue, and multi-select', () => {
    const baseOpts: ExportOptions = {
      format: 'pdf',
      statuses: ['All'],
      startDate: '',
      endDate: ''
    };

    expect(service.filterTasksForExport(sampleTasks, baseOpts).length).toBe(5);
    expect(
      service
        .filterTasksForExport(sampleTasks, { ...baseOpts, statuses: ['Pending'] })
        .map((t) => t.id)
        .sort()
    ).toEqual(['t1', 't3', 't5']);
    expect(
      service
        .filterTasksForExport(sampleTasks, { ...baseOpts, statuses: ['Completed'] })
        .map((t) => t.id)
        .sort()
    ).toEqual(['t2', 't4']);
    expect(
      service
        .filterTasksForExport(sampleTasks, { ...baseOpts, statuses: ['Overdue'] })
        .map((t) => t.id)
    ).toEqual(['t1']);
    expect(
      service
        .filterTasksForExport(sampleTasks, { ...baseOpts, statuses: ['Completed', 'Overdue'] })
        .map((t) => t.id)
        .sort()
    ).toEqual(['t1', 't2', 't4']);
  });

  it('applies inclusive custom date range filtering on dueDate and createdAt', () => {
    const ranged = service.filterTasksForExport(sampleTasks, {
      format: 'pdf',
      statuses: ['All'],
      startDate: '2026-12-01',
      endDate: '2026-12-10',
      dateField: 'dueDate'
    });
    expect(ranged.map((t) => t.id)).toEqual(['t2', 't3']);

    const startOnly = service.filterTasksForExport(sampleTasks, {
      format: 'pdf',
      statuses: ['All'],
      startDate: '2026-12-10',
      endDate: '',
      dateField: 'dueDate'
    });
    expect(startOnly.map((t) => t.id)).toEqual(['t3', 't4']);

    const createdRange = service.filterTasksForExport(sampleTasks, {
      format: 'pdf',
      statuses: ['All'],
      startDate: '2026-12-01',
      endDate: '2026-12-03',
      dateField: 'createdAt'
    });
    expect(createdRange.map((t) => t.id)).toEqual(['t5', 't3', 't4']);
  });

  it('handles missing fields gracefully and calculates exact summary counts', () => {
    const preview = service.buildExportPreview(sampleTasks, {
      format: 'pdf',
      statuses: ['All'],
      startDate: '',
      endDate: ''
    });

    expect(preview.summary).toEqual({
      totalTasks: 5,
      pendingTasks: 3,
      completedTasks: 2,
      overdueTasks: 1,
      completionPercentage: 40
    });

    const undatedRow = preview.rows.find((r) => r.id === 't5');
    expect(undatedRow).toBeDefined();
    expect(undatedRow?.dueDate).toBe('Not set');
    expect(undatedRow?.time).toBe('—');

    const emptyDescRow = preview.rows.find((r) => r.id === 't2');
    expect(emptyDescRow?.description).toBe('No description provided');
  });

  it('generates valid multi-page PDF documents and triggers Blob download', async () => {
    const manyTasks: Task[] = Array.from({ length: 32 }, (_, idx) => ({
      id: `bulk-${idx + 1}`,
      title: `Report Task ${idx + 1}`,
      description: `Detailed operational checklist item number ${idx + 1} with extended narrative to verify wrapping across PDF pages.`,
      priority: idx % 2 === 0 ? 'High' : 'Low',
      dueDate: '2026-12-03',
      dueTime: '14:15',
      status: idx % 3 === 0 ? 'Completed' : 'Pending',
      userId: 'u1',
      createdAt: '2026-12-01T10:00:00.000Z'
    }));

    const downloadSpy = vi.spyOn(service, 'downloadBlob').mockImplementation(() => {});
    const generatedAt = new Date(2026, 11, 3, 16, 20);

    const { doc, filename } = service.buildPdfDocument(
      manyTasks,
      { format: 'pdf', statuses: ['All'], startDate: '2026-12-01', endDate: '2026-12-10' },
      'TaskFlow',
      generatedAt
    );

    expect(filename).toBe('Task_Report_03_Dec_2026.pdf');
    expect(doc.getNumberOfPages()).toBeGreaterThan(1);

    const rawPage1 = doc.internal.pages[1] as unknown;
    const page1Content = Array.isArray(rawPage1) ? rawPage1.join('\n') : String(rawPage1 ?? '');
    expect(page1Content).toContain('Aarav Mehta');
    expect(page1Content).toContain('aarav.mehta@company.com');

    const pdfArrayBuffer = doc.output('arraybuffer');
    const header = new TextDecoder().decode(new Uint8Array(pdfArrayBuffer).slice(0, 5));
    expect(header).toBe('%PDF-');

    const result = service.exportToPdf(
      manyTasks,
      { format: 'pdf', statuses: ['All'], startDate: '2026-12-01', endDate: '2026-12-10' },
      'TaskFlow',
      generatedAt
    );

    expect(result.exportedCount).toBe(32);
    expect(downloadSpy).toHaveBeenCalledTimes(1);
    const [blobArg, nameArg] = downloadSpy.mock.calls[0];
    expect(nameArg).toBe('Task_Report_03_Dec_2026.pdf');
    expect(blobArg.type).toBe('application/pdf');
    expect(blobArg.size).toBeGreaterThan(1000);
  });

  it('generates genuine readable ExcelJS .xlsx workbook matching PDF filtered data', async () => {
    const downloadSpy = vi.spyOn(service, 'downloadBlob').mockImplementation(() => {});
    const options: ExportOptions = {
      format: 'xlsx',
      statuses: ['All'],
      startDate: '2026-12-01',
      endDate: '2026-12-10',
      dateField: 'dueDate'
    };
    const generatedAt = new Date(2026, 11, 3, 16, 20);

    const { buffer, filename, preview } = await service.buildExcelWorkbook(
      sampleTasks,
      options,
      'TaskFlow',
      generatedAt
    );

    expect(filename).toBe('Task_Report_03_Dec_2026.xlsx');
    expect(preview.rows.map((r) => r.id)).toEqual(['t2', 't3']);

    // Read generated workbook back via ExcelJS to guarantee genuine .xlsx structure & data fidelity
    const WorkbookCtor = getWorkbookCtor();
    const parsedWorkbook = new WorkbookCtor();
    await parsedWorkbook.xlsx.load(buffer);

    const sheet = parsedWorkbook.getWorksheet('Task Report');
    expect(sheet).toBeDefined();
    expect(sheet?.getCell('A1').value).toBe('TaskFlow - Task Report');
    expect(sheet?.getCell('B3').value).toBe('Aarav Mehta');
    expect(sheet?.getCell('E3').value).toBe('aarav.mehta@company.com');

    let headerRowIndex = -1;
    sheet?.eachRow((row, rowNumber) => {
      const vals = row.values as Array<unknown>;
      if (vals.includes('Task Name') && vals.includes('Description')) {
        headerRowIndex = rowNumber;
      }
    });
    expect(headerRowIndex).toBeGreaterThan(0);

    const headerValues = sheet?.getRow(headerRowIndex).values as Array<unknown>;
    expect(headerValues).toContain('Task Name');
    expect(headerValues).toContain('Description');
    expect(headerValues).toContain('Due Date');
    expect(headerValues).toContain('Priority');
    expect(headerValues).toContain('Status');

    expect(sheet?.getCell(`B${headerRowIndex + 1}`).value).toBe('Boundary Start Task');
    expect(sheet?.getCell(`B${headerRowIndex + 2}`).value).toBe('Boundary End Pending Task');

    const result = await service.exportToExcel(sampleTasks, options, 'TaskFlow', generatedAt);
    expect(result.exportedCount).toBe(2);
    expect(downloadSpy).toHaveBeenCalledTimes(1);
    const [blobArg, nameArg] = downloadSpy.mock.calls[0];
    expect(nameArg).toBe('Task_Report_03_Dec_2026.xlsx');
    expect(blobArg.type).toBe(
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
  });

  it('resolves authenticated user fallbacks cleanly without leaking demo credentials', () => {
    expect(service.resolveCurrentUserInfo()).toEqual({
      userName: 'Aarav Mehta',
      userEmail: 'aarav.mehta@company.com'
    });

    // Missing name falls back to email / user ID; missing email -> "Not available"
    expect(
      service.resolveCurrentUserInfo({ id: 'u77', name: '', email: 'only@email.org' })
    ).toEqual({
      userName: 'only@email.org',
      userEmail: 'only@email.org'
    });
    expect(service.resolveCurrentUserInfo({ id: 'u88', name: 'Priya Sharma', email: '' })).toEqual({
      userName: 'Priya Sharma',
      userEmail: 'Not available'
    });
    expect(service.resolveCurrentUserInfo({ id: 'u99', name: '', email: '' })).toEqual({
      userName: 'User (u99)',
      userEmail: 'Not available'
    });

    // Unauthenticated state falls back safely without exposing placeholder credentials
    vi.spyOn(authService, 'currentUser').mockReturnValue(null);
    const unauthPdf = service.buildPdfDocument(
      sampleTasks,
      { format: 'pdf', statuses: ['All'], startDate: '', endDate: '' },
      'TaskFlow'
    );
    const rawUnauthPage1 = unauthPdf.doc.internal.pages[1] as unknown;
    const page1Content = Array.isArray(rawUnauthPage1)
      ? rawUnauthPage1.join('\n')
      : String(rawUnauthPage1 ?? '');
    expect(page1Content).toContain('Unavailable \\(Not signed in\\)');
    expect(page1Content).toContain('Not available');
  });
});
