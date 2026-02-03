import React, { useCallback } from 'react';
import { useConfiguration, useConfigSelector } from '../../contexts/ConfigurationContext';
import { GFloat } from '../widgets/GFloat';
import { GCombo } from '../widgets/GCombo';
import { GCheck } from '../widgets/GCheck';
import { GInteger } from '../widgets/GInteger';
import { GImage } from '../widgets/GImage';
import { GMessage } from '../widgets/GMessage';
import { GLabel } from '../widgets/GLabel';
import { useClockCalculation } from '../../hooks/useClockCalculation';

// Define option arrays as constants for reusability
const OSCILLATOR_MODE_OPTIONS = [
  'Crystal mode',
  'External clock mode with shaper',
  'Power down mode',
  'External clock mode without shaper'
];

const DIVIDER_OPTIONS = ['/1', '/2', '/3', '/4', '/5', '/6', '/8', '/10', '/12', '/999'];

const DIVIDER_OPTIONS_WITH_STOP = ['Stop', '/1', '/2', '/3', '/4', '/5', '/6', '/8', '/10', '/12', '/999'];

const PLL_INPUT_OPTIONS = ['BACK', 'OSC', 'SYSCLK', 'OSC_F'];

const CLKSEL0_OPTIONS = ['PLL', 'BACK', 'RAMP'];

const CLKSEL1_OPTIONS = ['PLL', 'BACK'];

const CLKSEL2_OPTIONS = ['STOP', 'SRC1', 'SPB', 'PADSYSCLK'];

const EXTCLK0_SOURCE_OPTIONS = [
  'fBACK', 'fRAMP', 'fOSC', 'fPLL0', 'fPLL1', 'fPLL2', 'fPLL3',
  'fFRAC', 'fSPB', 'fCPB', 'fTPB', 'fSRI', 'fFSI', 'fSTM',
  'fGTM', 'feGTM', 'fGETH', 'fMCANH', 'fRCB', 'fLETH', 'fPPU', 'fCANXLH'
];

const DIVIDER_MODE_OPTIONS = ['Normal', 'Fractional'];

const EXTCLK1_SOURCE_OPTIONS = [
  'fDIV1', 'fPLL0', 'fPLL1', 'fBACK', 'fMCAN', 'fADC',
  'fQSPI', 'fSRI', 'fSPB', 'fI2C', 'fMSC', 'fERAY',
  'fASCLINF', 'fASCLINS', 'fxSPI', 'fSDMMC', 'fPPU',
  'fCANXL', 'fLETH100', 'fxSPISL'
];

const RAMP_TYPE_OPTIONS = ['Idle', 'RampUp', 'RampDown'];

