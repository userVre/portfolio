// Applies every SQL file in db/migrations, in name order.
// Usage: node --env-file=.env scripts/db-migrate.mjs
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is not set. Add it to the git-ignored .env file.");
  process.exit(1);
}

const migrationsDir = path.join(process.cwd(), "db", "migrations");
const files = (await readdir(migrationsDir))
  .filter((file) => file.endsWith(".sql"))
  .sort();

if (files.length === 0) {
  console.error("No migrations found in db/migrations.");
  process.exit(1);
}

const client = new Client({ connectionString });
await client.connect();

try {
  for (const file of files) {
    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    await client.query(sql);
    console.log(`applied ${file}`);
  }
} finally {
  await client.end();
}