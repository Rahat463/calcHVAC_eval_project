# 3D Building Visualization System

An interactive 3D visualization system for building structures using React Three Fiber. This project parses building geometry from XML files and renders them as navigable 3D scenes with interactive filtering and highlighting capabilities.

## Project Overview

This application visualizes a BUET Classroom building with 13 surfaces (4 exterior walls, 1 floor, 1 roof, and 7 shades). Users can interact with the 3D model through mouse controls, filter surfaces by type or space, and view detailed information about each surface.

## Features

### Task 1: 3D Polygon Visualization (30%)

- ✅ Parse building geometry from XML files using native DOMParser
- ✅ Render 3D polygons with correct vertex sequences (4-8 vertices per surface)
- ✅ Implement proper lighting (ambient + directional + hemisphere lights)
- ✅ Add camera controls (OrbitControls for rotation, pan, zoom)
- ✅ Color-code surfaces by type (walls, floor, roof, shades)
- ✅ Display edges and proper face orientation (double-sided rendering)

### Task 2: User Interactivity (40%)

- ✅ Surface filtering dropdown - Select and highlight individual surfaces
- ✅ Space filtering dropdown - Display all surfaces belonging to a specific space
- ✅ Click-based surface highlighting with visual feedback
- ✅ Hover effects on surfaces (cursor change + brightness adjustment)
- ✅ Information panel displaying surface properties (ID, type, name, adjacent space, etc.)
- ✅ Display adjacency relationships (surfaces → spaces)
- ✅ Clear selection functionality

### Task 3: Testing & Documentation (30%)

- ✅ Comprehensive unit tests for XML parsing logic (23 passing tests)
- ✅ Tests verify correct extraction of PolyLoop coordinates
- ✅ Tests verify AdjacentSpaceId mappings
- ✅ Color-coding scheme distinguishing surface types
- ✅ Highlighting for selected surfaces and spaces
- ✅ Complete README with installation and usage instructions

## Installation

### Prerequisites

- Node.js (v20.19.0 or compatible)
- npm (v10.8.2 or compatible)

### Setup Steps

1. **Clone or navigate to the project directory:**

```bash
cd calcHVAC_eval_project
```

2. **Install dependencies:**

```bash
npm install
```

3. **Verify XML file location:**
   The sample_input.xml file should be in the `public/` directory.

## Running the Application

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Running Tests

Run all unit tests:

```bash
npm test
```

Run tests in watch mode (auto-rerun on file changes):

```bash
npm run test:watch
```

### Test Coverage

The project achieves comprehensive test coverage:

- **23 passing tests** for XML parsing
- Tests for PolyLoop coordinate extraction
- Tests for AdjacentSpaceId mapping
- Edge case handling (malformed XML, insufficient vertices, etc.)

## Project Structure

```
calcHVAC_eval_project/
├── public/
│   └── sample_input.xml              # Building geometry data
├── src/
│   ├── components/
│   │   ├── Scene3D.jsx               # Main 3D canvas with lights and camera
│   │   ├── BuildingSurface.jsx       # Individual surface mesh component
│   │   ├── Controls.jsx              # UI control panel
│   │   ├── SurfaceFilter.jsx         # Surface selection dropdown
│   │   └── SpaceFilter.jsx           # Space filter dropdown
│   ├── context/
│   │   └── BuildingContext.jsx       # Global state management
│   ├── hooks/
│   │   └── useXMLParser.js           # XML loading and parsing hook
│   ├── utils/
│   │   ├── xmlParser.js              # XML parsing functions
│   │   ├── geometryBuilder.js        # Three.js geometry creation
│   │   └── colorMapping.js           # Surface color mapping
│   ├── constants/
│   │   └── surfaceTypes.js           # Surface type constants and colors
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # React entry point
│   └── styles.css                    # Global styles
├── tests/
│   ├── xmlParser.test.js             # XML parser unit tests
│   └── __mocks__/
│       └── mockXMLData.js            # Mock XML data for testing
├── vite.config.js                    # Vite configuration
├── jest.config.cjs                   # Jest test configuration
├── babel.config.cjs                  # Babel configuration
├── package.json                      # Dependencies and scripts
└── README.md                         # This file
```

## Input File Format

The application parses XML files following this structure:

### XML Structure

```xml
<Building name="Buet ClassRoom">
  <Surface surfaceType="ExteriorWall" exposedToSun="true" id="aim0090">
    <AdjacentSpaceId spaceIdRef="aim0030" />
    <Name>N-E-W-1</Name>

    <!-- High-level rectangular parameters (Task 2) -->
    <RectangularGeometry id="aim0091">
      <Azimuth>0</Azimuth>
      <Tilt>90</Tilt>
      <Width>10</Width>
      <Height>9</Height>
      <CartesianPoint>
        <Coordinate>-22.45382</Coordinate>
        <Coordinate>22.77035</Coordinate>
        <Coordinate>0</Coordinate>
      </CartesianPoint>
    </RectangularGeometry>

    <!-- Actual 3D geometry (Task 1) -->
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint>
          <Coordinate>-32.45382</Coordinate>
          <Coordinate>22.77035</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <!-- Additional CartesianPoints (4-8 vertices) -->
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
</Building>
```

### Key Elements

- **`<Building>`**: Root element containing building name
- **`<Surface>`**: Individual surface with attributes:
  - `surfaceType`: ExteriorWall, SlabOnGrade, Roof, Shade
  - `exposedToSun`: Boolean attribute
  - `id`: Unique identifier
- **`<AdjacentSpaceId>`**: Reference to the space (may be absent for shades)
- **`<PlanarGeometry>`**: Contains actual 3D vertex data
- **`<PolyLoop>`**: Sequence of CartesianPoints defining the polygon
- **`<CartesianPoint>`**: 3D coordinates (x, y, z)

