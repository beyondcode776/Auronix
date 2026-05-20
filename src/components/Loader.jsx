import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onFinished }) {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('CONNECTING...');

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinished, 650); // Small delay to transition smoothly
          return 100;
        }
        
        // Dynamic increments for realistic loading times
        const increment = Math.floor(Math.random() * 9) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 70);

    return () => clearInterval(interval);
  }, [onFinished]);

  useEffect(() => {
    if (percent < 25) {
      setStatusText('ESTABLISHING SECURE PROTOCOLS...');
    } else if (percent < 50) {
      setStatusText('INITIALIZING GRAPHICS ENGINES...');
    } else if (percent < 75) {
      setStatusText('MOUNTING 3D CYBER ORB...');
    } else if (percent < 95) {
      setStatusText('SYNCHRONIZING TELEMETRY HUBS...');
    } else {
      setStatusText('AURONIX WORKSPACE READY.');
    }
  }, [percent]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 w-full h-full bg-[#030014] z-[999] flex flex-col justify-center items-center font-mono select-none"
    >
      {/* Background soft ambient glows */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-cyber-purple/10 blur-[80px] animate-pulse-slow"></div>
      <div className="absolute w-[300px] h-[300px] rounded-full bg-cyber-blue/5 blur-[60px] animate-glow-pulse"></div>

      <div className="relative flex flex-col items-center space-y-8 z-10">
        
        {/* Animated Cyber Ring */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          
          {/* Animated gradient spinning ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-blue/30 animate-spin-slow"></div>
          
          {/* Breathing outer purple circle */}
          <div className="absolute w-28 h-28 rounded-full border border-cyber-purple/40 animate-ping opacity-25"></div>
          
          {/* Inner ring */}
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="3.5"
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="url(#loaderGrad)"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={251.2}
              strokeDashoffset={251.2 - (251.2 * percent) / 100}
              strokeLinecap="round"
              className="transition-all duration-100 ease-out"
            />
            <defs>
              <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="100%" stopColor="#bd00ff" />
              </linearGradient>
            </defs>
          </svg>

          {/* Central Percentage */}
          <span className="absolute font-space font-bold text-2xl text-white tracking-tighter">
            {percent}<span className="text-[10px] text-cyber-blue font-light">%</span>
          </span>
        </div>

        {/* Diagnostic Outputs */}
        <div className="flex flex-col items-center space-y-2 text-center">
          <span className="text-cyber-blue text-xs font-semibold tracking-widest text-glow-blue animate-pulse">
            {statusText}
          </span>
          <span className="text-[9px] text-slate-500 uppercase tracking-widest">
            AURONIX SYSTEMS V2.1.0 // BOOTING CONSOLE
          </span>
        </div>

      </div>

      {/* Horizontal laser sweep detail */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent shadow-[0_0_10px_rgba(0,240,255,0.3)] animate-pulse"></div>
    </motion.div>
  );
}
