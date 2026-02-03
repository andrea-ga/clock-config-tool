import { useEffect } from 'react';
import { useConfiguration } from '../contexts/ConfigurationContext';
import { TC4Config } from '../types/clock-config.types';

export const useClockCalculation = (deviceFamily: 'tc4' | 'tc3') => {
  const { state, updateTC4Field, updateTC3Field } = useConfiguration();

  useEffect(() => {
    if (deviceFamily === 'tc4') {
      calculateTC4Clocks();
    } else {
      calculateTC3Clocks();
    }
  }, [
    state.config.tc4.fOSC,
    state.config.tc4.sysPLL.fPLL0,
    state.config.tc4.periPLL.fPLL1,
    state.config.tc3.fOSC0,
    state.config.tc3.sysPLL.fPLL0,
    state.config.tc3.periPLL.fPLL1,
  ]);

  const calculateTC4Clocks = () => {
    const config = state.config.tc4;
    
    // Calculate System PLL outputs
    const fPLL0 = config.sysPLL.fPLL0;
    updateTC4Field('fsource0', fPLL0);
    
    // Calculate derived clocks based on dividers
    const sriDiv = parseDivider(config.dividers.sri);
    updateTC4Field('outputs.fSRI', fPLL0 / sriDiv);
    
    const spbDiv = parseDivider(config.dividers.spb);
    updateTC4Field('outputs.fSPB', fPLL0 / spbDiv);
    
    const cpbDiv = parseDivider(config.dividers.cpb);
    updateTC4Field('outputs.fCPB', fPLL0 / cpbDiv);
    
    // Calculate peripheral clocks
    const fPLL1 = config.periPLL.fPLL1;
    updateTC4Field('fsource1', fPLL1);
    
    const mcanDiv = parseDivider(config.dividers.mcanh);
    updateTC4Field('outputs.fMCANH', fPLL0 / mcanDiv);
    
    // Calculate external clocks
    if (config.extClk0.enabled) {
      const spb = config.outputs.fSPB;
      let extClk0Freq;
      if (config.extClk0.dividerMode === 'Normal') {
        extClk0Freq = spb / (1024 - config.extClk0.step) / 2;
      } else {
        extClk0Freq = spb * (config.extClk0.step / 1024) / 2;
      }
      updateTC4Field('extClk0.frequency', extClk0Freq);
    }
    
    if (config.extClk1.enabled) {
      const spb = config.outputs.fSPB;
      const extClk1Freq = spb / (config.extClk1.div1 + 1);
      updateTC4Field('extClk1.frequency', extClk1Freq);
    }
  };

  const calculateTC3Clocks = () => {
    const config = state.config.tc3;
    
    // Calculate System PLL outputs
    const fPLL0 = config.sysPLL.fPLL0;
    updateTC3Field('fsource0', fPLL0);
    
    // Calculate derived clocks
    const sriDiv = parseDivider(config.dividers.sri);
    updateTC3Field('outputs.fSRI', fPLL0 / sriDiv);
    
    const spbDiv = parseDivider(config.dividers.spb);
    updateTC3Field('outputs.fSPB', fPLL0 / spbDiv);
    
    // Calculate CPU clocks (fractional dividers)
    const cpu0Div = parseFractionalDivider(config.dividers.cpu0);
    updateTC3Field('outputs.fCPU0', fPLL0 * cpu0Div);
    
    // Calculate peripheral clocks
    const fPLL1 = config.periPLL.fPLL1;
    const pll1Div = parseDivider(config.dividers.pll1Div);
    updateTC3Field('fsource1', fPLL1 / pll1Div);
    
    // Calculate external clocks
    if (config.extClk0.enabled) {
      const spb = config.outputs.fSPB;
      let extClk0Freq;
      if (config.extClk0.dividerMode === 'Normal') {
        extClk0Freq = spb / (1024 - config.extClk0.step);
      } else {
        extClk0Freq = spb * (config.extClk0.step / 1024);
      }
      updateTC3Field('extClk0.frequency', extClk0Freq);
    }
  };

  const parseDivider = (divStr: string): number => {
    if (divStr === 'Stop') return Infinity;
    const match = divStr.match(/\/(\d+)/);
    return match ? parseInt(match[1], 10) : 1;
  };

  const parseFractionalDivider = (divStr: string): number => {
    const match = divStr.match(/(\d+)\/(\d+)/);
    if (match) {
      return parseInt(match[1], 10) / parseInt(match[2], 10);
    }
    return 1;
  };
};