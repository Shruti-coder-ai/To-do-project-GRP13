import db from '../db.js';
import { authenticate } from '../plugins/auth.js';
import { toTask } from '../mappers.js';
import {
  SUPPORTED_PROVIDERS,
  TaskShieldError,
  analyzeUserTasksWithAI,
} from '../services/taskshield.js';

export default async function taskshieldRoutes(app) {
  // All TaskShield routes require a valid JWT and an ACTIVE user account.
  app.addHook('preHandler', authenticate);

  // POST /api/ai/taskshield/analyze
  app.post(
    '/api/ai/taskshield/analyze',
    {
      schema: {
        body: {
          type: 'object',
          required: ['provider'],
          additionalProperties: false,
          properties: {
            provider: { type: 'string', enum: [...SUPPORTED_PROVIDERS] },
          },
        },
      },
    },
    async (request, reply) => {
      const { provider } = request.body;

      // Always fetch only the currently authenticated user's own tasks from PostgreSQL.
      const rows = await db('tasks')
        .where('tasks.user_id', request.user.id)
        .orderBy('tasks.due_date', 'asc')
        .orderBy('tasks.created_at', 'desc');

      const tasks = rows.map(toTask);

      try {
        const analysis = await analyzeUserTasksWithAI({ tasks, provider });
        return reply.code(200).send(analysis);
      } catch (err) {
        if (err instanceof TaskShieldError) {
          request.log.warn(
            { provider, code: err.code, statusCode: err.statusCode },
            err.message
          );
          return reply.code(err.statusCode).send({
            code: err.code,
            provider: err.provider ?? provider,
            responseTimeMs: err.responseTimeMs ?? null,
            message: err.message,
          });
        }

        request.log.error(err, 'Unexpected TaskShield error');
        return reply.code(500).send({
          code: 'TASKSHIELD_INTERNAL_ERROR',
          provider,
          message: 'Unexpected error while analyzing tasks. Please try again.',
        });
      }
    }
  );
}
