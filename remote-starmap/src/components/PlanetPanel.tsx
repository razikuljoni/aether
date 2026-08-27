import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAetherStore, SectorPoint } from '@aether/shared';
import { FiX, FiNavigation, FiAlertTriangle, FiCompass, FiLayers } from 'react-icons/fi';

interface Props {
  selectedSector: SectorPoint | null;
  onClose: () => void;
}

export function PlanetPanel({ selectedSector, onClose }: Props) {
  const { setWarpSpeed, warpSpeedActive } = useAetherStore();

  const handleTravel = () => {
    setWarpSpeed(true);
    setTimeout(() => {
      setWarpSpeed(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {selectedSector && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed right-0 top-[60px] bottom-0 w-full sm:w-[420px] bg-[#0D1117]/95 backdrop-blur-xl border-l border-[rgba(0,240,255,0.3)] shadow-[-10px_0_30px_rgba(0,240,255,0.15)] z-40 p-6 flex flex-col justify-between font-mono"
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b border-[rgba(0,240,255,0.2)] pb-4">
            <div>
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-widest">
                [{selectedSector.type}]
              </span>
              <h2 className="font-display text-2xl font-bold text-[#E6EDF3] tracking-wide mt-1">
                {selectedSector.name}
              </h2>
              <span className="text-[10px] text-[#8B949E]">SECTOR ID: {selectedSector.id}</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded text-[#8B949E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-colors"
            >
              <FiX className="text-xl" />
            </button>
          </div>

          {/* Body Content */}
          <div className="space-y-5 my-4 overflow-y-auto">
            {/* Coordinates */}
            <div className="bg-[#05070A] p-3 rounded border border-[rgba(0,240,255,0.15)]">
              <div className="flex items-center space-x-2 text-xs text-[#8B949E] mb-1">
                <FiCompass className="text-[#00F0FF]" />
                <span>SPATIAL COORDINATES</span>
              </div>
              <div className="text-xs text-[#00F0FF] font-bold">
                X: {selectedSector.coordinates[0].toFixed(3)} // Y: {selectedSector.coordinates[1].toFixed(3)} // Z: {selectedSector.coordinates[2].toFixed(3)}
              </div>
            </div>

            {/* Atmosphere & Gravity */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#05070A] p-3 rounded border border-[rgba(0,240,255,0.15)]">
                <div className="text-[10px] text-[#8B949E]">ATMOSPHERE</div>
                <div className="text-xs text-[#E6EDF3] font-bold mt-1">
                  {selectedSector.details.atmosphere}
                </div>
              </div>
              <div className="bg-[#05070A] p-3 rounded border border-[rgba(0,240,255,0.15)]">
                <div className="text-[10px] text-[#8B949E]">SURFACE TEMP / GRAVITY</div>
                <div className="text-xs text-[#E6EDF3] font-bold mt-1">
                  {selectedSector.details.temperature} / {selectedSector.details.gravity}
                </div>
              </div>
            </div>

            {/* Threat Level */}
            <div className="bg-[#05070A] p-3 rounded border border-[rgba(0,240,255,0.15)] flex justify-between items-center">
              <div className="flex items-center space-x-2 text-xs text-[#8B949E]">
                <FiAlertTriangle className="text-[#FFB800]" />
                <span>THREAT LEVEL</span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                  selectedSector.details.threatLevel === 'Critical'
                    ? 'text-[#FF3D00] bg-[#FF3D00]/15 border border-[#FF3D00]/40 shadow-[0_0_10px_#FF3D00]'
                    : selectedSector.details.threatLevel === 'Moderate'
                    ? 'text-[#FFB800] bg-[#FFB800]/15 border border-[#FFB800]/40'
                    : 'text-[#00F0FF] bg-[#00F0FF]/15 border border-[#00F0FF]/40'
                }`}
              >
                {selectedSector.details.threatLevel}
              </span>
            </div>

            {/* Key Resources */}
            <div className="bg-[#05070A] p-3 rounded border border-[rgba(0,240,255,0.15)] space-y-2">
              <div className="flex items-center space-x-2 text-xs text-[#8B949E]">
                <FiLayers className="text-[#00F0FF]" />
                <span>RESOURCE DEPOSITS</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedSector.details.resources.map((res, i) => (
                  <span
                    key={i}
                    className="bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 text-[10px] px-2 py-0.5 rounded"
                  >
                    {res}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action: Travel Button */}
          <div className="border-t border-[rgba(0,240,255,0.2)] pt-4">
            <button
              onClick={handleTravel}
              disabled={warpSpeedActive}
              className={`w-full py-3.5 rounded font-bold text-xs tracking-widest flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] ${
                warpSpeedActive
                  ? 'bg-[#FF3D00] text-white border border-[#FF3D00] animate-pulse'
                  : 'bg-[#00F0FF] hover:bg-[#00F0FF]/80 text-[#05070A] border border-[#00F0FF]'
              }`}
            >
              <FiNavigation className={warpSpeedActive ? 'animate-spin' : ''} />
              <span>{warpSpeedActive ? 'WARP SPEED ENGAGED...' : 'INITIATE WARP TRAVEL'}</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
