import React, { useCallback, useState, useEffect } from 'react';

interface GIntegerProps {
  value: number;
  onChange?: (value: number) => void;
  enabled?: boolean;
  minValue?: number;
  maxValue?: number;
  description?: string;
  toolTip?: string;
  widgetName: string;
  position: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
  format?: 'DEC' | 'HEX';
}

export const GInteger: React.FC<GIntegerProps> = React.memo(({
  value,
  onChange,
  enabled = true,
  minValue = 0,
  maxValue = Number.MAX_SAFE_INTEGER,
  description,
  toolTip,
  widgetName,
  position,
  manifestObj = true,
  format = 'DEC',
}) => {
  const [localValue, setLocalValue] = useState(value.toString());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocalValue(value.toString());
  }, [value]);

  const validate = useCallback((val: number): string | null => {
    if (isNaN(val) || !Number.isInteger(val)) {
      return 'Invalid integer';
    }
    if (val < minValue) {
      return `Value must be >= ${minValue}`;
    }
    if (val > maxValue) {
      return `Value must be <= ${maxValue}`;
    }
    return null;
  }, [minValue, maxValue]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    const numValue = parseInt(newValue, 10);
    const validationError = validate(numValue);
    setError(validationError);
    
    if (!validationError && onChange) {
      onChange(numValue);
    }
  }, [onChange, validate]);

  const handleBlur = useCallback(() => {
    const numValue = parseInt(localValue, 10);
    if (!isNaN(numValue) && !error) {
      setLocalValue(numValue.toString());
    } else {
      setLocalValue(value.toString());
      setError(null);
    }
  }, [localValue, value, error]);

  return (
    <div
      className="ginteger-container"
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
        type="number"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={!enabled}
        min={minValue}
        max={maxValue}
        step={1}
        className={error ? 'error' : ''}
        style={{
          width: '100%',
          height: '100%',
          textAlign: 'center',
          fontSize: '11px',
          border: error ? '1px solid red' : '1px solid #ccc',
          backgroundColor: enabled ? 'white' : '#f0f0f0',
          fontFamily: 'Courier New, monospace',
          padding: '2px 4px',
          boxSizing: 'border-box',
        }}
      />
      {error && <div className="error-tooltip">{error}</div>}
    </div>
  );
});

GInteger.displayName = 'GInteger';