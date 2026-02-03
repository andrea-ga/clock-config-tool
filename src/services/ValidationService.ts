import { ClockConfiguration, ValidationError, TC4Config, TC3Config } from '../types/clock-config.types';

export class ValidationService {
  /**
   * Validate TC4 configuration
   */
  static validateTC4(config: TC4Config): ValidationError[] {
    const errors: ValidationError[] = [];

    // Validate input frequencies
    if (config.fOSC < 20 || config.fOSC > 50) {
      errors.push({
        field: 'fOSC',
        message: 'fOSC must be between 20 and 50 MHz',
        severity: 'error',
      });
    }

    // Validate System PLL
    if (config.sysPLL.fDCO < 400 || config.sysPLL.fDCO > 1000) {
      errors.push({
        field: 'sysPLL.fDCO',
        message: 'System PLL fDCO must be between 400 and 1000 MHz',
        severity: 'error',
      });
    }

    if (config.sysPLL.fPLL0 < 25 || config.sysPLL.fPLL0 > 500) {
      errors.push({
        field: 'sysPLL.fPLL0',
        message: 'fPLL0 must be between 25 and 500 MHz',
        severity: 'error',
      });
    }

    // Validate Peripheral PLL
    if (config.periPLL.fDCO < 400 || config.periPLL.fDCO > 800) {
      errors.push({
        field: 'periPLL.fDCO',
        message: 'Peripheral PLL fDCO must be between 400 and 800 MHz',
        severity: 'error',
      });
    }

    // Validate output clocks
    if (config.outputs.fSRI > 500) {
      errors.push({
        field: 'outputs.fSRI',
        message: 'fSRI exceeds maximum of 500 MHz',
        severity: 'error',
      });
    }

    if (config.outputs.fSPB > 100) {
      errors.push({
        field: 'outputs.fSPB',
        message: 'fSPB exceeds maximum of 100 MHz',
        severity: 'error',
      });
    }

    if (config.outputs.fERAY !== 0 && config.outputs.fERAY !== 80) {
      errors.push({
        field: 'outputs.fERAY',
        message: 'fERAY must be exactly 80 MHz when enabled',
        severity: 'error',
      });
    }

    // Warnings
    if (config.sysPLL.fDCO < 450) {
      errors.push({
        field: 'sysPLL.fDCO',
        message: 'Low fDCO may result in increased jitter',
        severity: 'warning',
      });
    }

    if (config.sysPLL.fDCO > 950) {
      errors.push({
        field: 'sysPLL.fDCO',
        message: 'High fDCO may result in increased power consumption',
        severity: 'warning',
      });
    }

    return errors;
  }

  /**
   * Validate TC3 configuration
   */
  static validateTC3(config: TC3Config): ValidationError[] {
    const errors: ValidationError[] = [];

    // Validate input frequencies
    if (config.fOSC0 < 4 || config.fOSC0 > 40) {
      errors.push({
        field: 'fOSC0',
        message: 'fOSC0 must be between 4 and 40 MHz',
        severity: 'error',
      });
    }

    // Validate System PLL
    if (config.sysPLL.fDCO < 400 || config.sysPLL.fDCO > 800) {
      errors.push({
        field: 'sysPLL.fDCO',
        message: 'System PLL fDCO must be between 400 and 800 MHz',
        severity: 'error',
      });
    }

    if (config.sysPLL.fPLL0 < 20 || config.sysPLL.fPLL0 > 300) {
      errors.push({
        field: 'sysPLL.fPLL0',
        message: 'fPLL0 must be between 20 and 300 MHz',
        severity: 'error',
      });
    }

    // Validate output clocks
    if (config.outputs.fSRI > 300) {
      errors.push({
        field: 'outputs.fSRI',
        message: 'fSRI exceeds maximum of 300 MHz',
        severity: 'error',
      });
    }

    if (config.outputs.fSPB > 100) {
      errors.push({
        field: 'outputs.fSPB',
        message: 'fSPB exceeds maximum of 100 MHz',
        severity: 'error',
      });
    }

    if (config.outputs.fERAY !== 0 && config.outputs.fERAY !== 80) {
      errors.push({
        field: 'outputs.fERAY',
        message: 'fERAY must be exactly 80 MHz when enabled',
        severity: 'error',
      });
    }

    return errors;
  }

  /**
   * Validate entire configuration
   */
  static validate(config: ClockConfiguration): ValidationError[] {
    const tc4Errors = this.validateTC4(config.tc4);
    const tc3Errors = this.validateTC3(config.tc3);
    
    return [...tc4Errors, ...tc3Errors];
  }
}