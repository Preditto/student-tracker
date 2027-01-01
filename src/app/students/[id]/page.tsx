import Link from "next/link";
import { notFound } from "next/navigation";
import { getDepartments, getStudentById } from "@/lib/queries";
import { formatStudyYear } from "@/lib/validation";
import StudentProfileActions from "@/components/StudentProfileActions";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

function getBannerGradient(dept: string) {
  if (dept === "Computer Science") {
    return "from-indigo-600 via-blue-600 to-sky-500";
  }
  if (dept === "Design") {
    return "from-rose-500 via-pink-500 to-orange-400";
  }
  if (dept === "Business") {
    return "from-amber-500 via-orange-500 to-yellow-500";
  }
  return "from-slate-700 via-slate-600 to-slate-500";
}

function getAvatarColor(dept: string) {
  if (dept === "Computer Science") {
    return "bg-indigo-50 text-indigo-700 ring-indigo-200";
  }
  if (dept === "Design") {
    return "bg-rose-50 text-rose-700 ring-rose-200";
  }
  if (dept === "Business") {
    return "bg-amber-50 text-amber-800 ring-amber-200";
  }
  return "bg-slate-100 text-slate-700 ring-slate-200";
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

export default async function StudentProfilePage({ params }: PageProps) {
  const { id } = await params;
  const [student, departments] = await Promise.all([
    getStudentById(id),
    getDepartments(),
  ]);

  if (!student) {
    notFound();
  }

  const studyYear = formatStudyYear(student.semester);
  const totalCredits = student.subjects.reduce(
    (sum, sub) => sum + sub.credits,
    0
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-indigo-600 transition">
              Students
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">
              {student.fullName}
            </span>
          </nav>

          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            <span>←</span>
            <span>Back to Student Directory</span>
          </Link>
        </div>

        <StudentProfileActions student={student} departments={departments} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div
          className={`h-24 w-full bg-gradient-to-r ${getBannerGradient(
            student.department
          )}`}
        />

        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white text-2xl font-bold shadow-md ring-1 ${getAvatarColor(
                  student.department
                )}`}
              >
                {getInitials(student.fullName)}
              </div>

              <div className="pb-1">
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {student.fullName}
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                    {student.studentId}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {student.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${student.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Email Student</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  About
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {student.bio ||
                    "No biography has been added for this student yet."}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Enrolled Subjects
                  </h2>
                  {student.subjects.length > 0 && (
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {totalCredits.toFixed(1)} Total Credits
                    </span>
                  )}
                </div>

                {student.subjects.length > 0 ? (
                  <div className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200/80 bg-white">
                    {student.subjects.map((sub) => (
                      <div
                        key={sub.code}
                        className="flex items-center justify-between gap-4 px-4 py-3.5 text-xs transition hover:bg-slate-50/70"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-800">
                            {sub.code}
                          </span>
                          <span className="font-medium text-slate-700">
                            {sub.name}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-semibold text-slate-600">
                          {sub.credits.toFixed(1)} cr
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-500">
                    No subjects recorded for this semester yet.
                  </div>
                )}
              </div>
            </div>

            <aside className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5">
              <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Academic Snapshot
              </h2>

              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Department
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {student.department}{" "}
                    <span className="font-mono text-xs text-slate-400">
                      ({student.departmentCode})
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Academic Standing
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {studyYear} · Semester {student.semester}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Admission Year
                  </dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {student.admissionYear}
                  </dd>
                </div>

                {student.specialization && (
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Specialization
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {student.specialization}
                    </dd>
                  </div>
                )}

                <div className="border-t border-slate-200/70 pt-4">
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-0.5 truncate font-medium text-indigo-600">
                    <a
                      href={`mailto:${student.email}`}
                      className="hover:underline"
                    >
                      {student.email}
                    </a>
                  </dd>
                </div>

                {student.phone && (
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Phone
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-800">
                      {student.phone}
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
