import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar({ initialCity = "", onSearch, disabled = false }) {
  const [value, setValue] = useState(initialCity);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="city-search">
        Search city
      </label>
      <input
        id="city-search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search any city"
        className="min-h-12 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-base outline-none ring-cyan-500 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
      />
      <button
        type="submit"
        disabled={disabled}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan-600 px-5 font-semibold text-white shadow-sm transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Search size={18} aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
