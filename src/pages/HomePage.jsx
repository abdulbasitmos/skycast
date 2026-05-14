import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Wind,
  Droplets,
  Thermometer,
  MapPin,
  Loader2,
  X,
  Sun,
  Sunset,
  Sunrise,
  CloudRain,
  CloudLightning,
  Snowflake,
  Cloud,
  Navigation,
  Calendar,
  History,
  ArrowRight,
  Shield,
  Zap,
  Activity,
  Waves,
  Star,
} from "lucide-react";

import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icon in Leaflet
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// 🌍 API
const API_KEY = "358a322def2495dd26412e3c8cc2da63";

// 🌈 WEATHER EFFECTS CONFIG
const weatherEffects = {
  Clear: {
    video: "https://cdn.coverr.co/videos/coverr-sun-shining-through-the-trees-5226/1080p.mp4",
    color: "from-amber-400 via-orange-500 to-rose-600",
    iconColor: "text-amber-300",
    icon: Sun,
  },
  Clouds: {
    video: "https://cdn.coverr.co/videos/coverr-clouds-moving-fast-5246/1080p.mp4",
    color: "from-slate-400 via-indigo-500 to-slate-600",
    iconColor: "text-indigo-200",
    icon: Cloud,
  },
  Rain: {
    video: "https://cdn.coverr.co/videos/coverr-rain-on-window-1591/1080p.mp4",
    color: "from-blue-700 via-cyan-800 to-slate-900",
    iconColor: "text-cyan-300",
    icon: CloudRain,
  },
  Snow: {
    video: "https://cdn.coverr.co/videos/coverr-snowing-in-the-forest-5674/1080p.mp4",
    color: "from-blue-100 via-slate-200 to-blue-300",
    iconColor: "text-blue-300",
    icon: Snowflake,
  },
  Thunderstorm: {
    video: "https://cdn.coverr.co/videos/coverr-lightning-strikes-in-the-night-sky-5264/1080p.mp4",
    color: "from-purple-900 via-indigo-950 to-black",
    iconColor: "text-purple-300",
    icon: CloudLightning,
  },
  Drizzle: {
    video: "https://cdn.coverr.co/videos/coverr-raindrops-on-a-window-5417/1080p.mp4",
    color: "from-cyan-600 via-blue-500 to-indigo-600",
    iconColor: "text-cyan-200",
    icon: CloudRain,
  },
  Mist: {
    video: "https://cdn.coverr.co/videos/coverr-foggy-mountain-1579/1080p.mp4",
    color: "from-gray-300 via-slate-400 to-gray-500",
    iconColor: "text-slate-200",
    icon: Cloud,
  },
  Haze: {
    video: "https://cdn.coverr.co/videos/coverr-foggy-mountain-1579/1080p.mp4",
    color: "from-orange-200 via-gray-400 to-slate-500",
    iconColor: "text-orange-200",
    icon: Cloud,
  },
  Default: {
    video: "https://cdn.coverr.co/videos/coverr-cloudy-sky-3931/1080p.mp4",
    color: "from-[#050867] via-[#0f172a] to-[#020617]",
    iconColor: "text-cyan-300",
    icon: Cloud,
  }
};

// Component to handle map center update
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const HomePage = ({ onNavigateToDashboard, search, setSearch, recentSearches, setRecentSearches, loading, setLoading, setData, setForecast, setAirPollution, setWeatherType, units }) => {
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

        onNavigateToDashboard();
        setSearch("");
      } else {
        alert("City not found! Please try another name.");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong. Please check your connection.");
    }

    setLoading(false);
  }, [units, onNavigateToDashboard, setSearch, setRecentSearches, setLoading, setData, setForecast, setAirPollution, setWeatherType]);

  const currentEffect = weatherEffects.Default;

  const popularCities = useMemo(    () => [
      "New York", "London", "Tokyo", "Paris", "Dubai", "Singapore", "Sydney", "Berlin"
    ],
    []
  );

  // ================= ANIMATION VARIANTS =================
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0 }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      key="home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`min-h-screen bg-gradient-to-br ${currentEffect.color} text-white transition-all duration-1000 relative overflow-hidden`}
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          key={currentEffect.video}
          autoPlay loop muted 
          className="w-full h-full object-cover opacity-40 scale-105"
        >
          <source src={currentEffect.video} />
        </video>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-8xl md:text-9xl font-black tracking-tighter drop-shadow-2xl flex items-center justify-center gap-4">
            SKY<span className={`${currentEffect.iconColor} drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]`}>CAST</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-light opacity-90 tracking-widest uppercase">
            Atmospheric Intelligence for Explorers
          </p>
        </motion.div>

        {/* SEARCH BOX */}
        <motion.div variants={itemVariants} className="w-full max-w-2xl">
          <div className="group relative bg-white/10 backdrop-blur-3xl p-2 rounded-[2.5rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-white/40 transition-all duration-500">
            <div className="flex items-center">
              <div className="p-4">
                <Search className="text-white/50 group-hover:text-white transition-colors" size={24} />
              </div>
              <input
                className="bg-transparent flex-1 py-4 text-xl outline-none placeholder:text-white/40 text-white font-medium"
                placeholder="Search your destination..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && getWeather(search)}
              />
              <button
                onClick={() => getWeather(search)}
                disabled={loading}
                className="bg-white text-black font-bold px-10 py-4 rounded-[2rem] hover:bg-cyan-400 hover:text-white transition-all duration-300 flex items-center gap-2 shadow-xl active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : "EXPLORE"}
              </button>
            </div>
          </div>

          {/* RECENT SEARCHES */}
          {recentSearches.length > 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="flex items-center gap-1 text-sm opacity-60 mr-2"><History size={14}/> Recent:</span>
              {recentSearches.map((city) => (
                <button
                  key={city}
                  onClick={() => getWeather(city)}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 text-sm transition-all"
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* POPULAR CITIES */}
        <motion.div variants={itemVariants} className="mt-24 w-full max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Navigation className="text-rose-400 animate-pulse" /> Trending Now
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent ml-8" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {popularCities.map((city) => (
              <motion.div
                key={city}
                whileHover={{ y: -12, scale: 1.02 }}
                onClick={() => getWeather(city)}
                className="relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer group shadow-2xl border border-white/5"
              >
                <img
                  src={`https://loremflickr.com/600/800/${city},city/all`}
                  alt={city}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1 group-hover:opacity-100 transition-opacity">Destination</p>
                  <p className="font-black text-3xl group-hover:text-cyan-300 transition-colors">{city}</p>
                  <div className="mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-500">
                    <span className="flex items-center gap-2 text-sm font-bold text-cyan-300">View Weather <ArrowRight size={16}/></span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HomePage;