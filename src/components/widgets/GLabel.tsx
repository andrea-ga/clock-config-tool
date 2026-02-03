import React from 'react';

interface GLabelProps {
  text: string;
  visible?: boolean;
  widgetName: string;
  position?: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
  toolTip?: string;
}

export const GLabel: React.FC<GLabelProps> = React.memo(({
  text,
  visible = true,
  widgetName,
  position,
  manifestObj = true,
  toolTip,
}) => {
  if (!visible) return null;

  const style: React.CSSProperties = position ? {
    position: 'absolute',
    left: position.x,
    top: position.y,
    width: position.width,
    height: position.height,
  } : {};

  return (
    <label
      className="glabel"
      style={{
        ...style,
        fontSize: '12px',
        display: 'flex',
        alignItems: 'center',
      }}
      title={toolTip}
      data-widget-name={widgetName}
      data-manifest={manifestObj}
    >
      {text}
    </label>
  );
});

GLabel.displayName = 'GLabel';