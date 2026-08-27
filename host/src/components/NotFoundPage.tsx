import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { FiRadio, FiCornerDownLeft } from 'react-icons/fi';

export function NotFoundPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Screen shake effect on mount
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        x: 'random(-8, 8)',
        y: 'random(-8, 8)',
        duration: 0.05,
        repeat: 12,
        yoyo: true,
        ease: 'power1.inOut',
        onComplete: () => {
          gsap.set(containerRef.current, { x: 0, y: 0 });
        },
      });
    }

    // Glitch flicker effect
    if (textRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
      tl.to(textRef.current, { skewX: 20, duration: 0.1 })
        .to(textRef.current, { skewX: -15, opacity: 0.4, duration: 0.05 })
        .to(textRef.current, { skewX: 0, opacity: 1, duration: 0.1 });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[calc(100vh-60px)] flex flex-col items-center justify-center p-6 font-mono relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-radial-gradient from-[#FF3D00]/10 via-transparent to-transparent pointer-events-none" />

      <div className="z-10 flex flex-col items-center text-center space-y-6 max-w-lg">
        <div className="w-16 h-16 rounded-full border border-[#FF3D00]/60 bg-[#FF3D00]/10 flex items-center justify-center text-[#FF3D00] text-3xl shadow-[0_0_30px_#FF3D00]">
          <FiRadio className="animate-ping" />
        </div>

        <h1
          ref={textRef}
          className="font-display text-5xl sm:text-6xl font-extrabold text-[#E6EDF3] tracking-widest text-shadow-[0_0_20px_#FF3D00]"
        >
          404 <span className="text-[#FF3D00]">//</span> SIGNAL LOST
        </h1>

        <p className="text-sm text-[#8B949E] tracking-wider leading-relaxed">
          THE REQUESTED SECTOR DOES NOT EXIST OR IS BEYOND SENSOR RANGE. DEEP SPACE TELEMETRY FAILED TO LOCATE SIGNAL.
        </p>

        <div className="p-3 bg-[#0D1117] border border-[rgba(0,240,255,0.2)] rounded text-xs text-[#00F0FF] font-mono tracking-widest">
          ERR_SECTOR_OUT_OF_BOUNDS [COORDS: 0x000000]
        </div>

        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF] text-[#00F0FF] px-6 py-3 rounded text-sm font-bold tracking-widest transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]"
        >
          <FiCornerDownLeft />
          <span>RETURN TO COMMAND DECK</span>
        </button>
      </div>
    </div>
  );
}
