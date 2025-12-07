/**
 * Building Context for global state management
 * Manages surfaces, spaces, and selection state
 */

import { createContext, useContext, useState } from 'react';
import { useXMLParser } from '../hooks/useXMLParser';

const BuildingContext = createContext(null);

export function BuildingProvider({ children, xmlPath = '/sample_input.xml' }) {
  const { surfaces, spaces, loading, error } = useXMLParser(xmlPath);

  // Selection state
  const [selectedSurfaceId, setSelectedSurfaceId] = useState(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState(null);
  const [selectionType, setSelectionType] = useState(null); // 'surface' | 'space' | null

  // Surface selection
  const selectSurface = (surfaceId) => {
    setSelectedSurfaceId(surfaceId);
    setSelectedSpaceId(null);
    setSelectionType(surfaceId ? 'surface' : null);
  };

  // Space selection
  const selectSpace = (spaceId) => {
    setSelectedSpaceId(spaceId);
    setSelectedSurfaceId(null);
    setSelectionType(spaceId ? 'space' : null);
  };

  // Clear selection
  const clearSelection = () => {
    setSelectedSurfaceId(null);
    setSelectedSpaceId(null);
    setSelectionType(null);
  };

  // Get surface by ID
  const getSurfaceById = (surfaceId) => {
    return surfaces.find(s => s.id === surfaceId);
  };

  // Get surfaces by space ID
  const getSurfacesBySpace = (spaceId) => {
    return surfaces.filter(s => s.adjacentSpaceId === spaceId);
  };

  const value = {
    surfaces,
    spaces,
    loading,
    error,
    selectedSurfaceId,
    selectedSpaceId,
    selectionType,
    selectSurface,
    selectSpace,
    clearSelection,
    getSurfaceById,
    getSurfacesBySpace
  };

  return (
    <BuildingContext.Provider value={value}>
      {children}
    </BuildingContext.Provider>
  );
}

export function useBuildingContext() {
  const context = useContext(BuildingContext);
  if (!context) {
    throw new Error('useBuildingContext must be used within a BuildingProvider');
  }
  return context;
}
