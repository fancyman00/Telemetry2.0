import { FC, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useTelemetryStore } from '@/shared/store/telemetryStore';
import * as THREE from 'three';

interface VectorProps {
  position: [number, number, number];
  direction: [number, number, number];
  color: string;
  label: string;
}

const Vector: FC<VectorProps> = ({ position, direction, color, label }) => {
  const arrowRef = useRef<THREE.Group>(null);
  
  const normalizedDirection = useMemo(() => {
    const length = Math.sqrt(direction[0] ** 2 + direction[1] ** 2 + direction[2] ** 2);
    if (length === 0) return [0, 0, 0];
    return [direction[0] / length, direction[1] / length, direction[2] / length];
  }, [direction]);

  const length = useMemo(() => {
    return Math.sqrt(direction[0] ** 2 + direction[1] ** 2 + direction[2] ** 2);
  }, [direction]);

  useFrame(() => {
    if (arrowRef.current && length > 0) {
      // Point the arrow towards the direction
      const target = new THREE.Vector3(...normalizedDirection);
      arrowRef.current.lookAt(target);
    }
  });

  return (
    <group ref={arrowRef} position={position}>
      {/* Arrow shaft */}
      <mesh>
        <cylinderGeometry args={[0.02, 0.02, Math.max(length * 0.8, 0.1), 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      
      {/* Arrow head */}
      <mesh position={[0, length * 0.4, 0]}>
        <coneGeometry args={[0.08, length * 0.2, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      
      {/* Label */}
      <Text
        position={[0, length * 0.6 + 0.2, 0]}
        fontSize={0.1}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

const Scene: FC = () => {
  const { lastTelemetryData } = useTelemetryStore();

  if (!lastTelemetryData) {
    return (
      <Text
        position={[0, 0, 0]}
        fontSize={0.2}
        color="#666"
        anchorX="center"
        anchorY="middle"
      >
        Нет данных
      </Text>
    );
  }

  const scale = 2; // Scale factor for better visibility

  return (
    <>
      {/* Coordinate axes */}
      <Vector
        position={[0, 0, 0]}
        direction={[1, 0, 0]}
        color="#ff0000"
        label="X"
      />
      <Vector
        position={[0, 0, 0]}
        direction={[0, 1, 0]}
        color="#00ff00"
        label="Y"
      />
      <Vector
        position={[0, 0, 0]}
        direction={[0, 0, 1]}
        color="#0000ff"
        label="Z"
      />

      {/* MagMoment vector */}
      <Vector
        position={[0, 0, 0]}
        direction={[
          lastTelemetryData.magMoment.x * scale,
          lastTelemetryData.magMoment.y * scale,
          lastTelemetryData.magMoment.z * scale
        ]}
        color="#ff6b6b"
        label="MagMoment"
      />

      {/* MagneticField vector */}
      <Vector
        position={[0, 0, 0]}
        direction={[
          lastTelemetryData.magneticField.x * scale,
          lastTelemetryData.magneticField.y * scale,
          lastTelemetryData.magneticField.z * scale
        ]}
        color="#4ecdc4"
        label="MagneticField"
      />

      {/* AngularVelocity vector */}
      <Vector
        position={[0, 0, 0]}
        direction={[
          lastTelemetryData.angularVelocity.x * scale,
          lastTelemetryData.angularVelocity.y * scale,
          lastTelemetryData.angularVelocity.z * scale
        ]}
        color="#f9ca24"
        label="AngularVelocity"
      />
    </>
  );
};

export const Vector3DViewer: FC = () => {
  return (
    <div className="card">
      <h3>3D Векторы</h3>
      <div style={{ height: '250px', background: '#000' }}>
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          
          <Scene />
          
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={false}
          />
        </Canvas>
      </div>
      <div style={{ marginTop: '10px', fontSize: '12px', color: '#bbb' }}>
        <div>🔴 X ось | 🟢 Y ось | 🔵 Z ось</div>
        <div style={{ marginTop: '5px' }}>
          <span style={{ color: '#ff6b6b' }}>●</span> MagMoment | 
          <span style={{ color: '#4ecdc4' }}> ●</span> MagneticField | 
          <span style={{ color: '#f9ca24' }}> ●</span> AngularVelocity
        </div>
      </div>
    </div>
  );
};
