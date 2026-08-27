import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function FlipCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-20 sm:w-20 sm:h-24 bg-[#05070A] border border-[rgba(0,240,255,0.3)] rounded flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.1)]">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: -20, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="font-mono text-2xl sm:text-3xl font-extrabold text-[#00F0FF] tracking-widest"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[rgba(0,240,255,0.2)]" />
      </div>
      <span className="mt-2 text-[10px] font-mono text-[#8B949E] tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
}

export function FlipCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hours: '14', minutes: '28', seconds: '45' });

  useEffect(() => {
    let target = 14 * 3600 + 28 * 60 + 45;
    const interval = setInterval(() => {
      target = Math.max(0, target - 1);
      const h = String(Math.floor(target / 3600)).padStart(2, '0');
      const m = String(Math.floor((target % 3600) / 60)).padStart(2, '0');
      const s = String(target % 60).padStart(2, '0');
      setTimeLeft({ hours: h, minutes: m, seconds: s });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)]">
      <div className="flex justify-between items-center font-mono mb-4">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          EXPEDITION COUNTDOWN
        </span>
        <span className="text-[10px] text-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 rounded border border-[#FFB800]/30 font-mono">
          T-MINUS
        </span>
      </div>

      <div className="flex justify-center items-center space-x-3 sm:space-x-4 my-2">
        <FlipCard value={timeLeft.hours} label="HOURS" />
        <span className="text-2xl font-mono text-[#00F0FF] animate-pulse mb-6">:</span>
        <FlipCard value={timeLeft.minutes} label="MINUTES" />
        <span className="text-2xl font-mono text-[#00F0FF] animate-pulse mb-6">:</span>
        <FlipCard value={timeLeft.seconds} label="SECONDS" />
      </div>

      <div className="text-[10px] font-mono text-[#8B949E] text-center mt-2">
        TARGET EVENT: EXOPLANET K-79 PERIAPSIS ENTRY
      </div>
    </div>
  );
}
