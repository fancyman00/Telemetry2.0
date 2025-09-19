import { FC, useEffect, useRef } from 'react';
import { WebSocketService, WebSocketServiceInterface } from '@/shared/lib/websocket';
import { MockWebSocketService } from '@/shared/lib/mockWebSocket';
import { useTelemetryStore } from '@/shared/store/telemetryStore';
import { ConnectionStatus } from '@/widgets/ConnectionStatus';
import { LastPacketData } from '@/widgets/LastPacketData';
import { TelemetryGraphs } from '@/widgets/TelemetryGraphs';
import { Vector3DViewer } from '@/widgets/Vector3DViewer';

export const TelemetryPage: FC = () => {
  const wsServiceRef = useRef<WebSocketServiceInterface | null>(null);
  const { 
    connectionStatus, 
    setConnectionStatus, 
    updateTelemetryData, 
    resetData 
  } = useTelemetryStore();

  const handleTelemetryData = (data: any) => {
    updateTelemetryData(data);
  };

  const handleStatusChange = (isConnected: boolean, error?: string) => {
    setConnectionStatus({
      isConnected,
      isConnecting: false,
      error: error || null
    });
  };

  const connect = (useMock = true) => {
    if (wsServiceRef.current && wsServiceRef.current.isConnected()) {
      return;
    }

    setConnectionStatus({ isConnecting: true, error: null });
    
    if (useMock) {
      // Use mock data for demonstration
      wsServiceRef.current = new MockWebSocketService(
        handleTelemetryData,
        handleStatusChange
      );
    } else {
      // Use real WebSocket connection
      const wsUrl = 'ws://localhost:8080/telemetry';
      wsServiceRef.current = new WebSocketService(
        wsUrl,
        handleTelemetryData,
        handleStatusChange
      );
    }
    
    wsServiceRef.current?.connect();
  };

  const disconnect = () => {
    if (wsServiceRef.current) {
      wsServiceRef.current.disconnect();
      wsServiceRef.current = null;
    }
    setConnectionStatus({ 
      isConnected: false, 
      isConnecting: false,
      error: null 
    });
  };

  const reset = () => {
    resetData();
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (wsServiceRef.current) {
        wsServiceRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="container">
      {/* Top row: Controls, Status, and Last Packet Data */}
      <div className="top-row" style={{ marginBottom: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '10px' }}>
        {/* Control Buttons */}
        <div className="card">
          <h3>Управление</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button 
              className="button" 
              onClick={() => connect(true)}
              disabled={connectionStatus.isConnected || connectionStatus.isConnecting}
            >
              {connectionStatus.isConnecting ? 'Подключение...' : 'Демо данные'}
            </button>
            
            <button 
              className="button" 
              onClick={() => connect(false)}
              disabled={connectionStatus.isConnected || connectionStatus.isConnecting}
              style={{ background: '#4caf50' }}
            >
              WebSocket
            </button>
            
            <button 
              className="button" 
              onClick={disconnect}
              disabled={!connectionStatus.isConnected}
              style={{ background: '#f44336' }}
            >
              Отключиться
            </button>
            
            <button 
              className="button" 
              onClick={reset}
              style={{ background: '#ff9800' }}
            >
              Сбросить данные
            </button>
          </div>
        </div>

        {/* Connection Status */}
        <ConnectionStatus />
        
        {/* Last Packet Data */}
        <LastPacketData />
      </div>

      {/* 2D Graphs and 3D Viewer */}
      <div className="graphs-container" style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
        <div>
          <TelemetryGraphs />
        </div>
        <div>
          <Vector3DViewer />
        </div>
      </div>
    </div>
  );
};
