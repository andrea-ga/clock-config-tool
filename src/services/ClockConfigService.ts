import { ClockConfiguration, TC4Config, TC3Config } from '../types/clock-config.types';

const STORAGE_KEY = 'clock_configuration';

export class ClockConfigService {
  /**
   * Save configuration to localStorage
   */
  static saveConfiguration(config: ClockConfiguration): void {
    try {
      const serialized = JSON.stringify(config);
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
      console.error('Failed to save configuration:', error);
      throw new Error('Failed to save configuration to local storage');
    }
  }

  /**
   * Load configuration from localStorage
   */
  static loadConfiguration(): ClockConfiguration | null {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        return null;
      }
      return JSON.parse(serialized) as ClockConfiguration;
    } catch (error) {
      console.error('Failed to load configuration:', error);
      return null;
    }
  }

  /**
   * Export configuration as JSON file
   */
  static exportConfiguration(config: ClockConfiguration, filename: string = 'clock_config.json'): void {
    const serialized = JSON.stringify(config, null, 2);
    const blob = new Blob([serialized], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Import configuration from JSON file
   */
  static async importConfiguration(file: File): Promise<ClockConfiguration> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const content = event.target?.result as string;
          const config = JSON.parse(content) as ClockConfiguration;
          resolve(config);
        } catch (error) {
          reject(new Error('Invalid configuration file format'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  }

  /**
   * Generate C header file content for TC4
   */
  private static generateTC4Header(cfg: TC4Config, timestamp: string): string {
    return `/**
 * Clock Configuration Header - TC4
 * Generated: ${timestamp}
 */

#ifndef CLOCK_CONFIG_H
#define CLOCK_CONFIG_H

/* Input Clocks */
#define CFG_FOSC_HZ                 ${(cfg.fOSC * 1000000).toFixed(0)}UL
#define CFG_FSYSCLK_HZ              ${(cfg.fSYSCLK * 1000000).toFixed(0)}UL

/* System PLL Configuration */
#define CFG_SYSPLL_FPLL0_HZ         ${(cfg.sysPLL.fPLL0 * 1000000).toFixed(0)}UL
#define CFG_SYSPLL_K3PRE            ${cfg.sysPLL.k3Pre}
#define CFG_SYSPLL_K3               ${cfg.sysPLL.k3}

/* Peripheral PLL Configuration */
#define CFG_PERIPLL_FPLL1_HZ        ${(cfg.periPLL.fPLL1 * 1000000).toFixed(0)}UL
#define CFG_PERIPLL_FPLL2_HZ        ${(cfg.periPLL.fPLL2 * 1000000).toFixed(0)}UL
#define CFG_PERIPLL_FPLL3_HZ        ${(cfg.periPLL.fPLL3 * 1000000).toFixed(0)}UL

/* Output Clocks */
#define CFG_FSRI_HZ                 ${(cfg.outputs.fSRI * 1000000).toFixed(0)}UL
#define CFG_FSPB_HZ                 ${(cfg.outputs.fSPB * 1000000).toFixed(0)}UL
#define CFG_FCPB_HZ                 ${(cfg.outputs.fCPB * 1000000).toFixed(0)}UL
#define CFG_FRCB_HZ                 ${(cfg.outputs.fRCB * 1000000).toFixed(0)}UL
#define CFG_FSTM_HZ                 ${(cfg.outputs.fSTM * 1000000).toFixed(0)}UL
#define CFG_FGTM_HZ                 ${(cfg.outputs.fGTM * 1000000).toFixed(0)}UL
#define CFG_FEGTM_HZ                ${(cfg.outputs.feGTM * 1000000).toFixed(0)}UL
#define CFG_FGETH_HZ                ${(cfg.outputs.fGETH * 1000000).toFixed(0)}UL
#define CFG_FLETH_HZ                ${(cfg.outputs.fLETH * 1000000).toFixed(0)}UL
#define CFG_FMCANH_HZ               ${(cfg.outputs.fMCANH * 1000000).toFixed(0)}UL

#endif /* CLOCK_CONFIG_H */
`;
  }

  /**
   * Generate C header file content for TC3
   */
  private static generateTC3Header(cfg: TC3Config, timestamp: string): string {
    return `/**
 * Clock Configuration Header - TC3
 * Generated: ${timestamp}
 */

#ifndef CLOCK_CONFIG_H
#define CLOCK_CONFIG_H

/* Input Clocks */
#define CFG_FOSC0_HZ                ${(cfg.fOSC0 * 1000000).toFixed(0)}UL

/* System PLL Configuration */
#define CFG_SYSPLL_FPLL0_HZ         ${(cfg.sysPLL.fPLL0 * 1000000).toFixed(0)}UL

/* Peripheral PLL Configuration */
#define CFG_PERIPLL_FPLL1_HZ        ${(cfg.periPLL.fPLL1 * 1000000).toFixed(0)}UL
#define CFG_PERIPLL_FPLL2_HZ        ${(cfg.periPLL.fPLL2 * 1000000).toFixed(0)}UL

/* Output Clocks */
#define CFG_FSRI_HZ                 ${(cfg.outputs.fSRI * 1000000).toFixed(0)}UL
#define CFG_FSPB_HZ                 ${(cfg.outputs.fSPB * 1000000).toFixed(0)}UL
#define CFG_FCPU0_HZ                ${(cfg.outputs.fCPU0 * 1000000).toFixed(0)}UL
#define CFG_FCPU1_HZ                ${(cfg.outputs.fCPU1 * 1000000).toFixed(0)}UL
#define CFG_FCPU2_HZ                ${(cfg.outputs.fCPU2 * 1000000).toFixed(0)}UL
#define CFG_FFSI_HZ                 ${(cfg.outputs.fFSI * 1000000).toFixed(0)}UL
#define CFG_FSTM_HZ                 ${(cfg.outputs.fSTM * 1000000).toFixed(0)}UL

#endif /* CLOCK_CONFIG_H */
`;
  }

  /**
   * Generate C header file content
   */
  static generateCHeader(config: ClockConfiguration, deviceFamily: 'tc4' | 'tc3'): string {
    const timestamp = new Date().toISOString();
    
    if (deviceFamily === 'tc4') {
      return this.generateTC4Header(config.tc4, timestamp);
    } else {
      return this.generateTC3Header(config.tc3, timestamp);
    }
  }

  /**
   * Export C header file
   */
  static exportCHeader(config: ClockConfiguration, deviceFamily: 'tc4' | 'tc3', filename: string = 'clock_config.h'): void {
    const content = this.generateCHeader(config, deviceFamily);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}