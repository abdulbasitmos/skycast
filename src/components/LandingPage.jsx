import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, Cloud, Wind, MapPin, Zap, 
  Globe, Users, Star, Plus, Minus,
  Smartphone, BarChart3, Clock, Activity
} from "lucide-react";

const LandingPage = ({ onGetStarted, onAbout }) => {
  const [activeFaq, setActiveFaq] = useState(null);

  const stats = [
    { icon: Users, label: "Active Users", value: "5.2M+" },
    { icon: Globe, label: "Cities Tracked", value: "190K+" },
    { icon: Star, label: "User Rating", value: "4.9/5" },
    { icon: Zap, label: "Data Points/sec", value: "12M" },
  ];

  const features = [
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      desc: "Access your dashboard from any device with our fully responsive design.",
      color: "text-blue-400"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      desc: "Deep dive into historical data and trend predictions with custom charts.",
      color: "text-purple-400"
    },
    {
      icon: Clock,
      title: "Real-time Alerts",
      desc: "Get instant notifications for severe weather changes in your area.",
      color: "text-amber-400"
    }
  ];

  const faqs = [
    { q: "Is SkyCast data accurate?", a: "Yes, we aggregate data from multiple global satellite networks and ground-based sensors to ensure 99.9% accuracy." },
    { q: "Can I use SkyCast for free?", a: "Absolutely! Our core dashboard features are free for all users. We also offer a Pro plan for advanced API access." },
    { q: "Do you support all cities?", a: "We support over 200,000 cities and locations worldwide, updated in real-time." },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-x-hidden selection:bg-cyan-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Cloud className="text-white" size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter">SKYCAST</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-white/60">
             <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
             <a href="#stats" className="hover:text-cyan-400 transition-colors">Stats</a>
             <button onClick={onAbout} className="hover:text-cyan-400 transition-colors uppercase">About</button>
             <a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</a>
          </div>
          <button 
            onClick={onGetStarted}
            className="bg-white text-black px-8 py-2.5 rounded-full font-bold hover:bg-cyan-400 hover:text-white transition-all active:scale-95 shadow-xl shadow-white/5"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">Atmospheric Intelligence v2.0</span>
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black leading-[1.1] mb-8">
              Predicting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Future</span> of Weather.
            </h1>
            <p className="text-xl text-white/40 mb-12 max-w-lg leading-relaxed font-medium">
              Experience the most advanced atmospheric intelligence platform ever built. Hyper-local data, stunning visualizations, and real-time alerts.
            </p>
            <div className="flex flex-wrap gap-5">
              <button 
                onClick={onGetStarted}
                className="bg-cyan-500 text-white px-12 py-6 rounded-[2rem] font-black flex items-center gap-3 hover:bg-cyan-600 transition-all shadow-2xl shadow-cyan-500/30 active:scale-95 text-lg"
              >
                Start Exploring <ArrowRight size={24} />
              </button>
              <button className="bg-white/5 hover:bg-white/10 text-white px-12 py-6 rounded-[2rem] font-black border border-white/10 transition-all active:scale-95 text-lg backdrop-blur-md">
                View Live Demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-[3.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />
              <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-black/40 backdrop-blur-xl aspect-video">
                <video 
                  autoPlay loop muted playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="https://cdn.coverr.co/videos/coverr-drone-shot-of-the-ocean-and-waves-breaking-8547/1080p.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Global Radar Feed</p>
                  </div>
                  <p className="text-2xl font-black">Pacific Coastline, 24°C</p>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -right-12 bg-white/10 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl z-10 hidden xl:block"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-amber-400/20 rounded-2xl">
                  <Zap className="text-amber-400" size={32} />
                </div>
                <div>
                  <p className="text-xs font-black text-white/40 uppercase tracking-widest mb-1">Accuracy</p>
                  <p className="text-3xl font-black tracking-tighter">99.9%</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-12 -left-12 bg-white/10 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl z-10 hidden xl:block"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-cyan-400/20 rounded-2xl">
                  <Wind className="text-cyan-400" size={32} />
                </div>
                <div>
                  <p className="text-xs font-black text-white/40 uppercase tracking-widest mb-1">Precision</p>
                  <p className="text-3xl font-black tracking-tighter">Hyper-Local</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-cyan-500/10 transition-all duration-500">
                <stat.icon className="text-cyan-400" size={28} />
              </div>
              <p className="text-4xl font-black mb-2 tracking-tighter">{stat.value}</p>
              <p className="text-xs font-bold text-white/40 uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Built for the Modern Explorer</h2>
            <p className="text-white/40 text-xl max-w-2xl mx-auto font-medium">Powerful features that give you the edge against any environmental condition.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white/5 p-12 rounded-[3.5rem] border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-colors" />
                <div className={`w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                  <feature.icon className={feature.color} size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                <p className="text-white/40 text-lg leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Work Section */}
      <section className="py-32 bg-[#020617] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Satellites", value: "24/7 Monitoring", icon: Globe },
                { label: "AI Models", value: "Neural Networks", icon: Activity },
                { label: "Sensors", value: "Ground Networks", icon: MapPin },
                { label: "Processing", value: "Quantum Nodes", icon: Zap }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-colors">
                  <item.icon className="text-cyan-400 mb-4" size={24} />
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">{item.label}</p>
                  <p className="text-lg font-bold">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8">The Science Behind SkyCast</h2>
            <p className="text-white/40 text-xl mb-10 leading-relaxed font-medium">
              We don't just show you the weather; we decode the atmosphere. Our proprietary processing engine aggregates data from hundreds of sources to build a real-time digital twin of the global climate.
            </p>
            <ul className="space-y-6">
               {[
                 "Multi-spectrum satellite imagery processing",
                 "Hyper-local atmospheric pressure modeling",
                 "Real-time air particle analysis",
                 "Predictive storm path algorithms"
               ].map((text, i) => (
                 <li key={i} className="flex items-center gap-4 text-lg font-bold">
                    <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center">
                       <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    </div>
                    {text}
                 </li>
               ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-cyan-500/20">
             <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
                <Globe size={300} className="text-white" />
             </div>
             <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black mb-8">Stay Ahead of the Storm</h2>
                <p className="text-white/80 text-xl mb-12 max-w-xl mx-auto">Get weekly atmospheric insights and early access to new features delivered to your inbox.</p>
                <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                   <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="flex-1 bg-white/10 border border-white/20 rounded-2xl py-5 px-8 outline-none focus:bg-white/20 transition-all placeholder:text-white/50 text-lg font-bold"
                   />
                   <button className="bg-white text-black px-10 py-5 rounded-2xl font-black hover:bg-black hover:text-white transition-all active:scale-95 shadow-xl text-lg">
                      Subscribe
                   </button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-16 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
             {faqs.map((faq, i) => (
               <div key={i} className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full p-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-xl font-bold">{faq.q}</span>
                    {activeFaq === i ? <Minus className="text-cyan-400" /> : <Plus />}
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 text-white/50 leading-relaxed text-lg">
                           {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center">
                <Cloud className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter">SKYCAST</span>
            </div>
            <p className="text-white/40 max-w-sm text-lg leading-relaxed mb-10">
              Providing atmospheric intelligence to over 5 million users worldwide. Built for adventurers, by adventurers.
            </p>
            <div className="flex gap-6">
               {["Twitter", "Discord", "GitHub", "LinkedIn"].map(social => (
                 <span key={social} className="text-sm font-bold uppercase tracking-widest text-white/20 hover:text-cyan-400 cursor-pointer transition-colors">{social}</span>
               ))}
            </div>
          </div>
          <div>
            <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-white/40">Product</h4>
            <ul className="space-y-5 text-white/60 font-bold">
              <li onClick={onAbout} className="hover:text-cyan-400 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Features</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">API Access</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Pricing</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Live Radar</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-white/40">Support</h4>
            <ul className="space-y-5 text-white/60 font-bold">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Help Center</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-sm font-bold tracking-wide">© 2026 SkyCast Atmospheric Intelligence. All rights reserved.</p>
          <div className="flex items-center gap-3 bg-white/5 px-5 py-2.5 rounded-2xl border border-white/10">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest opacity-60">System Status: All Systems Operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
