-- Student Tracker PostgreSQL Schema (Neon)
-- Run via: npm run db:migrate

CREATE TABLE IF NOT EXISTS departments (
  id SERIAL PRIMARY KEY,
  department_name VARCHAR(120) NOT NULL UNIQUE,
  department_code VARCHAR(20) NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS students (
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
);

-- Indexes for fast search and filtering
CREATE INDEX IF NOT EXISTS idx_students_department_id ON students(department_id);
CREATE INDEX IF NOT EXISTS idx_students_semester ON students(semester);
CREATE INDEX IF NOT EXISTS idx_students_full_name_lower ON students(LOWER(full_name));
CREATE INDEX IF NOT EXISTS idx_students_email_lower ON students(LOWER(email));
CREATE INDEX IF NOT EXISTS idx_students_student_id_lower ON students(LOWER(student_id));

-- Automatically maintain updated_at on row updates
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_students_updated_at ON students;
CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();
