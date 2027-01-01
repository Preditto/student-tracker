import { getSql } from "./db";
import type {
  Department,
  Student,
  StudentFilters,
  Subject,
} from "@/types/student";
import type { StudentFormInput } from "./validation";

interface StudentRow {
  id: number;
  student_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  department_id: number;
  department_name: string;
  department_code: string;
  semester: number;
  admission_year: number;
  profile_image: string | null;
  status: string;
  specialization: string;
  bio: string;
  subjects: Subject[] | null;
  created_at: string | Date;
  updated_at: string | Date;
}

interface DepartmentRow {
  id: number;
  department_name: string;
  department_code: string;
  description: string;
  created_at: string | Date;
  student_count?: string | number;
}

function mapStudentRow(row: StudentRow): Student {
  return {
    id: row.id,
    studentId: row.student_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    departmentId: row.department_id,
    department: row.department_name,
    departmentCode: row.department_code,
    semester: row.semester,
    admissionYear: row.admission_year,
    profileImage: row.profile_image,
    status: row.status,
    specialization: row.specialization,
    bio: row.bio,
    subjects: Array.isArray(row.subjects) ? row.subjects : [],
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

function mapDepartmentRow(row: DepartmentRow): Department {
  return {
    id: row.id,
    departmentName: row.department_name,
    departmentCode: row.department_code,
    description: row.description,
    createdAt: new Date(row.created_at).toISOString(),
    studentCount:
      row.student_count !== undefined ? Number(row.student_count) : undefined,
  };
}

export async function getDepartments(): Promise<Department[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT
      d.id,
      d.department_name,
      d.department_code,
      d.description,
      d.created_at,
      COUNT(s.id)::int AS student_count
    FROM departments d
    LEFT JOIN students s ON s.department_id = d.id
    GROUP BY d.id
    ORDER BY d.department_name ASC
  `) as DepartmentRow[];

  return rows.map(mapDepartmentRow);
}

export async function getStudents(
  filters: StudentFilters = {}
): Promise<Student[]> {
  const sql = getSql();
  const search = filters.search?.trim() || "";
  const departmentId = filters.departmentId ?? null;
  const semester = filters.semester ?? null;
  const likePattern = search ? `%${search}%` : null;

  const rows = (await sql`
    SELECT
      s.id,
      s.student_id,
      s.full_name,
      s.email,
      s.phone,
      s.department_id,
      d.department_name,
      d.department_code,
      s.semester,
      s.admission_year,
      s.profile_image,
      s.status,
      s.specialization,
      s.bio,
      s.subjects,
      s.created_at,
      s.updated_at
    FROM students s
    INNER JOIN departments d ON d.id = s.department_id
    WHERE (
      ${likePattern}::text IS NULL
      OR s.full_name ILIKE ${likePattern}
      OR s.student_id ILIKE ${likePattern}
      OR s.email ILIKE ${likePattern}
    )
    AND (${departmentId}::int IS NULL OR s.department_id = ${departmentId})
    AND (${semester}::int IS NULL OR s.semester = ${semester})
    ORDER BY s.created_at DESC, s.id DESC
  `) as StudentRow[];

  return rows.map(mapStudentRow);
}

export async function getStudentById(
  idOrStudentId: string | number
): Promise<Student | null> {
  const sql = getSql();
  const raw = String(idOrStudentId).trim();
  const isNumericId = /^\d+$/.test(raw);

  const rows = (
    isNumericId
      ? await sql`
          SELECT
            s.id, s.student_id, s.full_name, s.email, s.phone,
            s.department_id, d.department_name, d.department_code,
            s.semester, s.admission_year, s.profile_image,
            s.status, s.specialization, s.bio, s.subjects,
            s.created_at, s.updated_at
          FROM students s
          INNER JOIN departments d ON d.id = s.department_id
          WHERE s.id = ${Number(raw)}
          LIMIT 1
        `
      : await sql`
          SELECT
            s.id, s.student_id, s.full_name, s.email, s.phone,
            s.department_id, d.department_name, d.department_code,
            s.semester, s.admission_year, s.profile_image,
            s.status, s.specialization, s.bio, s.subjects,
            s.created_at, s.updated_at
          FROM students s
          INNER JOIN departments d ON d.id = s.department_id
          WHERE LOWER(s.student_id) = LOWER(${raw})
          LIMIT 1
        `
  ) as StudentRow[];

  return rows.length > 0 ? mapStudentRow(rows[0]) : null;
}

export async function getStudentsByDepartmentName(
  departmentName: string
): Promise<Student[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT
      s.id, s.student_id, s.full_name, s.email, s.phone,
      s.department_id, d.department_name, d.department_code,
      s.semester, s.admission_year, s.profile_image,
      s.status, s.specialization, s.bio, s.subjects,
      s.created_at, s.updated_at
    FROM students s
    INNER JOIN departments d ON d.id = s.department_id
    WHERE LOWER(d.department_name) = LOWER(${departmentName})
    ORDER BY s.full_name ASC
  `) as StudentRow[];

  return rows.map(mapStudentRow);
}

export async function insertStudent(input: StudentFormInput): Promise<Student> {
  const sql = getSql();
  const inserted = (await sql`
    INSERT INTO students (
      student_id,
      full_name,
      email,
      phone,
      department_id,
      semester,
      admission_year,
      profile_image,
      status,
      specialization,
      bio
    )
    VALUES (
      ${input.studentId},
      ${input.fullName},
      ${input.email.toLowerCase()},
      ${input.phone || null},
      ${input.departmentId},
      ${input.semester},
      ${input.admissionYear},
      ${input.profileImage || null},
      ${input.status || "Active Student"},
      ${input.specialization || ""},
      ${input.bio || ""}
    )
    RETURNING id
  `) as { id: number }[];

  const created = await getStudentById(inserted[0].id);
  if (!created) {
    throw new Error("Failed to load newly created student record.");
  }
  return created;
}

export async function updateStudentById(
  id: number,
  input: StudentFormInput
): Promise<Student | null> {
  const sql = getSql();
  const updated = (await sql`
    UPDATE students
    SET
      student_id = ${input.studentId},
      full_name = ${input.fullName},
      email = ${input.email.toLowerCase()},
      phone = ${input.phone || null},
      department_id = ${input.departmentId},
      semester = ${input.semester},
      admission_year = ${input.admissionYear},
      profile_image = ${input.profileImage || null},
      status = ${input.status || "Active Student"},
      specialization = ${input.specialization || ""},
      bio = ${input.bio || ""},
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING id
  `) as { id: number }[];

  if (updated.length === 0) {
    return null;
  }
  return getStudentById(updated[0].id);
}

export async function deleteStudentById(id: number): Promise<boolean> {
  const sql = getSql();
  const deleted = (await sql`
    DELETE FROM students
    WHERE id = ${id}
    RETURNING id
  `) as { id: number }[];

  return deleted.length > 0;
}
