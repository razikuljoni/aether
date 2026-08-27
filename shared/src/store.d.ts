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
    setWarpSpeed: (active: boolean) => void;
    setSelectedSector: (sector: SectorPoint | null) => void;
    setActiveNav: (nav: string) => void;
    addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
    setAiStatus: (status: 'idle' | 'thinking' | 'speaking') => void;
    pushTelemetryData: (metric: TelemetryMetric) => void;
    runDiagnostics: () => void;
}
export declare const useAetherStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AetherState>>;
