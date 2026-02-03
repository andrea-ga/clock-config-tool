import React, { useRef, useCallback } from 'react';
import { Layout, Model, TabNode, IJsonModel, Action } from 'flexlayout-react';
import 'flexlayout-react/style/light.css';
import { ViewFactory } from './ViewFactory';
import layoutConfig from './layout-config.json';
import { useSelection } from '../../contexts/SelectionContext';

export const Workbench: React.FC = () => {
  const layoutRef = useRef<Layout>(null);
  const { setActiveTab } = useSelection();
  
  const [model] = React.useState(() => Model.fromJson(layoutConfig as IJsonModel));

  const factory = useCallback((node: TabNode) => {
    const component = node.getComponent();
    
    // Create a mock node interface for ViewFactory
    const mockNode = {
      getComponent: () => component || '',
      getConfig: () => node.getConfig(),
    };

    return <ViewFactory node={mockNode} />;
  }, []);

  const onAction = useCallback((action: Action): Action | undefined => {
    // Handle tab selection changes
    if (action.type === 'FlexLayout_SelectTab') {
      const tabNode = model.getNodeById((action.data as any).tabNode);
      if (tabNode && tabNode instanceof TabNode) {
        const component = tabNode.getComponent();
        if (component?.includes('TC4')) {
          setActiveTab('tc4');
        } else if (component?.includes('TC3')) {
          setActiveTab('tc3');
        } else if (component?.includes('Advanced')) {
          setActiveTab('advanced');
        }
      }
    }
    return action;
  }, [model, setActiveTab]);

  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Layout
        ref={layoutRef}
        model={model}
        factory={factory}
        onAction={onAction}
      />
    </div>
  );
};