import React, { useCallback } from 'react';
import { useConfiguration, useConfigSelector } from '../../contexts/ConfigurationContext';
import { GCombo } from '../widgets/GCombo';
import { GLabel } from '../widgets/GLabel';

export const AdvancedSettingsView: React.FC = React.memo(() => {
  const { updateAdvancedField } = useConfiguration();

  const sysPLLMod = useConfigSelector(config => config.advanced.sysPLLModulation);
  const periPLLMod = useConfigSelector(config => config.advanced.periPLLModulation);
  const lowPowerDiv = useConfigSelector(config => config.advanced.lowPowerDivider);
  const extClk1Neg = useConfigSelector(config => config.advanced.extClk1Negation);

  return (
    <div className="advanced-settings-view" style={{ padding: '20px', maxWidth: '800px' }}>
      <div className="settings-section" style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>CGU Settings</h2>
        
        <div className="setting-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
          <GLabel
            text="SYSPLL Frequency Modulation"
            widgetName="glabel_syspll_modcfg"
            toolTip="Select the frequency modulation configuration for SYSPLL"
            visible={true}
            manifestObj={true}
          />
          <GCombo
            value={sysPLLMod}
            onChange={(val) => updateAdvancedField('sysPLLModulation', val)}
            options="Disable\r\n0.5%\r\n1.0%\r\n1.25%\r\n1.5%\r\n2.0%\r\n2.5%"
            description="SYSPLL Modulation"
            toolTip="Select frequency modulation percentage"
            widgetName="gcombo_syspll_modcfg"
            position={{ x: 0, y: 0, width: 200, height: 25 }}
            manifestObj={true}
          />
        </div>

        <div className="setting-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
          <GLabel
            text="PERPLL Frequency Modulation"
            widgetName="glabel_perpll_modcfg_tc4"
            toolTip="Select the frequency modulation configuration for PERPLL"
            visible={true}
            manifestObj={true}
          />
          <GCombo
            value={periPLLMod}
            onChange={(val) => updateAdvancedField('periPLLModulation', val)}
            options="Disable\r\n0.5%\r\n1.0%\r\n1.25%\r\n1.5%\r\n2.0%\r\n2.5%"
            description="PERPLL Modulation"
            toolTip="Select frequency modulation percentage"
            widgetName="gcombo_perpll_modcfg_tc4"
            position={{ x: 0, y: 0, width: 200, height: 25 }}
            manifestObj={true}
          />
        </div>
      </div>

      <div className="settings-section" style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>CCU Settings</h2>
        
        <div className="setting-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
          <GLabel
            text="Low Power Divider"
            widgetName="glabel_lpdiv"
            toolTip="Low Power divider reload value"
            visible={true}
            manifestObj={true}
          />
          <GCombo
            value={lowPowerDiv}
            onChange={(val) => updateAdvancedField('lowPowerDivider', val)}
            options="Not Use\r\nfsource0/120"
            description="Low Power Divider"
            toolTip="Enable low power mode divider"
            widgetName="gcombo_lpdiv"
            position={{ x: 0, y: 0, width: 200, height: 25 }}
            manifestObj={true}
          />
        </div>

        <div className="setting-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
          <GLabel
            text="EXTCLK1 Negation"
            widgetName="glabel_extclk1_nsel"
            toolTip="Specify output from EXTCLK1 is negated or not"
            visible={true}
            manifestObj={true}
          />
          <GCombo
            value={extClk1Neg}
            onChange={(val) => updateAdvancedField('extClk1Negation', val)}
            options="Inverted\r\nNot Inverted"
            description="EXTCLK1 Negation"
            toolTip="Invert EXTCLK1 output"
            widgetName="gcombo_extclk1_nsel"
            position={{ x: 0, y: 0, width: 200, height: 25 }}
            manifestObj={true}
          />
        </div>
      </div>
    </div>
  );
});

AdvancedSettingsView.displayName = 'AdvancedSettingsView';