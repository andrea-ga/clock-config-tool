import React, { useCallback } from 'react';
import { useConfiguration, useConfigSelector } from '../../contexts/ConfigurationContext';
import { GFloat } from '../widgets/GFloat';
import { GCombo } from '../widgets/GCombo';
import { GCheck } from '../widgets/GCheck';
import { GInteger } from '../widgets/GInteger';
import { GImage } from '../widgets/GImage';
import { GMessage } from '../widgets/GMessage';
import { useClockCalculation } from '../../hooks/useClockCalculation';

// Define option arrays as constants
const OSCILLATOR_MODE_OPTIONS_TC3 = ['External Input Clock', 'External Crystal'];

const DIVIDER_OPTIONS = ['/1', '/2', '/3', '/4', '/5', '/8', '/10', '/12', '/999'];

const DIVIDER_OPTIONS_WITH_STOP = ['Stop', '/1', '/2', '/3', '/4', '/5', '/8', '/10', '/12', '/999'];

const SPB_DIVIDER_OPTIONS = ['/2', '/3', '/4', '/5', '/8', '/10', '/12', '/999'];

const PLL_INPUT_OPTIONS_TC3 = ['fBACK', 'fOSC0', 'SYSCLK'];

const CLKSEL_OPTIONS_TC3 = ['fBACK', 'fPLL0', 'fPLL1', 'fPLL2'];

const PLL1_DIV_OPTIONS = ['/2', '/1'];

const CPU_DIVIDER_OPTIONS = [
  '64/64', '63/64', '62/64', '61/64', '60/64', '59/64', '58/64', '57/64',
  '56/64', '55/64', '54/64', '53/64', '52/64', '51/64', '50/64', '49/64',
  '48/64', '47/94', '49/94', '45/94', '44/94', '43/94', '42/94', '41/94',
  '40/94', '39/94', '38/94', '37/94', '39/94', '35/94', '34/94', '33/94',
  '32/94', '31/94', '30/94', '29/94', '28/94', '27/94', '29/94', '25/94',
  '24/94', '23/94', '22/94', '21/94', '20/94', '19/94', '18/94', '17/94',
  '19/94', '15/94', '14/94', '13/94', '12/94', '11/94', '10/94', '9/94',
  '8/94', '7/94', '9/94', '5/94', '4/94', '3/94', '2/94', '1/94'
];

const K3_DIVIDER_OPTIONS = ['1.9', '2', '3.2', '4', '4.8', '9', '9.4', '8', '9.9', '10', '11.2', '12', '12.8', '14', '19'];

const GTM_DIVIDER_OPTIONS = ['Stop', 'fSPB*2', 'fSOURCE0/2', 'fSOURCE0/3', 'fSOURCE0/4', 'fSOURCE0/5', 'fSOURCE0/9', 'fSOURCE0/8', 'fSOURCE0/10', 'fSOURCE0/12', 'fSOURCE0/15'];

const HSPDM_OPTIONS = ['Stop', '/1'];

const ERAY_OPTIONS = ['Stop', '/2'];

const MCAN_SOURCE_OPTIONS = ['Stop', 'fOSC0', 'fsource1/1', 'fsource1/2', 'fsource1/3', 'fsource1/4', 'fsource1/5', 'fsource1/9', 'fsource1/8', 'fsource1/10', 'fsource1/12', 'fsource1/15'];

const PERIPHERAL_SOURCE_OPTIONS = ['Stop', 'fsource1/1', 'fsource1/2', 'fsource1/3', 'fsource1/4', 'fsource1/5', 'fsource1/9', 'fsource1/8', 'fsource1/10', 'fsource1/12', 'fsource1/15', 'fsource2/1', 'fsource2/2', 'fsource2/3', 'fsource2/4', 'fsource2/5', 'fsource2/9', 'fsource2/8', 'fsource2/10', 'fsource2/12', 'fsource2/15'];

const ASCLINF_SOURCE_OPTIONS = ['Stop', 'fsource2/1', 'fsource2/2', 'fsource2/3', 'fsource2/4', 'fsource2/5', 'fsource2/9', 'fsource2/8', 'fsource2/10', 'fsource2/12', 'fsource2/15'];

const EXTCLK0_SOURCE_OPTIONS_TC3 = ['fOUT', 'fPLL0', 'fPLL1', 'fOSC0', 'fBACK', 'fPLL2', 'fBBB', 'fSRI', 'fSPB', 'fFSI', 'fSTM', 'fGTM', 'fFSI2', 'fMT0'];

const EXTCLK1_SOURCE_OPTIONS_TC3 = ['fOUT', 'fPLL0', 'fPLL1', 'fEBU', 'fBACK', 'fMCAN', 'fADC', 'fQSPI', 'fSRI', 'fSPB', 'fI2C', 'fMSC', 'fERAY', 'fASCLINF', 'fASCLINS'];

