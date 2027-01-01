import Link from "next/link";
import type { Student } from "@/types/student";
import { formatStudyYear } from "@/lib/validation";

interface StudentCardProps {
  student: Student;
}

function getDepartmentTheme(dept: string) {
  if (dept === "Computer Science") {
    return {
      avatar: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
      badge: "border-indigo-200/80 bg-indigo-50/70 text-indigo-700",
    };
  }
  if (dept === "Design") {
    return {
      avatar: "bg-rose-50 text-rose-700 ring-rose-200/80",
      badge: "border-rose-200/80 bg-rose-50/70 text-rose-700",
    };
  }
  if (dept === "Business") {
    return {
      avatar: "bg-amber-50 text-amber-800 ring-amber-200/80",
      badge: "border-amber-200/80 bg-amber-50/70 text-amber-800",
    };
  }
  return {
    avatar: "bg-slate-100 text-slate-700 ring-slate-200",
    badge: "border-slate-200 bg-slate-50 text-slate-700",
  };
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function StudentCard({ student }: StudentCardProps) {
  const theme = getDepartmentTheme(student.department);
  const isGraduating = student.status.toLowerCase().includes("graduating");

  return (
    <Link
      href={`/students/${student.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ring-1 ring-inset ${theme.avatar}`}
          >
            {getInitials(student.fullName)}
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
              {student.studentId}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                isGraduating
                  ? "bg-amber-50 text-amber-700"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isGraduating ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              {student.status}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900 transition group-hover:text-indigo-600">
          {student.fullName}
        </h3>

        <p className="mt-0.5 truncate text-xs text-slate-500">
          {student.email}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}
          >
            {student.department}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {formatStudyYear(student.semester)} · Sem {student.semester}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
        <span className="truncate text-slate-400">
          {student.specialization || `Class of ${student.admissionYear + 4}`}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-indigo-600 transition group-hover:text-indigo-700">
          <span>Profile</span>
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
