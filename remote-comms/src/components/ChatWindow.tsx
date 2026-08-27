import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAetherStore, AetherState, ChatMessage } from '@aether/shared';
import { TypewriterText } from './TypewriterText';
import { FiCpu, FiUser, FiInfo } from 'react-icons/fi';

export function ChatWindow() {
  const chatMessages = useAetherStore((state: AetherState) => state.chatMessages);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)] font-mono h-[520px]">
      <div className="flex justify-between items-center border-b border-[rgba(0,240,255,0.2)] pb-3 mb-4">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          SECURE NEURAL CHAT LOG
        </span>
        <span className="text-[10px] text-[#00F0FF]">{chatMessages.length} MESSAGES ENCRYPTED</span>
      </div>

      {/* Scrollable Chat Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {chatMessages.map((msg: ChatMessage) => {
          const isUser = msg.sender === 'user';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="bg-[#05070A] border border-[rgba(0,240,255,0.2)] text-[10px] text-[#00F0FF] px-3 py-1 rounded flex items-center space-x-2">
                  <FiInfo />
                  <span>{msg.text}</span>
                  <span className="text-[#8B949E]">[{msg.timestamp}]</span>
                </div>
              </div>
            );
          }

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: isUser ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded border flex items-center justify-center text-sm shrink-0 ${
                  isUser
                    ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                    : 'border-[#FFB800] bg-[#FFB800]/15 text-[#FFB800]'
                }`}
              >
                {isUser ? <FiUser /> : <FiCpu />}
              </div>

              <div
                className={`max-w-[75%] p-3.5 rounded text-xs leading-relaxed border ${
                  isUser
                    ? 'bg-[#00F0FF]/10 border-[#00F0FF]/40 text-[#E6EDF3]'
                    : 'bg-[#05070A] border-[rgba(0,240,255,0.2)] text-[#E6EDF3]'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] text-[#8B949E] mb-1 font-mono">
                  <span>{isUser ? 'COMMANDER' : 'AETHER AI'}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div>
                  {isUser ? msg.text : <TypewriterText text={msg.text} />}
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
