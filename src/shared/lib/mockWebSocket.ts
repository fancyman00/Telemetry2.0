import { TelemetryData } from '../types/telemetry';
import { WebSocketServiceInterface } from './websocket';

export class MockWebSocketService implements WebSocketServiceInterface {
  private onData: (data: TelemetryData) => void;
  private onStatusChange: (isConnected: boolean, error?: string) => void;
  private interval: NodeJS.Timeout | null = null;
  private _isConnected = false;

  constructor(
    onData: (data: TelemetryData) => void,
    onStatusChange: (isConnected: boolean, error?: string) => void
  ) {
    this.onData = onData;
    this.onStatusChange = onStatusChange;
  }

  connect(): void {
    if (this._isConnected) return;
    
    this._isConnected = true;
    this.onStatusChange(true);
    
    // Generate mock data every 100ms
    this.interval = setInterval(() => {
      const now = Date.now();
      const time = now / 1000; // Convert to seconds for smoother animation
      
      const mockData: TelemetryData = {
        magMoment: {
          x: Math.sin(time * 0.5) * 2 + Math.random() * 0.1,
          y: Math.cos(time * 0.3) * 1.5 + Math.random() * 0.1,
          z: Math.sin(time * 0.7) * 1.8 + Math.random() * 0.1
        },
        angularVelocity: {
          x: Math.sin(time * 0.8) * 3 + Math.random() * 0.2,
          y: Math.cos(time * 0.4) * 2.5 + Math.random() * 0.2,
          z: Math.sin(time * 0.6) * 2.8 + Math.random() * 0.2
        },
        quaternions: {
          x: Math.sin(time * 0.2) * 0.5 + Math.random() * 0.05,
          y: Math.cos(time * 0.3) * 0.4 + Math.random() * 0.05,
          z: Math.sin(time * 0.4) * 0.6 + Math.random() * 0.05,
          w: Math.cos(time * 0.1) * 0.8 + Math.random() * 0.05
        },
        magneticField: {
          x: Math.sin(time * 0.9) * 4 + Math.random() * 0.3,
          y: Math.cos(time * 0.5) * 3.5 + Math.random() * 0.3,
          z: Math.sin(time * 0.7) * 3.8 + Math.random() * 0.3
        },
        timestamp: now
      };
      
      this.onData(mockData);
    }, 100);
  }

  disconnect(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this._isConnected = false;
    this.onStatusChange(false);
  }

  isConnected(): boolean {
    return this._isConnected;
  }
}
