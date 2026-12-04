import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';
import db from '../db.js';
import { authenticate } from '../plugins/auth.js';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const STATUS_LABELS = {
  all: 'All tasks',
  pending: 'Pending tasks',
  completed: 'Completed tasks',
  overdue: 'Overdue tasks'
};

function dateOnly(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function localToday(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidDate(value) {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function isTaskOverdue(task, today = localToday()) {
  return task.status !== 'Completed' && Boolean(task.due_date) && dateOnly(task.due_date) < today;
}

function priorityRank(priority) {
  return ({ High: 0, Medium: 1, Low: 2 })[priority] ?? 3;
}

export function sortReportTasks(tasks, today = localToday()) {
  return [...tasks].sort((a, b) => {
    const aGroup = isTaskOverdue(a, today) ? 0 : a.status === 'Completed' ? 2 : 1;
    const bGroup = isTaskOverdue(b, today) ? 0 : b.status === 'Completed' ? 2 : 1;
    if (aGroup !== bGroup) return aGroup - bGroup;

    const aDue = dateOnly(a.due_date);
    const bDue = dateOnly(b.due_date);
    if (aDue !== bDue) {
      if (!aDue) return 1;
      if (!bDue) return -1;
      return aGroup === 2 ? bDue.localeCompare(aDue) : aDue.localeCompare(bDue);
    }

    const byPriority = priorityRank(a.priority) - priorityRank(b.priority);
    return byPriority || String(a.title || '').localeCompare(String(b.title || ''));
  });
}

function matchesFilters(task, filters, today) {
  if (filters.status === 'completed' && task.status !== 'Completed') return false;
  if (filters.status === 'pending' && task.status === 'Completed') return false;
  if (filters.status === 'overdue' && !isTaskOverdue(task, today)) return false;

  const dueDate = dateOnly(task.due_date);
  if (filters.from && (!dueDate || dueDate < filters.from)) return false;
  if (filters.to && (!dueDate || dueDate > filters.to)) return false;
  return true;
}

function formatDisplayDate(value) {
  const date = dateOnly(value);
  if (!date) return '-';
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function describeDateRange(from, to) {
  if (from && to) return `${formatDisplayDate(from)} - ${formatDisplayDate(to)}`;
  if (from) return `From ${formatDisplayDate(from)}`;
  if (to) return `Through ${formatDisplayDate(to)}`;
  return 'All dates';
}

export function buildReportData({ tasks, userName, filters, today = localToday(), now = new Date() }) {
  const filteredTasks = sortReportTasks(
    tasks.filter((task) => matchesFilters(task, filters, today)),
    today
  );
  const rows = filteredTasks.map((task, index) => ({
    number: index + 1,
    title: task.title,
    status: isTaskOverdue(task, today) ? 'Overdue' : task.status,
    priority: task.priority,
    dueDate: dateOnly(task.due_date)
  }));
  const pending = rows.filter((task) => task.status !== 'Completed').length;
  const completed = rows.length - pending;
  const overdue = rows.filter((task) => task.status === 'Overdue').length;
  const exportedDate = localToday(now);

  return {
    userName,
    exportedDate,
    exportedDateLabel: formatDisplayDate(exportedDate),
    statusLabel: STATUS_LABELS[filters.status] || STATUS_LABELS.all,
    dateRange: describeDateRange(filters.from, filters.to),
    summary: { total: rows.length, pending, completed, overdue },
    tasks: rows
  };
}

export function parseReportFilters(query) {
  const status = query.status || 'all';
  const from = query.from || '';
  const to = query.to || '';
  if (!Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) {
    return { error: 'Status must be all, pending, completed, or overdue.' };
  }
  if ((from && !isValidDate(from)) || (to && !isValidDate(to))) {
    return { error: 'Date filters must use YYYY-MM-DD format.' };
  }
  if (from && to && from > to) {
    return { error: 'The start date must be on or before the end date.' };
  }
  return { filters: { status, from, to } };
}

export async function loadReportData(userId, filters) {
  const user = await db('users')
    .select('name')
    .where({ id: userId })
    .first();

  if (!user) return null;

  const today = localToday();

  const query = db('tasks')
    .select('title', 'status', 'priority', 'due_date')
    .where({ user_id: userId });

  // Apply status filtering directly in PostgreSQL.
  if (filters.status === 'completed') {
    query.where('status', 'Completed');
  } else if (filters.status === 'pending') {
    query.whereNot('status', 'Completed');
  } else if (filters.status === 'overdue') {
    query
      .whereNot('status', 'Completed')
      .whereNotNull('due_date')
      .where('due_date', '<', today);
  }

  // Apply date-range filtering in PostgreSQL.
  if (filters.from) {
    query.whereNotNull('due_date').where('due_date', '>=', filters.from);
  }

  if (filters.to) {
    query.whereNotNull('due_date').where('due_date', '<=', filters.to);
  }

  const tasks = await query;

  return buildReportData({ tasks, userName: user.name, filters, today });
}

function setSheetFont(cell, options = {}) {
  cell.font = { name: 'Aptos', size: 10, color: { argb: 'FF303044' }, ...options };
}

function styleOverviewCell(cell, fill, color) {
  cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${fill}` } };
  cell.alignment = { vertical: 'middle', horizontal: 'center' };
  setSheetFont(cell, { color: { argb: `FF${color}` }, bold: true });
}

function taskStatusColors(status) {
  if (status === 'Completed') return { fill: 'EAF6F0', color: '25885E' };
  if (status === 'Overdue') return { fill: 'FCEBED', color: 'BD4051' };
  return { fill: 'FCF5E8', color: '9C6814' };
}

function priorityColors(priority) {
  if (priority === 'High') return { fill: 'FCEBED', color: 'BD4051' };
  if (priority === 'Low') return { fill: 'EAF6F0', color: '25885E' };
  return { fill: 'FCF5E8', color: '9C6814' };
}

export async function buildExcel(report) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'TaskFlow';
  workbook.title = 'Personal Task Report';
  workbook.subject = 'Task summary and details';
  const sheet = workbook.addWorksheet('Task Report');
  sheet.columns = [
    { key: 'number', width: 7 },
    { key: 'title', width: 42 },
    { key: 'status', width: 18 },
    { key: 'priority', width: 15 },
    { key: 'dueDate', width: 20 }
  ];

  sheet.mergeCells('A1:E1');
  sheet.getCell('A1').value = 'TaskFlow | Personal Task Report';
  sheet.getRow(1).height = 32;
  setSheetFont(sheet.getCell('A1'), { size: 20, bold: true, color: { argb: 'FF6741B0' } });
  sheet.getCell('A1').alignment = { vertical: 'middle' };

  sheet.mergeCells('A2:E2');
  sheet.getCell('A2').value = 'A comprehensive record of your tasks and their completion progress.';
  setSheetFont(sheet.getCell('A2'), { size: 12, color: { argb: 'FF777487' } });
  sheet.getRow(2).height = 21;
  sheet.getRow(3).height = 8;

  sheet.mergeCells('A4:E4');
  sheet.getCell('A4').value = `Prepared for: ${report.userName}`;
  setSheetFont(sheet.getCell('A4'), { bold: true });
  sheet.mergeCells('A5:E5');
  sheet.getCell('A5').value = `Generated: ${report.exportedDateLabel}    |    Status: ${report.statusLabel}    |    Due dates: ${report.dateRange}`;
  setSheetFont(sheet.getCell('A5'), { size: 10, color: { argb: 'FF777487' } });
  sheet.getRow(6).height = 8;

  sheet.mergeCells('A7:E7');
  sheet.getCell('A7').value = 'Task Overview';
  setSheetFont(sheet.getCell('A7'), { size: 14, bold: true, color: { argb: 'FF302448' } });
  sheet.getRow(7).height = 25;

  const cards = [
    { start: 'A', end: 'B', label: 'Total tasks', count: report.summary.total, color: '6741B0' },
    { start: 'C', end: 'C', label: 'Pending', count: report.summary.pending, color: '9C6814' },
    { start: 'D', end: 'D', label: 'Completed', count: report.summary.completed, color: '25885E' },
    { start: 'E', end: 'E', label: 'Overdue', count: report.summary.overdue, color: 'BD4051' }
  ];
  for (const card of cards) {
    if (card.start !== card.end) {
      sheet.mergeCells(`${card.start}8:${card.end}8`);
      sheet.mergeCells(`${card.start}9:${card.end}9`);
    }
    const labelCell = sheet.getCell(`${card.start}8`);
    const countCell = sheet.getCell(`${card.start}9`);
    labelCell.value = card.label;
    countCell.value = card.count;
    styleOverviewCell(labelCell, 'F3EFF8', '594B6F');
    styleOverviewCell(countCell, 'F3EFF8', card.color);
    countCell.font = { ...countCell.font, size: 16 };
  }
  sheet.getRow(8).height = 22;
  sheet.getRow(9).height = 29;
  sheet.mergeCells('A10:E10');
  sheet.getCell('A10').value = 'Overdue tasks are included in the pending count.';
  setSheetFont(sheet.getCell('A10'), { size: 10, italic: true, color: { argb: 'FF777487' } });
  sheet.getRow(11).height = 8;

  sheet.mergeCells('A12:E12');
  sheet.getCell('A12').value = 'Task Details';
  setSheetFont(sheet.getCell('A12'), { size: 17, bold: true, color: { argb: 'FF302448' } });
  sheet.getRow(12).height = 26;
  sheet.mergeCells('A13:E13');
  sheet.getCell('A13').value = 'Sorted with overdue and upcoming tasks first; completed tasks follow.';
  setSheetFont(sheet.getCell('A13'), { size: 9, color: { argb: 'FF777487' } });
  sheet.getRow(14).height = 8;

  const headerRow = 15;
  const headers = ['No.', 'Task title', 'Status', 'Priority', 'Due date'];
  headers.forEach((value, index) => {
    const cell = sheet.getCell(headerRow, index + 1);
    cell.value = value;
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF6741B0' } };
    cell.alignment = { vertical: 'middle', horizontal: index === 1 ? 'left' : 'center' };
    setSheetFont(cell, { size: 12, bold: true, color: { argb: 'FFFFFFFF' } });
  });
  sheet.getRow(headerRow).height = 25;

  report.tasks.forEach((task, index) => {
    const rowNumber = headerRow + index + 1;
    const row = sheet.getRow(rowNumber);
    row.values = [
      task.number,
      task.title,
      task.status,
      task.priority,
      task.dueDate
        ? new Date(`${task.dueDate}T00:00:00.000Z`)
        : '-'
    ];
    row.height = Math.max(23, Math.ceil(task.title.length / 38) * 15);
    row.eachCell({ includeEmpty: true }, (cell, column) => {
      const base = index % 2 === 0 ? 'F5F0FA' : 'FFFFFF';
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${base}` } };
      cell.alignment = {
        vertical: 'middle',
        horizontal: column === 1 || column === 3 ? 'center' : 'left',
        wrapText: column === 2
      };
      cell.border = { bottom: { style: 'thin', color: { argb: 'FFE7E2EE' } } };
      setSheetFont(cell, { size: 12 });
    });

    const status = row.getCell(3);
    const statusColors = taskStatusColors(task.status);
    status.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${statusColors.fill}` } };
    setSheetFont(status, { size: 12, bold: true, color: { argb: `FF${statusColors.color}` } });
    const priority = row.getCell(4);
    const colors = priorityColors(task.priority);
    priority.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${colors.fill}` } };
    setSheetFont(priority, { size: 12, bold: true, color: { argb: `FF${colors.color}` } });
    if (task.dueDate) {
      row.getCell(5).numFmt = 'dd mmm yyyy';
      row.getCell(5).alignment = { vertical: 'middle', horizontal: 'left' };
    }
  });
  sheet.autoFilter = {
    from: { row: headerRow, column: 1 },
    to: { row: headerRow + report.tasks.length, column: 5 }
  };
  return workbook.xlsx.writeBuffer();
}

