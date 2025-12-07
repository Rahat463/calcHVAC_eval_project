/**
 * Scene3D Component
 * Main 3D canvas with camera, lights, and surfaces
 */

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import { BuildingSurface } from './BuildingSurface';
import { useBuildingContext } from '../context/BuildingContext';
import * as THREE from 'three';

export function Scene3D() {
  const {
    surfaces,
    selectedSurfaceId,
    selectedSpaceId,
    selectSurface,
    loading,
    error
  } = useBuildingContext();

  if (loading) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1a1a1a',
        color: '#fff'
      }}>
        Loading building data...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1a1a1a',
        color: '#ff4444'
      }}>
        Error: {error}
      </div>
    );
  }

  return (
    <Canvas
      camera={{
        position: [30, 30, 30],
        fov: 50,
        near: 0.1,
        far: 1000
      }}
      shadows
      style={{ background: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)' }}
    >
      {/* Enhanced ambient light for better base illumination */}
      <ambientLight intensity={0.8} />

      {/* Main directional light with shadows */}
      <directionalLight
        position={[20, 25, 15]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />

      {/* Secondary directional light for fill */}
      <directionalLight
        position={[-15, 20, -10]}
        intensity={1.0}
        color="#a0c4ff"
      />

      {/* Accent point lights for visual interest */}
      <pointLight position={[10, 15, 10]} intensity={0.8} color="#ffd700" />
      <pointLight position={[-10, 15, -10]} intensity={0.6} color="#ff69b4" />

      {/* Enhanced hemisphere light */}
      <hemisphereLight
        args={['#87CEEB', '#5a67d8', 0.6]}
      />

      {/* Subtle spotlight for dramatic effect */}
      <spotLight
        position={[0, 40, 0]}
        angle={0.5}
        intensity={0.5}
        penumbra={1}
        color="#ffffff"
      />

      {/* Orbit controls for camera manipulation */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={10}
        maxDistance={200}
        target={[-27, 17, 4.5]}  // Center of building
      />

      {/* Render all surfaces */}
      {surfaces.map(surface => {
        const isSelected = selectedSurfaceId === surface.id;
        const isInSelectedSpace = selectedSpaceId && surface.adjacentSpaceId === selectedSpaceId;
        const isDimmed = selectedSpaceId && surface.adjacentSpaceId !== selectedSpaceId;

        return (
          <BuildingSurface
            key={surface.id}
            surface={surface}
            isSelected={isSelected}
            isInSelectedSpace={isInSelectedSpace}
            isDimmed={isDimmed}
            onClick={selectSurface}
          />
        );
      })}

      {/* Fog for depth perception */}
      <fog attach="fog" args={['#302b63', 50, 150]} />

      {/* Stars for visual interest */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Environment map for realistic reflections */}
      <Environment preset="city" />

      {/* Enhanced grid helper */}
      <gridHelper args={[100, 50, '#4A90E2', '#2C3E50']} position={[0, 0, 0]} />
    </Canvas>
  );
}
