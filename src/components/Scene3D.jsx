/**
 * Scene3D Component
 * Main 3D canvas with camera, lights, and surfaces
 */

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { BuildingSurface } from './BuildingSurface';
import { useBuildingContext } from '../context/BuildingContext';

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
      style={{ background: '#f5f5f5' }}
    >
      {/* Simple ambient light */}
      <ambientLight intensity={0.6} />

      {/* Main directional light */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.0}
      />

      {/* Fill light */}
      <directionalLight
        position={[-10, 10, -5]}
        intensity={0.5}
      />

      {/* Orbit controls for camera manipulation */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={10}
        maxDistance={200}
        target={[0, 2, 0]}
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

      {/* Simple grid helper at ground level */}
      <gridHelper args={[100, 50, '#cccccc', '#999999']} position={[0, 0, 0]} />
    </Canvas>
  );
}