function pdfText(value) {
  return String(value)
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '?');
}

function drawPdfTableHeader(doc, x, y, widths) {
  const headers = ['No.', 'Task title', 'Status', 'Priority', 'Due date'];
  const height = 28;
  doc.save();
  doc.roundedRect(x, y, widths.reduce((sum, width) => sum + width, 0), height, 4)
    .fill('#6741B0');
  let columnX = x;
  headers.forEach((header, index) => {
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#FFFFFF')
      .text(header, columnX + 6, y + 9, {
        width: widths[index] - 12,
        align: index === 1 ? 'left' : 'center',
        lineBreak: false
      });
    columnX += widths[index];
  });
  doc.restore();
}

export function buildPdf(report) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 32, bufferPages: true });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('error', reject);
    doc.on('end', () => resolve(Buffer.concat(chunks)));

    const left = 32;
    const contentWidth = doc.page.width - 64;
    const widths = [
      contentWidth * 0.07,
      contentWidth * 0.38,
      contentWidth * 0.18,
      contentWidth * 0.15,
      contentWidth * 0.22
    ];
    const bannerY = 62;
    const bannerHeight = 126;
    const gradient = doc.linearGradient(left, bannerY, left + contentWidth, bannerY + bannerHeight);
    gradient.stop(0, '#50308E').stop(1, '#9066D3');

    doc.save();
    doc.circle(left + 10, 43, 9).fill('#6741B0');
    doc.moveTo(left + 5, 43).lineTo(left + 9, 47).lineTo(left + 16, 38)
      .lineWidth(2).strokeColor('#FFFFFF').stroke();
    doc.font('Helvetica-Bold').fontSize(18).fillColor('#302448')
      .text('TaskFlow', left + 27, 33, { lineBreak: false });
    doc.roundedRect(left, bannerY, contentWidth, bannerHeight, 12).fill(gradient);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(26)
      .text('Personal Task Report', left + 20, bannerY + 19, { width: contentWidth - 180 });
    doc.font('Helvetica').fontSize(9.5)
      .text('A comprehensive record of your tasks and their completion progress.',
        left + 20, bannerY + 53, { width: contentWidth - 180 });
    doc.font('Helvetica').fontSize(8.5)
      .text(`Prepared for ${pdfText(report.userName)}  |  Exported ${report.exportedDateLabel}`,
        left + 20, bannerY + 78, { width: contentWidth - 180 });
    doc.text(`${report.statusLabel}  |  Due dates: ${report.dateRange}`,
      left + 20, bannerY + 99, { width: contentWidth - 180 });

    const boardX = left + contentWidth - 103;
    const boardY = bannerY + 25;
    doc.save();
    doc.roundedRect(boardX, boardY, 75, 82, 8).fill('#FFFFFF');
    for (let i = 0; i < 3; i += 1) {
      const rowY = boardY + 17 + i * 21;
      doc.roundedRect(boardX + 10, rowY, 10, 10, 2).fill(i < 2 ? '#E6DDF2' : '#F4EBF8');
      if (i < 2) {
        doc.moveTo(boardX + 12, rowY + 5).lineTo(boardX + 14, rowY + 7)
          .lineTo(boardX + 18, rowY + 2).lineWidth(1.3).strokeColor('#6741B0').stroke();
      }
      doc.roundedRect(boardX + 26, rowY + 2, 37, 3, 1).fill('#C8B2DC');
      doc.roundedRect(boardX + 26, rowY + 8, 28, 2, 1).fill('#E5DAEF');
    }
    doc.restore();
    doc.restore();

    const overviewY = 211;
    doc.font('Helvetica-Bold').fontSize(13).fillColor('#302448')
      .text('Task Overview', left, overviewY);
    const cardY = overviewY + 24;
    const cardGap = 9;
    const cardWidth = (contentWidth - cardGap * 3) / 4;
    const summaryCards = [
      { label: 'Total tasks', value: report.summary.total, color: '#6741B0' },
      { label: 'Pending', value: report.summary.pending, color: '#9C6814' },
      { label: 'Completed', value: report.summary.completed, color: '#25885E' },
      { label: 'Overdue', value: report.summary.overdue, color: '#BD4051' }
    ];
    summaryCards.forEach((card, index) => {
      const x = left + index * (cardWidth + cardGap);
      doc.roundedRect(x, cardY, cardWidth, 54, 7).fill('#F5F1F9');
      doc.font('Helvetica').fontSize(8.5).fillColor('#686276')
        .text(card.label, x + 9, cardY + 9, { width: cardWidth - 18 });
      doc.font('Helvetica-Bold').fontSize(18).fillColor(card.color)
        .text(String(card.value), x + 9, cardY + 25, { width: cardWidth - 18 });
    });
    doc.font('Helvetica').fontSize(9).fillColor('#777487')
      .text('Overdue tasks are included in the pending count.', left, cardY + 62);

    const detailsY = cardY + 91;
    doc.font('Helvetica-Bold').fontSize(22).fillColor('#302448')
      .text('Task Details', left, detailsY);
    doc.font('Helvetica').fontSize(8.5).fillColor('#777487')
      .text('Overdue and upcoming tasks appear first; completed tasks follow.',
        left, detailsY + 28);

    const tableTop = detailsY + 48;
    drawPdfTableHeader(doc, left, tableTop, widths);
    let rowY = tableTop + 28;
    const bottomLimit = doc.page.height - doc.page.margins.bottom - 24;

    report.tasks.forEach((task, index) => {
      doc.font('Helvetica').fontSize(10.5);
      const titleHeight = doc.heightOfString(pdfText(task.title), {
        width: widths[1] - 12,
        lineGap: 1
      });
      const rowHeight = Math.max(27, titleHeight + 12);
      if (rowY + rowHeight > bottomLimit) {
        doc.addPage();
        doc.font('Helvetica').fontSize(9).fillColor('#777487')
          .text('TaskFlow | Personal Task Report - continued', left, 34, { lineBreak: false });
        drawPdfTableHeader(doc, left, 54, widths);
        rowY = 82;
      }

      doc.rect(left, rowY, contentWidth, rowHeight)
        .fill(index % 2 === 0 ? '#F5F0FA' : '#FFFFFF');
      doc.moveTo(left, rowY + rowHeight).lineTo(left + contentWidth, rowY + rowHeight)
        .lineWidth(0.5).strokeColor('#E7E2EE').stroke();
      const values = [
        String(task.number),
        pdfText(task.title),
        task.status,
        task.priority,
        formatDisplayDate(task.dueDate)
      ];
      let columnX = left;
      values.forEach((value, column) => {
        const colors = column === 2
          ? taskStatusColors(task.status)
          : column === 3 ? priorityColors(task.priority) : null;
        doc.font(column === 2 || column === 3 ? 'Helvetica-Bold' : 'Helvetica')
          .fontSize(10.5)
          .fillColor(colors ? `#${colors.color}` : '#303044')
          .text(value, columnX + 6, rowY + 7, {
            width: widths[column] - 12,
            align: column === 1 ? 'left' : 'center',
            lineGap: 1
          });
        columnX += widths[column];
      });
      rowY += rowHeight;
    });

    const range = doc.bufferedPageRange();
    for (let pageIndex = range.start; pageIndex < range.start + range.count; pageIndex += 1) {
      doc.switchToPage(pageIndex);
      const priorBottomMargin = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc.font('Helvetica').fontSize(8).fillColor('#777487')
        .text(
          `TaskFlow  |  ${report.exportedDateLabel}`,
          left,
          doc.page.height - 23,
          { width: contentWidth * 0.7, lineBreak: false }
        );
      doc.text(`Page ${pageIndex + 1} of ${range.count}`,
        left + contentWidth * 0.7, doc.page.height - 23,
        { width: contentWidth * 0.3, align: 'right', lineBreak: false });
      doc.page.margins.bottom = priorBottomMargin;
    }
    doc.end();
  });
}

