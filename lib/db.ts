import { Pool } from "pg";

/**
 * One shared pool per server process. In development Next re-evaluates modules
 * on every change, so the pool is cached on globalThis to avoid leaking
 * connections between reloads.
 */
const globalForDb = globalThis as typeof globalThis & {
  portfolioDbPool?: Pool;
};

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Put the Prisma Postgres connection string in the git-ignored .env file."
    );
  }

  if (!globalForDb.portfolioDbPool) {
    globalForDb.portfolioDbPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
  }

  return globalForDb.portfolioDbPool;
}