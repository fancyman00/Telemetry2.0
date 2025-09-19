import { FC } from 'react';
import { useTelemetryStore } from '@/shared/store/telemetryStore';

export const ConnectionStatus: FC = () => {
  const { connectionStatus } = useTelemetryStore();

  const getStatusClass = () => {
    if (connectionStatus.isConnecting) return 'status-connecting';
    if (connectionStatus.isConnected) return 'status-connected';
    return 'status-disconnected';
  };

  const getStatusText = () => {
    if (connectionStatus.isConnecting) return 'Подключение...';
    if (connectionStatus.isConnected) return 'Подключено';
    return 'Отключено';
  };

  const formatLastPacketTime = () => {
    if (!connectionStatus.lastPacketTime) return 'Нет данных';
    const date = new Date(connectionStatus.lastPacketTime);
    return date.toLocaleTimeString();
  };

  return (
    <div className="card">
      <h3>Статус подключения</h3>
      <div className="grid grid-4">
        <div>
          <div className="metric-label">Статус:</div>
          <div className={`metric-value ${getStatusClass()}`} style={{ fontSize: '12px' }}>
            {getStatusText()}
          </div>
          {connectionStatus.error && (
            <div className="metric-value status-disconnected" style={{ fontSize: '10px', marginTop: '2px' }}>
              {connectionStatus.error}
            </div>
          )}
        </div>
        <div>
          <div className="metric-label">Пакетов:</div>
          <div className="metric-value" style={{ fontSize: '12px' }}>
            {connectionStatus.packetsReceived.toLocaleString()}
          </div>
        </div>
        <div>
          <div className="metric-label">Последний:</div>
          <div className="metric-value" style={{ fontSize: '10px' }}>
            {formatLastPacketTime()}
          </div>
        </div>
        <div>
          <div className="metric-label">Частота:</div>
          <div className="metric-value" style={{ fontSize: '10px' }}>
            {connectionStatus.packetsReceived > 0 ? '~' + Math.round(connectionStatus.packetsReceived / 10) + ' Hz' : '0 Hz'}
          </div>
        </div>
      </div>
    </div>
  );
};
