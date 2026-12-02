import { authenticate, requireAdmin } from '../plugins/auth.js';
import db from '../db.js';
import {
  getAtRiskUsersFromDb,
  analyzeWithGemini,
  analyzeWithGrok,
  compareAiModels,
  regenerateModelAnalysis,
  getSavedComparisons,
  saveComparisonToHistory,
  deleteSavedComparison
} from '../services/aiMonitor.js';
import {
  sendUserReminderEmail,
  buildReminderEmailTemplate
} from '../services/emailService.js';

export default async function aiRoutes(app) {
  // All AI routes require Admin authentication
  app.addHook('preHandler', authenticate);
  app.addHook('preHandler', requireAdmin);

  // Helper to extract or fetch user stats
  async function resolveUserStats(body) {
    if (body.totalPending !== undefined && body.name) {
      return body;
    }
    if (body.userId) {
      const user = await db('users').where({ id: body.userId }).first();
      if (!user) throw new Error('User not found');

      const pendingTasks = await db('tasks')
        .where({ user_id: user.id, status: 'Pending' })
        .orderBy('created_at', 'asc');

      const now = new Date();
      const thresholdDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const pending7Days = pendingTasks.filter(t => new Date(t.created_at) <= thresholdDate).length;
      const overdueTasks = pendingTasks.filter(t => t.due_date && new Date(t.due_date) < new Date()).length;
      const oldestTask = pendingTasks[0];
      const oldestPendingDays = oldestTask
        ? Math.max(0, Math.floor((now.getTime() - new Date(oldestTask.created_at).getTime()) / (24 * 60 * 60 * 1000)))
        : 0;

      return {
        id: String(user.id),
        name: user.name,
        email: user.email,
        totalPending: pendingTasks.length,
        pending7Days,
        overdueTasks,
        oldestPendingDays,
        sampleTasks: pendingTasks.slice(0, 5).map(t => t.title)
      };
    }
    throw new Error('Missing user data or userId in request body');
  }

  // 1. GET /api/admin/ai/user-monitor - Fetch at-risk users and monitor statistics
  app.get('/api/admin/ai/user-monitor', async (request, reply) => {
    try {
      const { minPending, minDaysPending } = request.query || {};
      const result = await getAtRiskUsersFromDb({
        minPending: minPending ? Number(minPending) : undefined,
        minDaysPending: minDaysPending ? Number(minDaysPending) : undefined
      });
      return result;
    } catch (err) {
      app.log.error(err);
      return reply.code(500).send({ message: 'Failed to query at-risk users', error: err.message });
    }
  });

  // 2. POST /api/admin/ai/analyze/gemini - Analyze user with Gemini
  app.post('/api/admin/ai/analyze/gemini', async (request, reply) => {
    try {
      const userStats = await resolveUserStats(request.body);
      const result = await analyzeWithGemini(userStats);
      return result;
    } catch (err) {
      return reply.code(400).send({ message: err.message });
    }
  });

  // 3. POST /api/admin/ai/analyze/grok - Analyze user with Grok (xAI)
  app.post('/api/admin/ai/analyze/grok', async (request, reply) => {
    try {
      const userStats = await resolveUserStats(request.body);
      const result = await analyzeWithGrok(userStats);
      return result;
    } catch (err) {
      return reply.code(400).send({ message: err.message });
    }
  });

  // 4. POST /api/admin/ai/compare - Advanced Multi-Criteria Gemini vs Grok Comparison
  app.post('/api/admin/ai/compare', async (request, reply) => {
    try {
      const userStats = await resolveUserStats(request.body);
      const result = await compareAiModels(userStats);
      return result;
    } catch (err) {
      return reply.code(400).send({ message: err.message });
    }
  });

  // 5. POST /api/admin/ai/compare/regenerate - Regenerate a specific model and re-evaluate
  app.post('/api/admin/ai/compare/regenerate', async (request, reply) => {
    try {
      const { model, userData, currentComparison } = request.body;
      const result = await regenerateModelAnalysis(model, userData, currentComparison);
      return result;
    } catch (err) {
      return reply.code(400).send({ message: err.message });
    }
  });

  // 6. GET /api/admin/ai/comparisons - Get saved comparison history
  app.get('/api/admin/ai/comparisons', async () => {
    return getSavedComparisons();
  });

  // 7. POST /api/admin/ai/comparisons - Save comparison to history
  app.post('/api/admin/ai/comparisons', async (request) => {
    return saveComparisonToHistory(request.body);
  });

  // 8. DELETE /api/admin/ai/comparisons/:id - Remove saved comparison
  app.delete('/api/admin/ai/comparisons/:id', async (request, reply) => {
    const success = deleteSavedComparison(request.params.id);
    if (!success) return reply.code(404).send({ message: 'Comparison not found' });
    return reply.code(204).send();
  });

  // 9. GET /api/admin/users/:id/email-preview - Preview the rendered reminder email before dispatch
  app.get('/api/admin/users/:id/email-preview', async (request, reply) => {
    const { id } = request.params;
    const user = await db('users').where({ id }).first();
    if (!user) {
      return reply.code(404).send({ message: 'User not found in database' });
    }

    const pendingTasks = await db('tasks')
      .where({ user_id: user.id })
      .whereNot({ status: 'Completed' })
      .orderBy('due_date', 'asc');

    const now = new Date();
    const overdueTasks = pendingTasks.filter(t => t.due_date && new Date(t.due_date) < now);

    const template = buildReminderEmailTemplate({
      userName: user.name,
      pendingTaskCount: pendingTasks.length,
      overdueTaskCount: overdueTasks.length,
      tasks: pendingTasks
    });

    return {
      recipientName: user.name,
      recipientEmail: user.email,
      subject: template.subject,
      body: template.textBody,
      pendingCount: pendingTasks.length,
      overdueCount: overdueTasks.length
    };
  });

  // 10. POST /api/admin/users/:id/remind - Send task backlog reminder email to user
  app.post('/api/admin/users/:id/remind', async (request, reply) => {
    const { id } = request.params;

    // 1. Fetch user from PostgreSQL
    const user = await db('users').where({ id }).first();
    if (!user) {
      return reply.code(404).send({ message: 'User not found in database' });
    }

    // 2. Fetch all non-completed tasks for this user from database
    const pendingTasks = await db('tasks')
      .where({ user_id: user.id })
      .whereNot({ status: 'Completed' })
      .orderBy('due_date', 'asc');

    const now = new Date();
    const overdueTasks = pendingTasks.filter(t => t.due_date && new Date(t.due_date) < now);
    const threshold7DaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const pending7Days = pendingTasks.filter(t => new Date(t.created_at) <= threshold7DaysAgo).length;

    // 3. Compute real risk rating from database statistics
    let computedRisk = 'Low';
    if (pendingTasks.length >= 6 || pending7Days >= 4 || overdueTasks.length >= 2) {
      computedRisk = 'High';
    } else if (pendingTasks.length >= 3 || pending7Days >= 1 || overdueTasks.length >= 1) {
      computedRisk = 'Medium';
    }

    // 4. Enforce requirement: Only MEDIUM and HIGH risk users are eligible
    if (computedRisk === 'Low' && pendingTasks.length < 3 && overdueTasks.length === 0) {
      return reply.code(400).send({
        message: 'Only users classified as Medium or High risk are eligible for email reminders.'
      });
    }

    // 5. Send reminder email via Nodemailer
    try {
      const result = await sendUserReminderEmail({
        to: user.email,
        userName: user.name,
        pendingTaskCount: pendingTasks.length,
        overdueTaskCount: overdueTasks.length,
        tasks: pendingTasks
      });

      if (result.notConfigured) {
        return reply.code(400).send(result);
      }

      return reply.send(result);
    } catch (err) {
      app.log.error(err);
      return reply.code(500).send({
        message: 'Failed to dispatch email reminder via SMTP',
        error: err.message
      });
    }
  });

  // 11. POST /api/admin/users/:id/dashboard-reminder - Send in-app reminder stored in PostgreSQL
  app.post('/api/admin/users/:id/dashboard-reminder', async (request, reply) => {
    const { id } = request.params;
    const adminUser = request.user; // set by authenticate hook

    const user = await db('users').where({ id }).first();
    if (!user) {
      return reply.code(404).send({ message: 'User not found in database' });
    }

    const pendingTasks = await db('tasks')
      .where({ user_id: user.id })
      .whereNot({ status: 'Completed' });

    const now = new Date();
    const overdueTasks = pendingTasks.filter(t => t.due_date && new Date(t.due_date) < now);

    const title = 'Task Reminder from Admin';
    const message = `You have ${pendingTasks.length} pending task(s), including ${overdueTasks.length} overdue. Please review and complete your tasks.`;

    const [notification] = await db('notifications').insert({
      user_id: user.id,
      type: 'TASK_REMINDER',
      title,
      message,
      pending_count: pendingTasks.length,
      overdue_count: overdueTasks.length,
      is_read: false,
      sent_by_admin_id: adminUser?.id ?? null,
      created_at: new Date()
    }).returning('*');

    return reply.send({
      success: true,
      message: `In-app reminder sent to ${user.name}. It will be displayed on their dashboard.`,
      notification
    });
  });
}

