/**
 * ColorLegend Component
 * Displays a simple chart showing surface types and their colors
 */

import { SURFACE_COLORS } from '../constants/surfaceTypes';

export function ColorLegend() {
  const legendItems = [
    { type: 'ExteriorWall', label: 'Exterior Wall' },
    { type: 'Roof', label: 'Roof' },
    { type: 'SlabOnGrade', label: 'Slab on Grade' },
    { type: 'Shade', label: 'Shade' }
  ];

  return (
    <div style={{
      position: 'absolute',
      bottom: '20px',
      right: '20px',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      minWidth: '180px'
    }}>
      <div style={{
        fontWeight: 'bold',
        marginBottom: '12px',
        fontSize: '15px',
        color: '#333',
        borderBottom: '2px solid #4CAF50',
        paddingBottom: '8px'
      }}>
        Surface Types
      </div>
      {legendItems.map(item => (
        <div
          key={item.type}
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '8px',
            gap: '10px'
          }}
        >
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: SURFACE_COLORS[item.type],
              borderRadius: '4px',
              border: '1px solid #ddd',
              flexShrink: 0
            }}
          />
          <span style={{ color: '#555' }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
