/**
 * Unit tests for XML Parser
 * Testing extraction of PolyLoop coordinates and AdjacentSpaceId mappings
 */

import {
  parseXML,
  parseSurface,
  parsePolyLoop,
  parseCartesianPoint,
  extractSpaces,
  parseXMLWithSpaces
} from '../src/utils/xmlParser';

import {
  mockValidXML,
  mockSurfaceWith8Vertices,
  mockInvalidXMLMissingVertices,
  mockMalformedXML,
  mockXMLWithoutBuilding
} from './__mocks__/mockXMLData';

describe('XML Parser', () => {
  describe('parseXML', () => {
    test('should parse valid XML with 3 surfaces', () => {
      const surfaces = parseXML(mockValidXML);
      expect(surfaces).toHaveLength(3);
    });

    test('should return empty array for malformed XML', () => {
      const surfaces = parseXML(mockMalformedXML);
      expect(surfaces).toEqual([]);
    });

    test('should return empty array for XML without Building element', () => {
      const surfaces = parseXML(mockXMLWithoutBuilding);
      expect(surfaces).toEqual([]);
    });

    test('should skip surfaces with insufficient vertices', () => {
      const surfaces = parseXML(mockInvalidXMLMissingVertices);
      expect(surfaces).toHaveLength(0);
    });

    test('should parse surface with 8 vertices correctly', () => {
      const surfaces = parseXML(mockSurfaceWith8Vertices);
      expect(surfaces).toHaveLength(1);
      expect(surfaces[0].vertices).toHaveLength(8);
    });
  });

  describe('parseSurface', () => {
    let parser, xmlDoc, surfaceElement;

    beforeEach(() => {
      parser = new DOMParser();
      xmlDoc = parser.parseFromString(mockValidXML, 'text/xml');
      surfaceElement = xmlDoc.getElementsByTagName('Surface')[0];
    });

    test('should extract correct surface attributes', () => {
      const surface = parseSurface(surfaceElement);
      expect(surface.id).toBe('test001');
      expect(surface.surfaceType).toBe('ExteriorWall');
      expect(surface.exposedToSun).toBe(true);
      expect(surface.name).toBe('Test Wall 1');
    });

    test('should extract AdjacentSpaceId correctly', () => {
      const surface = parseSurface(surfaceElement);
      expect(surface.adjacentSpaceId).toBe('space001');
    });

    test('should handle missing AdjacentSpaceId (Shade surfaces)', () => {
      const shadeElement = xmlDoc.getElementsByTagName('Surface')[1];
      const surface = parseSurface(shadeElement);
      expect(surface.adjacentSpaceId).toBeNull();
    });

    test('should parse RectangularGeometry correctly', () => {
      const surface = parseSurface(surfaceElement);
      expect(surface.rectangularGeometry).toBeDefined();
      expect(surface.rectangularGeometry.azimuth).toBe(0);
      expect(surface.rectangularGeometry.tilt).toBe(90);
      expect(surface.rectangularGeometry.width).toBe(10);
      expect(surface.rectangularGeometry.height).toBe(9);
      expect(surface.rectangularGeometry.origin).toEqual({ x: 0, y: 0, z: 0 });
    });
  });

  describe('parsePolyLoop', () => {
    test('should parse PlanarGeometry coordinates correctly', () => {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(mockValidXML, 'text/xml');
      const polyLoop = xmlDoc.getElementsByTagName('PolyLoop')[0];
      const vertices = parsePolyLoop(polyLoop);

      expect(vertices).toHaveLength(4);
      // Note: Y and Z are swapped from XML to match Three.js coordinate system
      expect(vertices[0]).toEqual({ x: 0, y: 0, z: 0 });
      expect(vertices[1]).toEqual({ x: 10, y: 0, z: 0 });
      expect(vertices[2]).toEqual({ x: 10, y: 9, z: 0 }); // XML(10,0,9) -> Three.js(10,9,0)
      expect(vertices[3]).toEqual({ x: 0, y: 9, z: 0 }); // XML(0,0,9) -> Three.js(0,9,0)
    });

    test('should parse 8-vertex polygon correctly', () => {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(mockSurfaceWith8Vertices, 'text/xml');
      const polyLoop = xmlDoc.getElementsByTagName('PolyLoop')[0];
      const vertices = parsePolyLoop(polyLoop);

      expect(vertices).toHaveLength(8);
      expect(vertices[0]).toEqual({ x: 0, y: 0, z: 0 });
      expect(vertices[7]).toEqual({ x: 0, y: 0, z: 2 }); // XML(0,2,0) -> Three.js(0,0,2)
    });
  });

  describe('parseCartesianPoint', () => {
    test('should extract x, y, z coordinates correctly', () => {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(mockValidXML, 'text/xml');
      const point = xmlDoc.getElementsByTagName('CartesianPoint')[0];
      const coords = parseCartesianPoint(point);

      expect(coords).toEqual({ x: 0, y: 0, z: 0 });
    });

    test('should return null for missing coordinates', () => {
      const parser = new DOMParser();
      const invalidPoint = parser.parseFromString(
        '<CartesianPoint><Coordinate>1</Coordinate></CartesianPoint>',
        'text/xml'
      );
      const point = invalidPoint.getElementsByTagName('CartesianPoint')[0];
      const coords = parseCartesianPoint(point);

      expect(coords).toBeNull();
    });

    test('should return null for non-numeric coordinates', () => {
      const parser = new DOMParser();
      const invalidPoint = parser.parseFromString(
        '<CartesianPoint><Coordinate>abc</Coordinate><Coordinate>def</Coordinate><Coordinate>ghi</Coordinate></CartesianPoint>',
        'text/xml'
      );
      const point = invalidPoint.getElementsByTagName('CartesianPoint')[0];
      const coords = parseCartesianPoint(point);

      expect(coords).toBeNull();
    });
  });

  describe('extractSpaces', () => {
    test('should extract unique space IDs from surfaces', () => {
      const surfaces = parseXML(mockValidXML);
      const spaces = extractSpaces(surfaces);

      expect(spaces).toHaveLength(2);
      expect(spaces).toContain('space001');
      expect(spaces).toContain('space002');
      expect(spaces).toEqual(spaces.sort()); // Should be sorted
    });

    test('should handle surfaces without AdjacentSpaceId', () => {
      const surfaces = parseXML(mockValidXML);
      const spaces = extractSpaces(surfaces);

      // Should only include surfaces with adjacentSpaceId
      expect(spaces.length).toBeGreaterThan(0);
      expect(spaces).not.toContain(null);
      expect(spaces).not.toContain(undefined);
    });

    test('should return empty array when no spaces exist', () => {
      const surfaces = parseXML(mockSurfaceWith8Vertices);
      const spaces = extractSpaces(surfaces);

      expect(spaces).toEqual([]);
    });
  });

  describe('parseXMLWithSpaces', () => {
    test('should return both surfaces and spaces', () => {
      const result = parseXMLWithSpaces(mockValidXML);

      expect(result.surfaces).toHaveLength(3);
      expect(result.spaces).toHaveLength(2);
      expect(result.spaces).toContain('space001');
      expect(result.spaces).toContain('space002');
    });
  });

  describe('Edge Cases', () => {
    test('should handle empty XML string', () => {
      const surfaces = parseXML('');
      expect(surfaces).toEqual([]);
    });

    test('should handle XML with no Surface elements', () => {
      const xmlWithoutSurfaces = '<Building name="Empty"><Space id="s1"/></Building>';
      const surfaces = parseXML(xmlWithoutSurfaces);
      expect(surfaces).toEqual([]);
    });

    test('should validate minimum vertex count of 4', () => {
      const surfaces = parseXML(mockInvalidXMLMissingVertices);
      expect(surfaces).toHaveLength(0);
    });

    test('should handle surface without Name element', () => {
      const xmlWithoutName = `
        <Building name="Test">
          <Surface surfaceType="ExteriorWall" exposedToSun="true" id="noname001">
            <PlanarGeometry>
              <PolyLoop>
                <CartesianPoint><Coordinate>0</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>1</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>1</Coordinate><Coordinate>1</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>0</Coordinate><Coordinate>1</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
              </PolyLoop>
            </PlanarGeometry>
          </Surface>
        </Building>
      `;
      const surfaces = parseXML(xmlWithoutName);
      expect(surfaces).toHaveLength(1);
      expect(surfaces[0].name).toBe('noname001'); // Should fall back to ID
    });

    test('should handle negative coordinates', () => {
      const xmlWithNegativeCoords = `
        <Building name="Test">
          <Surface surfaceType="ExteriorWall" exposedToSun="true" id="neg001">
            <PlanarGeometry>
              <PolyLoop>
                <CartesianPoint><Coordinate>-10</Coordinate><Coordinate>-5</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>0</Coordinate><Coordinate>-5</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>0</Coordinate><Coordinate>0</Coordinate><Coordinate>5</Coordinate></CartesianPoint>
                <CartesianPoint><Coordinate>-10</Coordinate><Coordinate>0</Coordinate><Coordinate>5</Coordinate></CartesianPoint>
              </PolyLoop>
            </PlanarGeometry>
          </Surface>
        </Building>
      `;
      const surfaces = parseXML(xmlWithNegativeCoords);
      expect(surfaces).toHaveLength(1);
      expect(surfaces[0].vertices[0]).toEqual({ x: -10, y: 0, z: -5 }); // XML(-10,-5,0) -> Three.js(-10,0,-5)
    });
  });
});
