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

const DashboardPage = ({ data, forecast, airPollution, weatherType, units, setUnits, onBackToHome, onCompare }) => {
  const [mapLayer, setMapLayer] = useState("temp_new"); // temp_new, precipitation_new, clouds_new, wind_new

  const currentEffect = weatherEffects[weatherType] || weatherEffects.Default;

  const countryName = useMemo(() => {
    if (!data || !data.sys || !data.sys.country) return "";
    try {
      return new Intl.DisplayNames(["en"], { type: "region" }).of(data.sys.country);
    } catch {
      return data.sys.country;
    }
  }, [data]);

  const formatTime = (seconds) => {
    return new Date(seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const convertTemp = (temp) => {
    return Math.round(temp);
  };

  const getAQILabel = (index) => {
    const labels = {
      1: { label: "Good", color: "text-emerald-400", bg: "bg-emerald-400/20" },
      2: { label: "Fair", color: "text-yellow-400", bg: "bg-yellow-400/20" },
      3: { label: "Moderate", color: "text-orange-400", bg: "bg-orange-400/20" },
      4: { label: "Poor", color: "text-red-400", bg: "bg-red-400/20" },
      5: { label: "Very Poor", color: "text-purple-400", bg: "bg-purple-400/20" },
    };
    return labels[index] || labels[1];
  };

  const getLifeSuggestions = (data) => {
    if (!data) return [];
    const suggestions = [];
    if (data.main.temp > 20 && data.main.temp < 30 && data.weather[0].main === 'Clear') {
      suggestions.push({ label: "Outdoor", status: "Perfect" });
    } else {
      suggestions.push({ label: "Outdoor", status: "Moderate" });
    }
    if (data.main.humidity > 70) {
      suggestions.push({ label: "Hydration", status: "High" });
    } else {
      suggestions.push({ label: "Hydration", status: "Normal" });
    }
    if (data.wind.speed > 8) {
      suggestions.push({ label: "Travel", status: "Caution" });
    } else {
      suggestions.push({ label: "Travel", status: "Safe" });
    }
    return suggestions;
  };

  // 📊 CHART DATA
  const chartData = useMemo(() => {
    if (!forecast) return [];
    return forecast.list.slice(0, 8).map(item => ({
      time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit' }),
      temp: Math.round(item.main.temp),
      feels: Math.round(item.main.feels_like),
    }));
  }, [forecast]);

  // 📅 DAILY FORECAST DATA
  const dailyForecast = useMemo(() => {
    if (!forecast) return [];
    const days = {};
    forecast.list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!days[date]) {
        days[date] = item;
      }
    });
    return Object.values(days).slice(1, 6);
  }, [forecast]);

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
      key="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`min-h-screen bg-gradient-to-br ${currentEffect.color} text-white transition-all duration-1000 p-4 md:p-8 relative overflow-hidden`}
    >
      {/* Background Video */}
      <video 
        key={currentEffect.video}
        autoPlay loop muted 
        className="fixed inset-0 w-full h-full object-cover opacity-15 pointer-events-none scale-105"
      >
        <source src={currentEffect.video} />
      </video>

      {/* City Background Overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-10 pointer-events-none bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(https://loremflickr.com/1920/1080/${data.name},city/all)` }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <button 
            onClick={onBackToHome}
            className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl transition-all border border-white/10 backdrop-blur-md"
          >
            <X className="group-hover:rotate-90 transition-transform" size={20} /> 
            <span className="font-bold tracking-tight">DISMISS DASHBOARD</span>
          </button>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/10">
            <Search className="ml-4 opacity-40" size={20} />
            <input 
              className="bg-transparent outline-none px-2 w-48 md:w-64"
              placeholder="Search another city..."
              onKeyDown={(e) => e.key === "Enter" && onBackToHome(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={onCompare}
              className="hidden md:flex items-center gap-2 bg-cyan-500/20 hover:bg-cyan-500/30 px-4 py-2 rounded-xl border border-cyan-500/20 text-xs font-black uppercase tracking-widest text-cyan-400 transition-all active:scale-95"
            >
              <ArrowRight size={16} /> Compare City
            </button>
            <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-xl border border-white/10">
              <button 
                onClick={() => setUnits("metric")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${units === "metric" ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
              >
                °C
              </button>
              <button 
                onClick={() => setUnits("imperial")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${units === "imperial" ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
              >
                °F
              </button>
            </div>
            <div className="flex items-center gap-4 font-bold tracking-widest text-sm opacity-60">
              <Calendar size={18} />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
          </div>
        </header>

        {/* HERO WEATHER SECTION */}
        <section className="grid lg:grid-cols-5 gap-8 mb-8">
          <motion.div variants={itemVariants} className="lg:col-span-3 bg-white/10 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 relative overflow-hidden group">
             <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center h-full">
                <div>
                   <div className="flex items-center gap-3 mb-2">
                     <MapPin className="text-rose-500 animate-bounce" />
                     <h2 className="text-xl font-bold uppercase tracking-widest opacity-70">{countryName} ({data.sys.country})</h2>
                   </div>
                   <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 leading-none group-hover:scale-[1.02] transition-transform duration-700">{data.name}</h1>
                   <div className="flex items-center gap-6">
                      <div className="bg-white/20 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/20 shadow-xl shadow-black/20">
                         <p className="text-4xl font-bold flex items-center gap-3">
                            {currentEffect.icon && <currentEffect.icon className={`${currentEffect.iconColor} animate-pulse`} size={36} />}
                            {data.weather[0].main}
                         </p>
                      </div>
                      <p className="text-xl font-medium opacity-80 capitalize tracking-wide">{data.weather[0].description}</p>
                   </div>
                </div>
                <div className="mt-8 md:mt-0 text-right">
                   <p className="text-[8rem] md:text-[12rem] font-black leading-none drop-shadow-2xl">
                    {convertTemp(data.main.temp)}<span className="text-4xl align-top mt-10 inline-block font-light">°{units === "metric" ? "C" : "F"}</span>
                   </p>
                   <div className="flex justify-end gap-4 mt-2 font-bold opacity-60">
                      <span className="flex items-center gap-1"><Sun size={14} className="text-amber-400"/> H: {convertTemp(data.main.temp_max)}°</span>
                      <span className="flex items-center gap-1"><Cloud size={14} className="text-blue-300"/> L: {convertTemp(data.main.temp_min)}°</span>
                   </div>
                </div>
             </div>
             {/* Decorative Background Icon */}
             {currentEffect.icon && <currentEffect.icon className="absolute -bottom-10 -right-10 opacity-5 scale-[5] pointer-events-none group-hover:rotate-12 transition-transform duration-1000" />}
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-2 grid grid-cols-2 gap-4">
             <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 flex flex-col justify-between group hover:bg-white/20 transition-all cursor-default">
                <Thermometer className={`${currentEffect.iconColor} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-1">Feels Like</p>
                  <p className="text-4xl font-black">{convertTemp(data.main.feels_like)}°</p>
                </div>
             </div>
             <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 flex flex-col justify-between group hover:bg-white/20 transition-all cursor-default">
                <Droplets className={`${currentEffect.iconColor} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-1">Humidity</p>
                  <p className="text-4xl font-black">{data.main.humidity}%</p>
                </div>
             </div>
             <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 flex flex-col justify-between group hover:bg-white/20 transition-all cursor-default">
                <Wind className={`${currentEffect.iconColor} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-1">Wind Speed</p>
                  <p className="text-4xl font-black">{data.wind.speed} <span className="text-sm font-bold opacity-40">{units === "metric" ? "m/s" : "mph"}</span></p>
                </div>
             </div>
             <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 flex flex-col justify-between group hover:bg-white/20 transition-all cursor-default">
                <Shield className={`${currentEffect.iconColor} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-1">Pressure</p>
                  <p className="text-4xl font-black">{data.main.pressure} <span className="text-sm font-bold opacity-40">hPa</span></p>
                </div>
             </div>
          </motion.div>
        </section>

        {/* MIDDLE SECTION: CHART & FORECAST */}
        <section className="grid lg:grid-cols-4 gap-8 mb-8">
          <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10">
             <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold uppercase tracking-widest flex items-center gap-3">
                   <Activity size={20} className="text-cyan-400" /> Temperature Flow
                </h3>
                <div className="flex gap-4 text-xs font-bold opacity-60">
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-white" /> Actual
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-white/40" /> Feels
                   </div>
                </div>
             </div>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '15px' }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      cursor={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 2 }}
                    />
                    <Area type="monotone" dataKey="temp" stroke="#fff" strokeWidth={4} fillOpacity={1} fill="url(#colorTemp)" />
                    <Area type="monotone" dataKey="feels" stroke="rgba(255,255,255,0.3)" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 'bold' }} />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10 flex flex-col justify-between">
             <div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
                   <Shield size={20} className="text-emerald-400" /> Air Quality
                </h3>
                {airPollution && (
                  <div className="space-y-6">
                    <div className={`p-6 rounded-[2rem] ${getAQILabel(airPollution.list[0].main.aqi).bg} border border-white/5`}>
                       <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Current Index</p>
                       <p className={`text-4xl font-black ${getAQILabel(airPollution.list[0].main.aqi).color}`}>
                          {getAQILabel(airPollution.list[0].main.aqi).label}
                       </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">PM2.5</p>
                          <p className="text-lg font-black">{airPollution.list[0].components.pm2_5.toFixed(1)}</p>
                       </div>
                       <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">NO2</p>
                          <p className="text-lg font-black">{airPollution.list[0].components.no2.toFixed(1)}</p>
                       </div>
                    </div>
                  </div>
                )}
             </div>
             <div className="mt-6 p-5 rounded-[2rem] bg-white/5 border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                   <CloudRain size={16} className="text-blue-400" />
                   <p className="text-xs font-black uppercase tracking-widest opacity-60">Rain Chance</p>
                </div>
                <p className="text-2xl font-black">{data.clouds.all}% <span className="text-xs font-bold opacity-40">Cloud Cover</span></p>
             </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10">
             <h3 className="text-xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
                <Calendar size={20} className="text-purple-400" /> 5-Day Forecast
             </h3>
             <div className="space-y-4">
                {dailyForecast.map((day, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold opacity-60 w-10">
                        {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <div className="p-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
                        {day.weather[0].main === 'Clear' ? <Sun size={20} className="text-amber-400" /> : 
                         day.weather[0].main === 'Rain' ? <CloudRain size={20} className="text-blue-400" /> :
                         <Cloud size={20} className="text-gray-300" />}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-black">{convertTemp(day.main.temp_max)}°</span>
                      <span className="text-sm font-bold opacity-40">{convertTemp(day.main.temp_min)}°</span>
                    </div>
                  </div>
                ))}
             </div>
          </motion.div>
        </section>

        {/* BOTTOM SECTION: SUN, AIR, MAP */}
        <section className="grid lg:grid-cols-4 gap-8">
           <motion.div variants={itemVariants} className="bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 flex flex-col justify-between">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
                 <Zap size={20} className="text-amber-400" /> Solar Schedule
              </h3>
              <div className="space-y-8">
                 <div className="flex items-center gap-6 group">
                    <div className="p-5 rounded-3xl bg-amber-400/20 border border-amber-400/20 group-hover:scale-110 transition-transform">
                       <Sunrise className="text-amber-400" size={32} />
                    </div>
                    <div>
                       <p className="text-sm font-bold opacity-50 uppercase tracking-widest">Sunrise</p>
                       <p className="text-3xl font-black">{formatTime(data.sys.sunrise)}</p>
                    </div>
                 </div>
                 <div className="h-[1px] bg-white/10 w-full" />
                 <div className="flex items-center gap-6 group">
                    <div className="p-5 rounded-3xl bg-orange-600/20 border border-orange-600/20 group-hover:scale-110 transition-transform">
                       <Sunset className="text-orange-600" size={32} />
                    </div>
                    <div>
                       <p className="text-sm font-bold opacity-50 uppercase tracking-widest">Sunset</p>
                       <p className="text-3xl font-black">{formatTime(data.sys.sunset)}</p>
                    </div>
                 </div>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Visibility</p>
                    <p className="text-lg font-black">{data.visibility / 1000}km</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Wind Deg</p>
                    <p className="text-lg font-black">{data.wind.deg}°</p>
                 </div>
              </div>
           </motion.div>

           <motion.div variants={itemVariants} className="bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 flex flex-col">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
                 <Star size={20} className="text-cyan-400" /> Life Index
              </h3>
              <div className="space-y-6 flex-1">
                 {getLifeSuggestions(data).map((item, i) => (
                   <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                      <span className="text-sm font-bold opacity-60 uppercase tracking-widest">{item.label}</span>
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                         item.status === 'Perfect' || item.status === 'Safe' ? 'bg-emerald-500/20 text-emerald-400' :
                         item.status === 'Moderate' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                      }`}>
                         {item.status}
                      </span>
                   </div>
                 ))}
              </div>
              <div className="mt-8 p-6 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-white/10 text-center">
                 <p className="text-xs font-bold opacity-70 mb-1">Daily Recommendation</p>
                 <p className="text-sm font-black uppercase tracking-widest">
                    {data.main.temp > 25 ? "Wear light clothing" : "Carry a jacket"}
                 </p>
              </div>
           </motion.div>

           <motion.div variants={itemVariants} className="lg:col-span-2 h-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative group">
              {/* Map Search Overlay */}
              <div className="absolute top-8 left-24 z-20 flex bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden focus-within:border-cyan-500/50 transition-all">
                <input 
                  type="text"
                  placeholder="Region / Town search..."
                  className="bg-transparent outline-none px-4 py-2 text-sm w-40 md:w-56"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      onBackToHome(e.target.value);
                      e.target.value = "";
                    }
                  }}
                />
                <button className="p-2 hover:bg-white/10 transition-colors">
                  <Search size={16} />
                </button>
              </div>

              <div className="absolute top-8 left-8 z-20 flex flex-col gap-2">
                 {[
                   { id: "temp_new", icon: Thermometer, color: "text-amber-400" },
                   { id: "precipitation_new", icon: CloudRain, color: "text-blue-400" },
                   { id: "clouds_new", icon: Cloud, color: "text-white" },
                   { id: "wind_new", icon: Wind, color: "text-cyan-400" }
                 ].map(layer => (
                   <button 
                    key={layer.id}
                    onClick={() => setMapLayer(layer.id)}
                    className={`p-3 rounded-2xl backdrop-blur-xl border transition-all ${mapLayer === layer.id ? 'bg-white border-white' : 'bg-black/40 border-white/10'}`}
                   >
                     <layer.icon size={20} className={mapLayer === layer.id ? 'text-black' : layer.color} />
                   </button>
                 ))}
              </div>

              <MapContainer
                center={[data.coord.lat, data.coord.lon]}
                zoom={11}
                style={{ height: "100%", width: "100%", zIndex: 1, filter: 'contrast(1.1) brightness(0.9) saturate(1.2)' }}
                zoomControl={false}
              >
                <ChangeView center={[data.coord.lat, data.coord.lon]} zoom={11} />
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <TileLayer 
                  url={`https://tile.openweathermap.org/map/${mapLayer}/{z}/{x}/{y}.png?appid=${API_KEY}`} 
                  opacity={0.5}
                />
                <Marker position={[data.coord.lat, data.coord.lon]} />
              </MapContainer>
              <div className="absolute top-8 right-8 z-20 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 flex items-center gap-3 shadow-2xl">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-sm font-black uppercase tracking-widest">Live Sat Feed</span>
              </div>
              <div className="absolute bottom-8 left-8 z-20 bg-white/10 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 backdrop-blur-2xl">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <Waves className="text-cyan-400" size={16} />
                   </div>
                   <div>
                      <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Coordinates</p>
                      <p className="text-sm font-black">{data.coord.lat.toFixed(4)}, {data.coord.lon.toFixed(4)}</p>
                   </div>
                </div>
              </div>
           </motion.div>
        </section>

        {/* INSIGHTS & GALLERY */}
        <section className="mt-12 grid lg:grid-cols-3 gap-8">
           <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xl font-bold uppercase tracking-widest">Local Insights</h3>
                 <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-[8px] font-black uppercase tracking-widest animate-pulse">Live</span>
              </div>
              <div className="space-y-4">
                 {[
                   { title: "Solar Activity Increasing", date: "Today", category: "Space", icon: Sun },
                   { title: "Jet Stream Shift Detected", date: "2h ago", category: "Aviation", icon: Wind },
                   { title: "Humidity level rising rapidly", date: "5h ago", category: "Atmosphere", icon: Droplets }
                 ].map((news, i) => (
                   <div key={i} className="p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all group flex items-start gap-4 cursor-default">
                      <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                         <news.icon size={18} className="text-cyan-400" />
                      </div>
                      <div>
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[8px] font-black uppercase tracking-widest text-white/30">{news.category}</span>
                            <span className="text-[8px] font-black uppercase tracking-widest text-white/20">• {news.date}</span>
                         </div>
                         <p className="text-sm font-bold group-hover:text-cyan-400 transition-colors leading-tight">{news.title}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </motion.div>

           <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between px-4">
                 <h3 className="text-xl font-bold uppercase tracking-widest">Atmospheric Visuals</h3>
                 <div className="h-[1px] flex-1 bg-white/10 mx-8" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[400px]">
                 {[`${data.name},skyline`, `${data.name},weather`, `${data.name},nature`, `${data.name},city`].map((query, i) => (
                   <div key={i} className="relative overflow-hidden rounded-[2.5rem] border border-white/10 group cursor-pointer">
                      <img src={`https://loremflickr.com/800/800/${query}/all`} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-[10px] font-black uppercase tracking-widest">Explore</span>
                      </div>
                   </div>
                 ))}
              </div>
           </motion.div>
        </section>
      </div>
    </motion.div>
  );
};

export default DashboardPage;