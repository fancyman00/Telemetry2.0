import { create } from 'zustand';
import { TelemetryData, ConnectionStatus, TelemetryGraphData, GraphDataPoint } from '../types/telemetry';

interface TelemetryState {
  connectionStatus: ConnectionStatus;
  lastTelemetryData: TelemetryData | null;
  graphData: TelemetryGraphData;
  maxDataPoints: number;

  // Actions
  setConnectionStatus: (status: Partial<ConnectionStatus>) => void;
  updateTelemetryData: (data: TelemetryData) => void;
  resetData: () => void;
}

const MAX_DATA_POINTS = 100;

const initialGraphData: TelemetryGraphData = {
  magMoment: { x: [], y: [], z: [] },
  angularVelocity: { x: [], y: [], z: [] },
  quaternions: { x: [], y: [], z: [], w: [] },
  magneticField: { x: [], y: [], z: [] }
};

export const useTelemetryStore = create<TelemetryState>((set, get) => ({
  connectionStatus: {
    isConnected: false,
    isConnecting: false,
    packetsReceived: 0,
    lastPacketTime: null,
    error: null
  },
  lastTelemetryData: null,
  graphData: initialGraphData,
  maxDataPoints: MAX_DATA_POINTS,

  setConnectionStatus: (status) => set((state) => ({
    connectionStatus: { ...state.connectionStatus, ...status }
  })),

  updateTelemetryData: (data) => set((state) => {
    const addDataPoint = (existing: GraphDataPoint[], value: number, label: string): GraphDataPoint[] => {
      const newPoint: GraphDataPoint = { timestamp: data.timestamp, value, label };
      const updated = [...existing, newPoint];
      return updated.length > state.maxDataPoints ? updated.slice(-state.maxDataPoints) : updated;
    };

    const newGraphData: TelemetryGraphData = {
      magMoment: {
        x: addDataPoint(state.graphData.magMoment.x, data.magMoment.x, 'MagMoment X'),
        y: addDataPoint(state.graphData.magMoment.y, data.magMoment.y, 'MagMoment Y'),
        z: addDataPoint(state.graphData.magMoment.z, data.magMoment.z, 'MagMoment Z')
      },
      angularVelocity: {
        x: addDataPoint(state.graphData.angularVelocity.x, data.angularVelocity.x, 'AngularVelocity X'),
        y: addDataPoint(state.graphData.angularVelocity.y, data.angularVelocity.y, 'AngularVelocity Y'),
        z: addDataPoint(state.graphData.angularVelocity.z, data.angularVelocity.z, 'AngularVelocity Z')
      },
      quaternions: {
        x: addDataPoint(state.graphData.quaternions.x, data.quaternions.x, 'Quaternion X'),
        y: addDataPoint(state.graphData.quaternions.y, data.quaternions.y, 'Quaternion Y'),
        z: addDataPoint(state.graphData.quaternions.z, data.quaternions.z, 'Quaternion Z'),
        w: addDataPoint(state.graphData.quaternions.w, data.quaternions.w, 'Quaternion W')
      },
      magneticField: {
        x: addDataPoint(state.graphData.magneticField.x, data.magneticField.x, 'MagneticField X'),
        y: addDataPoint(state.graphData.magneticField.y, data.magneticField.y, 'MagneticField Y'),
        z: addDataPoint(state.graphData.magneticField.z, data.magneticField.z, 'MagneticField Z')
      }
    };

    return {
      lastTelemetryData: data,
      graphData: newGraphData,
      connectionStatus: {
        ...state.connectionStatus,
        packetsReceived: state.connectionStatus.packetsReceived + 1,
        lastPacketTime: data.timestamp
      }
    };
  }),

  resetData: () => set({
    connectionStatus: {
      isConnected: false,
      isConnecting: false,
      packetsReceived: 0,
      lastPacketTime: null,
      error: null
    },
    lastTelemetryData: null,
    graphData: initialGraphData
  })
}));
