import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface SelectionState {
  activeTab: 'tc4' | 'tc3' | 'advanced';
  selectedWidget: string | null;
  focusedField: string | null;
  cursorPosition: { x: number; y: number };
}

interface SelectionContextType {
  state: SelectionState;
  setActiveTab: (tab: 'tc4' | 'tc3' | 'advanced') => void;
  setSelectedWidget: (widgetId: string | null) => void;
  setFocusedField: (fieldPath: string | null) => void;
  setCursorPosition: (x: number, y: number) => void;
}

const SelectionContext = createContext<SelectionContextType | null>(null);

export const SelectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SelectionState>({
    activeTab: 'tc4',
    selectedWidget: null,
    focusedField: null,
    cursorPosition: { x: 0, y: 0 },
  });

  const setActiveTab = useCallback((tab: 'tc4' | 'tc3' | 'advanced') => {
    setState(prev => ({ ...prev, activeTab: tab }));
  }, []);

  const setSelectedWidget = useCallback((widgetId: string | null) => {
    setState(prev => ({ ...prev, selectedWidget: widgetId }));
  }, []);

  const setFocusedField = useCallback((fieldPath: string | null) => {
    setState(prev => ({ ...prev, focusedField: fieldPath }));
  }, []);

  const setCursorPosition = useCallback((x: number, y: number) => {
    setState(prev => ({ ...prev, cursorPosition: { x, y } }));
  }, []);

  const contextValue = useMemo(
    () => ({
      state,
      setActiveTab,
      setSelectedWidget,
      setFocusedField,
      setCursorPosition,
    }),
    [state, setActiveTab, setSelectedWidget, setFocusedField, setCursorPosition]
  );

  return (
    <SelectionContext.Provider value={contextValue}>
      {children}
    </SelectionContext.Provider>
  );
};

export const useSelection = () => {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error('useSelection must be used within SelectionProvider');
  }
  return context;
};

// Optimized selector hook
export function useSelectionSelector<T>(selector: (state: SelectionState) => T): T {
  const { state } = useSelection();
  return useMemo(() => selector(state), [state, selector]);
}