import dotenv from 'dotenv';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
<<<<<<< HEAD

// Load backend/.env regardless of where node is launched from
dotenv.config({ path: new URL('./.env', import.meta.url) });

import {
  checkDatabaseConnection,
  formatDatabaseError,
  isDatabaseError,
} from './db.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import adminRoutes from './routes/admin.js';
=======
import 'dotenv/config';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import adminRoutes from './routes/admin.js';
import aiGoalPlannerRoutes from './routes/ai-goal-planner.js';
>>>>>>> c8bc709fb806a81ca390f05a38814b1c60ac54cc
import aiTaskClarityRoutes from './routes/ai-task-clarity.js';
import aiSummaryRoutes from './routes/ai-summary.js';
import aiRoutes from './routes/ai.js';
import taskshieldRoutes from './routes/taskshield.js';

if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is missing in backend/.env');
  process.exit(1);
}

const app = Fastify({ logger: true });

// Explicit CORS allowlist covering Angular dev server + configured origins
const configuredOrigins = [
  ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : []),
  process.env.APP_URL,
  'http://localhost:4200',
  'http://127.0.0.1:4200',
]
  .map((o) => String(o || '').trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = new Set(configuredOrigins);

await app.register(cors, {
  origin: (origin, cb) => {
    // Allow non-browser / same-origin requests without Origin header in non-production
    if (!origin) {
      return cb(null, process.env.NODE_ENV !== 'production');
    }
    const normalized = origin.trim().replace(/\/+$/, '');
    if (allowedOrigins.has(normalized)) {
      return cb(null, true);
    }
    return cb(new Error(`Origin ${origin} not allowed by CORS`), false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
});

await app.register(jwt, { secret: process.env.JWT_SECRET });

// Global error handler so DB connectivity and missing-table failures return clear diagnostics
app.setErrorHandler((error, request, reply) => {
  request.log.error({ err: error }, 'Unhandled request error');

  if (isDatabaseError(error)) {
    const dbErr = formatDatabaseError(error);
    return reply.code(503).send({
      code: 'DATABASE_UNAVAILABLE',
      dbCode: dbErr.code,
      message: dbErr.message,
    });
  }

  if (error?.code === '42P01') {
    return reply.code(500).send({
      code: 'DATABASE_SCHEMA_MISSING',
      message: 'Required PostgreSQL table is missing. Run backend/sql/schema.sql and backend/sql/add_notifications_table.sql.',
    });
  }

  const statusCode = error.statusCode && error.statusCode >= 400 ? error.statusCode : 500;
  return reply.code(statusCode).send({
    code: error.code || 'INTERNAL_SERVER_ERROR',
    message: statusCode >= 500
      ? 'Internal server error occurred on the backend.'
      : error.message,
  });
});

// Health endpoint checking both server and live PostgreSQL connectivity
app.get('/api/health', async (_request, reply) => {
  const dbStatus = await checkDatabaseConnection();
  if (!dbStatus.connected) {
    return reply.code(503).send({
      status: 'error',
      server: 'running',
      database: 'disconnected',
      code: dbStatus.code,
      message: dbStatus.message,
    });
  }

  return {
    status: 'ok',
    server: 'running',
    database: 'connected',
  };
});

await app.register(authRoutes);
await app.register(taskRoutes);
await app.register(adminRoutes);
<<<<<<< HEAD
=======
await app.register(aiGoalPlannerRoutes);
>>>>>>> c8bc709fb806a81ca390f05a38814b1c60ac54cc
await app.register(aiTaskClarityRoutes);
await app.register(aiSummaryRoutes);
await app.register(aiRoutes);
await app.register(taskshieldRoutes);
<<<<<<< HEAD

const port = Number(process.env.PORT) || 3000;

=======
>>>>>>> c8bc709fb806a81ca390f05a38814b1c60ac54cc
try {
  await app.listen({ port, host: '0.0.0.0' });
  const dbStatus = await checkDatabaseConnection();
  if (dbStatus.connected) {
    app.log.info('PostgreSQL database connection verified.');
  } else {
    app.log.error(
      { code: dbStatus.code },
      `PostgreSQL connection check failed on startup: ${dbStatus.message}`
    );
  }
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
