import type { Department } from "@/types/student";

interface DepartmentFilterProps {
  selectedDepartmentId: string;
  departments: Department[];
  onChange: (departmentId: string) => void;
}

export default function DepartmentFilter({
  selectedDepartmentId,
  departments,
  onChange,
}: DepartmentFilterProps) {
  return (
    <div className="relative">
      <select
        id="department-select"
        aria-label="Filter by department"
        value={selectedDepartmentId}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      >
        <option value="All">All Departments</option>
        {departments.map((dept) => (
          <option key={dept.id} value={String(dept.id)}>
            {dept.departmentName}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
