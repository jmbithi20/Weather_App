import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function chartData(forecast) {
  return (forecast?.forecast || []).map((day) => ({
    date: day.date.slice(5),
    avgTemp: day.avg_temp_c,
    maxTemp: day.max_temp_c,
    minTemp: day.min_temp_c,
    humidity: day.avg_humidity,
    rain: day.daily_chance_of_rain,
  }));
}

export default function TemperatureChart({ forecast }) {
  const data = chartData(forecast);

  if (!data.length) return null;

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h2 className="text-lg font-semibold">Temperature Trend</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="maxTemp" name="Max °C" stroke="#0891b2" fill="#67e8f9" />
              <Area type="monotone" dataKey="minTemp" name="Min °C" stroke="#0f766e" fill="#99f6e4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold">Humidity and Rain</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="humidity" name="Humidity %" stroke="#2563eb" strokeWidth={2} />
              <Line type="monotone" dataKey="rain" name="Rain chance %" stroke="#f97316" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
