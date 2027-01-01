"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Department, Student } from "@/types/student";
import { deleteStudentAction } from "@/app/actions/students";
import StudentFormModal from "./StudentFormModal";

interface StudentProfileActionsProps {
  student: Student;
  departments: Department[];
}

export default function StudentProfileActions({
  student,
  departments,
}: StudentProfileActionsProps) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isConfirmDelete, setIsConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    setError(null);
    startTransition(async () => {
      const result = await deleteStudentAction(student.id);
      if (!result.success) {
        setError(result.error || "Failed to delete student.");
        return;
      }
      router.push("/");
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setFeedback(null);
            setIsEditOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-indigo-300 hover:text-indigo-600"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span>Edit Profile</span>
        </button>

        {!isConfirmDelete ? (
          <button
            type="button"
            onClick={() => setIsConfirmDelete(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Delete</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/80 p-1">
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
            >
              {isPending ? "Deleting..." : "Confirm Delete"}
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmDelete(false)}
              disabled={isPending}
              className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {feedback && (
        <p className="text-xs font-medium text-emerald-700">{feedback}</p>
      )}
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

      <StudentFormModal
        isOpen={isEditOpen}
        departments={departments}
        student={student}
        onClose={() => setIsEditOpen(false)}
        onSaved={() => {
          setFeedback("Student profile updated.");
          router.refresh();
        }}
      />
    </div>
  );
}
