import { FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTelemetryStore } from '@/shared/store/telemetryStore';

export const TelemetryGraphs: FC = () => {
  const { graphData } = useTelemetryStore();

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const prepareData = (xData: any[], yData: any[], zData: any[]) => {
    const maxLength = Math.max(xData.length, yData.length, zData.length);
    const result = [];
    
    for (let i = 0; i < maxLength; i++) {
      result.push({
        time: xData[i]?.timestamp || yData[i]?.timestamp || zData[i]?.timestamp || 0,
        x: xData[i]?.value || 0,
        y: yData[i]?.value || 0,
        z: zData[i]?.value || 0
      });
    }
    
    return result.slice(-50); // Show last 50 points
  };

  const prepareQuaternionData = (xData: any[], yData: any[], zData: any[], wData: any[]) => {
    const maxLength = Math.max(xData.length, yData.length, zData.length, wData.length);
    const result = [];
    
    for (let i = 0; i < maxLength; i++) {
      result.push({
        time: xData[i]?.timestamp || yData[i]?.timestamp || zData[i]?.timestamp || wData[i]?.timestamp || 0,
        x: xData[i]?.value || 0,
        y: yData[i]?.value || 0,
        z: zData[i]?.value || 0,
        w: wData[i]?.value || 0
      });
    }
    
    return result.slice(-50); // Show last 50 points
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="card" style={{ padding: '10px', fontSize: '12px' }}>
          <div style={{ marginBottom: '5px' }}>
            Время: {formatTime(label)}
          </div>
          {payload.map((entry: any, index: number) => (
            <div key={index} style={{ color: entry.color }}>
              {entry.dataKey}: {entry.value?.toFixed(6)}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-2">
      {/* Mag Moment Graph */}
      <div className="card">
        <h3>Mag Moment</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prepareData(graphData.magMoment.x, graphData.magMoment.y, graphData.magMoment.z)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatTime}
                stroke="#666"
                fontSize={12}
              />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="x" 
                stroke="#ff6b6b" 
                strokeWidth={2}
                dot={false}
                name="X"
              />
              <Line 
                type="monotone" 
                dataKey="y" 
                stroke="#4ecdc4" 
                strokeWidth={2}
                dot={false}
                name="Y"
              />
              <Line 
                type="monotone" 
                dataKey="z" 
                stroke="#45b7d1" 
                strokeWidth={2}
                dot={false}
                name="Z"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Angular Velocity Graph */}
      <div className="card">
        <h3>Angular Velocity</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prepareData(graphData.angularVelocity.x, graphData.angularVelocity.y, graphData.angularVelocity.z)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatTime}
                stroke="#666"
                fontSize={12}
              />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="x" 
                stroke="#ff6b6b" 
                strokeWidth={2}
                dot={false}
                name="X"
              />
              <Line 
                type="monotone" 
                dataKey="y" 
                stroke="#4ecdc4" 
                strokeWidth={2}
                dot={false}
                name="Y"
              />
              <Line 
                type="monotone" 
                dataKey="z" 
                stroke="#45b7d1" 
                strokeWidth={2}
                dot={false}
                name="Z"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quaternions Graph */}
      <div className="card">
        <h3>Quaternions</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prepareQuaternionData(graphData.quaternions.x, graphData.quaternions.y, graphData.quaternions.z, graphData.quaternions.w)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatTime}
                stroke="#666"
                fontSize={12}
              />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="x" 
                stroke="#ff6b6b" 
                strokeWidth={2}
                dot={false}
                name="X"
              />
              <Line 
                type="monotone" 
                dataKey="y" 
                stroke="#4ecdc4" 
                strokeWidth={2}
                dot={false}
                name="Y"
              />
              <Line 
                type="monotone" 
                dataKey="z" 
                stroke="#45b7d1" 
                strokeWidth={2}
                dot={false}
                name="Z"
              />
              <Line 
                type="monotone" 
                dataKey="w" 
                stroke="#f9ca24" 
                strokeWidth={2}
                dot={false}
                name="W"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Magnetic Field Graph */}
      <div className="card">
        <h3>Magnetic Field</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prepareData(graphData.magneticField.x, graphData.magneticField.y, graphData.magneticField.z)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatTime}
                stroke="#666"
                fontSize={12}
              />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="x" 
                stroke="#ff6b6b" 
                strokeWidth={2}
                dot={false}
                name="X"
              />
              <Line 
                type="monotone" 
                dataKey="y" 
                stroke="#4ecdc4" 
                strokeWidth={2}
                dot={false}
                name="Y"
              />
              <Line 
                type="monotone" 
                dataKey="z" 
                stroke="#45b7d1" 
                strokeWidth={2}
                dot={false}
                name="Z"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
