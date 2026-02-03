import React from 'react';
import { ValidationError } from '../../types/clock-config.types';

interface GMessageProps {
  errors: ValidationError[];
  visible?: boolean;
  widgetName: string;
  position: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
}

export const GMessage: React.FC<GMessageProps> = React.memo(({
  errors,
  visible = true,
  widgetName,
  position,
  manifestObj = true,
}) => {
  if (!visible || errors.length === 0) return null;

  return (
    <div
      className="gmessage-container"
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        width: position.width,
        height: position.height,
        overflow: 'auto',
        border: '1px solid #ccc',
        backgroundColor: '#fff9e6',
        padding: '8px',
        fontSize: '11px',
      }}
      data-widget-name={widgetName}
      data-manifest={manifestObj}
    >
      {errors.map((error, index) => (
        <div
          key={index}
          className={`message-item ${error.severity}`}
          style={{
            marginBottom: '4px',
            color: error.severity === 'error' ? '#d32f2f' : '#ff9800',
          }}
        >
          <strong>{error.field}:</strong> {error.message}
        </div>
      ))}
    </div>
  );
});

GMessage.displayName = 'GMessage';