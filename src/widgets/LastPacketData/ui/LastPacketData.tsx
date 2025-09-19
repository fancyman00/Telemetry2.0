import { FC } from 'react';
import { useTelemetryStore } from '@/shared/store/telemetryStore';

export const LastPacketData: FC = () => {
  const { lastTelemetryData } = useTelemetryStore();

  if (!lastTelemetryData) {
    return (
      <div className="card">
        <h3>Последний пакет данных</h3>
        <div className="metric-value">Нет данных</div>
      </div>
    );
  }

  const formatValue = (value: number, decimals: number = 6) => {
    return value.toFixed(decimals);
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString() + '.' + date.getMilliseconds().toString().padStart(3, '0');
  };

  return (
    <div className="card">
      <h3>Последний пакет данных</h3>
      <div className="grid grid-2">
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '10px' }}>Mag Moment</h4>
          <div className="metric-label">X: <span className="metric-value">{formatValue(lastTelemetryData.magMoment.x)}</span></div>
          <div className="metric-label">Y: <span className="metric-value">{formatValue(lastTelemetryData.magMoment.y)}</span></div>
          <div className="metric-label">Z: <span className="metric-value">{formatValue(lastTelemetryData.magMoment.z)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '10px' }}>Angular Velocity</h4>
          <div className="metric-label">X: <span className="metric-value">{formatValue(lastTelemetryData.angularVelocity.x)}</span></div>
          <div className="metric-label">Y: <span className="metric-value">{formatValue(lastTelemetryData.angularVelocity.y)}</span></div>
          <div className="metric-label">Z: <span className="metric-value">{formatValue(lastTelemetryData.angularVelocity.z)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '10px' }}>Quaternions</h4>
          <div className="metric-label">X: <span className="metric-value">{formatValue(lastTelemetryData.quaternions.x)}</span></div>
          <div className="metric-label">Y: <span className="metric-value">{formatValue(lastTelemetryData.quaternions.y)}</span></div>
          <div className="metric-label">Z: <span className="metric-value">{formatValue(lastTelemetryData.quaternions.z)}</span></div>
          <div className="metric-label">W: <span className="metric-value">{formatValue(lastTelemetryData.quaternions.w)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '10px' }}>Magnetic Field</h4>
          <div className="metric-label">X: <span className="metric-value">{formatValue(lastTelemetryData.magneticField.x)}</span></div>
          <div className="metric-label">Y: <span className="metric-value">{formatValue(lastTelemetryData.magneticField.y)}</span></div>
          <div className="metric-label">Z: <span className="metric-value">{formatValue(lastTelemetryData.magneticField.z)}</span></div>
        </div>
      </div>
      
      <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="metric-label">Время получения:</div>
        <div className="metric-value" style={{ fontSize: '14px' }}>{formatTimestamp(lastTelemetryData.timestamp)}</div>
      </div>
    </div>
  );
};
