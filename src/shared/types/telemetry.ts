export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface TelemetryData {
  magMoment: Vector3D;
  angularVelocity: Vector3D;
  quaternions: Quaternion;
  magneticField: Vector3D;
  timestamp: number;
}

export interface ConnectionStatus {
  isConnected: boolean;
  isConnecting: boolean;
  packetsReceived: number;
  lastPacketTime: number | null;
  error: string | null;
}

export interface GraphDataPoint {
  timestamp: number;
  value: number;
  label: string;
}

export interface TelemetryGraphData {
  magMoment: {
    x: GraphDataPoint[];
    y: GraphDataPoint[];
    z: GraphDataPoint[];
  };
  angularVelocity: {
    x: GraphDataPoint[];
    y: GraphDataPoint[];
    z: GraphDataPoint[];
  };
  quaternions: {
    x: GraphDataPoint[];
    y: GraphDataPoint[];
    z: GraphDataPoint[];
    w: GraphDataPoint[];
  };
  magneticField: {
    x: GraphDataPoint[];
    y: GraphDataPoint[];
    z: GraphDataPoint[];
  };
}
