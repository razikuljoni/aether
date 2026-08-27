import React from 'react';
import { ShipHologram } from './components/ShipHologram';
import { FlipCountdown } from './components/FlipCountdown';
import { QuickActions } from './components/QuickActions';

export default function App() {
  return (
    <div className="w-full p-6 space-y-6 max-w-7xl mx-auto font-body">
      {/* Page Title Header */}
      <div className="flex justify-between items-end border-b border-[rgba(0,240,255,0.2)] pb-4 font-mono">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#E6EDF3] tracking-widest uppercase">
            COMMAND DECK <span className="text-[#00F0FF]">//</span> OVERVIEW
          </h1>
          <p className="text-xs text-[#8B949E] mt-1">
            PRIMARY FLIGHT DECK CONTROL & HOLOGRAM TELEMETRY LINK
          </p>
        </div>
        <div className="hidden sm:block text-right text-[10px] text-[#8B949E]">
          <div>AETHER STATION // SECTOR K-79</div>
          <div className="text-[#00F0FF]">LATITUDE: 44.1209 // LONGITUDE: -89.3301</div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Ship Hologram */}
        <div className="lg:col-span-2">
          <ShipHologram />
        </div>

        {/* Right Column: Mission Timer */}
        <div className="lg:col-span-1 flex flex-col justify-between">
          <FlipCountdown />
        </div>
      </div>

      {/* Bottom Section: Quick Actions */}
      <QuickActions />
    </div>
  );
}
