import nodemailer from 'nodemailer';

/**
 * Creates and configures Nodemailer transporter using backend environment variables
 */
export function getMailTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass || user === 'your_gmail_address') {
    return null; // SMTP credentials not configured
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass
    }
  });
}

/**
 * Builds the numbered pending task list representation for the personal reminder email
 */
export function formatPersonalTaskList(tasks = []) {
  if (!tasks || tasks.length === 0) return 'No pending tasks.';
  const now = new Date();
  return tasks.map((t, idx) => {
    const dueDate = t.dueDate || t.due_date;
    const isOverdue = dueDate && new Date(dueDate) < now;
    const dateStr = dueDate ? String(dueDate).split('T')[0] : 'No deadline';
    const priority = t.priority || 'Medium';
    return `${idx + 1}. ${t.title} – ${dateStr} – ${priority}${isOverdue ? ' [OVERDUE]' : ''}`;
  }).join('\n');
}

/**
 * Builds the exact required personal task reminder email format
 */
export function buildPersonalTaskReminderEmailTemplate({ userName, pendingTasks = [], overdueTasks = [], appUrl = '' }) {
  const subject = 'Your Task Reminder – Stay on Track!';
  const pendingCount = pendingTasks.length;
  const overdueCount = overdueTasks.length;
  const taskListText = formatPersonalTaskList(pendingTasks);

  const appLinkText = appUrl ? `\n\nAccess your tasks anytime: ${appUrl}` : '';

  const textBody = `Hi ${userName},

Here is your current task summary:

• Pending tasks: ${pendingCount}
• Overdue tasks: ${overdueCount}

Your pending tasks:
${taskListText}

Take a few minutes to review your tasks and plan your next steps. Every completed task brings you closer to your goals!${appLinkText}

Best regards,
Your To-Do App Team`;

  const htmlTasks = pendingTasks.map((t, idx) => {
    const dueDate = t.dueDate || t.due_date;
    const isOverdue = dueDate && new Date(dueDate) < new Date();
    const dateStr = dueDate ? String(dueDate).split('T')[0] : 'No deadline';
    const priority = t.priority || 'Medium';
    const priorityColor = priority === 'High' ? '#e11d48' : priority === 'Medium' ? '#d97706' : '#2563eb';
    return `
      <li style="margin-bottom: 8px; padding: 10px 14px; background-color: #faf5ff; border-radius: 8px; border-left: 3px solid ${isOverdue ? '#e11d48' : '#7054c8'};">
        <strong>${idx + 1}. ${t.title}</strong><br>
        <span style="font-size: 12px; color: #6b5d82;">Due: ${dateStr}</span> &bull; 
        <span style="font-size: 11px; font-weight: bold; color: ${priorityColor}; text-transform: uppercase;">${priority}</span>
        ${isOverdue ? ' <span style="font-size: 11px; font-weight: bold; color: #e11d48; background: #ffe4e6; padding: 2px 6px; border-radius: 4px;">OVERDUE</span>' : ''}
      </li>`;
  }).join('');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e9d5ff; border-radius: 16px; background: #ffffff;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #7054c8; margin-bottom: 4px;">Your Task Reminder – Stay on Track!</h2>
        <p style="color: #6b5d82; font-size: 13px; margin: 0;">TaskFlow Productivity Summary</p>
      </div>

      <p style="font-size: 15px; color: #332747;">Hi <strong>${userName}</strong>,</p>
      <p style="color: #4b5563; font-size: 14px; line-height: 1.5;">Here is your current task summary:</p>

      <div style="display: flex; gap: 12px; margin: 16px 0;">
        <div style="flex: 1; padding: 12px; background: #f3e8ff; border-radius: 12px; text-align: center;">
          <span style="font-size: 11px; font-weight: bold; color: #7054c8; text-transform: uppercase;">Pending Tasks</span>
          <p style="font-size: 24px; font-weight: 800; color: #581c87; margin: 4px 0 0 0;">${pendingCount}</p>
        </div>
        <div style="flex: 1; padding: 12px; background: #ffe4e6; border-radius: 12px; text-align: center;">
          <span style="font-size: 11px; font-weight: bold; color: #e11d48; text-transform: uppercase;">Overdue Tasks</span>
          <p style="font-size: 24px; font-weight: 800; color: #9f1239; margin: 4px 0 0 0;">${overdueCount}</p>
        </div>
      </div>

      <h4 style="color: #332747; margin: 20px 0 10px 0; font-size: 14px;">Your pending tasks:</h4>
      <ol style="list-style-type: none; padding-left: 0; margin-bottom: 24px;">
        ${htmlTasks}
      </ol>

      <p style="color: #4b5563; font-size: 14px; line-height: 1.6; border-top: 1px solid #f3e8ff; padding-top: 16px;">
        Take a few minutes to review your tasks and plan your next steps. Every completed task brings you closer to your goals!
      </p>

      ${appUrl ? `
      <div style="text-align: center; margin: 24px 0;">
        <a href="${appUrl}" style="background: linear-gradient(135deg, #7054c8, #9070ea); color: #ffffff; text-decoration: none; padding: 10px 24px; border-radius: 12px; font-weight: bold; font-size: 13px; display: inline-block;">
          Open My Task Board
        </a>
      </div>` : ''}

      <div style="margin-top: 24px; border-top: 1px solid #f3e8ff; padding-top: 16px; color: #9ca3af; font-size: 12px; text-align: center;">
        Best regards,<br>
        <strong style="color: #7054c8;">Your To-Do App Team</strong>
      </div>
    </div>`;

  return { subject, textBody, htmlBody };
}

/**
 * Sends a personal task reminder email to the authenticated user
 */
export async function sendPersonalReminderEmail({ to, userName, pendingTasks = [], overdueTasks = [], appUrl = '' }) {
  const { subject, textBody, htmlBody } = buildPersonalTaskReminderEmailTemplate({
    userName,
    pendingTasks,
    overdueTasks,
    appUrl
  });

  const transporter = getMailTransporter();
  const from = process.env.EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER || 'TaskFlow <no-reply@taskflow.dev>';

  if (!transporter) {
    return {
      success: false,
      notConfigured: true,
      message: `Cannot deliver email to ${to}: Gmail App Password is not configured in backend/.env (SMTP_PASS is empty). Please set your 16-character Google App Password in backend/.env to deliver real emails to your inbox.`,
      subject,
      preview: textBody
    };
  }

  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text: textBody,
      html: htmlBody
    });

    return {
      success: true,
      messageId: info.messageId,
      message: `Task reminder email successfully delivered to ${to}.`,
      sentAt: new Date().toISOString(),
      subject
    };
  } catch (err) {
    throw new Error(`SMTP dispatch error: ${err.message}`);
  }
}

/**
 * Builds the exact task list string representation for admin template
 */
export function formatTaskList(tasks = []) {
  if (!tasks || tasks.length === 0) return '- No specific pending tasks listed.';
  const now = new Date();
  return tasks.map(t => {
    const dueDate = t.dueDate || t.due_date;
    const isOverdue = dueDate && new Date(dueDate) < now;
    const dateStr = dueDate ? String(dueDate).split('T')[0] : 'No deadline';
    return `- ${t.title} (Due: ${dateStr})${isOverdue ? ' [OVERDUE]' : ''}`;
  }).join('\n');
}

/**
 * Builds the exact required admin reminder email content
 */
export function buildReminderEmailTemplate({ userName, pendingTaskCount, overdueTaskCount, tasks }) {
  const subject = 'Action Required: Please Complete Your Pending Tasks';
  const taskList = formatTaskList(tasks);

  const textBody = `Dear ${userName},

Our task monitoring system has identified several tasks in your account that are still pending, including tasks that have passed their due dates.

Your current task status:

- Total pending tasks: ${pendingTaskCount}
- Overdue tasks: ${overdueTaskCount}

Tasks requiring your attention:

${taskList}

We kindly request that you review your pending tasks and complete the overdue tasks as soon as possible. Please update your task status once the work is completed.

Important Notice: Continued delays in completing assigned tasks may result in an administrative review of your account activity. Please take the necessary action promptly.

If you are facing any difficulty completing your tasks, please contact the administrator for assistance.

Thank you for your cooperation.

Regards,
TaskFlow Administration Team`;

  return { subject, textBody, taskList };
}

/**
 * Sends the admin email reminder via Nodemailer
 */
export async function sendUserReminderEmail({ to, userName, pendingTaskCount, overdueTaskCount, tasks }) {
  const { subject, textBody } = buildReminderEmailTemplate({
    userName,
    pendingTaskCount,
    overdueTaskCount,
    tasks
  });

  const transporter = getMailTransporter();
  const from = process.env.EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER || 'TaskFlow Admin <no-reply@taskflow.dev>';

  if (!transporter) {
    return {
      success: false,
      notConfigured: true,
      message: `Cannot deliver email to ${to}: Gmail App Password is not configured in backend/.env (SMTP_PASS is empty). Please set your 16-character Google App Password in backend/.env to deliver real emails to your inbox.`,
      sentAt: new Date().toISOString(),
      subject,
      preview: textBody
    };
  }

  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text: textBody
    });

    return {
      success: true,
      messageId: info.messageId,
      message: `Reminder email successfully delivered to ${userName} (${to}).`,
      sentAt: new Date().toISOString(),
      subject,
      preview: textBody
    };
  } catch (err) {
    throw new Error(`SMTP dispatch error: ${err.message}`);
  }
}
