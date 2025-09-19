import { TelemetryData } from '../types/telemetry';

export interface WebSocketServiceInterface {
  connect(): void;
  disconnect(): void;
  isConnected(): boolean;
}

export class WebSocketService implements WebSocketServiceInterface {
  private ws: WebSocket | null = null;
  private url: string;
  private onData: (data: TelemetryData) => void;
  private onStatusChange: (isConnected: boolean, error?: string) => void;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;

  constructor(
    url: string,
    onData: (data: TelemetryData) => void,
    onStatusChange: (isConnected: boolean, error?: string) => void
  ) {
    this.url = url;
    this.onData = onData;
    this.onStatusChange = onStatusChange;
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      this.ws = new WebSocket(this.url);
      this.setupEventListeners();
    } catch (error) {
      this.onStatusChange(false, `Connection error: ${error}`);
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.reconnectAttempts = 0;
  }

  private setupEventListeners(): void {
    if (!this.ws) return;

    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.onStatusChange(true);
      this.reconnectAttempts = 0;
    };

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const telemetryData: TelemetryData = {
          magMoment: { x: data.magMoment[0], y: data.magMoment[1], z: data.magMoment[2] },
          angularVelocity: { x: data.angularVelocity[0], y: data.angularVelocity[1], z: data.angularVelocity[2] },
          quaternions: { x: data.quaternions[0], y: data.quaternions[1], z: data.quaternions[2], w: data.quaternions[3] },
          magneticField: { x: data.magneticField[0], y: data.magneticField[1], z: data.magneticField[2] },
          timestamp: Date.now()
        };
        this.onData(telemetryData);
      } catch (error) {
        console.error('Error parsing telemetry data:', error);
      }
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      this.onStatusChange(false);
      this.attemptReconnect();
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.onStatusChange(false, 'Connection error occurred');
    };
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.connect();
      }, this.reconnectInterval * this.reconnectAttempts);
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}
