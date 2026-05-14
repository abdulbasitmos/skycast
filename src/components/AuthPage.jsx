import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Mail, Lock, User, ArrowLeft, GitBranch, Globe } from "lucide-react";

const AuthPage = ({ onBack, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group z-10"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to home
      </button>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-3xl p-10 md:p-12 rounded-[3.5rem] border border-white/10 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/20"
          >
            <Cloud className="text-white" size={40} />
          </motion.div>
          <h2 className="text-4xl font-black tracking-tight mb-2">
            {isLogin ? "Welcome back" : "Create account"}
          </h2>
          <p className="text-gray-400 font-medium">
            {isLogin ? "Enter your details to access SkyCast" : "Start your journey with atmospheric intelligence"}
          </p>
        </div>

        <div className="space-y-5">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-cyan-400 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
          )}
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-cyan-400 transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Password</label>
              {isLogin && <button className="text-[10px] font-bold text-cyan-400 hover:underline">Forgot password?</button>}
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-cyan-400 transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <button 
            onClick={onAuthSuccess}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-cyan-500/20 active:scale-[0.98] mt-4"
          >
            {isLogin ? "Sign In" : "Get Started"}
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest"><span className="bg-[#020617] px-4 text-white/20">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-2xl hover:bg-white/10 transition-all active:scale-95">
              <GitBranch size={20} /> <span className="text-sm font-bold">GitHub</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-2xl hover:bg-white/10 transition-all active:scale-95">
              <Globe size={20} /> <span className="text-sm font-bold">Google</span>
            </button>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-400 font-medium">
            {isLogin ? "New to SkyCast?" : "Already have an account?"} {" "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-cyan-400 font-bold hover:underline ml-1"
            >
              {isLogin ? "Create account" : "Log in"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
