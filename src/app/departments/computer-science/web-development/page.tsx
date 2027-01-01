import Link from "next/link";
import { getStudentsByDepartmentName } from "@/lib/queries";
import { formatStudyYear } from "@/lib/validation";

export const dynamic = "force-dynamic";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function WebDevelopmentDepartmentPage() {
  const trackStudents = await getStudentsByDepartmentName("Computer Science");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-slate-500"
        >
          <Link href="/departments" className="hover:text-indigo-600 transition">
            Departments
          </Link>
          <span>/</span>
          <Link href="/departments" className="hover:text-indigo-600 transition">
            Computer Science
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-900">Web Development</span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Link
            href="/departments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition"
          >
            <span>←</span>
            <span>Back to Departments</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            <span>View full student directory</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="h-2 w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                  Web Development
                </h1>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-700">
                  Computer Science Track
                </span>
              </div>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                Focusing on modern frontend architectures, full-stack
                frameworks, reactive interfaces, and distributed web APIs.
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Track Code
              </span>
              <span className="mt-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-bold text-slate-700">
                CS-SPEC-04
              </span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50/80 p-3.5">
              <span className="text-[11px] font-medium text-slate-500">
                Academic Lead
              </span>
              <p className="mt-1 text-xs font-bold text-slate-900">
                Prof. Rajeshwari Nair
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/80 p-3.5">
              <span className="text-[11px] font-medium text-slate-500">
                Primary Core Lab
              </span>
              <p className="mt-1 text-xs font-bold text-slate-900">
                Turing Hall 408
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/80 p-3.5">
              <span className="text-[11px] font-medium text-slate-500">
                Active Enrollment
              </span>
              <p className="mt-1 text-xs font-bold text-slate-900">
                {trackStudents.length} Enrolled Students
              </p>
            </div>

            <div className="rounded-xl bg-slate-50/80 p-3.5">
              <span className="text-[11px] font-medium text-slate-500">
                Curriculum Cycle
              </span>
              <p className="mt-1 text-xs font-bold text-slate-900">
                2024–2025 Revised
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-slate-900">
              Students in Computer Science
            </h2>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              {trackStudents.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {trackStudents.map((student) => (
            <Link
              key={student.id}
              href={`/students/${student.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700 ring-1 ring-inset ring-indigo-200/80">
                    {getInitials(student.fullName)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 transition group-hover:text-indigo-600">
                      {student.fullName}
                    </h3>
                    <span className="font-mono text-xs text-slate-500">
                      {student.studentId}
                    </span>
                  </div>
                </div>

                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {formatStudyYear(student.semester)}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="text-slate-500">
                  {student.specialization || "Web Development"}
                </span>

                <span className="font-semibold text-indigo-600 transition group-hover:text-indigo-800">
                  View profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
