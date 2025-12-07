/**
 * Color Mapping Utilities
 * Maps surface types to colors and provides highlighting logic
 */

import { SURFACE_COLORS, SURFACE_OPACITY, SURFACE_HIGHLIGHT_INTENSITY } from '../constants/surfaceTypes';
import * as THREE from 'three';

/**
 * Get base color for a surface type
 * @param {string} surfaceType - Type of surface
 * @returns {string} Hex color code
 */
export function getBaseColor(surfaceType) {
  return SURFACE_COLORS[surfaceType] || '#CCCCCC';
}

/**
 * Get opacity for a surface type
 * @param {string} surfaceType - Type of surface
 * @returns {number} Opacity value (0-1)
 */
export function getOpacity(surfaceType) {
  return SURFACE_OPACITY[surfaceType] || 0.8;
}

/**
 * Adjust color brightness
 * @param {string} hexColor - Hex color code
 * @param {number} amount - Amount to adjust (-1 to 1)
 * @returns {string} Adjusted hex color
 */
export function adjustColorBrightness(hexColor, amount) {
  const color = new THREE.Color(hexColor);

  // Adjust brightness by adding to RGB components
  color.r = Math.max(0, Math.min(1, color.r + amount));
  color.g = Math.max(0, Math.min(1, color.g + amount));
  color.b = Math.max(0, Math.min(1, color.b + amount));

  return '#' + color.getHexString();
}

/**
 * Get color for surface based on its state
 * @param {string} surfaceType - Type of surface
 * @param {string} state - State of surface ('normal', 'hover', 'selected', 'space-selected', 'dimmed')
 * @returns {string} Hex color code
 */
export function getColorForState(surfaceType, state = 'normal') {
  const baseColor = getBaseColor(surfaceType);

  switch (state) {
    case 'hover':
      return adjustColorBrightness(baseColor, SURFACE_HIGHLIGHT_INTENSITY.HOVER);
    case 'selected':
      return adjustColorBrightness(baseColor, SURFACE_HIGHLIGHT_INTENSITY.SELECTED);
    case 'space-selected':
      return '#2563EB'; // Deep blue for space selection
    case 'dimmed':
      return adjustColorBrightness(baseColor, SURFACE_HIGHLIGHT_INTENSITY.DIMMED);
    default:
      return baseColor;
  }
}

/**
 * Get material properties for a surface
 * @param {string} surfaceType - Type of surface
 * @param {string} state - State of surface
 * @returns {Object} Material properties
 */
export function getMaterialProps(surfaceType, state = 'normal') {
  const isSelected = state === 'selected';
  const isSpaceSelected = state === 'space-selected';
  const isDimmed = state === 'dimmed';

  return {
    color: getColorForState(surfaceType, state),
    opacity: isDimmed ? getOpacity(surfaceType) * 0.3 : 0.95,
    transparent: true,
    side: THREE.DoubleSide,
    metalness: isSpaceSelected ? 0.3 : 0.1,
    roughness: isSpaceSelected ? 0.6 : 0.8,
    emissive: (isSelected || isSpaceSelected) ? '#4F46E5' : '#000000',
    emissiveIntensity: (isSelected || isSpaceSelected) ? 0.3 : 0
  };
}

/**
 * Get edge color for wireframe
 * @param {string} surfaceType - Type of surface
 * @returns {string} Hex color for edges
 */
export function getEdgeColor(surfaceType) {
  return '#000000'; // Black edges for all surfaces
}
