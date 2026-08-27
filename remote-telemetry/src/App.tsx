import React from 'react';
import { TelemetryCharts } from './components/TelemetryCharts';
import { TelemetryTable } from './components/TelemetryTable';
import { HealthGauge } from './components/HealthGauge';

export default function App() {
  return (
    <div className="w-full p-6 space-y-6 max-w-7xl mx-auto font-body">
      {/* Title */}
      <div className="flex justify-between items-end border-b border-[rgba(0,240,255,0.2)] pb-4 font-mono">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#E6EDF3] tracking-widest uppercase">
            TELEMETRY DASHBOARD <span className="text-[#00F0FF]">//</span> SENSOR MATRIX
          </h1>
          <p className="text-xs text-[#8B949E] mt-1">
            REAL-TIME DATA STREAMS, HARDWARE HEALTH & SUBSYSTEM TELEMETRY
          </p>
        </div>
        <div className="hidden sm:block text-right text-[10px] text-[#8B949E]">
          <div>STREAM FREQ: 2.5 Hz</div>
          <div className="text-[#00F0FF]">RECHARTS + TANSTACK ENGINE</div>
        </div>
      </div>

      {/* Real-time 4 Charts */}
      <TelemetryCharts />

      {/* Grid: Table + Health Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TelemetryTable />
        </div>
        <div className="lg:col-span-1 flex">
          <HealthGauge />
        </div>
      </div>
    </div>
  );
}
