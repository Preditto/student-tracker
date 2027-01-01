import { z } from "zod";

export const studentFormSchema = z.object({
  studentId: z
    .string()
    .trim()
    .min(2, "Student ID is required (min 2 characters).")
    .max(32, "Student ID must be 32 characters or fewer.")
    .regex(
      /^[A-Za-z0-9-]+$/,
      "Student ID may only contain letters, numbers, and hyphens."
    ),
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is required (min 2 characters).")
    .max(150, "Full name must be 150 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email must be 255 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer.")
    .optional()
    .or(z.literal("")),
  departmentId: z.coerce
    .number()
    .int("Please select a valid department.")
    .positive("Please select a department."),
  semester: z.coerce
    .number()
    .int("Semester must be a whole number.")
    .min(1, "Semester must be between 1 and 12.")
    .max(12, "Semester must be between 1 and 12."),
  admissionYear: z.coerce
    .number()
    .int("Admission year must be a whole year.")
    .min(1950, "Admission year must be 1950 or later.")
    .max(2100, "Admission year must be 2100 or earlier."),
  profileImage: z
    .string()
    .trim()
    .url("Profile image must be a valid URL.")
    .optional()
    .or(z.literal("")),
  status: z
    .string()
    .trim()
    .min(1, "Status is required.")
    .max(60)
    .default("Active Student"),
  specialization: z.string().trim().max(120).optional().or(z.literal("")),
  bio: z.string().trim().max(2000).optional().or(z.literal("")),
});

export type StudentFormInput = z.infer<typeof studentFormSchema>;

export function formatStudyYear(semester: number): string {
  const year = Math.ceil(semester / 2);
  if (year === 1) return "1st Year";
  if (year === 2) return "2nd Year";
  if (year === 3) return "3rd Year";
  return `${year}th Year`;
}
