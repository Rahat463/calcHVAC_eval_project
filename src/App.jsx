/**
 * App Component
 * Root application component with layout
 */

import { BuildingProvider } from './context/BuildingContext';
import { Scene3D } from './components/Scene3D';
import { Controls } from './components/Controls';
import { ColorLegend } from './components/ColorLegend';
import './styles.css';

function App() {
  return (
    <BuildingProvider>
      <div className="app-container">
        <header className="app-header">
          <h1>3D Building Visualization</h1>
          <p>Interactive 3D viewer for BUET Classroom structure</p>
        </header>

        <div className="app-content">
          <Controls />
          <div className="scene-container">
            <Scene3D />
            <ColorLegend />
          </div>
        </div>
      </div>
    </BuildingProvider>
  );
}

export default App;
