"use client";

import { useState, useTransition, useEffect } from "react";
import type { Department, Student } from "@/types/student";
import {
  createStudentAction,
  updateStudentAction,
} from "@/app/actions/students";

interface StudentFormModalProps {
  isOpen: boolean;
  departments: Department[];
  student?: Student | null;
  onClose: () => void;
  onSaved: (student: Student, mode: "create" | "edit") => void;
}

export default function StudentFormModal({
  isOpen,
  departments,
  student,
  onClose,
  onSaved,
}: StudentFormModalProps) {
  const isEdit = Boolean(student);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[] | undefined>
  >({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isPending) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isPending, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const payload = {
      studentId: String(formData.get("studentId") || ""),
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      departmentId: String(formData.get("departmentId") || ""),
      semester: String(formData.get("semester") || "1"),
      admissionYear: String(
        formData.get("admissionYear") || new Date().getFullYear()
      ),
      profileImage: String(formData.get("profileImage") || ""),
      status: String(formData.get("status") || "Active Student"),
      specialization: String(formData.get("specialization") || ""),
      bio: String(formData.get("bio") || ""),
    };

    startTransition(async () => {
      const result = student
        ? await updateStudentAction(student.id, payload)
        : await createStudentAction(payload);

      if (!result.success || !result.data) {
        setError(result.error || "Unable to save student.");
        setFieldErrors(result.fieldErrors || {});
        return;
      }

      onSaved(result.data, isEdit ? "edit" : "create");
      onClose();
    });
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isPending) onClose();
      }}
    >
      <div className="animate-fade-in-up max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div>
            <h2
              id="student-modal-title"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              {isEdit ? "Edit Student Record" : "Add New Student"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {isEdit
                ? "Changes are validated and saved directly to Neon PostgreSQL."
                : "Fill in the details below to enroll a new student."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div>
            <h3 className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Identity & Contact
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Student ID <span className="text-rose-500">*</span>
                </label>
                <input
                  name="studentId"
                  defaultValue={student?.studentId || ""}
                  placeholder="e.g. STU-1400"
                  required
                  className={`${inputClass} font-mono`}
                />
                {fieldErrors.studentId?.[0] && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.studentId[0]}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  name="fullName"
                  defaultValue={student?.fullName || ""}
                  placeholder="e.g. Maya Patel"
                  required
                  className={inputClass}
                />
                {fieldErrors.fullName?.[0] && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.fullName[0]}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  defaultValue={student?.email || ""}
                  placeholder="student@campus.edu"
                  required
                  className={inputClass}
                />
                {fieldErrors.email?.[0] && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.email[0]}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  name="phone"
                  defaultValue={student?.phone || ""}
                  placeholder="+1-555-0100"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Academic Placement
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Department <span className="text-rose-500">*</span>
                </label>
                <select
                  name="departmentId"
                  defaultValue={
                    student?.departmentId ?? departments[0]?.id ?? ""
                  }
                  required
                  className={inputClass}
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.departmentName}
                    </option>
                  ))}
                </select>
                {fieldErrors.departmentId?.[0] && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.departmentId[0]}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Semester <span className="text-rose-500">*</span>
                </label>
                <select
                  name="semester"
                  defaultValue={student?.semester ?? 1}
                  required
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Admission Year <span className="text-rose-500">*</span>
                </label>
                <input
                  name="admissionYear"
                  type="number"
                  min={1950}
                  max={2100}
                  defaultValue={
                    student?.admissionYear ?? new Date().getFullYear()
                  }
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Specialization
                </label>
                <input
                  name="specialization"
                  defaultValue={student?.specialization || ""}
                  placeholder="e.g. Web Development"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Status
                </label>
                <select
                  name="status"
                  defaultValue={student?.status || "Active Student"}
                  className={inputClass}
                >
                  <option value="Active Student">Active Student</option>
                  <option value="Graduating Senior">Graduating Senior</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Alumni">Alumni</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Academic Bio
            </label>
            <textarea
              name="bio"
              rows={3}
              defaultValue={student?.bio || ""}
              placeholder="Research interests, projects, or campus activities..."
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:from-indigo-700 hover:to-blue-700 disabled:opacity-60"
            >
              {isPending && (
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              {isEdit ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