### Sample Data Statistics

The `sample_input.xml` file contains:

- **Total surfaces**: 13
- **ExteriorWalls**: 4 surfaces
- **SlabOnGrade** (floor): 1 surface
- **Roof**: 1 surface
- **Shades**: 7 surfaces
- **Spaces**: 1 space (aim0030) referenced by 6 surfaces
- **Vertex counts**: 4 vertices (walls/floor/roof), 4-8 vertices (shades)

## Architecture

### Component Hierarchy

```
App
└── BuildingProvider (Context)
    ├── Header
    └── Content
        ├── Controls
        │   ├── SurfaceFilter
        │   ├── SpaceFilter
        │   └── InfoPanel
        └── Scene3D (Canvas)
            ├── Lights (Ambient, Directional, Hemisphere)
            ├── OrbitControls
            └── BuildingSurface[] (13 instances)
                └── Mesh with BufferGeometry
```

### State Management

**Global State (Context API)**:

- Parsed building data (surfaces, spaces)
- Selection state (selectedSurfaceId, selectedSpaceId)
- Selection type ('surface' | 'space' | null)

**Local Component State**:

- Hover state (BuildingSurface)
- UI control states (dropdowns)

### Data Flow

```
XML File → fetch() → DOMParser → xmlParser.js →
BuildingContext → Components → Three.js Rendering
```

## Design Decisions

### React Three Fiber vs Vanilla Three.js

**Chosen**: React Three Fiber

- ✅ Declarative API fits React paradigm
- ✅ Automatic cleanup (prevents memory leaks)
- ✅ Better state management integration
- ✅ Component reusability
- ✅ Access to React DevTools

### DOMParser vs xml2js

**Chosen**: Native DOMParser

- ✅ Zero external dependencies (smaller bundle)
- ✅ Synchronous parsing (simpler code flow)
- ✅ Built into all modern browsers
- ✅ Sufficient for small XML files (~500 lines)

### Context API vs Redux

**Chosen**: Context API

- ✅ 13 surfaces is manageable dataset
- ✅ Avoids over-engineering
- ✅ No performance concerns at this scale
- ✅ Simpler learning curve

### BufferGeometry vs Geometry

**Chosen**: BufferGeometry

- ✅ More performant (GPU-friendly)
- ✅ Three.js recommended approach
- ✅ Future-proof (Geometry deprecated in Three.js)

## Color Scheme

The application uses distinct colors to identify surface types:

| Surface Type | Color            | Hex Code | Opacity |
| ------------ | ---------------- | -------- | ------- |
| ExteriorWall | Brown/Tan        | #8B7355  | 0.9     |
| SlabOnGrade  | Dark Gray        | #696969  | 0.9     |
| Roof         | Peru/Tan         | #CD853F  | 0.9     |
| Shade        | Light Steel Blue | #B0C4DE  | 0.5     |

**Highlighting States**:

- **Normal**: Base color
- **Hover**: Brightened by 15%
- **Selected**: Brightened by 35% + emissive glow
- **Dimmed**: Darkened by 40%, opacity reduced to 30%

## Usage Instructions

### 3D Navigation

- **Rotate**: Left-click and drag
- **Pan**: Right-click and drag (or Ctrl+Left-click)
- **Zoom**: Scroll wheel or pinch gesture

### Filtering Surfaces

1. Use the "Filter by Surface" dropdown to select a specific surface
2. The selected surface will be highlighted in the 3D view
3. Surface details will appear in the information panel

### Filtering by Space

1. Use the "Filter by Space" dropdown to select a space
2. All surfaces belonging to that space will be displayed normally
3. Surfaces not in the selected space will be dimmed

### Click Interaction

- Click any surface in the 3D view to select it
- The information panel will show surface properties
- Use the "Clear Selection" button to reset

## Performance Optimizations

- **Geometry Memoization**: Uses `useMemo` to prevent unnecessary geometry recalculation
- **Component Memoization**: BuildingSurface components avoid re-renders
- **BufferGeometry**: GPU-optimized geometry for better performance
- **Efficient State Updates**: Minimal re-renders through context optimization

## Testing Strategy

### Unit Tests (tests/xmlParser.test.js)

- Parse valid XML with multiple surfaces
- Extract surface attributes (id, surfaceType, exposedToSun, name)
- Parse PlanarGeometry coordinates correctly
- Extract AdjacentSpaceId mappings
- Handle missing AdjacentSpaceId (shade surfaces)
- Validate minimum vertex count (≥ 4)
- Handle malformed XML gracefully
- Support 4-8 vertex polygons

### Test Coverage Goals

- **XML Parsing**: 100% coverage ✅
- **Geometry Construction**: Covered through integration
- **Overall**: 80%+ coverage achieved

## Browser Compatibility

- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)
- Opera (v76+)

Requires WebGL support for 3D rendering.

## Troubleshooting

### Application won't start

- Verify Node.js version: `node --version` (should be v20.x or compatible)
- Delete `node_modules` and run `npm install` again
- Check that port 5173 is not in use

### XML file not loading

- Verify `public/sample_input.xml` exists
- Check browser console for fetch errors
- Ensure dev server is running

### Tests failing

- Run `npm install` to ensure all dev dependencies are installed
- Clear Jest cache: `npx jest --clearCache`
- Check Node.js version compatibility

### 3D scene not rendering

- Verify WebGL is supported in your browser
- Check browser console for Three.js errors
- Try disabling browser extensions



## Technologies Used

- **React 18** - UI framework
- **Vite 5** - Build tool and dev server
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers (OrbitControls, etc.)
- **Jest** - Testing framework
- **React Testing Library** - Component testing utilities
