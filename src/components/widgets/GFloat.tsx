import React, { useCallback, useMemo, useState, useEffect } from 'react';

interface GFloatProps {
  value: number;
  onChange?: (value: number) => void;
  enabled?: boolean;
  minValue?: number;
  maxValue?: number;
  format?: string;
  description?: string;
  toolTip?: string;
  widgetName: string;
  position: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
}

export const GFloat: React.FC<GFloatProps> = React.memo(({
  value,
  onChange,
  enabled = true,
  minValue = Number.NEGATIVE_INFINITY,
  maxValue = Number.POSITIVE_INFINITY,
  format = '*,2',
  description,
  toolTip,
  widgetName,
  position,
  manifestObj = true,
}) => {
  const [localValue, setLocalValue] = useState(value.toString());
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Determine if this is a read-only output field (no onChange handler)
  const isReadOnly = !onChange || !enabled;

  useEffect(() => {
    if (!isFocused) {
      setLocalValue(value.toFixed(2));
    }
  }, [value, isFocused]);

  const validate = useCallback((val: number): string | null => {
    if (isNaN(val)) {
      return 'Invalid number';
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
    
    const numValue = parseFloat(newValue);
    const validationError = validate(numValue);
    setError(validationError);
    
    if (!validationError && onChange) {
      onChange(numValue);
    }
  }, [onChange, validate]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const numValue = parseFloat(localValue);
    if (!isNaN(numValue) && !error) {
      setLocalValue(numValue.toFixed(2));
    } else {
      setLocalValue(value.toFixed(2));
      setError(null);
    }
  }, [localValue, value, error]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const inputClassName = useMemo(() => {
    let className = 'gfloat-input';
    if (!enabled) className += ' disabled';
    if (error) className += ' error';
    if (isReadOnly) className += ' readonly';
    return className;
  }, [enabled, error, isReadOnly]);

  return (
    <div
      className="gfloat-container"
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
        type="text"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        disabled={!enabled}
        readOnly={isReadOnly}
        className={inputClassName}
        style={{
          width: '100%',
          height: '100%',
          textAlign: 'center',
          fontSize: '11px',
          border: error ? '1px solid red' : '1px solid #ccc',
          backgroundColor: enabled ? (isReadOnly ? '#f9f9f9' : 'white') : '#f0f0f0',
          fontFamily: 'Courier New, monospace',
          fontWeight: isReadOnly ? 'bold' : 'normal', // Bold for read-only outputs
          color: isReadOnly ? '#000' : '#333',
          padding: '2px 4px',
          boxSizing: 'border-box',
        }}
      />
      {error && <div className="error-tooltip">{error}</div>}
    </div>
  );
});

GFloat.displayName = 'GFloat';