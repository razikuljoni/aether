export interface TelemetryMetric {
    timestamp: string;
    powerOutput: number;
    shieldFreq: number;
    oxygenLevel: number;
    hullIntegrity: number;
}
export interface SectorPoint {
    id: string;
    name: string;
    coordinates: [number, number, number];
    type: 'Planet' | 'Space Station' | 'Anomaly' | 'Asteroid Belt';
    details: {
        atmosphere: string;
        temperature: string;
        gravity: string;
        resources: string[];
        threatLevel: 'Low' | 'Moderate' | 'Critical';
    };
}
export interface ChatMessage {
    id: string;
    sender: 'user' | 'ai' | 'system';
    timestamp: string;
    text: string;
}
export interface SystemStatusState {
    status: 'OPTIMAL' | 'WARNING' | 'CRITICAL' | 'DIAGNOSTIC';
    shieldIntegrity: number;
    reactorTemp: number;
    warpDriveReady: boolean;
}
