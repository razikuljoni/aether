import React from 'react';
import { ChatWindow } from './components/ChatWindow';
import { AiOrb } from './components/AiOrb';
import { InputConsole } from './components/InputConsole';

export default function App() {
  return (
    <div className="w-full p-6 space-y-6 max-w-7xl mx-auto font-body">
      {/* Title */}
      <div className="flex justify-between items-end border-b border-[rgba(0,240,255,0.2)] pb-4 font-mono">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#E6EDF3] tracking-widest uppercase">
            COMMUNICATIONS <span className="text-[#00F0FF]">//</span> NEURAL ASSISTANT
          </h1>
          <p className="text-xs text-[#8B949E] mt-1">
            REAL-TIME QUANTUM CHAT FEED & NEURAL AI INTERFACE
          </p>
        </div>
        <div className="hidden sm:block text-right text-[10px] text-[#8B949E]">
          <div>AUDIO SYNTH: WEB AUDIO API</div>
          <div className="text-[#00F0FF]">TYPEWRITER ENCODING: ACTIVE</div>
        </div>
      </div>

      {/* Main Grid: Chat + AI Orb */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChatWindow />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AiOrb />
        </div>
      </div>

      {/* Input Console */}
      <InputConsole />
    </div>
  );
}
