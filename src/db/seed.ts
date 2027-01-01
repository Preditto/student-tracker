import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { neon } from "@neondatabase/serverless";

const seedDepartments = [
  {
    departmentName: "Computer Science",
    departmentCode: "CS",
    description:
      "Software engineering, artificial intelligence, algorithms, and systems infrastructure.",
  },
  {
    departmentName: "Design",
    departmentCode: "DS",
    description:
      "User experience research, visual communication, interaction design, and product prototyping.",
  },
  {
    departmentName: "Business",
    departmentCode: "BU",
    description:
      "Strategic management, financial technology, international entrepreneurship, and analytics.",
  },
];

const seedStudents = [
  {
    studentId: "STU-1042",
    fullName: "Aarav Mehta",
    email: "aarav.mehta@campus.edu",
    phone: "+91-98201-01042",
    departmentCode: "CS",
    semester: 5,
    admissionYear: 2022,
    status: "Active Student",
    specialization: "Web Development",
    bio: "Aarav is an undergraduate researcher focusing on distributed systems and cloud architecture. When not coding in Rust or Go, he mentors first-year engineering students in algorithm fundamentals.",
    subjects: [
      { code: "CS-301", name: "Distributed Systems & Microservices", credits: 4.0 },
      { code: "CS-340", name: "Web Application Architecture", credits: 4.0 },
      { code: "CS-280", name: "Algorithms & Complexity", credits: 3.5 },
    ],
  },
  {
    studentId: "STU-1089",
    fullName: "Ananya Iyer",
    email: "ananya.iyer@campus.edu",
    phone: "+91-98201-01089",
    departmentCode: "DS",
    semester: 3,
    admissionYear: 2023,
    status: "Active Student",
    specialization: "User Experience Design",
    bio: "Ananya specializes in design systems, accessibility patterns, and human-computer interaction. She leads the student UX chapter and conducts usability workshops.",
    subjects: [
      { code: "DS-201", name: "Visual Interface Architecture", credits: 4.0 },
      { code: "DS-220", name: "Typography & Layout Systems", credits: 3.0 },
      { code: "CS-105", name: "Fundamentals of Web Design", credits: 3.5 },
    ],
  },
  {
    studentId: "STU-1120",
    fullName: "Rohan Kulkarni",
    email: "rohan.kulkarni@campus.edu",
    phone: "+91-98201-01120",
    departmentCode: "BU",
    semester: 7,
    admissionYear: 2021,
    status: "Graduating Senior",
    specialization: "Technology Venture",
    bio: "Rohan is passionate about product strategy, financial technology, and tech startups. He has interned in venture analysis and directs the student entrepreneurship fund.",
    subjects: [
      { code: "BU-401", name: "Technology Venture Management", credits: 4.0 },
      { code: "BU-415", name: "Corporate Finance & Valuation", credits: 3.5 },
      { code: "CS-110", name: "Data Analytics for Business", credits: 3.0 },
    ],
  },
  {
    studentId: "STU-1155",
    fullName: "Priya Sharma",
    email: "priya.sharma@campus.edu",
    phone: "+91-98201-01155",
    departmentCode: "CS",
    semester: 1,
    admissionYear: 2024,
    status: "Active Student",
    specialization: "Web Development",
    bio: "Priya is an enthusiastic first-year programmer fascinated by artificial intelligence, competitive programming, and robotics algorithms.",
    subjects: [
      { code: "CS-101", name: "Introduction to Computer Science", credits: 4.0 },
      { code: "MA-151", name: "Discrete Mathematics", credits: 4.0 },
      { code: "PH-110", name: "Mechanics and Computing Lab", credits: 3.0 },
    ],
  },
  {
    studentId: "STU-1201",
    fullName: "Arjun Nair",
    email: "arjun.nair@campus.edu",
    phone: "+91-98201-01201",
    departmentCode: "DS",
    semester: 5,
    admissionYear: 2022,
    status: "Active Student",
    specialization: "Motion & Media",
    bio: "Arjun focuses on interactive 3D media, kinetic typography, and motion design. He frequently collaborates with engineering students on interactive campus experiences.",
    subjects: [
      { code: "DS-310", name: "Motion Design & Spatial Interfaces", credits: 4.0 },
      { code: "DS-325", name: "User Research Methodologies", credits: 3.5 },
      { code: "CS-240", name: "Creative Coding for Web", credits: 3.5 },
    ],
  },
  {
    studentId: "STU-1244",
    fullName: "Kavya Reddy",
    email: "kavya.reddy@campus.edu",
    phone: "+91-98201-01244",
    departmentCode: "BU",
    semester: 3,
    admissionYear: 2023,
    status: "Active Student",
    specialization: "Supply Chain",
    bio: "Kavya studies international commerce and supply chain analytics. She is an active member of the university debate council and organizes global trade seminars.",
    subjects: [
      { code: "BU-210", name: "International Business Systems", credits: 3.5 },
      { code: "BU-240", name: "Supply Chain Modeling", credits: 4.0 },
      { code: "EC-202", name: "Macroeconomic Principles", credits: 3.0 },
    ],
  },
  {
    studentId: "STU-1310",
    fullName: "Vikram Deshmukh",
    email: "vikram.deshmukh@campus.edu",
    phone: "+91-98201-01310",
    departmentCode: "CS",
    semester: 7,
    admissionYear: 2021,
    status: "Graduating Senior",
    specialization: "Web Development",
    bio: "Vikram concentrates on cybersecurity, network cryptography, and decentralized applications. He has published research on consensus mechanisms in distributed ledgers.",
    subjects: [
      { code: "CS-440", name: "Applied Cryptography", credits: 4.0 },
      { code: "CS-460", name: "Cloud Security & Defense", credits: 4.0 },
      { code: "CS-490", name: "Senior Capstone Engineering", credits: 4.0 },
    ],
  },
  {
    studentId: "STU-1388",
    fullName: "Meera Joshi",
    email: "meera.joshi@campus.edu",
    phone: "+91-98201-01388",
    departmentCode: "CS",
    semester: 3,
    admissionYear: 2023,
    status: "Active Student",
    specialization: "Web Development",
    bio: "Meera is deeply interested in full-stack web applications, database performance, and reactive frontend architectures. She contributes to several open-source libraries.",
    subjects: [
      { code: "CS-220", name: "Data Structures & Algorithms", credits: 4.0 },
      { code: "CS-260", name: "Database Engineering & SQL", credits: 3.5 },
      { code: "CS-235", name: "Software Engineering Principles", credits: 3.5 },
    ],
  },
];

