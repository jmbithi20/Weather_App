import logging
import os
from statistics import mean

import requests

logger = logging.getLogger(__name__)


class WeatherApiError(Exception):
    """Base error for expected weather API failures."""


class WeatherTimeoutError(WeatherApiError):
    pass


class WeatherUnavailableError(WeatherApiError):
    pass


class WeatherMalformedResponseError(WeatherApiError):
    pass


class WeatherService:
    def __init__(self):
        self.api_key = os.getenv("WEATHER_API_KEY", "")
        self.base_url = os.getenv("WEATHER_BASE_URL", "https://api.weatherapi.com/v1").rstrip("/")
        self.timeout = int(os.getenv("REQUEST_TIMEOUT_SECONDS", "8"))

    def _request(self, endpoint, params):
        if not self.api_key:
            raise WeatherUnavailableError("Weather API key is not configured.")

        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        request_params = {"key": self.api_key, **params}

        try:
            response = requests.get(url, params=request_params, timeout=self.timeout)
        except requests.Timeout as exc:
            raise WeatherTimeoutError("Weather API request timed out.") from exc
        except requests.RequestException as exc:
            logger.exception("Weather API connection failed")
            raise WeatherUnavailableError("Weather API is unavailable.") from exc

        try:
            payload = response.json()
        except ValueError as exc:
            raise WeatherMalformedResponseError("Weather API returned malformed JSON.") from exc

        if response.status_code in (400, 404):
            message = payload.get("error", {}).get("message", "City could not be found.")
            raise WeatherApiError(message)
        if response.status_code >= 500:
            raise WeatherUnavailableError("Weather API is currently unavailable.")
        if response.status_code >= 400:
            message = payload.get("error", {}).get("message", "Weather API request failed.")
            raise WeatherApiError(message)

        return payload

    def get_current_weather(self, city):
        payload = self._request("current.json", {"q": city, "aqi": "no"})
        return self._normalize_current(payload)

    def get_forecast(self, city, days=5):
        payload = self._request("forecast.json", {"q": city, "days": days, "aqi": "no", "alerts": "no"})
        return self._normalize_forecast(payload)

    def search_city(self, city):
        payload = self._request("search.json", {"q": city})
        if not isinstance(payload, list):
            raise WeatherMalformedResponseError("Weather API returned an unexpected search response.")
        return {
            "query": city,
            "results": [
                {
                    "id": item.get("id"),
                    "name": item.get("name"),
                    "region": item.get("region"),
                    "country": item.get("country"),
                    "lat": item.get("lat"),
                    "lon": item.get("lon"),
                    "url": item.get("url"),
                }
                for item in payload
            ],
        }

    def get_insights(self, city):
        forecast = self.get_forecast(city, days=5)
        insights = self._build_insights(forecast)
        return {
            "location": forecast["location"],
            "insights": insights,
        }

    def _normalize_current(self, payload):
        try:
            location = payload["location"]
            current = payload["current"]
        except KeyError as exc:
            raise WeatherMalformedResponseError("Weather API response is missing current weather fields.") from exc

        return {
            "location": self._location(location),
            "current": {
                "last_updated": current.get("last_updated"),
                "temperature_c": current.get("temp_c"),
                "temperature_f": current.get("temp_f"),
                "feels_like_c": current.get("feelslike_c"),
                "condition": current.get("condition", {}).get("text"),
                "icon": self._absolute_icon(current.get("condition", {}).get("icon")),
                "humidity": current.get("humidity"),
                "wind_kph": current.get("wind_kph"),
                "wind_dir": current.get("wind_dir"),
                "pressure_mb": current.get("pressure_mb"),
                "visibility_km": current.get("vis_km"),
                "uv": current.get("uv"),
                "precip_mm": current.get("precip_mm"),
                "cloud": current.get("cloud"),
            },
        }

    def _normalize_forecast(self, payload):
        try:
            location = payload["location"]
            days = payload["forecast"]["forecastday"]
        except KeyError as exc:
            raise WeatherMalformedResponseError("Weather API response is missing forecast fields.") from exc

        return {
            "location": self._location(location),
            "forecast": [self._forecast_day(day) for day in days],
        }

    def _forecast_day(self, day):
        day_summary = day.get("day", {})
        astro = day.get("astro", {})
        hours = day.get("hour", [])
        return {
            "date": day.get("date"),
            "max_temp_c": day_summary.get("maxtemp_c"),
            "min_temp_c": day_summary.get("mintemp_c"),
            "avg_temp_c": day_summary.get("avgtemp_c"),
            "max_wind_kph": day_summary.get("maxwind_kph"),
            "total_precip_mm": day_summary.get("totalprecip_mm"),
            "avg_humidity": day_summary.get("avghumidity"),
            "daily_chance_of_rain": day_summary.get("daily_chance_of_rain"),
            "uv": day_summary.get("uv"),
            "condition": day_summary.get("condition", {}).get("text"),
            "icon": self._absolute_icon(day_summary.get("condition", {}).get("icon")),
            "sunrise": astro.get("sunrise"),
            "sunset": astro.get("sunset"),
            "hourly": [
                {
                    "time": hour.get("time"),
                    "temperature_c": hour.get("temp_c"),
                    "humidity": hour.get("humidity"),
                    "chance_of_rain": hour.get("chance_of_rain"),
                    "condition": hour.get("condition", {}).get("text"),
                    "icon": self._absolute_icon(hour.get("condition", {}).get("icon")),
                }
                for hour in hours
            ],
        }

    def _build_insights(self, forecast):
        days = forecast.get("forecast", [])
        if not days:
            return ["No forecast data is available for this location yet."]

        insights = []
        today = days[0]
        tomorrow = days[1] if len(days) > 1 else None

        if tomorrow and self._num(tomorrow.get("avg_temp_c")) is not None and self._num(today.get("avg_temp_c")) is not None:
            diff = tomorrow["avg_temp_c"] - today["avg_temp_c"]
            if diff >= 2:
                insights.append(f"Tomorrow will be about {round(diff, 1)}°C warmer than today.")
            elif diff <= -2:
                insights.append(f"Tomorrow will be about {abs(round(diff, 1))}°C cooler than today.")
            else:
                insights.append("Temperatures should stay fairly steady tomorrow.")

        rainy_days = [day for day in days if self._num(day.get("daily_chance_of_rain"), 0) >= 50 or self._num(day.get("total_precip_mm"), 0) >= 2]
        if rainy_days:
            first = rainy_days[0]
            insights.append(f"Carry an umbrella on {first['date']}; rain risk is elevated.")
        else:
            insights.append("Rain risk is low across the forecast window.")

        uv_values = [self._num(day.get("uv")) for day in days if self._num(day.get("uv")) is not None]
        if uv_values and max(uv_values) >= 7:
            insights.append("High UV is expected; sunscreen and shade breaks are recommended.")

        wind_values = [self._num(day.get("max_wind_kph")) for day in days if self._num(day.get("max_wind_kph")) is not None]
        if wind_values and max(wind_values) >= 35:
            insights.append("Wind speeds may be strong enough to affect cycling, boating, or outdoor setups.")

        humidity_values = [self._num(day.get("avg_humidity")) for day in days if self._num(day.get("avg_humidity")) is not None]
        if humidity_values and mean(humidity_values) >= 75:
            insights.append("Humidity will feel high, so lighter clothing and hydration will help.")

        pleasant_days = [
            day
            for day in days
            if 18 <= self._num(day.get("avg_temp_c"), -999) <= 27
            and self._num(day.get("daily_chance_of_rain"), 100) < 40
            and self._num(day.get("max_wind_kph"), 999) < 30
        ]
        if pleasant_days:
            insights.append(f"Outdoor activities look best on {pleasant_days[0]['date']}.")

        return insights[:5]

    def _location(self, location):
        return {
            "name": location.get("name"),
            "region": location.get("region"),
            "country": location.get("country"),
            "lat": location.get("lat"),
            "lon": location.get("lon"),
            "localtime": location.get("localtime"),
            "timezone": location.get("tz_id"),
        }

    def _absolute_icon(self, icon):
        if not icon:
            return None
        if icon.startswith("//"):
            return f"https:{icon}"
        return icon

    def _num(self, value, default=None):
        try:
            return float(value)
        except (TypeError, ValueError):
            return default