function registerRoute(fastify, format, builder, contentType) {
  fastify.get(`/api/tasks/export/${format}`, {
    preHandler: authenticate,
    schema: {
      querystring: {
        type: 'object',
        properties: {
          status: { type: 'string', enum: Object.keys(STATUS_LABELS) },
          from: { type: 'string', format: 'date' },
          to: { type: 'string', format: 'date' }
        },
        additionalProperties: false
      }
    }
  }, async (request, reply) => {
    const parsed = parseReportFilters(request.query);
    if (parsed.error) {
      return reply.code(400).send({ code: 'INVALID_REPORT_FILTERS', message: parsed.error });
    }

    const report = await loadReportData(request.user.id, parsed.filters);
    if (!report) {
      return reply.code(404).send({ code: 'USER_NOT_FOUND', message: 'User account was not found.' });
    }
    if (report.tasks.length === 0) {
      return reply.code(404).send({
        code: 'NO_TASKS_MATCH_FILTERS',
        message: 'No tasks match the selected report filters.'
      });
    }

    const content = await builder(report);
    const filename = `task-report-${report.exportedDate}.${format === 'excel' ? 'xlsx' : 'pdf'}`;
    reply
      .header('Content-Type', contentType)
      .header('Content-Disposition', `attachment; filename="${filename}"`)
      .header('Cache-Control', 'no-store')
      .send(content);
  });
}

export default async function exportRoutes(fastify) {
  registerRoute(
    fastify,
    'excel',
    buildExcel,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
  registerRoute(fastify, 'pdf', buildPdf, 'application/pdf');
}
