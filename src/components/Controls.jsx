/**
 * Controls Component
 * UI control panel with filters and info display
 */

import { SurfaceFilter } from './SurfaceFilter';
import { SpaceFilter } from './SpaceFilter';
import { useBuildingContext } from '../context/BuildingContext';

export function Controls() {
  const { selectedSurfaceId, getSurfaceById, clearSelection } = useBuildingContext();

  const selectedSurface = selectedSurfaceId ? getSurfaceById(selectedSurfaceId) : null;

  return (
    <div className="controls-panel">
      <h2>Building Controls</h2>

      <div className="filters">
        <SurfaceFilter />
        <SpaceFilter />

        {(selectedSurfaceId) && (
          <button onClick={clearSelection} className="clear-button">
            Clear Selection
          </button>
        )}
      </div>

      {selectedSurface && (
        <div className="info-panel">
          <h3>Surface Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">ID:</span>
              <span className="info-value">{selectedSurface.id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Name:</span>
              <span className="info-value">{selectedSurface.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Type:</span>
              <span className="info-value">{selectedSurface.surfaceType}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Exposed to Sun:</span>
              <span className="info-value">{selectedSurface.exposedToSun ? 'Yes' : 'No'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Adjacent Space:</span>
              <span className="info-value">{selectedSurface.adjacentSpaceId || 'None'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Vertices:</span>
              <span className="info-value">{selectedSurface.vertices.length}</span>
            </div>
          </div>
        </div>
      )}

      <div className="instructions">
        <h4>Instructions</h4>
        <ul>
          <li>Use mouse to rotate, pan, and zoom the 3D view</li>
          <li>Click on any surface to select it and view details</li>
          <li>Use filters to highlight specific surfaces or spaces</li>
        </ul>
      </div>
    </div>
  );
}
