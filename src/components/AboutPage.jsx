
import { motion } from "framer-motion";
import { X, Globe, Shield, Zap } from "lucide-react";

const AboutPage = ({ onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen w-full overflow-hidden bg-black text-white font-sans"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-50"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-clouds-moving-fast-5246/1080p.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        {/* Close Button */}
        <button
          onClick={onBack}
          className="absolute top-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all backdrop-blur-md"
        >
          <X size={24} />
        </button>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
            ABOUT <span className="text-cyan-400">SKYCAST</span>
          </h1>

          {/* Animated "Moving Around" Text */}
          <div className="relative h-64 md:h-80 flex items-center justify-center">
            <motion.p
              animate={{
                x: [0, 20, -20, 0],
                y: [0, -20, 20, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
              className="text-xl md:text-3xl font-light leading-relaxed opacity-90 px-4"
            >
              SkyCast is more than just a weather app. It's your atmospheric
              intelligence partner. We combine real-time satellite data,
              advanced predictive modeling, and stunning visual design to
              bring you the most accurate and immersive weather experience
              on the planet. Whether you're planning a trip or just curious
              about the sky above, SkyCast has you covered.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <Globe className="text-cyan-400 mb-4 mx-auto" size={40} />
              <h3 className="text-xl font-bold mb-2">Global Reach</h3>
              <p className="text-sm opacity-70">
                Access hyper-local data for any city, town, or remote region
                across the globe.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <Zap className="text-amber-400 mb-4 mx-auto" size={40} />
              <h3 className="text-xl font-bold mb-2">Real-Time</h3>
              <p className="text-sm opacity-70">
                Experience lightning-fast updates with live satellite feeds
                and atmospheric monitoring.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <Shield className="text-emerald-400 mb-4 mx-auto" size={40} />
              <h3 className="text-xl font-bold mb-2">Reliable</h3>
              <p className="text-sm opacity-70">
                Built on industry-standard APIs to ensure you always have
                the most accurate data available.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px] pointer-events-none"
      />
    </motion.div>
  );
};

export default AboutPage;
