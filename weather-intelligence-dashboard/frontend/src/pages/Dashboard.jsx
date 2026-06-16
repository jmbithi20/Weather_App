import { Heart, X } from "lucide-react";
import { useEffect } from "react";

import ErrorMessage from "../components/ErrorMessage.jsx";
import ForecastCard from "../components/ForecastCard.jsx";
import InsightCard from "../components/InsightCard.jsx";
import Loader from "../components/Loader.jsx";
import SearchBar from "../components/SearchBar.jsx";
import TemperatureChart from "../components/TemperatureChart.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useWeatherDashboard } from "../hooks/useWeatherDashboard.js";

export default function Dashboard() {
  const defaultCity = "Nairobi";
  const { city, weather, forecast, insights, loading, error, fetchDashboard } = useWeatherDashboard(defaultCity);
  const [favorites, setFavorites] = useLocalStorage("wid-favorites", []);

  useEffect(() => {
    fetchDashboard(defaultCity);
  }, [fetchDashboard]);

  const currentCity = weather?.location?.name || city;
  const isFavorite = favorites.some((favorite) => favorite.toLowerCase() === currentCity.toLowerCase());

  function addFavorite() {
    if (!currentCity || isFavorite) return;
    setFavorites([...favorites, currentCity].sort());
  }

  function removeFavorite(cityName) {
    setFavorites(favorites.filter((favorite) => favorite.toLowerCase() !== cityName.toLowerCase()));
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-normal">Weather Dashboard</h1>
          <p className="muted mt-1">Live current conditions, forecast trends, and generated planning guidance.</p>
        </div>
        <div className="w-full lg:max-w-xl">
          <SearchBar initialCity={city} onSearch={fetchDashboard} disabled={loading} />
        </div>
      </section>

      <ErrorMessage message={error} />

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-3">
            <WeatherCard data={weather} />
            <div className="space-y-6">
              <InsightCard insights={insights} />
              <section className="card">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">Favorites</h2>
                  <button
                    type="button"
                    onClick={addFavorite}
                    disabled={!weather || isFavorite}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    aria-label="Save current city"
                    title="Save current city"
                  >
                    <Heart size={18} aria-hidden="true" />
                  </button>
                </div>
                {favorites.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {favorites.map((favorite) => (
                      <span key={favorite} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">
                        <button type="button" onClick={() => fetchDashboard(favorite)} className="font-medium hover:text-cyan-700 dark:hover:text-cyan-300">
                          {favorite}
                        </button>
                        <button type="button" onClick={() => removeFavorite(favorite)} aria-label={`Remove ${favorite}`} title={`Remove ${favorite}`}>
                          <X size={14} aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="muted mt-3">Save cities you check often.</p>
                )}
              </section>
            </div>
          </div>

          <TemperatureChart forecast={forecast} />
          <ForecastCard forecast={forecast} />
        </>
      )}
    </div>
  );
}
