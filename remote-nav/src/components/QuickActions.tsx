import React, { useState } from 'react';
import { useAetherStore } from '@aether/shared';
import { FiSend, FiTerminal, FiZap, FiCheckCircle } from 'react-icons/fi';

export function QuickActions() {
  const { runDiagnostics, setWarpSpeed, warpSpeedActive, addChatMessage } = useAetherStore();
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const triggerAction = (id: string, actionFn: () => void, logMsg: string) => {
    if (loadingAction) return;
    setLoadingAction(id);
    setTimeout(() => {
      actionFn();
      addChatMessage({
        sender: 'system',
        text: `[COMMAND DECK] Action executed: ${logMsg}`,
      });
      setLoadingAction(null);
    }, 1200);
  };

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)]">
      <div className="flex justify-between items-center font-mono mb-4">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          COMMAND QUICK ACTIONS
        </span>
        <span className="text-[10px] text-[#00F0FF] font-mono">PRIORITY TIER 1</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Button 1: Deploy Satellite */}
        <button
          onClick={() =>
            triggerAction(
              'satellite',
              () => {},
              'Orbital Micro-Satellite Orion-9 deployed successfully.'
            )
          }
          disabled={loadingAction !== null}
          className="relative overflow-hidden group bg-[#05070A] hover:bg-[#00F0FF]/10 border border-[rgba(0,240,255,0.3)] hover:border-[#00F0FF] p-4 rounded text-left transition-all duration-300 font-mono"
        >
          {loadingAction === 'satellite' && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/20 via-[#FFB800]/20 to-[#00F0FF]/20 animate-[shimmer_1.2s_infinite]" />
          )}
          <div className="flex items-center space-x-3 text-[#00F0FF] mb-2">
            <FiSend className="text-lg" />
            <span className="text-xs font-bold tracking-wider">DEPLOY SATELLITE</span>
          </div>
          <p className="text-[10px] text-[#8B949E]">Launch Orion-9 comms array into low orbit.</p>
        </button>

        {/* Button 2: Run Diagnostics */}
        <button
          onClick={() =>
            triggerAction(
              'diagnostics',
              runDiagnostics,
              'Deep system diagnostic scan completed.'
            )
          }
          disabled={loadingAction !== null}
          className="relative overflow-hidden group bg-[#05070A] hover:bg-[#FFB800]/10 border border-[rgba(255,184,0,0.3)] hover:border-[#FFB800] p-4 rounded text-left transition-all duration-300 font-mono"
        >
          {loadingAction === 'diagnostics' && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFB800]/20 via-[#FF3D00]/20 to-[#FFB800]/20 animate-[shimmer_1.2s_infinite]" />
          )}
          <div className="flex items-center space-x-3 text-[#FFB800] mb-2">
            <FiTerminal className="text-lg" />
            <span className="text-xs font-bold tracking-wider">RUN DIAGNOSTICS</span>
          </div>
          <p className="text-[10px] text-[#8B949E]">Execute full diagnostic suite across sub-systems.</p>
        </button>

        {/* Button 3: Toggle Warp Drive */}
        <button
          onClick={() =>
            triggerAction(
              'warp',
              () => setWarpSpeed(!warpSpeedActive),
              `Warp Drive ${!warpSpeedActive ? 'ENGAGED' : 'DISENGAGED'}`
            )
          }
          disabled={loadingAction !== null}
          className={`relative overflow-hidden group bg-[#05070A] p-4 rounded text-left transition-all duration-300 font-mono border ${
            warpSpeedActive
              ? 'border-[#FF3D00] shadow-[0_0_20px_rgba(255,61,0,0.3)] bg-[#FF3D00]/10'
              : 'border-[rgba(0,240,255,0.3)] hover:border-[#00F0FF] hover:bg-[#00F0FF]/10'
          }`}
        >
          {loadingAction === 'warp' && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF3D00]/20 via-[#00F0FF]/20 to-[#FF3D00]/20 animate-[shimmer_1.2s_infinite]" />
          )}
          <div className={`flex items-center space-x-3 mb-2 ${warpSpeedActive ? 'text-[#FF3D00]' : 'text-[#00F0FF]'}`}>
            <FiZap className="text-lg" />
            <span className="text-xs font-bold tracking-wider">
              {warpSpeedActive ? 'WARP ENGAGED' : 'ENGAGE WARP'}
            </span>
          </div>
          <p className="text-[10px] text-[#8B949E]">
            {warpSpeedActive ? 'Click to drop out of warp velocity.' : 'Initiate FTL space curvature drive.'}
          </p>
        </button>
      </div>
    </div>
  );
}
