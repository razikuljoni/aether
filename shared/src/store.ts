import { create } from 'zustand';
import { TelemetryMetric, SectorPoint, ChatMessage, SystemStatusState } from './types';

export interface AetherState {
  user: {
    name: string;
    rank: string;
    avatar: string;
  };
  systemStatus: SystemStatusState;
  warpSpeedActive: boolean;
  selectedSector: SectorPoint | null;
  activeNav: string;
  telemetryHistory: TelemetryMetric[];
  chatMessages: ChatMessage[];
  aiStatus: 'idle' | 'thinking' | 'speaking';
  
  // Actions
  setWarpSpeed: (active: boolean) => void;
  setSelectedSector: (sector: SectorPoint | null) => void;
  setActiveNav: (nav: string) => void;
  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  setAiStatus: (status: 'idle' | 'thinking' | 'speaking') => void;
  pushTelemetryData: (metric: TelemetryMetric) => void;
  runDiagnostics: () => void;
}

const initialTelemetry: TelemetryMetric[] = Array.from({ length: 15 }, (_, i) => ({
  timestamp: new Date(Date.now() - (15 - i) * 2000).toLocaleTimeString(),
  powerOutput: Math.floor(75 + Math.random() * 20),
  shieldFreq: Number((14.2 + Math.random() * 0.8).toFixed(2)),
  oxygenLevel: Number((98.5 - Math.random() * 0.4).toFixed(1)),
  hullIntegrity: Number((99.1 + Math.random() * 0.5).toFixed(1)),
}));

export const useAetherStore = create<AetherState>((set) => ({
  user: {
    name: 'Commander Vance',
    rank: 'Expedition Lead',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  systemStatus: {
    status: 'OPTIMAL',
    shieldIntegrity: 98.4,
    reactorTemp: 412,
    warpDriveReady: true,
  },
  warpSpeedActive: false,
  selectedSector: null,
  activeNav: '/',
  telemetryHistory: initialTelemetry,
  chatMessages: [
    {
      id: '1',
      sender: 'system',
      timestamp: new Date(Date.now() - 60000).toLocaleTimeString(),
      text: 'AETHER Neural Interface V4.2 Online. All systems nominal.',
    },
    {
      id: '2',
      sender: 'ai',
      timestamp: new Date(Date.now() - 30000).toLocaleTimeString(),
      text: 'Greetings Commander. Orbit around Sector K-79 stabilized. Awaiting your commands.',
    },
  ],
  aiStatus: 'idle',

  setWarpSpeed: (active) => set({ warpSpeedActive: active }),
  setSelectedSector: (sector) => set({ selectedSector: sector }),
  setActiveNav: (nav) => set({ activeNav: nav }),
  addChatMessage: (msg) =>
    set((state) => ({
      chatMessages: [
        ...state.chatMessages,
        {
          ...msg,
          id: Math.random().toString(36).substring(2, 9),
          timestamp: new Date().toLocaleTimeString(),
        },
      ],
    })),
  setAiStatus: (status) => set({ aiStatus: status }),
  pushTelemetryData: (metric) =>
    set((state) => ({
      telemetryHistory: [...state.telemetryHistory.slice(1), metric],
    })),
  runDiagnostics: () =>
    set((state) => ({
      systemStatus: {
        ...state.systemStatus,
        status: 'DIAGNOSTIC',
      },
    })),
}));

// Expose to window as mandated by blueprint Section 3
if (typeof window !== 'undefined') {
  (window as unknown as { __AETHER_STORE__: typeof useAetherStore }).__AETHER_STORE__ = useAetherStore;
}
