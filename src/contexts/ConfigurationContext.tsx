import React, { createContext, useContext, useReducer, useCallback, useMemo } from 'react';
import { ClockConfiguration, ValidationError } from '../types/clock-config.types';

interface ConfigurationState {
  config: ClockConfiguration;
  validationErrors: ValidationError[];
  isDirty: boolean;
  isCalculating: boolean;
}

type ConfigurationAction =
  | { type: 'UPDATE_TC4_FIELD'; path: string; value: any }
  | { type: 'UPDATE_TC3_FIELD'; path: string; value: any }
  | { type: 'UPDATE_ADVANCED_FIELD'; path: string; value: any }
  | { type: 'SET_VALIDATION_ERRORS'; errors: ValidationError[] }
  | { type: 'SET_CALCULATING'; isCalculating: boolean }
  | { type: 'LOAD_CONFIGURATION'; config: ClockConfiguration }
  | { type: 'RESET_DIRTY' };

interface ConfigurationContextType {
  state: ConfigurationState;
  updateTC4Field: (path: string, value: any) => void;
  updateTC3Field: (path: string, value: any) => void;
  updateAdvancedField: (path: string, value: any) => void;
  loadConfiguration: (config: ClockConfiguration) => void;
  resetDirty: () => void;
}

const ConfigurationContext = createContext<ConfigurationContextType | null>(null);

// Helper function to set nested property by path
function setNestedProperty(obj: any, path: string, value: any): any {
  const keys = path.split('.');
  const newObj = { ...obj };
  let current = newObj;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    current[key] = { ...current[key] };
    current = current[key];
  }
  
  current[keys[keys.length - 1]] = value;
  return newObj;
}

const initialConfig: ClockConfiguration = {
  tc4: {
    fOSC: 25,
    fSYSCLK: 25,
    clkSrcMode: 'Crystal mode',
    sysPLL: {
      pllInSel: 'OSC',
      fDCO: 800,
      fPLL0: 400,
      dividers: 'P:1 N:32 K2:2',
      k3Pre: '1.0',
      k3: '2',
      fPLLPPU: 400,
    },
    periPLL: {
      fDCO: 640,
      fPLL1: 160,
      fPLL2: 160,
      fPLL3: 160,
      dividers: 'P:1 N:32 K2PRE:1.0 K2:5',
      k3Pre: '1.0',
      k3: '4',
      k4Pre: '1.0',
      k4: '4',
      fHSCT: 640,
    },
    clkSel0: 'PLL',
    clkSel1: 'PLL',
    clkSel2: 'SRC1',
    fsource0: 400,
    fsource1: 160,
    fsource2: 160,
    fsource3: 160,
    fsourceppu: 400,
    dividers: {
      sri: '/1',
      spb: '/4',
      cpb: '/4',
      rcb: '/2',
      stm: '/1',
      gtm: '/2',
      egtm: '/2',
      geth: '/2',
      leth: '/2',
      mcanh: '/2',
      canxlh: '/2',
      fsi: '/4',
      srics: '/1',
      tpb: '/2',
      ppu: '/1',
    },
    outputs: {
      fSRI: 400,
      fSPB: 100,
      fCPB: 100,
      fRCB: 200,
      fSTM: 400,
      fGTM: 200,
      feGTM: 200,
      fGETH: 200,
      fLETH: 200,
      fMCANH: 200,
      fCANXLH: 200,
      fFSI: 100,
      fFSI2: 400,
      fSRICS: 400,
      fTPB: 200,
      fPPU: 400,
      fREFCLK1: 12.5,
      fREFCLK2: 6.67,
      fERAY: 80,
      fADC: 160,
      fMCAN: 40,
      fCANXL: 80,
      fASCLINS: 80,
      fASCLINF: 160,
      fMSC: 160,
      fQSPI: 160,
      fI2C: 80,
      fxSPI: 160,
      fxSPISL: 160,
      fSDMMC: 80,
      fLETH100: 160,
      fHSCT: 640,
    },
    extClk0: {
      enabled: false,
      source: 'fFRAC',
      dividerMode: 'Normal',
      step: 1023,
      frequency: 0.04,
    },
    extClk1: {
      enabled: false,
      source: 'fDIV1',
      div1: 0,
      frequency: 40,
    },
    ramp: {
      type: 'Idle',
      target: 400,
    },
  },
  tc3: {
    fOSC0: 20,
    fSYSCLK: 20,
    clkSrcMode: 'External Crystal',
    sysPLL: {
      pllInSel: 'fOSC0',
      fDCO: 600,
      fPLL0: 300,
      dividers: 'P:1 N:30 K2:2',
    },
    periPLL: {
      fDCO: 640,
      fPLL1: 320,
      fPLL2: 200,
      dividers: 'P:1 N:32 K2:2',
      k3Div: '3.2',
      fHSCT: 320,
    },
    clkSel0: 'fPLL0',
    clkSel1: 'fPLL1',
    clkSel2: 'fPLL2',
    fsource0: 300,
    fsource1: 160,
    fsource2: 200,
    dividers: {
      sri: '/1',
      spb: '/3',
      pll1Div: '/2',
      cpu0: '64/64',
      cpu1: '64/64',
      cpu2: '64/64',
      cpu3: '64/64',
      cpu4: '64/64',
      cpu5: '64/64',
      fsi: '/3',
      fsi2: '/1',
      bbb: '/2',
      stm: '/3',
      geth: '/2',
      adas: '/1',
      mcanh: '/3',
      gtm: 'fSPB*2',
    },
    outputs: {
      fSRI: 300,
      fSPB: 100,
      fCPU0: 300,
      fCPU1: 300,
      fCPU2: 300,
      fCPU3: 300,
      fCPU4: 300,
      fCPU5: 300,
      fFSI: 100,
      fFSI2: 300,
      fBBB: 150,
      fSTM: 100,
      fGETH: 150,
      fADAS: 300,
      fMCANH: 100,
      fGTM: 200,
      fRAM: 200,
      fREFCLK1: 12.5,
      fREFCLK2: 6.6,
      fHSPDM_320: 320,
      fHSPDM_160: 160,
      fERAY: 80,
      fMCAN: 80,
      fASCLINS: 80,
      fADC: 160,
      fEBU: 160,
      fMSC: 200,
      fQSPI: 200,
      fASCLINF: 200,
      fI2C: 66.6,
    },
    extClk0: {
      enabled: false,
      source: 'fOUT',
      dividerMode: 'Normal',
      step: 1023,
      frequency: 200,
    },
    extClk1: {
      enabled: false,
      source: 'fOUT',
      div1: 0,
      frequency: 200,
    },
  },
  advanced: {
    sysPLLModulation: 'Disable',
    periPLLModulation: 'Disable',
    lowPowerDivider: 'Not Use',
    extClk1Negation: 'Not Inverted',
  },
};

