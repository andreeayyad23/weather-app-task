import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";
import WeatherDisplay from "../components/WeatherDisplay";

const WeatherApp: React.FC = () => {
  const { data, loading, error, fetchWeather, clearWeather } = useWeather();
  const [locationInput, setLocationInput] = useState("");

  const handleSearchSubmit = (location: string) => {
    if (location.trim()) fetchWeather(location);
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

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans text-gray-800">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-indigo-400 to-sky-300 animate-gradient-slow"></div>

      {/* Decorative blur circles */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-1000"></div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* 🔸 Removed `language` prop — WeatherDisplay manages it internally */}
        <WeatherDisplay
          current={data.current}
          forecast={data.forecast}
          error={error}
          loading={loading}
          onSearchSubmit={handleSearchSubmit}
          onUseCurrentLocation={handleUseCurrentLocation}
          locationInput={locationInput}
          onLocationInputChange={setLocationInput}
        />
      </div>
    </div>
  );
};

export default WeatherApp;