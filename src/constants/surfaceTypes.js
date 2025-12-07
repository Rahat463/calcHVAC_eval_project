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
  ExteriorWall: '#7B9FAB',    // Muted blue-gray for walls
  SlabOnGrade: '#5A6B74',     // Dark gray for floor
  Roof: '#D8955C',            // Muted orange for roof
  Shade: '#A8C4D8',           // Light blue for shades
  InteriorWall: '#8FA8B5',    // Soft blue-gray for interior walls
  Ceiling: '#E8E8E8',         // Light gray for ceiling
  Floor: '#6B7B85'            // Medium gray for floor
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
