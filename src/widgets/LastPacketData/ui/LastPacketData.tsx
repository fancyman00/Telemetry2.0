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
      <div className="grid grid-4">
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '5px', fontSize: '12px' }}>Mag Moment</h4>
          <div className="metric-label" style={{ fontSize: '10px' }}>X: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magMoment.x, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Y: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magMoment.y, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Z: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magMoment.z, 3)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '5px', fontSize: '12px' }}>Angular Velocity</h4>
          <div className="metric-label" style={{ fontSize: '10px' }}>X: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.angularVelocity.x, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Y: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.angularVelocity.y, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Z: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.angularVelocity.z, 3)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '5px', fontSize: '12px' }}>Quaternions</h4>
          <div className="metric-label" style={{ fontSize: '10px' }}>X: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.quaternions.x, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Y: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.quaternions.y, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Z: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.quaternions.z, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>W: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.quaternions.w, 3)}</span></div>
        </div>
        
        <div>
          <h4 style={{ color: '#64b5f6', marginBottom: '5px', fontSize: '12px' }}>Magnetic Field</h4>
          <div className="metric-label" style={{ fontSize: '10px' }}>X: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magneticField.x, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Y: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magneticField.y, 3)}</span></div>
          <div className="metric-label" style={{ fontSize: '10px' }}>Z: <span className="metric-value" style={{ fontSize: '10px' }}>{formatValue(lastTelemetryData.magneticField.z, 3)}</span></div>
        </div>
      </div>
      
      <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="metric-label" style={{ fontSize: '10px' }}>Время:</div>
        <div className="metric-value" style={{ fontSize: '10px' }}>{formatTimestamp(lastTelemetryData.timestamp)}</div>
      </div>
    </div>
  );
};
