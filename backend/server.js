import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import 'dotenv/config';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import adminRoutes from './routes/admin.js';
import aiGoalPlannerRoutes from './routes/ai-goal-planner.js';
import aiTaskClarityRoutes from './routes/ai-task-clarity.js';
import aiSummaryRoutes from './routes/ai-summary.js';
import aiRoutes from './routes/ai.js';
import taskshieldRoutes from './routes/taskshield.js';
import exportRoutes from './routes/export.js';

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
});

await app.register(jwt, { secret: process.env.JWT_SECRET });

app.get('/api/health', async () => ({ status: 'ok' }));

await app.register(authRoutes);
await app.register(taskRoutes);
await app.register(adminRoutes);
await app.register(aiGoalPlannerRoutes);
await app.register(aiTaskClarityRoutes);
await app.register(aiSummaryRoutes);
await app.register(aiRoutes);
await app.register(taskshieldRoutes);
await app.register(exportRoutes);
try {
  await app.listen({
    port: Number(process.env.PORT) || 3000,
    host: '0.0.0.0',
  });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
