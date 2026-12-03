import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Task } from '../../../models/task.model';
import { TaskService } from '../../../services/task.service';
import { TaskExportService } from '../../../services/task-export.service';
import { ExportTasksDrawerComponent } from './export-tasks-drawer.component';

describe('ExportTasksDrawerComponent', () => {
  let fixture: ComponentFixture<ExportTasksDrawerComponent>;
  let component: ExportTasksDrawerComponent;
  let taskService: TaskService;
  let exportService: TaskExportService;

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Draft Specification',
      description: 'Complete architecture section',
      priority: 'High',
      dueDate: '2026-12-03',
      dueTime: '10:00',
      status: 'Pending',
      userId: 'u1',
      createdAt: '2026-12-01T08:00:00.000Z'
    },
    {
      id: '2',
      title: 'Deploy Production Fix',
      description: 'Verify zero audit vulnerabilities',
      priority: 'Medium',
      dueDate: '2026-12-05',
      dueTime: '15:30',
      status: 'Completed',
      userId: 'u1',
      createdAt: '2026-12-02T09:00:00.000Z'
    },
    {
      id: '3',
      title: 'Missed Audit Deadline',
      description: 'Update compliance docs',
      priority: 'High',
      dueDate: '2026-11-25',
      dueTime: '09:00',
      status: 'Pending',
      userId: 'u1',
      createdAt: '2026-11-20T09:00:00.000Z'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExportTasksDrawerComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        MessageService,
        TaskService,
        TaskExportService
      ]
    }).compileComponents();

    taskService = TestBed.inject(TaskService);
    exportService = TestBed.inject(TaskExportService);
    vi.spyOn(taskService, 'isTaskOverdue').mockImplementation((t: Task) => t.id === '3');

    fixture = TestBed.createComponent(ExportTasksDrawerComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('isOpen', true);
    fixture.componentRef.setInput('tasks', mockTasks);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders drawer when open and updates matching count on status & date changes', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('#export-drawer-title')?.textContent).toContain('Export Tasks');
    expect(el.querySelector('[data-testid="matching-tasks-count"]')?.textContent?.trim()).toBe('3');

    // Switch to Completed Tasks only
    component.toggleStatus('Completed');
    fixture.detectChanges();
    expect(component.selectedStatuses()).toEqual(['Completed']);
    expect(el.querySelector('[data-testid="matching-tasks-count"]')?.textContent?.trim()).toBe('1');

    // Multi-select Completed + Overdue
    component.toggleStatus('Overdue');
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="matching-tasks-count"]')?.textContent?.trim()).toBe('2');

    // Narrow with date range -> only id '2' falls in 2026-12-01..2026-12-10
    component.onStartDateChange('2026-12-01');
    component.onEndDateChange('2026-12-10');
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="matching-tasks-count"]')?.textContent?.trim()).toBe('1');
  });

  it('shows date validation error and disables download when endDate < startDate', () => {
    component.onStartDateChange('2026-12-15');
    component.onEndDateChange('2026-12-01');
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    const errorBanner = el.querySelector('[data-testid="date-validation-error"]');
    const downloadBtn = el.querySelector('[data-testid="export-download-btn"]') as HTMLButtonElement;

    expect(errorBanner?.textContent).toContain('End date cannot be earlier than start date.');
    expect(downloadBtn.disabled).toBe(true);

    // Clearing restores valid state and full matching list
    component.clearDateRange();
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="date-validation-error"]')).toBeNull();
    expect(downloadBtn.disabled).toBe(false);
  });

  it('toggles preview panel and disables download with empty state when 0 tasks match', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('[data-testid="export-preview-panel"]')).toBeNull();

    const previewBtn = el.querySelector('[data-testid="export-preview-btn"]') as HTMLButtonElement;
    previewBtn.click();
    fixture.detectChanges();

    const previewPanel = el.querySelector('[data-testid="export-preview-panel"]');
    expect(previewPanel?.textContent).toContain('Draft Specification');

    // Filter to narrow future range with 0 matches -> empty state rendered, download disabled
    component.onStartDateChange('2026-12-28');
    component.onEndDateChange('2026-12-30');
    fixture.detectChanges();

    expect(el.querySelector('[data-testid="export-empty-state"]')).not.toBeNull();
    const downloadBtn = el.querySelector('[data-testid="export-download-btn"]') as HTMLButtonElement;
    expect(downloadBtn.disabled).toBe(true);
  });

  it('calls TaskExportService for PDF and Excel downloads according to selected format card', async () => {
    const pdfSpy = vi.spyOn(exportService, 'exportToPdf').mockReturnValue({
      filename: 'Task_Report_03_Dec_2026.pdf',
      format: 'pdf',
      exportedCount: 3,
      summary: {
        totalTasks: 3,
        pendingTasks: 2,
        completedTasks: 1,
        overdueTasks: 1,
        completionPercentage: 33
      }
    });
    const excelSpy = vi.spyOn(exportService, 'exportToExcel').mockResolvedValue({
      filename: 'Task_Report_03_Dec_2026.xlsx',
      format: 'xlsx',
      exportedCount: 3,
      summary: {
        totalTasks: 3,
        pendingTasks: 2,
        completedTasks: 1,
        overdueTasks: 1,
        completionPercentage: 33
      }
    });

    await component.onDownload();
    expect(pdfSpy).toHaveBeenCalledTimes(1);

    component.selectFormat('xlsx');
    fixture.detectChanges();
    await component.onDownload();
    expect(excelSpy).toHaveBeenCalledTimes(1);
  });
});
