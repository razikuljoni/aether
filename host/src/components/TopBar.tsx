import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAetherStore } from '@aether/shared';
import { FiRadio, FiUser, FiChevronDown, FiShield, FiPower, FiTerminal } from 'react-icons/fi';

export function TopBar() {
  const { user, systemStatus, runDiagnostics } = useAetherStore();
  const [utcTime, setUtcTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toISOString().substring(11, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (systemStatus.status) {
      case 'OPTIMAL':
        return 'bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]';
      case 'WARNING':
        return 'bg-[#FFB800] shadow-[0_0_10px_#FFB800]';
      case 'CRITICAL':
      case 'DIAGNOSTIC':
        return 'bg-[#FF3D00] shadow-[0_0_10px_#FF3D00]';
      default:
        return 'bg-[#00F0FF]';
    }
  };

  return (
    <header className="h-[60px] w-full fixed top-0 left-0 z-40 bg-[rgba(13,17,23,0.7)] backdrop-blur-md border-b border-[rgba(0,240,255,0.2)] px-6 flex items-center justify-between font-mono">
      {/* Brand & System Status */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded border border-[#00F0FF]/40 bg-[#00F0FF]/10 flex items-center justify-center text-[#00F0FF]">
            <FiRadio className="animate-pulse text-lg" />
          </div>
          <span className="font-display text-xl font-bold tracking-widest text-[#E6EDF3] uppercase">
            Aether <span className="text-[#00F0FF] text-xs align-super font-mono">v4.2</span>
          </span>
        </div>

        <div className="h-4 w-[1px] bg-[rgba(0,240,255,0.2)]" />

        {/* Live System Indicator */}
        <div className="flex items-center space-x-2 text-xs">
          <span className={`w-2 h-2 rounded-full animate-ping ${getStatusColor()}`} />
          <span className="text-[#8B949E]">SYS STATUS:</span>
          <span className="font-bold text-[#E6EDF3] tracking-wide">{systemStatus.status}</span>
        </div>
      </div>

      {/* Center: UTC Clock */}
      <div className="hidden md:flex items-center space-x-3 bg-[#05070A]/60 px-4 py-1.5 rounded border border-[rgba(0,240,255,0.15)] shadow-[0_0_15px_rgba(0,240,255,0.05)]">
        <span className="text-[#00F0FF] text-xs tracking-widest font-mono">MISSION CLOCK:</span>
        <span className="text-lg font-bold text-[#E6EDF3] tracking-wider">{utcTime}</span>
      </div>

      {/* Right: User Profile & Dropdown */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center space-x-3 p-1.5 rounded hover:bg-[#00F0FF]/10 transition-colors border border-transparent hover:border-[#00F0FF]/30"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full border border-[#00F0FF]/50 object-cover"
          />
          <div className="text-left hidden sm:block">
            <div className="text-xs font-semibold text-[#E6EDF3] leading-none">{user.name}</div>
            <div className="text-[10px] text-[#8B949E] leading-tight">{user.rank}</div>
          </div>
          <FiChevronDown className={`text-[#8B949E] transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-64 rounded bg-[#0D1117]/95 backdrop-blur-xl border border-[rgba(0,240,255,0.3)] shadow-[0_0_25px_rgba(0,240,255,0.15)] p-3 z-50 text-xs"
            >
              <div className="border-b border-[rgba(0,240,255,0.15)] pb-2 mb-2">
                <p className="text-[#E6EDF3] font-bold">{user.name}</p>
                <p className="text-[#8B949E] text-[11px]">{user.rank} // EXPEDITION-09</p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center py-1 text-[#8B949E]">
                  <span className="flex items-center gap-1.5"><FiShield className="text-[#00F0FF]" /> Shield Grid</span>
                  <span className="text-[#E6EDF3] font-mono">{systemStatus.shieldIntegrity}%</span>
                </div>
                <div className="flex justify-between items-center py-1 text-[#8B949E]">
                  <span className="flex items-center gap-1.5"><FiPower className="text-[#FFB800]" /> Core Temp</span>
                  <span className="text-[#E6EDF3] font-mono">{systemStatus.reactorTemp} K</span>
                </div>
              </div>

              <div className="border-t border-[rgba(0,240,255,0.15)] pt-2 mt-2">
                <button
                  onClick={() => {
                    runDiagnostics();
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-1.5 bg-[#00F0FF]/10 hover:bg-[#00F0FF]/20 border border-[#00F0FF]/30 text-[#00F0FF] rounded font-semibold transition-all"
                >
                  <FiTerminal /> RUN DIAGNOSTICS
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
