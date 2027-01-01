export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 animate-pulse">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-4 w-32 rounded-full bg-indigo-100" />
          <div className="mt-3 h-9 w-56 rounded-lg bg-slate-200" />
          <div className="mt-2 h-4 w-80 rounded bg-slate-200" />
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200/80 bg-white p-5"
          >
            <div className="h-3 w-20 rounded bg-slate-200" />
            <div className="mt-3 h-7 w-14 rounded bg-slate-200" />
          </div>
        ))}
      </div>

      <div className="mb-6 h-16 rounded-2xl border border-slate-200/80 bg-white" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="h-6 w-20 rounded-md bg-slate-200" />
              </div>
              <div className="mt-4 h-5 w-36 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-48 rounded bg-slate-100" />
              <div className="mt-4 flex gap-2">
                <div className="h-5 w-24 rounded-full bg-slate-200" />
                <div className="h-5 w-20 rounded-full bg-slate-100" />
              </div>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-3.5">
              <div className="h-4 w-24 rounded bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
