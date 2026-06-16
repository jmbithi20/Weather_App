import { ArrowRight, BarChart3, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="grid min-h-[70vh] items-center gap-10 py-8 lg:grid-cols-[1fr_0.9fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
          Weather Intelligence Dashboard
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl">
          Operational weather data, forecast trends, and practical insights.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Search a city to see live conditions, multi-day trends, saved favorites, and generated recommendations for planning the day.
        </p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-cyan-700"
        >
          Open Dashboard
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {[
          { icon: MapPin, title: "Global Search", text: "Find cities and inspect country, coordinates, and local weather context." },
          { icon: BarChart3, title: "Trend Charts", text: "Compare temperature, humidity, and rain probability in responsive charts." },
          { icon: Sparkles, title: "Dynamic Insights", text: "Recommendations are generated from returned forecast conditions." },
        ].map(({ icon: Icon, title, text }) => (
          <article key={title} className="card">
            <Icon className="text-cyan-600" size={24} aria-hidden="true" />
            <h2 className="mt-4 font-semibold">{title}</h2>
            <p className="muted mt-2">{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
