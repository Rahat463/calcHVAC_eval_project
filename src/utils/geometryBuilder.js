/**
 * Geometry Builder Utilities
 * Creates Three.js geometries from vertex data
 */

import * as THREE from 'three';

/**
 * Calculate surface normal from vertices using cross product
 * @param {Array<{x: number, y: number, z: number}>} vertices - Array of vertices
 * @returns {THREE.Vector3} Normal vector
 */
export function calculateSurfaceNormal(vertices) {
  if (vertices.length < 3) {
    return new THREE.Vector3(0, 0, 1); // Default normal
  }

  // Use first three vertices to calculate normal
  const v0 = new THREE.Vector3(vertices[0].x, vertices[0].y, vertices[0].z);
  const v1 = new THREE.Vector3(vertices[1].x, vertices[1].y, vertices[1].z);
  const v2 = new THREE.Vector3(vertices[2].x, vertices[2].y, vertices[2].z);

  // Calculate two edge vectors
  const edge1 = new THREE.Vector3().subVectors(v1, v0);
  const edge2 = new THREE.Vector3().subVectors(v2, v0);

  // Calculate normal using cross product
  const normal = new THREE.Vector3().crossVectors(edge1, edge2).normalize();

  return normal;
}

/**
 * Triangulate a planar polygon
 * Simple fan triangulation from first vertex
 * @param {number} vertexCount - Number of vertices in polygon
 * @returns {Array<number>} Array of vertex indices forming triangles
 */
export function triangulatePlanarPolygon(vertexCount) {
  if (vertexCount < 3) {
    return [];
  }

  const indices = [];

  // Fan triangulation: connect vertex 0 to all other consecutive pairs
  for (let i = 1; i < vertexCount - 1; i++) {
    indices.push(0, i, i + 1);
  }

  return indices;
}

/**
 * Create BufferGeometry from vertices
 * @param {Array<{x: number, y: number, z: number}>} vertices - Array of vertices
 * @returns {THREE.BufferGeometry} Three.js geometry
 */
export function createGeometryFromVertices(vertices) {
  if (!vertices || vertices.length < 3) {
    console.warn('Insufficient vertices for geometry creation');
    return new THREE.BufferGeometry();
  }

  // Create position array (3 values per vertex: x, y, z)
  const positions = new Float32Array(vertices.length * 3);
  vertices.forEach((vertex, i) => {
    positions[i * 3] = vertex.x;
    positions[i * 3 + 1] = vertex.y;
    positions[i * 3 + 2] = vertex.z;
  });

  // Triangulate the polygon
  const indices = triangulatePlanarPolygon(vertices.length);

  // Create geometry
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);

  // Compute normals for proper lighting
  geometry.computeVertexNormals();

  return geometry;
}

/**
 * Create edges geometry for wireframe
 * @param {THREE.BufferGeometry} geometry - Base geometry
 * @returns {THREE.EdgesGeometry} Edges geometry
 */
export function createEdgesGeometry(geometry) {
  return new THREE.EdgesGeometry(geometry);
}

/**
 * Calculate centroid of vertices (useful for labels or selection)
 * @param {Array<{x: number, y: number, z: number}>} vertices - Array of vertices
 * @returns {{x: number, y: number, z: number}} Centroid point
 */
export function calculateCentroid(vertices) {
  if (!vertices || vertices.length === 0) {
    return { x: 0, y: 0, z: 0 };
  }

  const centroid = vertices.reduce(
    (acc, vertex) => ({
      x: acc.x + vertex.x,
      y: acc.y + vertex.y,
      z: acc.z + vertex.z
    }),
    { x: 0, y: 0, z: 0 }
  );

  return {
    x: centroid.x / vertices.length,
    y: centroid.y / vertices.length,
    z: centroid.z / vertices.length
  };
}

/**
 * Calculate approximate area of polygon (for display purposes)
 * Uses triangulation and sum of triangle areas
 * @param {Array<{x: number, y: number, z: number}>} vertices - Array of vertices
 * @returns {number} Approximate area
 */
export function calculatePolygonArea(vertices) {
  if (!vertices || vertices.length < 3) {
    return 0;
  }

  let area = 0;

  // Use fan triangulation and sum triangle areas
  const v0 = new THREE.Vector3(vertices[0].x, vertices[0].y, vertices[0].z);

  for (let i = 1; i < vertices.length - 1; i++) {
    const v1 = new THREE.Vector3(vertices[i].x, vertices[i].y, vertices[i].z);
    const v2 = new THREE.Vector3(vertices[i + 1].x, vertices[i + 1].y, vertices[i + 1].z);

    // Calculate triangle area using cross product
    const edge1 = new THREE.Vector3().subVectors(v1, v0);
    const edge2 = new THREE.Vector3().subVectors(v2, v0);
    const cross = new THREE.Vector3().crossVectors(edge1, edge2);

    area += cross.length() / 2;
  }

  return area;
}
