/* eslint-disable @typescript-eslint/no-explicit-any */
import createApiClient from "../services/baseApi";
import type {
  CurrentWeatherResponse,
  ForecastResponse,
} from "../types/weather.types";
import { parseLocationInput } from "../utils/locationParser";

const API_KEY = import.meta.env.VITE_API_KEY as string;
const BASE_URL = import.meta.env.VITE_BASE_URL as string;

const weatherApi = createApiClient(BASE_URL, {
  appid: API_KEY,
  units: "metric",
});

const handleApiError = (error: any): never => {
  if (error.response?.data?.message) {
    throw new Error(error.response.data.message);
  }
  if (error.response?.statusText) {
    throw new Error(error.response.statusText);
  }
  if (error.message) {
    throw new Error(error.message);
  }
  throw new Error("Unknown API error");
};

export const fetchCurrentWeather = async (
  location: string
): Promise<CurrentWeatherResponse> => {
  const parsed = parseLocationInput(location);

  try {
    const response = await weatherApi.get<CurrentWeatherResponse>("/weather", {
      params:
        parsed.type === "coordinates"
          ? { lat: parsed.lat, lon: parsed.lon }
          : { q: parsed.q },
    });

    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchForecast = async (
  location: string
): Promise<ForecastResponse> => {
  const parsed = parseLocationInput(location);

  try {
    const response = await weatherApi.get<ForecastResponse>("/forecast", {
      params:
        parsed.type === "coordinates"
          ? { lat: parsed.lat, lon: parsed.lon }
          : { q: parsed.q },
    });

    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchWeatherAndForecast = async (
  location: string
): Promise<{ current: CurrentWeatherResponse; forecast: ForecastResponse }> => {
  try {
    const [current, forecast] = await Promise.all([
      fetchCurrentWeather(location),
      fetchForecast(location),
    ]);
    return { current, forecast };
  } catch (error) {
    return handleApiError(error);
  }
};
