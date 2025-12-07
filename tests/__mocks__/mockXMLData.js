/**
 * Mock XML data for testing
 */

export const mockValidXML = `
<Building name="Test Building">
  <Surface surfaceType="ExteriorWall" exposedToSun="true" id="test001">
    <AdjacentSpaceId spaceIdRef="space001" />
    <Name>Test Wall 1</Name>
    <RectangularGeometry id="test001rect">
      <Azimuth>0</Azimuth>
      <CartesianPoint>
        <Coordinate>0</Coordinate>
        <Coordinate>0</Coordinate>
        <Coordinate>0</Coordinate>
      </CartesianPoint>
      <Tilt>90</Tilt>
      <Width>10</Width>
      <Height>9</Height>
    </RectangularGeometry>
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>10</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>10</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>9</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>9</Coordinate>
        </CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
  <Surface surfaceType="Shade" exposedToSun="true" id="test002">
    <Name>Test Shade 1</Name>
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>10</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>5</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>10</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>5</Coordinate>
          <Coordinate>5</Coordinate>
          <Coordinate>10</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>5</Coordinate>
          <Coordinate>10</Coordinate>
        </CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
  <Surface surfaceType="SlabOnGrade" exposedToSun="false" id="test003">
    <AdjacentSpaceId spaceIdRef="space002" />
    <Name>Test Floor 1</Name>
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>10</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>10</Coordinate>
          <Coordinate>10</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>10</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
</Building>
`;

export const mockSurfaceWith8Vertices = `
<Building name="Complex Building">
  <Surface surfaceType="Shade" exposedToSun="true" id="complex001">
    <Name>Complex Shade</Name>
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint><Coordinate>0</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>1</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>2</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>3</Coordinate><Coordinate>1</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>3</Coordinate><Coordinate>2</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>2</Coordinate><Coordinate>3</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>1</Coordinate><Coordinate>3</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>0</Coordinate><Coordinate>2</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
</Building>
`;

export const mockInvalidXMLMissingVertices = `
<Building name="Invalid Building">
  <Surface surfaceType="ExteriorWall" exposedToSun="true" id="invalid001">
    <Name>Invalid Wall</Name>
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
        <CartesianPoint>
          <Coordinate>1</Coordinate>
          <Coordinate>0</Coordinate>
          <Coordinate>0</Coordinate>
        </CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
</Building>
`;

export const mockMalformedXML = `<invalid>xml<structure>`;

export const mockXMLWithoutBuilding = `
<Root>
  <Surface surfaceType="ExteriorWall" id="test001">
    <PlanarGeometry>
      <PolyLoop>
        <CartesianPoint><Coordinate>0</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>1</Coordinate><Coordinate>0</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>1</Coordinate><Coordinate>1</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
        <CartesianPoint><Coordinate>0</Coordinate><Coordinate>1</Coordinate><Coordinate>0</Coordinate></CartesianPoint>
      </PolyLoop>
    </PlanarGeometry>
  </Surface>
</Root>
`;

export const mockSurfaceData = {
  id: 'test001',
  surfaceType: 'ExteriorWall',
  exposedToSun: true,
  name: 'Test Wall 1',
  adjacentSpaceId: 'space001',
  vertices: [
    { x: 0, y: 0, z: 0 },
    { x: 10, y: 0, z: 0 },
    { x: 10, y: 0, z: 9 },
    { x: 0, y: 0, z: 9 }
  ],
  rectangularGeometry: {
    azimuth: 0,
    tilt: 90,
    width: 10,
    height: 9,
    origin: { x: 0, y: 0, z: 0 }
  }
};
