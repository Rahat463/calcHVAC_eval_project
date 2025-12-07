/**
 * SurfaceFilter Component
 * Dropdown to select individual surfaces
 */

import { useBuildingContext } from '../context/BuildingContext';

export function SurfaceFilter() {
  const { surfaces, selectedSurfaceId, selectSurface } = useBuildingContext();

  const handleChange = (e) => {
    const surfaceId = e.target.value;
    selectSurface(surfaceId || null);
  };

  return (
    <div className="filter-group">
      <label htmlFor="surface-filter">Filter by Surface:</label>
      <select
        id="surface-filter"
        value={selectedSurfaceId || ''}
        onChange={handleChange}
        className="filter-select"
      >
        <option value="">All Surfaces</option>
        {surfaces.map(surface => (
          <option key={surface.id} value={surface.id}>
            {surface.name} ({surface.id})
          </option>
        ))}
      </select>
    </div>
  );
}
