import { Compass, Droplets, Eye, Gauge, MapPin, SunMedium, Wind } from "lucide-react";

const metricItems = [
  { key: "humidity", label: "Humidity", unit: "%", icon: Droplets },
  { key: "wind_kph", label: "Wind", unit: "kph", icon: Wind },
  { key: "pressure_mb", label: "Pressure", unit: "mb", icon: Gauge },
  { key: "visibility_km", label: "Visibility", unit: "km", icon: Eye },
  { key: "uv", label: "UV index", unit: "", icon: SunMedium },
  { key: "wind_dir", label: "Direction", unit: "", icon: Compass },
];

export default function WeatherCard({ data }) {
  if (!data) return null;

  const { location, current } = data;

  return (
    <section className="card md:col-span-2">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <MapPin size={16} aria-hidden="true" />
            <span>
              {location.name}, {location.country}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-4">
            {current.icon && (
              <img className="h-16 w-16" src={current.icon} alt={current.condition || "Weather icon"} />
            )}
            <div>
              <p className="text-5xl font-bold tracking-normal">{Math.round(current.temperature_c)}°C</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{current.condition}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm dark:bg-slate-800">
          <p className="font-medium">Feels like {Math.round(current.feels_like_c)}°C</p>
          <p className="text-slate-600 dark:text-slate-400">Updated {current.last_updated}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {metricItems.map(({ key, label, unit, icon: Icon }) => (
          <div key={key} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </div>
            <p className="mt-2 text-xl font-semibold">
              {current[key] ?? "N/A"}
              {current[key] !== null && current[key] !== undefined && unit ? ` ${unit}` : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-2 text-sm text-slate-600 dark:text-slate-400 sm:grid-cols-2">
        <p>Coordinates: {location.lat}, {location.lon}</p>
        <p>Local time: {location.localtime}</p>
      </div>
    </section>
  );
}
