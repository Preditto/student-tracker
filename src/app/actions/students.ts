"use server";

import { revalidatePath } from "next/cache";
import {
  deleteStudentById,
  getStudents,
  insertStudent,
  updateStudentById,
} from "@/lib/queries";
import { studentFormSchema } from "@/lib/validation";
import { getFriendlyDbError } from "@/lib/errors";
import type {
  ActionResult,
  Student,
  StudentFilters,
} from "@/types/student";

export async function searchStudentsAction(
  filters: StudentFilters
): Promise<ActionResult<Student[]>> {
  try {
    const data = await getStudents(filters);
    return { success: true, data };
  } catch (error) {
    console.error("Failed to fetch students:", error);
    return { success: false, error: getFriendlyDbError(error) };
  }
}

export async function createStudentAction(
  rawInput: unknown
): Promise<ActionResult<Student>> {
  const parsed = studentFormSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const student = await insertStudent(parsed.data);
    revalidatePath("/");
    revalidatePath("/departments");
    revalidatePath("/departments/computer-science/web-development");
    return { success: true, data: student };
  } catch (error) {
    console.error("Failed to create student:", error);
    return { success: false, error: getFriendlyDbError(error) };
  }
}

export async function updateStudentAction(
  id: number,
  rawInput: unknown
): Promise<ActionResult<Student>> {
  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, error: "Invalid student record ID." };
  }

  const parsed = studentFormSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const student = await updateStudentById(id, parsed.data);
    if (!student) {
      return { success: false, error: "Student record was not found." };
    }
    revalidatePath("/");
    revalidatePath(`/students/${id}`);
    revalidatePath(`/students/${student.studentId}`);
    revalidatePath("/departments");
    revalidatePath("/departments/computer-science/web-development");
    return { success: true, data: student };
  } catch (error) {
    console.error("Failed to update student:", error);
    return { success: false, error: getFriendlyDbError(error) };
  }
}

export async function deleteStudentAction(
  id: number
): Promise<ActionResult<void>> {
  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, error: "Invalid student record ID." };
  }

  try {
    const deleted = await deleteStudentById(id);
    if (!deleted) {
      return { success: false, error: "Student record was not found." };
    }
    revalidatePath("/");
    revalidatePath("/departments");
    revalidatePath("/departments/computer-science/web-development");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete student:", error);
    return { success: false, error: getFriendlyDbError(error) };
  }
}
