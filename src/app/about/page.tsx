import Link from "next/link";

const highlights = [
  {
    title: "Neon Serverless PostgreSQL",
    description:
      "Relational schema with foreign-key integrity, indexed search, and parameterized queries executed server-side.",
  },
  {
    title: "Next.js App Router & Server Actions",
    description:
      "Direct server-rendered pages and validated mutations with automatic cache revalidation.",
  },
  {
    title: "End-to-End Type Safety & Zod",
    description:
      "Strict TypeScript models paired with runtime Zod input validation and user-friendly error handling.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-indigo-700 uppercase">
          Platform Overview
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          About Campus Directory
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          An institutional academic records platform for managing student
          profiles, departmental faculties, and real-time directory queries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
          >
            <h2 className="text-sm font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="text-base font-bold text-slate-900">
          Built for Clarity & Reliability
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Campus Directory supports full student lifecycle management—creating
          records, updating academic standing, searching by name, ID, or email,
          and combining department and semester filters—all backed directly by
          Neon PostgreSQL.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          <Link
            href="/"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:from-indigo-700 hover:to-blue-700"
          >
            Open Student Directory
          </Link>
          <Link
            href="/departments"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Explore Departments
          </Link>
        </div>
      </div>
    </div>
  );
}
