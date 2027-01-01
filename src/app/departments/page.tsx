import Link from "next/link";
import { getDepartments } from "@/lib/queries";

export const dynamic = "force-dynamic";

function getDeptStyle(code: string) {
  if (code === "CS") {
    return {
      badge: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
      bar: "bg-indigo-600",
    };
  }
  if (code === "DS") {
    return {
      badge: "bg-rose-50 text-rose-700 ring-rose-200/80",
      bar: "bg-rose-500",
    };
  }
  if (code === "BU") {
    return {
      badge: "bg-amber-50 text-amber-800 ring-amber-200/80",
      bar: "bg-amber-500",
    };
  }
  return {
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    bar: "bg-slate-600",
  };
}

export default async function DepartmentsPage() {
  const departments = await getDepartments();
  const totalStudents = departments.reduce(
    (sum, d) => sum + (d.studentCount ?? 0),
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-indigo-700 uppercase">
            Academic Structure
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Departments & Faculties
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-600">
            Explore active academic faculties, curriculum areas, and live
            student enrollment counts.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-indigo-600" />
          <span>
            {departments.length} Faculties · {totalStudents} Enrolled
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {departments.map((dept) => {
          const count = dept.studentCount ?? 0;
          const share =
            totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
          const style = getDeptStyle(dept.departmentCode);
          const href =
            dept.departmentCode === "CS"
              ? "/departments/computer-science/web-development"
              : `/?department=${encodeURIComponent(dept.departmentName)}`;

          return (
            <div
              key={dept.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-bold ring-1 ring-inset ${style.badge}`}
                  >
                    {dept.departmentCode}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {count} {count === 1 ? "Student" : "Students"}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                  {dept.departmentName}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {dept.description}
                </p>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500">
                    <span>Enrollment share</span>
                    <span className="font-semibold text-slate-700">
                      {share}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${style.bar}`}
                      style={{ width: `${Math.max(share, 6)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
                >
                  <span>View enrolled students</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
