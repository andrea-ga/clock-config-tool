import React from 'react';

interface GImageProps {
  path: string;
  visible?: boolean;
  widgetName: string;
  position?: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
  children?: React.ReactNode;
}

export const GImage: React.FC<GImageProps> = React.memo(({
  path,
  visible = true,
  widgetName,
  position,
  manifestObj = true,
  children,
}) => {
  if (!visible) return null;

  const containerStyle: React.CSSProperties = position ? {
    position: 'absolute',
    left: position.x,
    top: position.y,
    width: position.width,
    height: position.height,
  } : {
    position: 'relative',
    width: '100%',
    height: 'auto',
  };

  return (
    <div
      className="gimage-container"
      style={{
        ...containerStyle,
        position: 'relative', // Always relative to contain absolute children
      }}
      data-widget-name={widgetName}
      data-manifest={manifestObj}
    >
      <img
        src={`/images/${path}`}
        alt={widgetName}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
      {children && (
        <div 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            pointerEvents: 'none', // Allow clicks to pass through to children
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', pointerEvents: 'auto' }}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
});

GImage.displayName = 'GImage';