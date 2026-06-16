from django.urls import path

from api import views

urlpatterns = [
    path("health", views.health_check, name="health-check"),
    path("weather", views.CurrentWeatherView.as_view(), name="current-weather"),
    path("forecast", views.ForecastView.as_view(), name="forecast"),
    path("insights", views.InsightsView.as_view(), name="weather-insights"),
    path("search", views.CitySearchView.as_view(), name="city-search"),
]
