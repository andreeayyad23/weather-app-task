// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import WeatherApp from "./features/WeatherApp"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WeatherApp />} />
      </Routes>
    </Router>
  )
}

export default App
