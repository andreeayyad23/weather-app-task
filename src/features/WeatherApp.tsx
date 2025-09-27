/* eslint-disable @typescript-eslint/no-explicit-any */
// src/features/WeatherApp.tsx
import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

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

  // Extract daily forecast for next 4 days (excluding today if needed)
  const getDailyForecast = () => {
    if (!forecast) return [];
    const daily = [];
    const seenDates = new Set();

    for (const item of forecast.list) {
      const date = new Date(
        (item.dt + forecast.city.timezone) * 1000
      ).toDateString();
      if (!seenDates.has(date)) {
        seenDates.add(date);
        daily.push(item);
        if (daily.length >= 4) break; // Get only 4 days
      }
    }

    return daily;
  };

  const dailyForecast = getDailyForecast();

  // Prepare chart data
  const chartData = {
    labels: dailyForecast.map((item) =>
      new Date(
        (item.dt + (forecast?.city?.timezone ?? 0)) * 1000
      ).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Temperature (°F)",
        data: dailyForecast.map((item) => Math.round(item.main.temp)),
        fill: true,
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderColor: "#3b82f6",
        tension: 0.4,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.raw}°F`;
          },
        },
      },
    },
    scales: {
      x: {
        display: false, // Hide X axis
      },
      y: {
        display: false, // Hide Y axis
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">🌤️ WeatherWise</h1>
          <p className="text-gray-500 mt-2">
            Search by city or use your location
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4"
          >
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              placeholder="e.g., London, 90210, 40.71,-74.01"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-medium rounded-lg shadow transition"
            >
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </form>
          <button
            onClick={handleUseCurrentLocation}
            disabled={loading}
            className="mt-4 w-full sm:w-auto px-6 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-medium rounded-lg shadow transition flex items-center justify-center gap-2 mx-auto"
          >
            📍 Use My Location
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg mb-6 text-center">
            ⚠️ {error}
          </div>
        )}

        {/* Main Weather Card */}
        {current && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            {/* City Input Row */}
            <div className="flex items-center gap-2 mb-6">
              <label className="text-gray-700 font-medium">Your city</label>
              <input
                type="text"
                value={current.name}
                readOnly
                className="px-3 py-1 border border-gray-300 rounded-md bg-gray-50 text-gray-800"
              />
            </div>

            {/* Date & Time */}
            <div className="text-gray-500 text-sm mb-6">
              {formatDateTime(current.dt, current.timezone)}
            </div>

            {/* Two Columns Layout */}
            <div className="flex flex-col md:flex-row gap-8">

              {/* LEFT COLUMN: Current Weather */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
                    alt={current.weather[0].description}
                    className="w-16 h-16"
                  />
                  <div>
                    <div className="text-5xl font-bold text-gray-800">
                      {formatTemp(current.main.temp)}
                    </div>
                    <div className="text-xl font-semibold text-gray-700 capitalize">
                      {current.weather[0].description}
                    </div>
                  </div>
                </div>

                {/* Humidity & Wind */}
                <div className="grid grid-cols-2 gap-6 text-sm text-gray-600 mt-6">
                  <div>
                    <div className="font-medium">Humidity</div>
                    <div>{current.main.humidity}%</div>
                  </div>
                  <div>
                    <div className="font-medium">Wind speed</div>
                    <div>{current.wind.speed} m/s</div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Chart + Forecast */}
              <div className="flex-1">
                {/* Temperature Chart */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Temperature</h3>
                  {forecast && (
                    <div className="relative h-32 bg-blue-50 rounded-lg overflow-hidden">
                      <Line data={chartData} options={chartOptions} />
                      {current && (
                        <div className="absolute top-2 left-6 text-blue-600 font-bold text-lg z-10">
                          {formatTemp(current.main.temp)}°F
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 4-Day Forecast Cards */}
                <div className="grid grid-cols-4 gap-2">
                  {dailyForecast.map((day, index) => {
                    const date = new Date(
                      (day.dt + (forecast?.city?.timezone ?? 0)) * 1000
                    );
                    const isToday =
                      date.toDateString() === new Date().toDateString();
                    const dayLabel = isToday
                      ? "Today"
                      : date.toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        });

                    return (
                      <div
                        key={index}
                        className={`p-3 rounded-lg text-center ${
                          isToday
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                        } transition`}
                      >
                        <div className="text-xs mb-1">{dayLabel}</div>
                        <img
                          src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                          alt={day.weather[0].description}
                          className="w-8 h-8 mx-auto mb-1"
                        />
                        <div className="text-xs font-medium mb-1">
                          {formatTemp(day.main.temp)}
                        </div>
                        <div className="text-[10px] opacity-80">
                          Humidity {day.main.humidity}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;