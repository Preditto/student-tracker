export interface DbErrorLike {
  code?: string;
  constraint?: string;
  detail?: string;
  message?: string;
}

export function getFriendlyDbError(error: unknown): string {
  const err = error as DbErrorLike | null;

  if (err?.code === "23505") {
    const detail = (err.detail || err.constraint || "").toLowerCase();
    if (detail.includes("student_id")) {
      return "A student with this Student ID already exists.";
    }
    if (detail.includes("email")) {
      return "A student with this email address already exists.";
    }
    return "A record with this unique value already exists.";
  }

  if (err?.code === "23503") {
    return "Selected department does not exist or cannot be modified.";
  }

  if (err?.code === "22P02") {
    return "Invalid input format provided.";
  }

  return "A database error occurred. Please try again.";
}
