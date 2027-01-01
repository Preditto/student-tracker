export interface Subject {
  code: string;
  name: string;
  credits: number;
}

export interface Department {
  id: number;
  departmentName: string;
  departmentCode: string;
  description: string;
  createdAt: string;
  studentCount?: number;
}

export interface Student {
  id: number;
  studentId: string;
  fullName: string;
  email: string;
  phone: string | null;
  departmentId: number;
  department: string;
  departmentCode: string;
  semester: number;
  admissionYear: number;
  profileImage: string | null;
  status: string;
  specialization: string;
  bio: string;
  subjects: Subject[];
  createdAt: string;
  updatedAt: string;
}

export interface StudentFilters {
  search?: string;
  departmentId?: number | null;
  semester?: number | null;
}

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
