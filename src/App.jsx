import { useState, useMemo, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Pages
import LandingPageRoute from "./pages/LandingPage";
import AuthPageRoute from "./pages/AuthPage";
import AboutPageRoute from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";

// Components
import CompareModal from "./components/CompareModal";

// 🌍 API
const API_KEY = "358a322def2495dd26412e3c8cc2da63";

export default function App() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airPollution, setAirPollution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [weatherType, setWeatherType] = useState("Default");
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("recentSearches");
    return saved ? JSON.parse(saved) : [];
  });
  const [units, setUnits] = useState("metric"); // 'metric' or 'imperial'
  const [showCompare, setShowCompare] = useState(false);

  // 🌦 FETCH WEATHER
  const getWeather = useCallback(async (city) => {
    if (!city) return;
    setLoading(true);

    try {
      // Current Weather
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${units}&appid=${API_KEY}`
      );
      const json = await res.json();

      if (json.cod === 200) {
        const { lat, lon } = json.coord;

        // Parallel Fetch for Forecast and Air Pollution
        const [forecastRes, airRes] = await Promise.all([
          fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${units}&appid=${API_KEY}`),
          fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`)
        ]);

        const forecastJson = await forecastRes.json();
        const airJson = await airRes.json();

        setData(json);
        setForecast(forecastJson);
        setAirPollution(airJson);
        setWeatherType(json.weather[0].main);

        // Update Recent Searches
        setRecentSearches(prev => {
          const newRecent = [city, ...prev.filter(c => c.toLowerCase() !== city.toLowerCase())].slice(0, 5);
          localStorage.setItem("recentSearches", JSON.stringify(newRecent));
          return newRecent;
        });

        navigate('/dashboard');
        setSearch("");
      } else {
        alert("City not found! Please try another name.");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong. Please check your connection.");
    }

    setLoading(false);
  }, [units, navigate]);

  // Re-fetch weather when units change
  useEffect(() => {
    if (data && data.name) {
      const timer = setTimeout(() => {
        getWeather(data.name);
      }, 0);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units, getWeather]);

  const handleBackToHome = (city = null) => {
    if (city) {
      getWeather(city);
    } else {
      setData(null);
      setForecast(null);
      setAirPollution(null);
      setWeatherType("Default");
      navigate('/home');
    }
  };

  const handleCompare = () => {
    setShowCompare(true);
  };

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<LandingPageRoute />} />
        <Route path="/auth" element={<AuthPageRoute />} />
        <Route path="/about" element={<AboutPageRoute />} />
        <Route path="/home" element={
          <HomePage
            onNavigateToDashboard={() => navigate('/dashboard')}
            search={search}
            setSearch={setSearch}
            recentSearches={recentSearches}
            setRecentSearches={setRecentSearches}
            loading={loading}
            setLoading={setLoading}
            setData={setData}
            setForecast={setForecast}
            setAirPollution={setAirPollution}
            setWeatherType={setWeatherType}
            units={units}
            getWeather={getWeather}
          />
        } />
        <Route path="/dashboard" element={
          data ? (
            <DashboardPage
              data={data}
              forecast={forecast}
              airPollution={airPollution}
              weatherType={weatherType}
              units={units}
              setUnits={setUnits}
              onBackToHome={handleBackToHome}
              onCompare={handleCompare}
            />
          ) : (
            <div>Redirecting...</div> // or redirect to /home
          )
        } />
      </Routes>

      <CompareModal 
        isOpen={showCompare} 
        onClose={() => setShowCompare(false)} 
        currentCity={data} 
        units={units} 
        apiKey={API_KEY} 
      />
    </AnimatePresence>
  );
}