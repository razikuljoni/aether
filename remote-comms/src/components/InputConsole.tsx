import React, { useState, useEffect, useRef } from 'react';
import { useAetherStore } from '@aether/shared';
import { FiSend, FiMic } from 'react-icons/fi';

export function InputConsole() {
  const [input, setInput] = useState('');
  const { addChatMessage, setAiStatus } = useAetherStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Web Audio synth for keyboard click sound
  const playClickSound = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Ignore if audio blocked by browser policy
    }
  };

  // Waveform canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.strokeStyle = '#00F0FF';
      ctx.lineWidth = 1.5;

      const isTyping = input.length > 0;
      const amplitude = isTyping ? 12 : 3;

      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * 0.05 + phase) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isTyping ? 0.15 : 0.04;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setInput('');

    addChatMessage({
      sender: 'user',
      text: userText,
    });

    setAiStatus('thinking');

    setTimeout(() => {
      setAiStatus('speaking');
      const aiReplies = [
        `Analyzing input: "${userText}". Neural telemetry indicates 98.4% system stability across Sector K-79.`,
        `Understood Commander. Commencing quantum calculation for request: "${userText}".`,
        `Neural Core updated. All sub-system monitors set to active tracking.`,
      ];
      const reply = aiReplies[Math.floor(Math.random() * aiReplies.length)];

      addChatMessage({
        sender: 'ai',
        text: reply,
      });

      setTimeout(() => setAiStatus('idle'), 2000);
    }, 1500);
  };

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-4 shadow-[0_0_25px_rgba(0,240,255,0.08)] font-mono space-y-3">
      {/* Waveform Canvas */}
      <div className="w-full h-8 bg-[#05070A] rounded border border-[rgba(0,240,255,0.15)] overflow-hidden flex items-center px-2">
        <canvas ref={canvasRef} width={600} height={32} className="w-full h-full" />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex space-x-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              playClickSound();
            }}
            placeholder="TYPE COMMAND OR QUERY NEURAL CORE..."
            className="w-full bg-[#05070A] border border-[rgba(0,240,255,0.3)] focus:border-[#00F0FF] rounded px-4 py-2.5 text-xs text-[#E6EDF3] placeholder-[#8B949E] outline-none transition-colors shadow-[0_0_10px_rgba(0,240,255,0.05)] font-mono"
          />
          <FiMic className="absolute right-3 top-3 text-[#8B949E] hover:text-[#00F0FF] cursor-pointer" />
        </div>

        <button
          type="submit"
          className="bg-[#00F0FF]/15 hover:bg-[#00F0FF]/25 border border-[#00F0FF] text-[#00F0FF] px-5 py-2.5 rounded text-xs font-bold tracking-widest flex items-center space-x-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          <FiSend />
          <span className="hidden sm:inline">TRANSMIT</span>
        </button>
      </form>
    </div>
  );
}