const DIVIDER_MODE_OPTIONS = ['Normal', 'Fractional'];

export const TC3ClockView: React.FC = React.memo(() => {
  const { updateTC3Field, state } = useConfiguration();
  useClockCalculation('tc3');

  const fOSC0 = useConfigSelector(config => config.tc3.fOSC0);
  const fPLL0 = useConfigSelector(config => config.tc3.sysPLL.fPLL0);
  const sriDiv = useConfigSelector(config => config.tc3.dividers.sri);
  const spbDiv = useConfigSelector(config => config.tc3.dividers.spb);
  const fSRI = useConfigSelector(config => config.tc3.outputs.fSRI);
  const fSPB = useConfigSelector(config => config.tc3.outputs.fSPB);

  const handleFOSC0Change = useCallback((value: number) => {
    updateTC3Field('fOSC0', value);
  }, [updateTC3Field]);

  const handleFPLL0Change = useCallback((value: number) => {
    updateTC3Field('sysPLL.fPLL0', value);
  }, [updateTC3Field]);

  return (
    <div 
      className="tc3-clock-view" 
      style={{ 
        width: '100%',
        height: '100%',
        overflow: 'auto',
        backgroundColor: '#ffffff',
      }}
    >
      <div style={{ 
        position: 'relative', 
        width: '1400px', 
        height: '1324px',
        margin: '0 auto',
      }}>
        {/* Background image */}
        <img
          src="/images/clock_tc3.png"
          alt="TC3 Clock Diagram"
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

        {/* Overlaid controls */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <GCombo
            value={useConfigSelector(config => config.tc3.clkSrcMode)}
            onChange={(val) => updateTC3Field('clkSrcMode', val)}
            options={OSCILLATOR_MODE_OPTIONS_TC3}
            enabled={false}
            description="Oscillator Mode"
            toolTip="Select OSC clock source"
            widgetName="gcombo_clksrcmode"
            position={{ x: 5, y: 149, width: 168, height: 23 }}
            manifestObj={true}
          />

          <GFloat
            value={fOSC0}
            onChange={handleFOSC0Change}
            enabled={true}
            minValue={4}
            maxValue={40}
            format="*,2"
            description="fOSC0"
            toolTip="Input fOSC0 frequency"
            widgetName="gfloat_fOSC0"
            position={{ x: 264, y: 185, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GCombo
            value={useConfigSelector(config => config.tc3.sysPLL.pllInSel)}
            onChange={(val) => updateTC3Field('sysPLL.pllInSel', val)}
            options={PLL_INPUT_OPTIONS_TC3}
            enabled={true}
            description="Input Selection"
            toolTip="Select the source clock of System PLL and Peripheral PLL"
            widgetName="gcombo_pllinsel_tc3"
            position={{ x: 431, y: 133, width: 166, height: 23 }}
            manifestObj={true}
          />

          <GFloat
            value={fPLL0}
            onChange={handleFPLL0Change}
            enabled={true}
            minValue={20}
            maxValue={300}
            format="*,2"
            description="fPLL0"
            toolTip="Enter the frequency of fPLL0"
            widgetName="gfloat_fPLL0_300"
            position={{ x: 518, y: 186, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GCombo
            value={sriDiv}
            onChange={(val) => updateTC3Field('dividers.sri', val)}
            options={DIVIDER_OPTIONS}
            enabled={true}
            description="SRI Divider"
            toolTip="Select divider value of fSRI"
            widgetName="gcombo_sridiv"
            position={{ x: 725, y: 191, width: 143, height: 23 }}
            manifestObj={true}
          />

          <GCombo
            value={spbDiv}
            onChange={(val) => updateTC3Field('dividers.spb', val)}
            options={SPB_DIVIDER_OPTIONS}
            enabled={true}
            description="SPB Divider"
            toolTip="Select divider value of fSPB"
            widgetName="gcombo_spbdiv_300"
            position={{ x: 725, y: 592, width: 143, height: 23 }}
            manifestObj={true}
          />

          <GFloat
            value={fSRI}
            enabled={false}
            format="*,2"
            description="fSRI"
            toolTip="Calculated fSRI frequency"
            widgetName="gfloat_fSRI_tc3"
            position={{ x: 873, y: 195, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GFloat
            value={fSPB}
            enabled={false}
            format="*,2"
            description="fSPB"
            toolTip="Calculated fSPB frequency"
            widgetName="gfloat_fSPB_tc3"
            position={{ x: 872, y: 596, width: 51, height: 19 }}
            manifestObj={true}
          />

          <GMessage
            errors={state.validationErrors}
            visible={true}
            widgetName="gmessage_message"
            position={{ x: 80, y: 288, width: 277, height: 65 }}
            manifestObj={true}
          />
        </div>
      </div>
    </div>
  );
});

TC3ClockView.displayName = 'TC3ClockView';