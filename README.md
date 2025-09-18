# WeatherWise 🌤️

A modern, creative, and fully responsive **Weather Application** built with **React, TypeScript, and Vite**, powered by **OpenWeatherMap API**.  
The app allows users to fetch current weather and a 5-day forecast by city name, zip code, coordinates, or their current location.

---

## 🚀 Features

- **Search weather** by city, zip code, or coordinates.
- **Use current location** to fetch weather data.
- **Current Weather Card**:
  - Large central weather icon with glowing badge.
  - Temperature, feels-like, humidity, wind speed, pressure.
  - Animated gradient background for a dynamic look.
- **5-Day Forecast**:
  - Scrollable forecast cards with icons, temperatures, and weather descriptions.
  - Hover animations and gradient styling for modern UI.
- **Error handling** for invalid locations or API failures.
- **Responsive design** for mobile, tablet, and desktop.
- **Modern UI** with glassmorphism, gradient backgrounds, and smooth hover effects.

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS
- **API:** OpenWeatherMap ([5 Day / 3 Hour Forecast](https://openweathermap.org/forecast5), [Current Weather](https://openweathermap.org/current))
- **State & Data Fetching:** Custom hooks (`useWeather`, `useCurrentWeather`, `useForecast`)
- **Environment Management:** `.env` file for API key and base URL
- **Icons:** OpenWeatherMap icons
- **Build Tool:** Vite

---

## 🔧 Setup & Installation

1. **Clone the repo:**
    ```bash
    git clone https://github.com/yourusername/weatherwise.git
    cd weatherwise
    ```

2. **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3. **Create `.env` file** in the project root:
    ```env
    VITE_API_KEY=your_openweathermap_api_key_here
    VITE_BASE_URL=https://api.openweathermap.org/data/2.5
    ```
    > Note: The `.env` file is ignored by Git to keep your API key private. Obtain your own API key from [OpenWeatherMap](https://openweathermap.org/api).

4. **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view the app.

---

## 📝 Usage

1. Enter a city name (e.g., `London`), zip code (e.g., `10001`), or coordinates (e.g., `40.71,-74.01`) in the search bar and click **Get Weather**.
2. Click **Use My Location** to fetch weather for your current geolocation (browser permission required).
3. Scroll horizontally in the forecast section to view upcoming weather.
4. Hover over forecast cards for interactive effects.

---

## 🌈 UI Features

- Animated gradient backgrounds (sky → pink → violet).
- Glowing circular badge for the current weather icon.
- Glassmorphic search and forecast cards.
- Smooth hover and scale animations for buttons and forecast tiles.
- Fully responsive layout across devices.

---

## ⚡ Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start development server           |
| `npm run build`     | Build production-ready app         |
| `npm run preview`   | Preview production build locally   |
| `npm run lint`      | Run TypeScript/ESLint checks       |

---

## 🔐 Environment Variables

| Variable         | Description                          |
| ---------------- | ------------------------------------ |
| `VITE_API_KEY`   | Your OpenWeatherMap API key          |
| `VITE_BASE_URL`  | Base URL for OpenWeatherMap API      |

---

## 📦 Project Structure

```text
src/
├─ components/        # Reusable UI components
├─ features/          # Weather app main feature (WeatherApp.tsx)
├─ hooks/             # Custom hooks (e.g., useWeather, useCurrentWeather, useForecast)
├─ services/          # API client and weather service functions
├─ types/             # TypeScript types for API data and props
├─ utils/             # Helper functions (e.g., date/time formatting, temperature formatting)
├─ App.tsx            # Main App component
├─ main.tsx           # Entry point
└─ config.ts          # Centralized environment config (loads VITE_* variables)
