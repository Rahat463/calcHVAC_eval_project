/**
 * BuildingSurface Component
 * Renders a single building surface as a 3D mesh
 */

import { useMemo, useState } from 'react';
import * as THREE from 'three';
import { useSpring, animated } from '@react-spring/three';
import { createGeometryFromVertices } from '../utils/geometryBuilder';
import { getMaterialProps } from '../utils/colorMapping';

export function BuildingSurface({ surface, isSelected, isInSelectedSpace, isDimmed, onClick }) {
  const [hovered, setHovered] = useState(false);

  // Create geometry from vertices (memoized for performance)
  const geometry = useMemo(() => {
    return createGeometryFromVertices(surface.vertices);
  }, [surface.vertices]);

  // Determine surface state
  const surfaceState = useMemo(() => {
    if (isSelected) return 'selected';
    if (hovered && !isDimmed) return 'hover';
    if (isDimmed) return 'dimmed';
    return 'normal';
  }, [isSelected, hovered, isDimmed]);

  // Get material properties based on state
  const materialProps = useMemo(() => {
    return getMaterialProps(surface.surfaceType, surfaceState);
  }, [surface.surfaceType, surfaceState]);

  // Animated spring for smooth transitions
  const spring = useSpring({
    scale: isSelected ? 1.02 : hovered ? 1.01 : 1,
    opacity: materialProps.opacity,
    emissiveIntensity: materialProps.emissiveIntensity,
    config: { mass: 1, tension: 280, friction: 60 }
  });

  // Event handlers
  const handleClick = (e) => {
    e.stopPropagation();
    if (onClick) {
      onClick(surface.id);
    }
  };

  const handlePointerOver = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setHovered(true);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'default';
    setHovered(false);
  };

  return (
    <animated.mesh
      geometry={geometry}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      scale={spring.scale}
      castShadow
      receiveShadow
    >
      <animated.meshStandardMaterial
        {...materialProps}
        opacity={spring.opacity}
        emissiveIntensity={spring.emissiveIntensity}
        side={THREE.DoubleSide}
      />
    </animated.mesh>
  );
}
