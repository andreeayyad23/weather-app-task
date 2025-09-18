// hooks/useCurrentWeather.ts

import { useState, useCallback } from "react";
import type { CurrentWeatherResponse } from "../types/weather.types";
import { fetchCurrentWeather } from "../services/weatherApi";

export const useCurrentWeather = () => {
  const [data, setData] = useState<CurrentWeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (location: string) => {
    if (!location.trim()) {
      setError("Please enter a valid location");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetchCurrentWeather(location);
      setData(result);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch current weather";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearWeather = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    fetchWeather,
    clearWeather,
  };
};
