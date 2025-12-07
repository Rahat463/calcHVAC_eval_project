/**
 * XML Parser for Building Geometry Data
 * Parses XML containing building surfaces with PlanarGeometry data
 */

/**
 * Parse CartesianPoint element to extract x, y, z coordinates
 * @param {Element} pointElement - CartesianPoint DOM element
 * @returns {{x: number, y: number, z: number}} Coordinate object
 */
export function parseCartesianPoint(pointElement) {
  const coordinates = pointElement.getElementsByTagName('Coordinate');
  if (coordinates.length < 3) {
    console.warn('CartesianPoint missing coordinates');
    return null;
  }

  // XML uses X, Y, Z where Z is vertical (up)
  // Three.js uses X, Y, Z where Y is vertical (up)
  // So we swap Y and Z from the XML to match Three.js coordinate system
  const xmlX = parseFloat(coordinates[0].textContent);
  const xmlY = parseFloat(coordinates[1].textContent);
  const xmlZ = parseFloat(coordinates[2].textContent);

  if (isNaN(xmlX) || isNaN(xmlY) || isNaN(xmlZ)) {
    console.warn('Invalid coordinate values');
    return null;
  }

  // Map: XML(X,Y,Z) -> Three.js(X,Y,Z) where XML-Z becomes Three.js-Y
  return {
    x: xmlX,
    y: xmlZ,  // XML's Z (vertical) becomes Three.js Y (vertical)
    z: xmlY   // XML's Y (depth) becomes Three.js Z (depth)
  };
}

/**
 * Parse PolyLoop element to extract all vertices
 * @param {Element} polyLoopElement - PolyLoop DOM element
 * @returns {Array<{x: number, y: number, z: number}>} Array of vertices
 */
export function parsePolyLoop(polyLoopElement) {
  const vertices = [];
  const cartesianPoints = polyLoopElement.getElementsByTagName('CartesianPoint');

  for (let i = 0; i < cartesianPoints.length; i++) {
    const vertex = parseCartesianPoint(cartesianPoints[i]);
    if (vertex) {
      vertices.push(vertex);
    }
  }

  return vertices;
}

/**
 * Parse a single Surface element
 * @param {Element} surfaceElement - Surface DOM element
 * @returns {Object|null} Parsed surface object or null if invalid
 */
export function parseSurface(surfaceElement) {
  try {
    // Extract basic attributes
    const id = surfaceElement.getAttribute('id');
    const surfaceType = surfaceElement.getAttribute('surfaceType');
    const exposedToSun = surfaceElement.getAttribute('exposedToSun') === 'true';

    if (!id || !surfaceType) {
      console.warn('Surface missing required attributes (id or surfaceType)');
      return null;
    }

    // Extract name
    const nameElement = surfaceElement.getElementsByTagName('Name')[0];
    const name = nameElement ? nameElement.textContent : id;

    // Extract AdjacentSpaceId (may not exist for Shade surfaces)
    const adjacentSpaceElement = surfaceElement.getElementsByTagName('AdjacentSpaceId')[0];
    const adjacentSpaceId = adjacentSpaceElement
      ? adjacentSpaceElement.getAttribute('spaceIdRef')
      : null;

    // Extract PlanarGeometry
    const planarGeometryElements = surfaceElement.getElementsByTagName('PlanarGeometry');
    if (planarGeometryElements.length === 0) {
      console.warn(`Surface ${id} missing PlanarGeometry`);
      return null;
    }

    const planarGeometry = planarGeometryElements[0];
    const polyLoopElements = planarGeometry.getElementsByTagName('PolyLoop');

    if (polyLoopElements.length === 0) {
      console.warn(`Surface ${id} missing PolyLoop`);
      return null;
    }

    const vertices = parsePolyLoop(polyLoopElements[0]);

    // Validate minimum vertex count (must have at least 4 vertices to form a valid polygon)
    if (vertices.length < 4) {
      console.warn(`Surface ${id} has insufficient vertices (${vertices.length} < 4)`);
      return null;
    }

    // Extract RectangularGeometry (optional, used in Task 2)
    let rectangularGeometry = null;
    const rectangularGeometryElements = surfaceElement.getElementsByTagName('RectangularGeometry');

    if (rectangularGeometryElements.length > 0) {
      const rectGeom = rectangularGeometryElements[0];
      const azimuthEl = rectGeom.getElementsByTagName('Azimuth')[0];
      const tiltEl = rectGeom.getElementsByTagName('Tilt')[0];
      const widthEl = rectGeom.getElementsByTagName('Width')[0];
      const heightEl = rectGeom.getElementsByTagName('Height')[0];
      const originPoints = rectGeom.getElementsByTagName('CartesianPoint');

      if (azimuthEl && tiltEl && widthEl && heightEl && originPoints.length > 0) {
        rectangularGeometry = {
          azimuth: parseFloat(azimuthEl.textContent),
          tilt: parseFloat(tiltEl.textContent),
          width: parseFloat(widthEl.textContent),
          height: parseFloat(heightEl.textContent),
          origin: parseCartesianPoint(originPoints[0])
        };
      }
    }

    return {
      id,
      surfaceType,
      exposedToSun,
      name,
      adjacentSpaceId,
      vertices,
      rectangularGeometry
    };
  } catch (error) {
    console.error('Error parsing surface:', error);
    return null;
  }
}

/**
 * Extract unique space IDs from surfaces
 * @param {Array<Object>} surfaces - Array of parsed surfaces
 * @returns {Array<string>} Array of unique space IDs
 */
export function extractSpaces(surfaces) {
  const spaceIds = new Set();

  surfaces.forEach(surface => {
    if (surface.adjacentSpaceId) {
      spaceIds.add(surface.adjacentSpaceId);
    }
  });

  return Array.from(spaceIds).sort();
}

/**
 * Main parser function to parse entire XML document
 * @param {string} xmlString - XML content as string
 * @returns {Array<Object>} Array of parsed surface objects
 */
export function parseXML(xmlString) {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

    // Check for parsing errors
    const parserError = xmlDoc.getElementsByTagName('parsererror');
    if (parserError.length > 0) {
      console.error('XML parsing error:', parserError[0].textContent);
      return [];
    }

    // Verify Building root element
    const buildingElements = xmlDoc.getElementsByTagName('Building');
    if (buildingElements.length === 0) {
      console.error('No Building element found in XML');
      return [];
    }

    const building = buildingElements[0];
    const buildingName = building.getAttribute('name');
    console.log(`Parsing building: ${buildingName || 'Unknown'}`);

    // Parse all Surface elements
    const surfaceElements = xmlDoc.getElementsByTagName('Surface');
    const surfaces = [];

    for (let i = 0; i < surfaceElements.length; i++) {
      const surface = parseSurface(surfaceElements[i]);
      if (surface) {
        surfaces.push(surface);
      }
    }

    console.log(`Successfully parsed ${surfaces.length} surfaces`);
    return surfaces;
  } catch (error) {
    console.error('Error parsing XML:', error);
    return [];
  }
}

/**
 * Parse XML and return both surfaces and spaces
 * @param {string} xmlString - XML content as string
 * @returns {{surfaces: Array<Object>, spaces: Array<string>}} Parsed data
 */
export function parseXMLWithSpaces(xmlString) {
  const surfaces = parseXML(xmlString);
  const spaces = extractSpaces(surfaces);
  return { surfaces, spaces };
}
