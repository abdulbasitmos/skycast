import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Loader2, ArrowRight, Thermometer, Droplets, Wind } from "lucide-react";

const CompareModal = ({ isOpen, onClose, currentCity, units, apiKey }) => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [compareData, setCompareData] = useState(null);

  const getCompareWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${units}&appid=${apiKey}`
      );
      const json = await res.json();
      if (json.cod === 200) {
        setCompareData(json);
      } else {
        alert("City not found!");
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-[#020617] border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
               <h2 className="text-2xl font-black tracking-tight">Compare Cities</h2>
               <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                  <X size={24} />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
               {!compareData ? (
                 <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 bg-cyan-500/20 rounded-[2rem] flex items-center justify-center mb-6">
                       <Search className="text-cyan-400" size={40} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Choose a city to compare</h3>
                    <p className="text-white/40 mb-10 max-w-sm">Select a second destination to see side-by-side atmospheric data comparison.</p>
                    
                    <div className="w-full max-w-md relative group">
                       <input 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-16 outline-none focus:border-cyan-500/50 transition-all text-xl font-bold"
                        placeholder="Enter city name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && getCompareWeather(search)}
                       />
                       <button 
                        onClick={() => getCompareWeather(search)}
                        className="absolute right-2 top-2 bottom-2 bg-white text-black px-6 rounded-xl font-bold hover:bg-cyan-400 transition-colors"
                       >
                          {loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
                       </button>
                    </div>
                 </div>
               ) : (
                 <div className="grid md:grid-cols-2 gap-8 items-stretch h-full">
                    {/* Current City */}
                    <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 flex flex-col">
                       <div className="flex items-center gap-3 mb-8 opacity-40 uppercase tracking-widest font-black text-xs">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full" /> Current View
                       </div>
                       <h4 className="text-5xl font-black mb-2">{currentCity.name}</h4>
                       <p className="text-white/40 mb-10">{currentCity.sys.country}</p>
                       
                       <div className="space-y-6 flex-1">
                          <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/5">
                             <div className="flex items-center gap-4">
                                <Thermometer className="text-amber-400" />
                                <span className="font-bold opacity-60">Temperature</span>
                             </div>
                             <span className="text-2xl font-black">{Math.round(currentCity.main.temp)}°</span>
                          </div>
                          <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/5">
                             <div className="flex items-center gap-4">
                                <Droplets className="text-blue-400" />
                                <span className="font-bold opacity-60">Humidity</span>
                             </div>
                             <span className="text-2xl font-black">{currentCity.main.humidity}%</span>
                          </div>
                          <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/5">
                             <div className="flex items-center gap-4">
                                <Wind className="text-cyan-400" />
                                <span className="font-bold opacity-60">Wind Speed</span>
                             </div>
                             <span className="text-2xl font-black">{currentCity.wind.speed}</span>
                          </div>
                       </div>
                    </div>

                    {/* Compare City */}
                    <div className="bg-cyan-500/10 p-8 rounded-[2.5rem] border border-cyan-500/20 flex flex-col relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                          <Search size={200} />
                       </div>
                       <div className="flex justify-between items-center mb-8">
                          <div className="flex items-center gap-3 opacity-100 uppercase tracking-widest font-black text-xs text-cyan-400">
                             <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" /> Comparison
                          </div>
                          <button 
                            onClick={() => setCompareData(null)}
                            className="text-[10px] font-black uppercase tracking-widest text-cyan-400 hover:underline"
                          >
                            Change City
                          </button>
                       </div>
                       <h4 className="text-5xl font-black mb-2">{compareData.name}</h4>
                       <p className="text-white/40 mb-10">{compareData.sys.country}</p>

                       <div className="space-y-6 flex-1">
                          <div className={`flex justify-between items-center p-6 rounded-2xl border transition-all ${compareData.main.temp > currentCity.main.temp ? 'bg-amber-400/10 border-amber-400/20' : 'bg-white/5 border-white/5'}`}>
                             <div className="flex items-center gap-4">
                                <Thermometer className="text-amber-400" />
                                <span className="font-bold opacity-60">Temperature</span>
                             </div>
                             <div className="flex items-center gap-3">
                                {compareData.main.temp > currentCity.main.temp && <div className="w-2 h-2 bg-amber-400 rounded-full" />}
                                <span className="text-2xl font-black">{Math.round(compareData.main.temp)}°</span>
                             </div>
                          </div>
                          <div className={`flex justify-between items-center p-6 rounded-2xl border transition-all ${compareData.main.humidity > currentCity.main.humidity ? 'bg-blue-400/10 border-blue-400/20' : 'bg-white/5 border-white/5'}`}>
                             <div className="flex items-center gap-4">
                                <Droplets className="text-blue-400" />
                                <span className="font-bold opacity-60">Humidity</span>
                             </div>
                             <div className="flex items-center gap-3">
                                {compareData.main.humidity > currentCity.main.humidity && <div className="w-2 h-2 bg-blue-400 rounded-full" />}
                                <span className="text-2xl font-black">{compareData.main.humidity}%</span>
                             </div>
                          </div>
                          <div className={`flex justify-between items-center p-6 rounded-2xl border transition-all ${compareData.wind.speed > currentCity.wind.speed ? 'bg-cyan-400/10 border-cyan-400/20' : 'bg-white/5 border-white/5'}`}>
                             <div className="flex items-center gap-4">
                                <Wind className="text-cyan-400" />
                                <span className="font-bold opacity-60">Wind Speed</span>
                             </div>
                             <div className="flex items-center gap-3">
                                {compareData.wind.speed > currentCity.wind.speed && <div className="w-2 h-2 bg-cyan-400 rounded-full" />}
                                <span className="text-2xl font-black">{compareData.wind.speed}</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
               )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CompareModal;
