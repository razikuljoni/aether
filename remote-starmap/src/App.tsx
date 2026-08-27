import React, { useState } from 'react';
import { StarGlobe } from './components/StarGlobe';
import { PlanetPanel } from './components/PlanetPanel';
import { SectorPoint } from '@aether/shared';

export default function App() {
  const [selectedSector, setSelectedSector] = useState<SectorPoint | null>(null);

  return (
    <div className="w-full h-[calc(100vh-60px)] relative overflow-hidden font-body bg-[#05070A]">
      {/* Header Overlay */}
      <div className="absolute top-6 left-6 z-20 font-mono pointer-events-none">
        <h1 className="font-display text-2xl font-bold text-[#E6EDF3] tracking-widest uppercase">
          STAR MAP <span className="text-[#00F0FF]">//</span> CARTOGRAPHY
        </h1>
        <p className="text-xs text-[#8B949E] mt-1">
          INTERACTIVE 3D SECTOR GLOBE (500+ TELEMETRY NODES)
        </p>
      </div>

      {/* Instructions Overlay */}
      <div className="absolute bottom-6 left-6 z-20 font-mono text-[10px] text-[#8B949E] bg-[#0D1117]/80 backdrop-blur-md p-3 rounded border border-[rgba(0,240,255,0.2)] pointer-events-none">
        <div>ORBIT: LEFT-CLICK + DRAG</div>
        <div>ZOOM: SCROLL WHEEL</div>
        <div>SELECT NODE: CLICK ANY SPHERE POINT</div>
      </div>

      {/* 3D R3F Star Globe */}
      <StarGlobe onSelectPoint={(point) => setSelectedSector(point)} />

      {/* Planet Side Panel */}
      <PlanetPanel selectedSector={selectedSector} onClose={() => setSelectedSector(null)} />
    </div>
  );
}
