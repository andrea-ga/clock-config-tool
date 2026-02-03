import React, { useCallback, useMemo } from 'react';

interface GComboProps {
  value: string;
  onChange?: (value: string) => void;
  options: string | string[];  // Accept both string and array
  enabled?: boolean;
  description?: string;
  toolTip?: string;
  widgetName: string;
  position: { x: number; y: number; width: number; height: number };
  manifestObj?: boolean;
  mandatory?: boolean;
}

export const GCombo: React.FC<GComboProps> = React.memo(({
  value,
  onChange,
  options,
  enabled = true,
  description,
  toolTip,
  widgetName,
  position,
  manifestObj = true,
  mandatory = false,
}) => {
  const optionsList = useMemo(() => {
    // If already an array, use it directly
    if (Array.isArray(options)) {
      return options.filter(opt => opt.trim() !== '');
    }
    
    // Otherwise parse the string
    // Handle both literal \r\n strings and actual line breaks
    return options
      .replace(/\\r\\n/g, '\n')  // Convert literal \r\n to \n
      .replace(/\\n/g, '\n')      // Convert literal \n to \n
      .split(/\r\n|\n/)           // Split on actual line breaks
      .map(opt => opt.trim())
      .filter(opt => opt !== '');
  }, [options]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  }, [onChange]);

  const selectClassName = useMemo(() => {
    let className = 'gcombo-select';
    if (!enabled) className += ' disabled';
    if (mandatory && !value) className += ' mandatory';
    return className;
  }, [enabled, mandatory, value]);

  // Ensure value is in the list, otherwise use first option
  const safeValue = optionsList.includes(value) ? value : (optionsList[0] || '');

  return (
    <div
      className="gcombo-container"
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
      <select
        value={safeValue}
        onChange={handleChange}
        disabled={!enabled}
        className={selectClassName}
        style={{
          width: '100%',
          height: '100%',
          fontSize: '11px',
          border: '1px solid #ccc',
          backgroundColor: enabled ? 'white' : '#f0f0f0',
          padding: '2px 4px',
          fontFamily: 'Arial, sans-serif',
          cursor: enabled ? 'pointer' : 'not-allowed',
        }}
      >
        {optionsList.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
});

GCombo.displayName = 'GCombo';