export const TC4ClockView: React.FC = React.memo(() => {
  const { updateTC4Field, state } = useConfiguration();
  useClockCalculation('tc4');

  // Use selectors for optimized re-renders
  const fOSC = useConfigSelector(config => config.tc4.fOSC);
  const fSYSCLK = useConfigSelector(config => config.tc4.fSYSCLK);
  const clkSrcMode = useConfigSelector(config => config.tc4.clkSrcMode);
  const fPLL0 = useConfigSelector(config => config.tc4.sysPLL.fPLL0);
  const fPLL1 = useConfigSelector(config => config.tc4.periPLL.fPLL1);
  const sriDiv = useConfigSelector(config => config.tc4.dividers.sri);
  const spbDiv = useConfigSelector(config => config.tc4.dividers.spb);
  const cpbDiv = useConfigSelector(config => config.tc4.dividers.cpb);
  const fSRI = useConfigSelector(config => config.tc4.outputs.fSRI);
  const fSPB = useConfigSelector(config => config.tc4.outputs.fSPB);
  const fCPB = useConfigSelector(config => config.tc4.outputs.fCPB);
  const extClk0Enabled = useConfigSelector(config => config.tc4.extClk0.enabled);
  const extClk0Step = useConfigSelector(config => config.tc4.extClk0.step);
  const extClk0Source = useConfigSelector(config => config.tc4.extClk0.source);
  const extClk0DivMode = useConfigSelector(config => config.tc4.extClk0.dividerMode);

  const handleFOSCChange = useCallback((value: number) => {
    updateTC4Field('fOSC', value);
  }, [updateTC4Field]);

  const handleClkSrcModeChange = useCallback((value: string) => {
    updateTC4Field('clkSrcMode', value);
  }, [updateTC4Field]);

  const handleFPLL0Change = useCallback((value: number) => {
    updateTC4Field('sysPLL.fPLL0', value);
  }, [updateTC4Field]);

  const handleSRIDivChange = useCallback((value: string) => {
    updateTC4Field('dividers.sri', value);
  }, [updateTC4Field]);

  const handleSPBDivChange = useCallback((value: string) => {
    updateTC4Field('dividers.spb', value);
  }, [updateTC4Field]);

  const handleExtClk0EnabledChange = useCallback((value: boolean) => {
    updateTC4Field('extClk0.enabled', value);
  }, [updateTC4Field]);

  const handleExtClk0StepChange = useCallback((value: number) => {
    updateTC4Field('extClk0.step', value);
  }, [updateTC4Field]);

  return (
    <div 
      className="tc4-clock-view" 
      style={{ 
        width: '100%',
        height: '100%',
        overflow: 'auto',
        backgroundColor: '#ffffff',
      }}
    >
      <div style={{ 
        position: 'relative', 
        width: '1731px', 
        height: '1472px',
        margin: '0 auto',
      }}>
        {/* Background image */}
        <img
          src="/images/clock.png"
          alt="TC4 Clock Diagram"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />

        {/* Overlaid controls - all positioned absolutely */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Input Clock Controls */}
          <GCombo
            value={clkSrcMode}
            onChange={handleClkSrcModeChange}
            options={OSCILLATOR_MODE_OPTIONS}
            enabled={false}
            description="Oscillator Mode"
            toolTip="Oscillator mode selection"
            widgetName="gcombo_clksrcmode_tc4"
            position={{ x: 10, y: 101, width: 130, height: 23 }}
            manifestObj={true}
          />

          <GFloat
            value={fOSC}
            onChange={handleFOSCChange}
            enabled={true}
            minValue={20}
            maxValue={50}
            format="*,2"
            description="fOSC"
            toolTip="Input fOSC frequency (available range depends on selected clock source)"
            widgetName="gfloat_fOSC_tc4"
            position={{ x: 251, y: 148, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GFloat
            value={fSYSCLK}
            onChange={(val) => updateTC4Field('fSYSCLK', val)}
            enabled={true}
            minValue={4}
            maxValue={40}
            format="*,2"
            description="SYSCLK"
            toolTip="Input SYSCLK frequency"
            widgetName="gfloat_SYSCLK_tc4"
            position={{ x: 251, y: 233, width: 51, height: 19 }}
            manifestObj={true}
          />

          {/* PLL Input Selection */}
          <GCombo
            value={useConfigSelector(config => config.tc4.sysPLL.pllInSel)}
            onChange={(val) => updateTC4Field('sysPLL.pllInSel', val)}
            options={PLL_INPUT_OPTIONS}
            enabled={true}
            description="Input Selection"
            toolTip="Input selection for System-PLL and Peripheral-PLL"
            widgetName="gcombo_pllinsel_tc4"
            position={{ x: 480, y: 349, width: 86, height: 23 }}
            manifestObj={true}
          />

          {/* System PLL Controls */}
          <GFloat
            value={fPLL0}
            onChange={handleFPLL0Change}
            enabled={true}
            minValue={25}
            maxValue={500}
            format="*,2"
            description="fPLL0"
            toolTip="Enter the frequency of fPLL0"
            widgetName="gfloat_fPLL0_tc4"
            position={{ x: 758, y: 215, width: 51, height: 19 }}
            manifestObj={true}
          />

          {/* Clock Selection Controls */}
          <GCombo
            value={useConfigSelector(config => config.tc4.clkSel0)}
            onChange={(val) => updateTC4Field('clkSel0', val)}
            options={CLKSEL0_OPTIONS}
            enabled={true}
            description="MCCU Source Selection"
            toolTip="Selection for system clock source"
            widgetName="gcombo_clksel_0_tc4"
            position={{ x: 932, y: 258, width: 119, height: 23 }}
            manifestObj={true}
          />

          <GCombo
            value={useConfigSelector(config => config.tc4.clkSel1)}
            onChange={(val) => updateTC4Field('clkSel1', val)}
            options={CLKSEL1_OPTIONS}
            enabled={true}
            description="PCCU Source Selection 1"
            toolTip="Selection for peripheral clock sources"
            widgetName="gcombo_clksel_1_tc4"
            position={{ x: 915, y: 769, width: 100, height: 23 }}
            manifestObj={true}
          />

          <GCombo
            value={useConfigSelector(config => config.tc4.clkSel2)}
            onChange={(val) => updateTC4Field('clkSel2', val)}
            options={CLKSEL2_OPTIONS}
            enabled={true}
            description="Clock selection for fsource1"
            toolTip="Clock source for fsource1 for measurement purposes"
            widgetName="gcombo_clksel_2_tc4"
            position={{ x: 1048, y: 769, width: 86, height: 23 }}
            manifestObj={true}
          />

          {/* Divider Controls */}
          <GCombo
            value={sriDiv}
            onChange={handleSRIDivChange}
            options={DIVIDER_OPTIONS}
            enabled={true}
            description="SRI Divider"
            toolTip="Select divider value of fSRI"
            widgetName="gcombo_sridiv_tc4"
            position={{ x: 1342, y: 85, width: 143, height: 20 }}
            manifestObj={true}
          />

          <GCombo
            value={spbDiv}
            onChange={handleSPBDivChange}
            options={DIVIDER_OPTIONS}
            enabled={true}
            description="SPB Divider"
            toolTip="Select divider value of fSPB"
            widgetName="gcombo_spbdiv_tc4"
            position={{ x: 1342, y: 123, width: 143, height: 20 }}
            manifestObj={true}
          />

          <GCombo
            value={cpbDiv}
            onChange={(val) => updateTC4Field('dividers.cpb', val)}
            options={DIVIDER_OPTIONS}
            enabled={true}
            description="CPB Divider"
            toolTip="Select divider value of fCPB"
            widgetName="gcombo_cpbdiv_tc4"
            position={{ x: 1342, y: 162, width: 143, height: 20 }}
            manifestObj={true}
          />

          <GCombo
            value={useConfigSelector(config => config.tc4.dividers.ppu)}
            onChange={(val) => updateTC4Field('dividers.ppu', val)}
            options={DIVIDER_OPTIONS_WITH_STOP}
            enabled={true}
            description="PPU Divider"
            toolTip="Select divider value of fPPU"
            widgetName="gcombo_ppudiv_tc4"
            position={{ x: 1342, y: 689, width: 143, height: 20 }}
            manifestObj={true}
          />

          {/* Output Clock Displays */}
          <GFloat
            value={fSRI}
            enabled={false}
            format="*,2"
            description="fSRI"
            toolTip="Calculated fSRI frequency"
            widgetName="gfloat_fSRI_tc4"
            position={{ x: 1535, y: 86, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GFloat
            value={fSPB}
            enabled={false}
            format="*,2"
            description="fSPB"
            toolTip="Calculated fSPB frequency"
            widgetName="gfloat_fSPB_tc4"
            position={{ x: 1535, y: 124, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GFloat
            value={fCPB}
            enabled={false}
            format="*,2"
            description="fCPB"
            toolTip="Calculated fCPB frequency"
            widgetName="gfloat_fCPB_tc4"
            position={{ x: 1535, y: 161, width: 51, height: 19 }}
            manifestObj={true}
          />

          {/* External Clock Controls */}
          <GCheck
            checked={extClk0Enabled}
            onChange={handleExtClk0EnabledChange}
            description="EXTCLK0"
            toolTip="If checked, EXTCLK0 is enabled"
            widgetName="gcheck_extclk_en0_tc4"
            position={{ x: 991, y: 1288, width: 15, height: 15 }}
            manifestObj={true}
          />

          <GCombo
            value={extClk0Source}
            onChange={(val) => updateTC4Field('extClk0.source', val)}
            options={EXTCLK0_SOURCE_OPTIONS}
            enabled={true}
            description="EXTCLK0 Source"
            toolTip="Select clock source of EXTCLK0"
            widgetName="gcombo_extclk_sel0_tc4"
            position={{ x: 1006, y: 1283, width: 73, height: 23 }}
            manifestObj={true}
          />

          <GCombo
            value={extClk0DivMode}
            onChange={(val) => updateTC4Field('extClk0.dividerMode', val)}
            options={DIVIDER_MODE_OPTIONS}
            enabled={true}
            description="EXTCLK0 Divider Mode"
            toolTip="Select fractional divider mode"
            widgetName="gcombo_extclk_dm_tc4"
            position={{ x: 1079, y: 1283, width: 100, height: 23 }}
            manifestObj={true}
          />

          <GInteger
            value={extClk0Step}
            onChange={handleExtClk0StepChange}
            minValue={0}
            maxValue={1023}
            description="EXTCLK0 STEP"
            toolTip="Normal mode: EXTCLK0 = fSPB / (1024 - STEP) / 2 where STEP = (0..1023)
Fractional mode: EXTCLK0 = fSPB * (STEP / 1024) / 2 where STEP = (0..1023)"
            widgetName="ginteger_extclk_step_tc4"
            position={{ x: 1210, y: 1283, width: 74, height: 21 }}
            manifestObj={true}
            format="DEC"
          />

          {/* EXTCLK1 Controls */}
          <GCheck
            checked={useConfigSelector(config => config.tc4.extClk1.enabled)}
            onChange={(val) => updateTC4Field('extClk1.enabled', val)}
            description="EXTCLK1"
            toolTip="If checked, EXTCLK1 is enabled"
            widgetName="gcheck_extclk_en1_tc4"
            position={{ x: 991, y: 1327, width: 15, height: 16 }}
            manifestObj={true}
          />

          <GCombo
            value={useConfigSelector(config => config.tc4.extClk1.source)}
            onChange={(val) => updateTC4Field('extClk1.source', val)}
            options={EXTCLK1_SOURCE_OPTIONS}
            enabled={true}
            description="EXTCLK1 Source"
            toolTip="Select clock source of EXTCLK1"
            widgetName="gcombo_extclk_sel1_tc4"
            position={{ x: 1007, y: 1322, width: 73, height: 23 }}
            manifestObj={true}
          />

          <GInteger
            value={useConfigSelector(config => config.tc4.extClk1.div1)}
            onChange={(val) => updateTC4Field('extClk1.div1', val)}
            minValue={0}
            maxValue={255}
            description="EXTCLK1 DIV1"
            toolTip="EXTCLK1 = fOUT / (DIV1 + 1) where DIV1 = (0..255)"
            widgetName="ginteger_extclk_div1_tc4"
            position={{ x: 1081, y: 1322, width: 74, height: 21 }}
            manifestObj={true}
            format="DEC"
          />

          {/* Ramp Configuration */}
          <GCombo
            value={useConfigSelector(config => config.tc4.ramp.type)}
            onChange={(val) => updateTC4Field('ramp.type', val)}
            options={RAMP_TYPE_OPTIONS}
            enabled={true}
            description="Ramp Type"
            toolTip="Idle: Do nothing, actual frequency is kept constant
RampUp: Ramp-up until the upper frequency limit has been reached
RampDown: Ramp-down until the base frequency has been reached"
            widgetName="gcombo_ramptype_tc4"
            position={{ x: 156, y: 875, width: 80, height: 21 }}
            manifestObj={true}
          />

          <GFloat
            value={useConfigSelector(config => config.tc4.ramp.target)}
            onChange={(val) => updateTC4Field('ramp.target', val)}
            enabled={true}
            minValue={130}
            maxValue={Number.POSITIVE_INFINITY}
            format="*,2"
            description="Ramp Osc Upper Frequency Limit"
            toolTip="When Ramp Type is RampUp: it sets the upper frequency limit. RampDown: the target is always 100 MHz."
            widgetName="gfloat_ramptarget_tc4"
            position={{ x: 242, y: 875, width: 61, height: 19 }}
            manifestObj={true}
          />

          {/* Validation Messages */}
          <GMessage
            errors={state.validationErrors}
            visible={true}
            widgetName="gmessage_message_tc4"
            position={{ x: 131, y: 268, width: 194, height: 207 }}
            manifestObj={true}
          />
        </div>
      </div>
    </div>
  );
});

TC4ClockView.displayName = 'TC4ClockView';