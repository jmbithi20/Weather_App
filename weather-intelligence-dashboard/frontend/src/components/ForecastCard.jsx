export default function ForecastCard({ forecast }) {
  const days = forecast?.forecast || [];

  if (!days.length) {
    return (
      <section className="card">
        <h2 className="text-lg font-semibold">Forecast</h2>
        <p className="muted mt-2">Search for a city to see the forecast.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Forecast</h2>
      <div className="mt-4 space-y-3">
        {days.map((day) => (
          <article key={day.date} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="flex items-center gap-3">
              {day.icon && <img className="h-10 w-10" src={day.icon} alt={day.condition || "Forecast icon"} />}
              <div>
                <p className="font-medium">{day.date}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{day.condition}</p>
              </div>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold">{Math.round(day.max_temp_c)}° / {Math.round(day.min_temp_c)}°</p>
              <p className="text-slate-500 dark:text-slate-400">{day.daily_chance_of_rain}% rain</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
