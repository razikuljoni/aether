import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAetherStore } from '@aether/shared';
import { FiGrid, FiActivity, FiGlobe, FiMessageSquare } from 'react-icons/fi';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { path: '/', label: 'COMMAND DECK', icon: FiGrid },
  { path: '/telemetry', label: 'TELEMETRY', icon: FiActivity },
  { path: '/starmap', label: 'STAR MAP', icon: FiGlobe },
  { path: '/comms', label: 'COMMS & AI', icon: FiMessageSquare },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const setActiveNav = useAetherStore((state) => state.setActiveNav);

  const handleNavigate = (path: string) => {
    setActiveNav(path);
    navigate(path);
  };

  return (
    <aside className="w-[80px] fixed left-0 top-[60px] bottom-0 z-30 bg-[rgba(13,17,23,0.7)] backdrop-blur-md border-r border-[rgba(0,240,255,0.2)] flex flex-col items-center py-6 space-y-6 hidden sm:flex">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <div key={item.path} className="relative group flex items-center justify-center w-full">
            <button
              onClick={() => handleNavigate(item.path)}
              className={`relative z-10 w-12 h-12 rounded flex items-center justify-center transition-all ${
                isActive
                  ? 'text-[#00F0FF] bg-[#00F0FF]/15'
                  : 'text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#00F0FF]/5'
              }`}
            >
              <Icon className="text-xl" />

              {/* Cyan Sliding Glow Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 rounded border-2 border-[#00F0FF] shadow-[0_0_15px_#00F0FF]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {/* Tooltip */}
            <div className="absolute left-[85px] bg-[#0D1117] border border-[rgba(0,240,255,0.3)] text-[#E6EDF3] text-[10px] font-mono tracking-widest px-2.5 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-[0_0_10px_rgba(0,240,255,0.2)] z-50">
              {item.label}
            </div>
          </div>
        );
      })}
    </aside>
  );
}
