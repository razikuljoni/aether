import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAetherStore } from '@aether/shared';

export function HealthGauge() {
  const needleRef = useRef<SVGLineElement>(null);
  const systemStatus = useAetherStore((state) => state.systemStatus);

  useEffect(() => {
    // Map shield integrity (0-100) to rotation angle (-90deg to +90deg)
    const targetAngle = -90 + (systemStatus.shieldIntegrity / 100) * 180;

    if (needleRef.current) {
      gsap.to(needleRef.current, {
        rotation: targetAngle,
        transformOrigin: '50% 100%',
        duration: 1.8,
        ease: 'elastic.out(1, 0.4)',
      });
    }
  }, [systemStatus.shieldIntegrity]);

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col justify-between items-center shadow-[0_0_25px_rgba(0,240,255,0.08)] font-mono">
      <div className="w-full flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          SYSTEM HEALTH GAUGE
        </span>
        <span className="text-xs font-bold text-[#00F0FF]">
          {systemStatus.shieldIntegrity}%
        </span>
      </div>

      <div className="relative w-64 h-36 flex items-end justify-center my-2">
        <svg viewBox="0 0 200 110" className="w-full h-full">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF3D00" />
              <stop offset="50%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
          </defs>

          {/* Background Arc */}
          <path
            d="M 20,100 A 80,80 0 0,1 180,100"
            fill="none"
            stroke="rgba(0,240,255,0.15)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Colored Arc */}
          <path
            d="M 20,100 A 80,80 0 0,1 180,100"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Needle Line */}
          <line
            ref={needleRef}
            x1="100"
            y1="100"
            x2="100"
            y2="30"
            stroke="#00F0FF"
            strokeWidth="3"
            strokeLinecap="round"
            className="shadow-[0_0_10px_#00F0FF]"
          />

          {/* Pivot Circle */}
          <circle cx="100" cy="100" r="7" fill="#00F0FF" />
          <circle cx="100" cy="100" r="3" fill="#05070A" />
        </svg>
      </div>

      <div className="flex justify-between w-full text-[10px] text-[#8B949E] px-4">
        <span>0% CRITICAL</span>
        <span>50% WARN</span>
        <span>100% NOMINAL</span>
      </div>
    </div>
  );
}
