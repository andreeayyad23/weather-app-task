/* eslint-disable @typescript-eslint/no-explicit-any */
// src/features/WeatherApp.tsx
import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";

const WeatherApp: React.FC = () => {
  const { data, loading, error, fetchWeather, clearWeather } = useWeather();
  const { current, forecast } = data;
  const [locationInput, setLocationInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locationInput.trim()) fetchWeather(locationInput);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    clearWeather();
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        await fetchWeather(`${latitude},${longitude}`);
      },
      () => alert("Unable to retrieve your location. Please allow access.")
    );
  };

  const formatDateTime = (ts: number, offset: number = 0) => {
    const d = new Date((ts + offset) * 1000);
    return d.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatTemp = (t: number) => `${Math.round(t)}°`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-xl tracking-wide animate-pulse">
            🌤️ WeatherWise
          </h1>
          <p className="text-blue-100 text-lg mt-2">
            Search by city, zip, or use your location
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 mb-10 shadow-2xl border border-white/20">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4"
          >
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              placeholder="e.g., Paris, 90210, 40.71,-74.01"
              className="flex-1 px-5 py-3 rounded-2xl border border-white/30 bg-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-4 focus:ring-blue-300/40 text-lg shadow-inner"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-60 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105 text-lg"
            >
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </form>
          <button
            onClick={handleUseCurrentLocation}
            disabled={loading}
            className="mt-5 w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-teal-700 disabled:opacity-60 text-white font-medium rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto animate-bounce-slow"
          >
            📍 Use My Location
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/20 border border-red-400 text-red-100 p-4 rounded-2xl mb-8 text-center animate-shake">
            ⚠️ {error}
          </div>
        )}

        {/* Current Weather */}
        {current && (
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-10 shadow-2xl border border-white/20 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-1">
                  {current.name}, {current.sys.country}
                </h2>
                <p className="text-blue-100 text-lg mb-6">
                  {formatDateTime(current.dt, current.timezone)}
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`}
                    alt={current.weather[0].description}
                    className="w-28 h-28 animate-fadeIn"
                  />
                  <div>
                    <div className="text-6xl font-extrabold drop-shadow-lg animate-slideUp">
                      {formatTemp(current.main.temp)}
                    </div>
                    <div className="text-blue-100 capitalize text-lg">
                      {current.weather[0].description}
                    </div>
                  </div>
                </div>
              </div>
              {/* Extra Details */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                {[
                  {
                    label: "Feels Like",
                    value: formatTemp(current.main.feels_like),
                  },
                  { label: "Humidity", value: `${current.main.humidity}%` },
                  { label: "Wind", value: `${current.wind.speed} m/s` },
                  { label: "Pressure", value: `${current.main.pressure} hPa` },
                ].map((info, i) => (
                  <div
                    key={i}
                    className="bg-white/10 rounded-xl p-5 text-center hover:scale-105 transition-transform shadow-md"
                  >
                    <div className="text-sm text-blue-100">{info.label}</div>
                    <div className="text-xl font-semibold">{info.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Forecast */}
        {forecast && (
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              5-Day Forecast
            </h3>
            <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
              {forecast.list.slice(0, 40).map((item: any, i: number) => (
                <div
                  key={i}
                  className="flex-shrink-0 snap-center w-36 bg-white/10 rounded-2xl p-4 text-center text-white hover:bg-white/20 hover:scale-105 transition-all shadow-md"
                >
                  <div className="text-xs text-blue-100 mb-2">
                    {formatDateTime(item.dt, forecast.city.timezone)}
                  </div>
                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt={item.weather[0].description}
                    className="w-14 h-14 mx-auto mb-2"
                  />
                  <div className="text-lg font-semibold mb-1">
                    {formatTemp(item.main.temp)}
                  </div>
                  <div className="text-xs text-blue-100 capitalize">
                    {item.weather[0].main}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
