import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
        404 · Record Not Found
      </span>

      <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Student or department not found
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
        The requested directory entry or route could not be located. It may have
        been removed or the identifier might be invalid.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 transition"
        >
          Return to Student Directory
        </Link>
        <Link
          href="/departments"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition"
        >
          Browse Departments
        </Link>
      </div>
    </div>
  );
}
