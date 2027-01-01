interface SemesterFilterProps {
  selectedSemester: string;
  onChange: (semester: string) => void;
}

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function SemesterFilter({
  selectedSemester,
  onChange,
}: SemesterFilterProps) {
  return (
    <div className="relative">
      <select
        id="semester-select"
        aria-label="Filter by semester"
        value={selectedSemester}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      >
        <option value="All">All Semesters</option>
        {SEMESTERS.map((sem) => (
          <option key={sem} value={String(sem)}>
            Semester {sem}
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
