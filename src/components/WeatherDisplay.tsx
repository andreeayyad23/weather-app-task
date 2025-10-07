import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type TooltipItem,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Interfaces
interface CurrentWeather {
  name: string;
  sys: { country: string };
  dt: number;
  timezone: number;
  weather: Array<{ icon: string; description: string; main: string }>;
  main: {
    temp: number;
    feels_like: number;
    temp_max: number;
    temp_min: number;
    humidity: number;
  };
  wind: { speed: number };
}

interface ForecastItem {
  dt: number;
  main: { temp: number; humidity: number };
  weather: Array<{ icon: string; description: string; main: string }>;
}

interface Forecast {
  list: ForecastItem[];
  city: { timezone: number };
}

interface WeatherDisplayProps {
  current: CurrentWeather | null;
  forecast: Forecast | null;
  error: string | null;
  loading: boolean;
  onSearchSubmit: (location: string) => void;
  onUseCurrentLocation: () => void;
  locationInput: string;
  onLocationInputChange: (value: string) => void;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  current,
  forecast,
  error,
  loading,
  onSearchSubmit,
  onUseCurrentLocation,
  locationInput,
  onLocationInputChange,
}) => {
  const [language, setLanguage] = useState<"en" | "ar">("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key: string): string => {
    const translations: Record<string, Record<string, string>> = {
      title: { en: "🌤️ WeatherWise", ar: "🌤️ ويذر وايز" },
      subtitle: {
        en: "Your insightful weather companion",
        ar: "رفيقك البصير بالطقس",
      },
      searchPlaceholder: {
        en: "Enter city, ZIP, or coordinates",
        ar: "أدخل المدينة أو الرمز البريدي أو الإحداثيات",
      },
      getWeather: { en: "🔍 Get Weather", ar: "🔍 احصل على الطقس" },
      loading: { en: "Loading...", ar: "جارٍ التحميل..." },
      useLocation: {
        en: "📍 Use My Current Location",
        ar: "📍 استخدام موقعي الحالي",
      },
      errorTitle: {
        en: "Oops! Something went wrong.",
        ar: "عفوًا! حدث خطأ ما.",
      },
      cityLabel: { en: "City:", ar: "المدينة:" },
      feelsLike: { en: "Feels Like:", ar: "الإحساس الحراري:" },
      highLow: { en: "High/Low:", ar: "العظمى/الصغرى:" },
      humidity: { en: "Humidity", ar: "الرطوبة" },
      wind: { en: "Wind", ar: "الرياح" },
      currentWeather: { en: "Current Weather", ar: "الطقس الحالي" },
      tempTrend: { en: "4-Day Temperature Trend", ar: "اتجاه درجة الحرارة لأربعة أيام" },
      extendedForecast: { en: "Extended Forecast", ar: "التنبؤ الممتد" },
      today: { en: "Today", ar: "اليوم" },
      languageToggle: { en: "العربية", ar: "English" },
    };
    return translations[key]?.[language] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  // Helpers
  const formatDateTime = (ts: number, offset: number = 0) => {
    const utc = (ts + offset) * 1000;
    const d = new Date(utc);
    return d.toLocaleString(language === "ar" ? "ar-SA" : "en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  const formatTemp = (t: number) => `${Math.round(t)}°`;

  const getDailyForecast = () => {
    if (!forecast) return [];
    const daily = [];
    const seenDates = new Set();
    for (const item of forecast.list) {
      const date = new Date((item.dt + forecast.city.timezone) * 1000).toDateString();
      if (!seenDates.has(date)) {
        seenDates.add(date);
        daily.push(item);
        if (daily.length >= 4) break;
      }
    }
    return daily;
  };

  const dailyForecast = getDailyForecast();

  // Chart Data
  const chartData: ChartData<"line"> = {
    labels: dailyForecast.map((item) =>
      new Date((item.dt + (forecast?.city?.timezone ?? 0)) * 1000).toLocaleDateString(
        language === "ar" ? "ar-SA" : "en-US",
        { weekday: "short", day: "numeric" }
      )
    ),
    datasets: [
      {
        label: language === "ar" ? "درجة الحرارة (فهرنهايت)" : "Temperature (°F)",
        data: dailyForecast.map((item) => Math.round(item.main.temp)),
        fill: true,
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        borderColor: "#3b82f6",
        tension: 0.4,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#fff",
        pointBorderWidth: 3,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  // Chart Options
  const chartOptions: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<"line">) =>
            `${context.raw}${language === "ar" ? "°ف" : "°F"}`,
          title: (context: TooltipItem<"line">[]) => context[0].label,
        },
        backgroundColor: "rgba(0,0,0,0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 10,
        cornerRadius: 5,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#6b7280" } },
      y: { grid: { display: false }, ticks: { display: false } },
    },
  };

  return (
    <div dir={dir} className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-20 pt-10" lang={language}>
      {/* Language Toggle */}
      <div className="flex justify-end mb-4">
        <button
          onClick={toggleLanguage}
          className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium transition shadow"
          aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
        >
          {t("languageToggle")}
        </button>
      </div>

      {/* HEADER */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-800 drop-shadow-md flex items-center justify-center gap-3">
          {t("title")}
        </h1>
        <p className="text-blue-600 mt-3 text-lg sm:text-xl font-medium">
          {t("subtitle")}
        </p>
      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-8 border border-blue-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit(locationInput);
          }}
          className="flex flex-col sm:flex-row gap-4 mb-4"
        >
          <input
            type="text"
            value={locationInput}
            onChange={(e) => onLocationInputChange(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="flex-1 px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition text-lg text-gray-700 placeholder-gray-400"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z"
                  ></path>
                </svg>{" "}
                {t("loading")}
              </>
            ) : (
              t("getWeather")
            )}
          </button>
        </form>

        <button
          onClick={onUseCurrentLocation}
          disabled={loading}
          className="mt-2 sm:mt-4 w-full px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg disabled:opacity-50"
        >
          {t("useLocation")}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div
          className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-8 shadow-md"
          role="alert"
        >
          <div className="flex items-center">
            <svg
              className="fill-current h-6 w-6 text-red-500 mr-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zM9 11V9h2v6H9v-4zM9 5h2v2H9V5z" />
            </svg>
            <div>
              <p className="font-bold text-lg">{t("errorTitle")}</p>
              <p className="text-md">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* MAIN WEATHER */}
      {current && (
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-blue-200">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <label htmlFor="city-display" className="text-blue-700 text-xl font-bold">
                {t("cityLabel")}
              </label>
              <input
                id="city-display"
                type="text"
                value={`${current.name}, ${current.sys.country}`}
                readOnly
                className="px-4 py-2 border border-blue-300 rounded-lg bg-blue-50 text-blue-800 font-semibold text-xl shadow-inner outline-none text-center sm:text-left"
              />
            </div>
            <div className="text-blue-500 text-md font-medium bg-blue-50 px-4 py-2 rounded-lg shadow-sm text-center">
              🗓️ {formatDateTime(current.dt, current.timezone)}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* LEFT - Current */}
            <div className="flex-1 bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                {t("currentWeather")}
              </h2>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                <img
                  src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`}
                  alt={current.weather[0].description}
                  className="w-24 h-24"
                />
                <div>
                  <div className="text-6xl sm:text-7xl font-extrabold">
                    {formatTemp(current.main.temp)}
                  </div>
                  <div className="text-2xl capitalize mt-1 font-semibold">
                    {current.weather[0].description}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-blue-400 pt-6 text-lg">
                <div>
                  🌡️ <span className="font-semibold">{t("feelsLike")}</span>{" "}
                  {formatTemp(current.main.feels_like)}
                </div>
                <div>
                  ⬆️⬇️ <span className="font-semibold">{t("highLow")}</span>{" "}
                  {formatTemp(current.main.temp_max)} / {formatTemp(current.main.temp_min)}
                </div>
                <div>💧 {t("humidity")}: {current.main.humidity}%</div>
                <div>🌬️ {t("wind")}: {current.wind.speed} m/s</div>
              </div>
            </div>

            {/* RIGHT - Chart + Forecast */}
            <div className="flex-1 p-6 bg-blue-50 rounded-2xl shadow-inner border border-blue-100">
              <div className="mb-8">
                <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                  📈 {t("tempTrend")}
                </h3>
                {forecast && (
                  <div className="relative h-48 sm:h-56 bg-white rounded-xl shadow-md p-3 border border-blue-100">
                    <Line data={chartData} options={chartOptions} />
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                  🗓️ {t("extendedForecast")}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {dailyForecast.map((day, index) => {
                    const date = new Date((day.dt + (forecast?.city?.timezone ?? 0)) * 1000);
                    const isToday = date.toDateString() === new Date().toDateString();
                    const dayLabel = isToday
                      ? t("today")
                      : date.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
                          weekday: "short",
                          day: "numeric",
                        });

                    return (
                      <div
                        key={index}
                        className={`p-4 rounded-xl text-center shadow-md transition transform hover:-translate-y-1 hover:shadow-lg duration-300 ${
                          isToday
                            ? "bg-blue-600 text-white ring-2 ring-blue-400"
                            : "bg-white text-gray-800 border border-gray-200 hover:bg-blue-50"
                        }`}
                      >
                        <div
                          className={`text-sm mb-2 font-semibold ${
                            isToday ? "text-blue-100" : "text-gray-600"
                          }`}
                        >
                          {dayLabel}
                        </div>
                        <img
                          src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                          alt={day.weather[0].description}
                          className="w-12 h-12 mx-auto mb-2"
                        />
                        <div className="text-lg font-bold mb-1">
                          {formatTemp(day.main.temp)}
                        </div>
                        <div
                          className={`text-xs ${
                            isToday ? "text-blue-200" : "text-gray-500"
                          }`}
                        >
                          {day.weather[0].main}
                        </div>
                        <div
                          className={`text-xs mt-1 ${
                            isToday ? "text-blue-200" : "text-gray-500"
                          }`}
                        >
                          💧 {day.main.humidity}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDisplay;