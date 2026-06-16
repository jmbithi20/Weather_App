import { useCallback, useState } from "react";

import { weatherApi } from "../services/weatherApi.js";

export function useWeatherDashboard(defaultCity = "Nairobi") {
  const [city, setCity] = useState(defaultCity);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async (nextCity) => {
    const normalizedCity = nextCity.trim();
    if (!normalizedCity) {
      setError("Enter a city to view its weather intelligence.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [currentData, forecastData, insightData] = await Promise.all([
        weatherApi.current(normalizedCity),
        weatherApi.forecast(normalizedCity),
        weatherApi.insights(normalizedCity),
      ]);
      setCity(normalizedCity);
      setWeather(currentData);
      setForecast(forecastData);
      setInsights(insightData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
      setInsights(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    city,
    weather,
    forecast,
    insights,
    loading,
    error,
    fetchDashboard,
  };
}
