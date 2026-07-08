import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sqlPath = join(__dirname, "migrations/001_create_waitlist.sql");
const migration = readFileSync(sqlPath, "utf8");

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

const sql = neon(url);

async function run() {
  console.log("Running migration...");
  const statements = migration.split(";").filter(s => s.trim().length > 0);
  for (const stmt of statements) {
    console.log(`Executing: ${stmt.trim().slice(0, 60)}...`);
    await sql.query(stmt.trim());
  }
  console.log("Migration complete!");
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});