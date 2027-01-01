export default function StudentLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 animate-pulse">
      <div className="mb-6 h-5 w-44 rounded bg-slate-200" />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-24 w-full bg-slate-200" />
        <div className="px-6 pb-8 sm:px-8">
          <div className="-mt-10 flex items-end gap-4">
            <div className="h-20 w-20 rounded-2xl border-4 border-white bg-slate-200" />
            <div className="space-y-2 pb-1">
              <div className="h-7 w-52 rounded bg-slate-200" />
              <div className="h-4 w-36 rounded bg-slate-100" />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="h-4 w-20 rounded bg-slate-200" />
              <div className="h-16 w-full rounded bg-slate-100" />
              <div className="h-32 w-full rounded-xl bg-slate-100" />
            </div>
            <div className="h-64 rounded-2xl bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
