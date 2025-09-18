import { useState, useCallback } from "react";
import type {
  CurrentWeatherResponse,
  ForecastResponse,
} from "../types/weather.types";
import { fetchWeatherAndForecast } from "../services/weatherApi";

interface WeatherData {
  current: CurrentWeatherResponse | null;
  forecast: ForecastResponse | null;
}

interface WeatherState {
  data: WeatherData;
  loading: boolean;
  error: string | null;
}

export const useWeather = () => {
  const [state, setState] = useState<WeatherState>({
    data: { current: null, forecast: null },
    loading: false,
    error: null,
  });

  const fetchWeather = useCallback(async (location: string) => {
    if (!location.trim()) {
      setState((prev) => ({
        ...prev,
        error: "Please enter a valid location",
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));

    try {
      const { current, forecast } = await fetchWeatherAndForecast(location);
      setState({
        data: { current, forecast },
        loading: false,
        error: null,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch weather data";
      setState((prev) => ({
        ...prev,
        loading: false,
        error: message,
      }));
    }
  }, []);

  const clearWeather = useCallback(() => {
    setState({
      data: { current: null, forecast: null },
      loading: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    fetchWeather,
    clearWeather,
  };
};
