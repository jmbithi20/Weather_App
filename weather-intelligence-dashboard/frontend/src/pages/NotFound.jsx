import { Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="grid min-h-[65vh] place-items-center text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-normal">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-300">
          The route you opened does not exist in this dashboard.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-700"
        >
          <Home size={18} aria-hidden="true" />
          Go Home
        </Link>
      </div>
    </section>
  );
}
