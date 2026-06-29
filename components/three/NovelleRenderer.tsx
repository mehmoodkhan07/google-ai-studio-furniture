import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

interface RendererProps {
  mode: 'product' | 'ar' | 'architect';
  children: React.ReactNode;
  transparent?: boolean;
}

const LIGHTING = {
  product: {
    ambient: { color: '#FFF8F0', intensity: 0.9 },
    directional: { color: '#FFE8C0', intensity: 1.2, position: [2, 3, 2] as [number, number, number] },
    fill: { color: '#E8F0FF', intensity: 0.3, position: [-2, 1, -1] as [number, number, number] },
  },
  ar: {
    ambient: { color: '#FFF5E6', intensity: 0.8 },
    directional: { color: '#FFE8C8', intensity: 1.4, position: [3, 5, 2] as [number, number, number] },
  },
  architect: {
    ambient: { color: '#F5F0E8', intensity: 1.0 },
    directional: { color: '#FFFFFF', intensity: 0.9, position: [1, 4, 3] as [number, number, number] },
  },
};

export function NovelleRenderer({ mode, children, transparent = false }: RendererProps) {
  const lights = LIGHTING[mode];
  return (
    <div className="w-full h-full relative" style={{ minHeight: '200px' }}>
      <Canvas
        shadows
        gl={{
          alpha: transparent,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{ position: [0, 1.2, 3.5], fov: 40 }}
      >
        <ambientLight color={lights.ambient.color} intensity={lights.ambient.intensity} />
        <directionalLight
          color={lights.directional.color}
          intensity={lights.directional.intensity}
          position={lights.directional.position}
          castShadow
          shadow-radius={8}
          shadow-mapSize={[1024, 1024]}
        />
        {mode === 'product' && 'fill' in lights && (
          <pointLight
            color={lights.fill.color}
            intensity={lights.fill.intensity}
            position={lights.fill.position}
          />
        )}
        <Environment preset="apartment" />
        {children}
      </Canvas>
    </div>
  );
}
