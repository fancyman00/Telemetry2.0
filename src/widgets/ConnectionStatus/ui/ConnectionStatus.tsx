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
      <div className="grid grid-2">
        <div>
          <div className="metric-label">Статус:</div>
          <div className={`metric-value ${getStatusClass()}`}>
            {getStatusText()}
          </div>
          {connectionStatus.error && (
            <div className="metric-value status-disconnected" style={{ fontSize: '12px', marginTop: '4px' }}>
              {connectionStatus.error}
            </div>
          )}
        </div>
        <div>
          <div className="metric-label">Пакетов получено:</div>
          <div className="metric-value">
            {connectionStatus.packetsReceived.toLocaleString()}
          </div>
        </div>
        <div>
          <div className="metric-label">Последний пакет:</div>
          <div className="metric-value" style={{ fontSize: '12px' }}>
            {formatLastPacketTime()}
          </div>
        </div>
        <div>
          <div className="metric-label">Частота обновления:</div>
          <div className="metric-value" style={{ fontSize: '12px' }}>
            {connectionStatus.packetsReceived > 0 ? '~' + Math.round(connectionStatus.packetsReceived / 10) + ' Hz' : '0 Hz'}
          </div>
        </div>
      </div>
    </div>
  );
};
