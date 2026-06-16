import { Sparkles } from "lucide-react";

export default function InsightCard({ insights }) {
  const items = insights?.insights || [];

  return (
    <section className="card">
      <div className="flex items-center gap-2">
        <Sparkles size={19} className="text-cyan-600" aria-hidden="true" />
        <h2 className="text-lg font-semibold">AI Insights</h2>
      </div>

      {items.length ? (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="rounded-lg bg-cyan-50 p-3 text-sm text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-100">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted mt-3">Insights will appear after a city search.</p>
      )}
    </section>
  );
}
