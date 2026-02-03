import React, { useCallback } from 'react';

interface GCheckProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  enabled?: boolean;
  description?: string;
  toolTip?: string;
  widgetName: string;
  position: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
}

export const GCheck: React.FC<GCheckProps> = React.memo(({
  checked,
  onChange,
  enabled = true,
  description,
  toolTip,
  widgetName,
  position,
  manifestObj = true,
}) => {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.checked);
    }
  }, [onChange]);

  return (
    <div
      className="gcheck-container"
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        width: position.width,
        height: position.height,
      }}
      title={toolTip}
      data-widget-name={widgetName}
      data-manifest={manifestObj}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        disabled={!enabled}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
});

GCheck.displayName = 'GCheck';