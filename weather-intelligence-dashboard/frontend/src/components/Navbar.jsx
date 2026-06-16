import { CloudSun, Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

import { useLocalStorage } from "../hooks/useLocalStorage.js";

export default function Navbar() {
  const [theme, setTheme] = useLocalStorage("wid-theme", "light");
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-600 text-white">
            <CloudSun size={22} aria-hidden="true" />
          </span>
          <span>Weather Intelligence</span>
        </Link>
        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium ${isActive ? "bg-slate-200 dark:bg-slate-800" : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium ${isActive ? "bg-slate-200 dark:bg-slate-800" : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"}`
            }
          >
            Dashboard
          </NavLink>
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
