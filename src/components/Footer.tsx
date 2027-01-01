import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-slate-800">Campus Directory</span>
          <span className="text-slate-300">·</span>
          <span>Academic Records System</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="hover:text-indigo-600 transition">
            Students
          </Link>
          <Link href="/departments" className="hover:text-indigo-600 transition">
            Departments
          </Link>
          <Link href="/about" className="hover:text-indigo-600 transition">
            About
          </Link>
          <span className="hidden text-slate-300 sm:inline">·</span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Powered by Neon PostgreSQL
          </span>
        </div>
      </div>
    </footer>
  );
}
