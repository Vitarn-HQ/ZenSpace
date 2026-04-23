import React, { useState } from 'react';
import { Volume2, Moon, Wind, Cloud, Zap, Coffee, Play, Pause, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeMood, setActiveMood] = useState("Deep Focus");

  return (
    <div className="min-h-screen bg-[#050505] text-slate-400 p-8 font-sans overflow-hidden flex flex-col">
      {/* Immersive Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-indigo-500/5 rounded-full blur-[160px]"
        ></motion.div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-emerald-500/5 rounded-full blur-[160px]"
        ></motion.div>
      </div>

      <header className="flex justify-between items-center mb-24 max-w-6xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-xl">
            <Activity className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight uppercase">Zen<span className="text-indigo-400">Space</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AI Spatial Soundscapes</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Volume2 size={16} /> 80% Output
          </div>
          <button className="px-6 py-2.5 bg-white text-black rounded-full text-xs font-bold hover:bg-indigo-400 transition">
            Premium Access
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full relative z-10">
        <div className="relative mb-20">
          <motion.div 
            animate={isPlaying ? { scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] } : {}}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -inset-24 bg-indigo-500/10 rounded-full blur-[60px]"
          ></motion.div>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-64 h-64 bg-white/5 border border-white/10 rounded-full flex items-center justify-center backdrop-blur-3xl group hover:border-indigo-500/50 transition-all duration-700 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/5 transition-all"></div>
            {isPlaying ? <Pause size={80} className="text-white" /> : <Play size={80} className="text-white ml-4" />}
          </button>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">{activeMood}</h2>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.4em]">Engine: Spatial Neural Audio v2</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
          {[
            { name: 'Rainfall', icon: <Cloud /> },
            { name: 'White Noise', icon: <Wind /> },
            { name: 'Deep Focus', icon: <Zap /> },
            { name: 'Calm Night', icon: <Moon /> },
          ].map((mood, i) => (
            <button 
              key={i}
              onClick={() => setActiveMood(mood.name)}
              className={`p-8 rounded-[40px] border transition-all duration-500 flex flex-col items-center gap-4 ${
                activeMood === mood.name ? 'bg-white/10 border-white/20 text-white' : 'bg-white/2 border-white/5 hover:border-white/10'
              }`}
            >
              <div className={activeMood === mood.name ? 'text-indigo-400' : 'text-slate-600'}>
                {mood.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{mood.name}</span>
            </button>
          ))}
        </div>
      </main>

      <footer className="mt-auto py-12 flex justify-between items-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em] max-w-6xl mx-auto w-full relative z-10">
        <div className="flex gap-8">
          <span className="flex items-center gap-2"><Coffee size={12} /> Focused Session: 45m</span>
          <span className="flex items-center gap-2"><Activity size={12} /> Neural Phase: Delta</span>
        </div>
        <span>ZenSpace AI • 2026</span>
      </footer>
    </div>
  );
}

export default App;
