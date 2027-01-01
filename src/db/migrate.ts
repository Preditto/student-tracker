import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

async function migrate() {
  const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is missing. Set it in .env.local first.");
  }

  const sql = neon(databaseUrl);
  const schemaPath = resolve(process.cwd(), "sql/schema.sql");
  const schemaSql = readFileSync(schemaPath, "utf8");

  console.log("Applying database schema from sql/schema.sql...");
  // Neon HTTP driver executes single statements or multi-statement via pool/query
  // Split cleanly on top-level statements preserving $$ function body
  const statements = [
    `CREATE TABLE IF NOT EXISTS departments (
      id SERIAL PRIMARY KEY,
      department_name VARCHAR(120) NOT NULL UNIQUE,
      department_code VARCHAR(20) NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    `CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      student_id VARCHAR(32) NOT NULL UNIQUE,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(40),
      department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE RESTRICT,
      semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 12),
      admission_year INTEGER NOT NULL CHECK (admission_year >= 1950 AND admission_year <= 2100),
      profile_image TEXT,
      status VARCHAR(60) NOT NULL DEFAULT 'Active Student',
      specialization VARCHAR(120) NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      subjects JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
    `CREATE INDEX IF NOT EXISTS idx_students_department_id ON students(department_id)`,
    `CREATE INDEX IF NOT EXISTS idx_students_semester ON students(semester)`,
    `CREATE INDEX IF NOT EXISTS idx_students_full_name_lower ON students(LOWER(full_name))`,
    `CREATE INDEX IF NOT EXISTS idx_students_email_lower ON students(LOWER(email))`,
    `CREATE INDEX IF NOT EXISTS idx_students_student_id_lower ON students(LOWER(student_id))`,
    `CREATE OR REPLACE FUNCTION set_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = NOW();
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql`,
    `DROP TRIGGER IF EXISTS trg_students_updated_at ON students`,
    `CREATE TRIGGER trg_students_updated_at
      BEFORE UPDATE ON students
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()`,
  ];

  // Confirm schema file exists and is non-empty
  if (!schemaSql.trim()) {
    throw new Error("sql/schema.sql is empty.");
  }

  for (const statement of statements) {
    await sql.query(statement);
  }

  console.log("Migration completed successfully.");
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
