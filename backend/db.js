import dotenv from 'dotenv';
import knex from 'knex';
import pg from 'pg';

// Always load backend/.env regardless of the working directory used to launch node
dotenv.config({ path: new URL('./.env', import.meta.url) });

// Return DATE columns as plain 'YYYY-MM-DD' strings (no timezone shifting)
pg.types.setTypeParser(1082, (value) => value);

const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'todo_db',
    ssl: process.env.DB_SSL === 'true'
      ? { rejectUnauthorized: false }
      : false,
  },
  pool: {
    min: 0,
    max: 10,
    acquireTimeoutMillis: 5000,
  },
});

const DB_ERROR_CODES = new Set([
  'ECONNREFUSED',
  'ENOTFOUND',
  'EHOSTUNREACH',
  'ETIMEDOUT',
  'ECONNRESET',
  '28P01', // invalid_password
  '28000', // invalid_authorization_specification
  '3D000', // invalid_catalog_name (database does not exist)
  '57P03', // cannot_connect_now
]);

export function isDatabaseError(err) {
  if (!err) return false;
  const code = err.code || err.cause?.code;
  if (code && DB_ERROR_CODES.has(code)) return true;
  if (err.name === 'AggregateError' && Array.isArray(err.errors)) {
    return err.errors.some((inner) => isDatabaseError(inner));
  }
  const msg = String(err.message || '').toLowerCase();
  return msg.includes('econnrefused') || msg.includes('acquire connection error');
}

export function formatDatabaseError(err) {
  const code =
    err?.code ||
    err?.cause?.code ||
    (Array.isArray(err?.errors) ? err.errors.find((e) => e?.code)?.code : undefined) ||
    'DB_CONNECTION_ERROR';

  if (code === 'ECONNREFUSED') {
    return {
      code,
      message: `Cannot connect to PostgreSQL at ${process.env.DB_HOST || 'localhost'}:${Number(process.env.DB_PORT) || 5432}. Ensure PostgreSQL service is installed and running.`,
    };
  }
  if (code === '28P01' || code === '28000') {
    return {
      code,
      message: 'PostgreSQL authentication failed. Verify DB_USER and DB_PASSWORD in backend/.env.',
    };
  }
  if (code === '3D000') {
    return {
      code,
      message: `PostgreSQL database "${process.env.DB_NAME || 'todo_db'}" does not exist. Create it and run backend/sql/schema.sql.`,
    };
  }
  return {
    code,
    message: err?.message || 'Unable to connect to PostgreSQL database.',
  };
}

export async function checkDatabaseConnection() {
  try {
    await db.raw('SELECT 1');
    return { connected: true };
  } catch (err) {
    const formatted = formatDatabaseError(err);
    return {
      connected: false,
      code: formatted.code,
      message: formatted.message,
    };
  }
}

export default db;