async function seed() {
  const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is missing. Set it in .env.local first.");
  }

  const sql = neon(databaseUrl);

  console.log("Seeding departments...");
  const deptMap = new Map<string, number>();

  for (const dept of seedDepartments) {
    const rows = (await sql`
      INSERT INTO departments (department_name, department_code, description)
      VALUES (${dept.departmentName}, ${dept.departmentCode}, ${dept.description})
      ON CONFLICT (department_code) DO UPDATE
        SET department_name = EXCLUDED.department_name,
            description = EXCLUDED.description
      RETURNING id, department_code
    `) as { id: number; department_code: string }[];

    deptMap.set(rows[0].department_code, rows[0].id);
  }

  console.log("Seeding students...");
  for (const student of seedStudents) {
    const deptId = deptMap.get(student.departmentCode);
    if (!deptId) {
      throw new Error(`Department code not found: ${student.departmentCode}`);
    }

    await sql`
      INSERT INTO students (
        student_id, full_name, email, phone, department_id,
        semester, admission_year, status, specialization, bio, subjects
      )
      VALUES (
        ${student.studentId},
        ${student.fullName},
        ${student.email},
        ${student.phone},
        ${deptId},
        ${student.semester},
        ${student.admissionYear},
        ${student.status},
        ${student.specialization},
        ${student.bio},
        ${JSON.stringify(student.subjects)}::jsonb
      )
      ON CONFLICT (student_id) DO UPDATE
        SET full_name = EXCLUDED.full_name,
            email = EXCLUDED.email,
            phone = EXCLUDED.phone,
            department_id = EXCLUDED.department_id,
            semester = EXCLUDED.semester,
            admission_year = EXCLUDED.admission_year,
            status = EXCLUDED.status,
            specialization = EXCLUDED.specialization,
            bio = EXCLUDED.bio,
            subjects = EXCLUDED.subjects,
            updated_at = NOW()
    `;
  }

  console.log("Seed completed successfully.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