function configurationReducer(
  state: ConfigurationState,
  action: ConfigurationAction
): ConfigurationState {
  switch (action.type) {
    case 'UPDATE_TC4_FIELD':
      return {
        ...state,
        config: {
          ...state.config,
          tc4: setNestedProperty(state.config.tc4, action.path, action.value),
        },
        isDirty: true,
      };
    
    case 'UPDATE_TC3_FIELD':
      return {
        ...state,
        config: {
          ...state.config,
          tc3: setNestedProperty(state.config.tc3, action.path, action.value),
        },
        isDirty: true,
      };
    
    case 'UPDATE_ADVANCED_FIELD':
      return {
        ...state,
        config: {
          ...state.config,
          advanced: setNestedProperty(state.config.advanced, action.path, action.value),
        },
        isDirty: true,
      };
    
    case 'SET_VALIDATION_ERRORS':
      return {
        ...state,
        validationErrors: action.errors,
      };
    
    case 'SET_CALCULATING':
      return {
        ...state,
        isCalculating: action.isCalculating,
      };
    
    case 'LOAD_CONFIGURATION':
      return {
        ...state,
        config: action.config,
        isDirty: false,
      };
    
    case 'RESET_DIRTY':
      return {
        ...state,
        isDirty: false,
      };
    
    default:
      return state;
  }
}

export const ConfigurationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(configurationReducer, {
    config: initialConfig,
    validationErrors: [],
    isDirty: false,
    isCalculating: false,
  });

  const updateTC4Field = useCallback((path: string, value: any) => {
    dispatch({ type: 'UPDATE_TC4_FIELD', path, value });
  }, []);

  const updateTC3Field = useCallback((path: string, value: any) => {
    dispatch({ type: 'UPDATE_TC3_FIELD', path, value });
  }, []);

  const updateAdvancedField = useCallback((path: string, value: any) => {
    dispatch({ type: 'UPDATE_ADVANCED_FIELD', path, value });
  }, []);

  const loadConfiguration = useCallback((config: ClockConfiguration) => {
    dispatch({ type: 'LOAD_CONFIGURATION', config });
  }, []);

  const resetDirty = useCallback(() => {
    dispatch({ type: 'RESET_DIRTY' });
  }, []);

  const contextValue = useMemo(
    () => ({
      state,
      updateTC4Field,
      updateTC3Field,
      updateAdvancedField,
      loadConfiguration,
      resetDirty,
    }),
    [state, updateTC4Field, updateTC3Field, updateAdvancedField, loadConfiguration, resetDirty]
  );

  return (
    <ConfigurationContext.Provider value={contextValue}>
      {children}
    </ConfigurationContext.Provider>
  );
};

export const useConfiguration = () => {
  const context = useContext(ConfigurationContext);
  if (!context) {
    throw new Error('useConfiguration must be used within ConfigurationProvider');
  }
  return context;
};

// Selector-based hook for optimized re-renders
export function useConfigSelector<T>(selector: (config: ClockConfiguration) => T): T {
  const { state } = useConfiguration();
  return useMemo(() => selector(state.config), [state.config, selector]);
}