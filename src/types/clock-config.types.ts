export interface ClockConfiguration {
  // TC4 Configuration
  tc4: TC4Config;
  // TC3 Configuration
  tc3: TC3Config;
  // Advanced Settings
  advanced: AdvancedConfig;
}

export interface TC4Config {
  // Input clocks
  fOSC: number;
  fSYSCLK: number;
  clkSrcMode: 'Crystal mode' | 'External clock mode with shaper' | 'Power down mode' | 'External clock mode without shaper';
  
  // System PLL
  sysPLL: {
    pllInSel: 'BACK' | 'OSC' | 'SYSCLK' | 'OSC_F';
    fDCO: number;
    fPLL0: number;
    dividers: string; // e.g., "P:1 N:32 K2:2"
    k3Pre: string;
    k3: string;
    fPLLPPU: number;
  };
  
  // Peripheral PLL
  periPLL: {
    fDCO: number;
    fPLL1: number;
    fPLL2: number;
    fPLL3: number;
    dividers: string;
    k3Pre: string;
    k3: string;
    k4Pre: string;
    k4: string;
    fHSCT: number;
  };
  
  // Clock selections
  clkSel0: 'PLL' | 'BACK' | 'RAMP';
  clkSel1: 'PLL' | 'BACK';
  clkSel2: 'STOP' | 'SRC1' | 'SPB' | 'PADSYSCLK';
  
  // Derived clocks
  fsource0: number;
  fsource1: number;
  fsource2: number;
  fsource3: number;
  fsourceppu: number;
  
  // Dividers
  dividers: {
    sri: string;
    spb: string;
    cpb: string;
    rcb: string;
    stm: string;
    gtm: string;
    egtm: string;
    geth: string;
    leth: string;
    mcanh: string;
    canxlh: string;
    fsi: string;
    srics: string;
    tpb: string;
    ppu: string;
  };
  
  // Output clocks
  outputs: {
    fSRI: number;
    fSPB: number;
    fCPB: number;
    fRCB: number;
    fSTM: number;
    fGTM: number;
    feGTM: number;
    fGETH: number;
    fLETH: number;
    fMCANH: number;
    fCANXLH: number;
    fFSI: number;
    fFSI2: number;
    fSRICS: number;
    fTPB: number;
    fPPU: number;
    fREFCLK1: number;
    fREFCLK2: number;
    fERAY: number;
    fADC: number;
    fMCAN: number;
    fCANXL: number;
    fASCLINS: number;
    fASCLINF: number;
    fMSC: number;
    fQSPI: number;
    fI2C: number;
    fxSPI: number;
    fxSPISL: number;
    fSDMMC: number;
    fLETH100: number;
    fHSCT: number;
  };
  
  // External clocks
  extClk0: {
    enabled: boolean;
    source: string;
    dividerMode: 'Normal' | 'Fractional';
    step: number;
    frequency: number;
  };
  
  extClk1: {
    enabled: boolean;
    source: string;
    div1: number;
    frequency: number;
  };
  
  // Ramp configuration
  ramp: {
    type: 'Idle' | 'RampUp' | 'RampDown';
    target: number;
  };
}

export interface TC3Config {
  // Similar structure to TC4 but with TC3-specific differences
  fOSC0: number;
  fSYSCLK: number;
  clkSrcMode: 'External Input Clock' | 'External Crystal';
  
  sysPLL: {
    pllInSel: 'fBACK' | 'fOSC0' | 'SYSCLK';
    fDCO: number;
    fPLL0: number;
    dividers: string;
  };
  
  periPLL: {
    fDCO: number;
    fPLL1: number;
    fPLL2: number;
    dividers: string;
    k3Div: string;
    fHSCT: number;
  };
  
  clkSel0: 'fBACK' | 'fPLL0';
  clkSel1: 'fBACK' | 'fPLL1';
  clkSel2: 'fBACK' | 'fPLL2';
  
  fsource0: number;
  fsource1: number;
  fsource2: number;
  
  dividers: {
    sri: string;
    spb: string;
    pll1Div: string;
    cpu0: string;
    cpu1: string;
    cpu2: string;
    cpu3: string;
    cpu4: string;
    cpu5: string;
    fsi: string;
    fsi2: string;
    bbb: string;
    stm: string;
    geth: string;
    adas: string;
    mcanh: string;
    gtm: string;
  };
  
  outputs: {
    fSRI: number;
    fSPB: number;
    fCPU0: number;
    fCPU1: number;
    fCPU2: number;
    fCPU3: number;
    fCPU4: number;
    fCPU5: number;
    fFSI: number;
    fFSI2: number;
    fBBB: number;
    fSTM: number;
    fGETH: number;
    fADAS: number;
    fMCANH: number;
    fGTM: number;
    fRAM: number;
    fREFCLK1: number;
    fREFCLK2: number;
    fHSPDM_320: number;
    fHSPDM_160: number;
    fERAY: number;
    fMCAN: number;
    fASCLINS: number;
    fADC: number;
    fEBU: number;
    fMSC: number;
    fQSPI: number;
    fASCLINF: number;
    fI2C: number;
  };
  
  extClk0: {
    enabled: boolean;
    source: string;
    dividerMode: 'Normal' | 'Fractional';
    step: number;
    frequency: number;
  };
  
  extClk1: {
    enabled: boolean;
    source: string;
    div1: number;
    frequency: number;
  };
}

export interface AdvancedConfig {
  sysPLLModulation: 'Disable' | '0.5%' | '1.0%' | '1.25%' | '1.5%' | '2.0%' | '2.5%';
  periPLLModulation: 'Disable' | '0.5%' | '1.0%' | '1.25%' | '1.5%' | '2.0%' | '2.5%';
  lowPowerDivider: 'Not Use' | 'fsource0/120';
  extClk1Negation: 'Inverted' | 'Not Inverted';
}

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface WidgetPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}