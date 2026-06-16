export default function Loader() {
  return (
    <div className="grid gap-4 md:grid-cols-3" aria-label="Loading weather data">
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <div key={item} className="card animate-pulse">
          <div className="mb-5 h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 space-y-3">
            <div className="h-3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
