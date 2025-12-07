/**
 * SpaceFilter Component
 * Dropdown to filter by space
 */

import { useBuildingContext } from '../context/BuildingContext';

export function SpaceFilter() {
  const { spaces, surfaces, selectedSpaceId, selectSpace } = useBuildingContext();

  const handleChange = (e) => {
    const spaceId = e.target.value;
    selectSpace(spaceId || null);
  };

  // Count surfaces for each space
  const getSpaceSurfaceCount = (spaceId) => {
    return surfaces.filter(s => s.adjacentSpaceId === spaceId).length;
  };

  // Count surfaces without space
  const surfacesWithoutSpace = surfaces.filter(s => !s.adjacentSpaceId).length;

  return (
    <div className="filter-group">
      <label htmlFor="space-filter">Filter by Space:</label>
      <select
        id="space-filter"
        value={selectedSpaceId || ''}
        onChange={handleChange}
        className="filter-select"
      >
        <option value="">All Spaces</option>
        {spaces.map(spaceId => {
          const count = getSpaceSurfaceCount(spaceId);
          return (
            <option key={spaceId} value={spaceId}>
              Space: {spaceId} ({count} surface{count !== 1 ? 's' : ''})
            </option>
          );
        })}
        {surfacesWithoutSpace > 0 && (
          <option value="__no_space__" disabled>
            {surfacesWithoutSpace} surface{surfacesWithoutSpace !== 1 ? 's' : ''} without space
          </option>
        )}
      </select>
    </div>
  );
}
