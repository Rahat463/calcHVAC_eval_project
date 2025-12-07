/**
 * Surface Type Constants and Color Definitions
 */

export const SURFACE_TYPES = {
  EXTERIOR_WALL: 'ExteriorWall',
  SLAB_ON_GRADE: 'SlabOnGrade',
  ROOF: 'Roof',
  SHADE: 'Shade',
  INTERIOR_WALL: 'InteriorWall',
  CEILING: 'Ceiling',
  FLOOR: 'Floor'
};

export const SURFACE_COLORS = {
  ExteriorWall: '#4A90E2',    // Modern blue for walls
  SlabOnGrade: '#2C3E50',     // Deep slate for floor
  Roof: '#E74C3C',            // Vibrant red-orange for roof
  Shade: '#9B59B6',           // Purple for shades
  InteriorWall: '#3498DB',    // Bright blue for interior walls
  Ceiling: '#ECF0F1',         // Clean light gray for ceiling
  Floor: '#34495E'            // Dark blue-gray for floor
};

export const SURFACE_OPACITY = {
  ExteriorWall: 0.95,
  SlabOnGrade: 0.95,
  Roof: 0.92,
  Shade: 0.6,                 // More transparent for shades
  InteriorWall: 0.9,
  Ceiling: 0.88,
  Floor: 0.95
};

export const SURFACE_HIGHLIGHT_INTENSITY = {
  NORMAL: 0,
  HOVER: 0.25,
  SELECTED: 0.45,
  DIMMED: -0.5
};
