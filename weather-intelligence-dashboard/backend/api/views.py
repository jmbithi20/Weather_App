import logging

from django.http import JsonResponse
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from services.weather_service import (
    WeatherApiError,
    WeatherMalformedResponseError,
    WeatherService,
    WeatherTimeoutError,
    WeatherUnavailableError,
)

logger = logging.getLogger(__name__)


def health_check(request):
    return JsonResponse({"status": "ok"})


def get_city(request):
    city = request.query_params.get("city", "").strip()
    if not city:
        return None
    return city


def service_error_response(exc):
    logger.warning("Weather service request failed: %s", exc)
    if isinstance(exc, WeatherTimeoutError):
        code = status.HTTP_504_GATEWAY_TIMEOUT
    elif isinstance(exc, WeatherUnavailableError):
        code = status.HTTP_503_SERVICE_UNAVAILABLE
    elif isinstance(exc, WeatherMalformedResponseError):
        code = status.HTTP_502_BAD_GATEWAY
    else:
        code = status.HTTP_400_BAD_REQUEST

    return Response(
        {"error": {"message": str(exc), "status_code": code}},
        status=code,
    )


class WeatherBaseView(APIView):
    service = WeatherService()

    def missing_city_response(self):
        return Response(
            {
                "error": {
                    "message": "Query parameter 'city' is required.",
                    "status_code": status.HTTP_400_BAD_REQUEST,
                }
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class CurrentWeatherView(WeatherBaseView):
    def get(self, request):
        city = get_city(request)
        if not city:
            return self.missing_city_response()
        try:
            return Response(self.service.get_current_weather(city))
        except WeatherApiError as exc:
            return service_error_response(exc)


class ForecastView(WeatherBaseView):
    def get(self, request):
        city = get_city(request)
        if not city:
            return self.missing_city_response()
        try:
            return Response(self.service.get_forecast(city))
        except WeatherApiError as exc:
            return service_error_response(exc)


class InsightsView(WeatherBaseView):
    def get(self, request):
        city = get_city(request)
        if not city:
            return self.missing_city_response()
        try:
            return Response(self.service.get_insights(city))
        except WeatherApiError as exc:
            return service_error_response(exc)


class CitySearchView(WeatherBaseView):
    def get(self, request):
        city = get_city(request)
        if not city:
            return self.missing_city_response()
        try:
            return Response(self.service.search_city(city))
        except WeatherApiError as exc:
            return service_error_response(exc)
