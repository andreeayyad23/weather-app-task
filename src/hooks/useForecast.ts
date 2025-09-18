import { useState, useCallback } from "react";
import type { ForecastResponse } from "../types/weather.types";
import { fetchForecast } from "../services/weatherApi";

export const useForecast = () => {
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchForecastData = useCallback(async (location: string) => {
    if (!location.trim()) {
      setError("Please enter a valid location");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetchForecast(location);
      setData(result);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch forecast";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearForecast = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    fetchForecast: fetchForecastData,
    clearForecast,
  };
};
