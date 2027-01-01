"use client";

import { useState, useEffect, useTransition, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import type { Department, Student } from "@/types/student";
import { searchStudentsAction } from "@/app/actions/students";
import { formatStudyYear } from "@/lib/validation";
import SearchInput from "./SearchInput";
import DepartmentFilter from "./DepartmentFilter";
import SemesterFilter from "./SemesterFilter";
import StudentGrid from "./StudentGrid";
import EmptyState from "./EmptyState";
import StudentFormModal from "./StudentFormModal";

interface StudentDirectoryProps {
  initialStudents: Student[];
  departments: Department[];
}

function DirectoryContent({
  initialStudents,
  departments,
}: StudentDirectoryProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDeptParam = searchParams.get("department") || "All";

  const resolvedInitialDeptId = (() => {
    if (initialDeptParam === "All") return "All";
    const byName = departments.find(
      (d) =>
        d.departmentName.toLowerCase() === initialDeptParam.toLowerCase() ||
        String(d.id) === initialDeptParam
    );
    return byName ? String(byName.id) : "All";
  })();

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(
    resolvedInitialDeptId
  );
  const [selectedSemester, setSelectedSemester] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetchFiltered = useCallback(
    (search: string, deptId: string, semester: string) => {
      setError(null);
      startTransition(async () => {
        const result = await searchStudentsAction({
          search: search.trim() || undefined,
          departmentId: deptId === "All" ? null : Number(deptId),
          semester: semester === "All" ? null : Number(semester),
        });

        if (!result.success || !result.data) {
          setError(result.error || "Failed to load students.");
          return;
        }
        setStudents(result.data);
      });
    },
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFiltered(searchQuery, selectedDepartmentId, selectedSemester);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedDepartmentId, selectedSemester, fetchFiltered]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedDepartmentId !== "All" ||
    selectedSemester !== "All";

  const selectedDeptName =
    selectedDepartmentId === "All"
      ? null
      : departments.find((d) => String(d.id) === selectedDepartmentId)
          ?.departmentName;

  const handleReset = () => {
    setSearchQuery("");
    setSelectedDepartmentId("All");
    setSelectedSemester("All");
  };

  return (
    <div>
      {feedback && (
        <div className="animate-fade-in-up mb-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
              ✓
            </span>
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-emerald-600 hover:text-emerald-800"
            aria-label="Dismiss message"
          >
            ✕
          </button>
        </div>
      )}

      {error && (
        <div className="animate-fade-in-up mb-4 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 shadow-xs">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="text-rose-500 hover:text-rose-700"
            aria-label="Dismiss error"
          >
            ✕
          </button>
        </div>
      )}

      <div className="mb-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />

          <div className="flex flex-wrap items-center gap-2.5">
            <DepartmentFilter
              selectedDepartmentId={selectedDepartmentId}
              departments={departments}
              onChange={setSelectedDepartmentId}
            />
            <SemesterFilter
              selectedSemester={selectedSemester}
              onChange={setSelectedSemester}
            />

            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

            <div
              className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "grid"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                aria-label="Grid view"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "list"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                aria-label="List view"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setFeedback(null);
                setIsAddOpen(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:from-indigo-700 hover:to-blue-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Student</span>
            </button>
          </div>
        </div>

        {(hasActiveFilters || isPending) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {selectedDeptName && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-medium text-indigo-700">
                  Department: {selectedDeptName}
                  <button
                    type="button"
                    onClick={() => setSelectedDepartmentId("All")}
                    className="hover:text-indigo-900"
                    aria-label="Clear department filter"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedSemester !== "All" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-medium text-sky-700">
                  Semester {selectedSemester}
                  <button
                    type="button"
                    onClick={() => setSelectedSemester("All")}
                    className="hover:text-sky-900"
                    aria-label="Clear semester filter"
                  >
                    ×
                  </button>
                </span>
              )}
              {searchQuery.trim() && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                  Query: &ldquo;{searchQuery.trim()}&rdquo;
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="hover:text-slate-900"
                    aria-label="Clear search query"
                  >
                    ×
                  </button>
                </span>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
                >
                  Reset all
                </button>
              )}
            </div>

            {isPending && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
                Syncing with Neon...
              </span>
            )}
          </div>
        )}
      </div>

      {students.length > 0 ? (
        viewMode === "grid" ? (
          <StudentGrid students={students} />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Student</th>
                    <th className="px-5 py-3.5">ID</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5">Semester</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((student) => (
                    <tr
                      key={student.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-900">
                          {student.fullName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {student.email}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">
                        {student.studentId}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-full border border-indigo-200/70 bg-indigo-50/70 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                          {student.department}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-medium text-slate-600">
                        Sem {student.semester} ·{" "}
                        {formatStudyYear(student.semester)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          {student.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/students/${student.id}`}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition"
                        >
                          View profile →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <EmptyState onReset={handleReset} />
      )}

      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs text-slate-500 sm:flex-row">
        <span>
          Showing{" "}
          <span className="font-semibold text-slate-800">{students.length}</span>{" "}
          {students.length === 1 ? "student record" : "student records"}
        </span>
        <span className="text-slate-400">
          Real-time query against Neon PostgreSQL
        </span>
      </div>

      <StudentFormModal
        isOpen={isAddOpen}
        departments={departments}
        onClose={() => setIsAddOpen(false)}
        onSaved={(savedStudent) => {
          setFeedback(
            `Added ${savedStudent.fullName} (${savedStudent.studentId}) to the directory.`
          );
          fetchFiltered(searchQuery, selectedDepartmentId, selectedSemester);
          router.refresh();
        }}
      />
    </div>
  );
}

export default function StudentDirectory({
  initialStudents,
  departments,
}: StudentDirectoryProps) {
  return (
    <Suspense
      fallback={
        <div className="h-44 animate-pulse rounded-2xl bg-slate-100" />
      }
    >
      <DirectoryContent
        initialStudents={initialStudents}
        departments={departments}
      />
    </Suspense>
  );
}
