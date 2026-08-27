import React, { useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { motion } from 'framer-motion';
import { useAetherStore } from '@aether/shared';

function ChartCard({
  title,
  color,
  dataKey,
  unit,
  currentVal,
}: {
  title: string;
  color: string;
  dataKey: string;
  unit: string;
  currentVal: number | string;
}) {
  const telemetryHistory = useAetherStore((state) => state.telemetryHistory);

  return (
    <div className="bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-4 flex flex-col justify-between shadow-[0_0_20px_rgba(0,240,255,0.08)]">
      <div className="flex justify-between items-center font-mono mb-2">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-wider uppercase">
          {title}
        </span>
        <span className="text-sm font-extrabold font-mono" style={{ color }}>
          {currentVal} <span className="text-[10px] text-[#8B949E]">{unit}</span>
        </span>
      </div>

      <div className="h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={telemetryHistory}>
            <defs>
              <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                <stop offset="95%" stopColor={color} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="timestamp" hide />
            <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="bg-[#0D1117] border border-[rgba(0,240,255,0.4)] p-2 rounded text-[11px] font-mono shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                    >
                      <div className="text-[#8B949E]">{payload[0].payload.timestamp}</div>
                      <div className="font-bold" style={{ color }}>
                        {payload[0].value} {unit}
                      </div>
                    </motion.div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#grad-${dataKey})`}
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TelemetryCharts() {
  const { telemetryHistory, pushTelemetryData } = useAetherStore();

  useEffect(() => {
    const interval = setInterval(() => {
      const last = telemetryHistory[telemetryHistory.length - 1];
      if (!last) return;

      pushTelemetryData({
        timestamp: new Date().toLocaleTimeString(),
        powerOutput: Math.min(100, Math.max(60, last.powerOutput + (Math.random() * 6 - 3))),
        shieldFreq: Number(Math.min(16, Math.max(13, last.shieldFreq + (Math.random() * 0.4 - 0.2))).toFixed(2)),
        oxygenLevel: Number(Math.min(100, Math.max(90, last.oxygenLevel + (Math.random() * 0.2 - 0.1))).toFixed(1)),
        hullIntegrity: Number(Math.min(100, Math.max(95, last.hullIntegrity + (Math.random() * 0.1 - 0.05))).toFixed(1)),
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [telemetryHistory, pushTelemetryData]);

  const latest = telemetryHistory[telemetryHistory.length - 1] || {
    powerOutput: 88,
    shieldFreq: 14.5,
    oxygenLevel: 98.2,
    hullIntegrity: 99.4,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      <ChartCard
        title="POWER OUTPUT"
        color="#00F0FF"
        dataKey="powerOutput"
        unit="MW"
        currentVal={Math.round(latest.powerOutput)}
      />
      <ChartCard
        title="SHIELD FREQUENCY"
        color="#FFB800"
        dataKey="shieldFreq"
        unit="GHz"
        currentVal={latest.shieldFreq}
      />
      <ChartCard
        title="O2 SCRUBBER"
        color="#00F0FF"
        dataKey="oxygenLevel"
        unit="%"
        currentVal={latest.oxygenLevel}
      />
      <ChartCard
        title="HULL INTEGRITY"
        color="#FF3D00"
        dataKey="hullIntegrity"
        unit="%"
        currentVal={latest.hullIntegrity}
      />
    </div>
  );
}
