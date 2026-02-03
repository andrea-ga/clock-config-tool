import React, { Suspense, lazy } from 'react';
import { ErrorBoundary, FallbackProps } from 'react-error-boundary';

// Lazy load components to mimic OSGi "Lazy Activation"
const TC4ClockView = lazy(() => import('../views/TC4ClockView').then(m => ({ default: m.TC4ClockView })));
const TC3ClockView = lazy(() => import('../views/TC3ClockView').then(m => ({ default: m.TC3ClockView })));
const AdvancedSettingsView = lazy(() => import('../views/AdvancedSettingsView').then(m => ({ default: m.AdvancedSettingsView })));

const FallbackView: React.FC = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
    <div>Loading view...</div>
  </div>
);

const ErrorFallback: React.FC<FallbackProps> = ({ error, resetErrorBoundary }) => (
  <div style={{ padding: '20px', color: 'red' }}>
    <h3>View Failed to Load</h3>
    <pre>{error instanceof Error ? error.message : String(error)}</pre>
    <button onClick={resetErrorBoundary} style={{ marginTop: '10px' }}>
      Try Again
    </button>
  </div>
);

interface ViewFactoryProps {
  node: {
    getComponent: () => string;
    getConfig: () => any;
  };
}

export const ViewFactory: React.FC<ViewFactoryProps> = ({ node }) => {
  const componentId = node.getComponent();
  const config = node.getConfig();

  let Component: React.LazyExoticComponent<React.FC<any>> | null = null;

  switch (componentId) {
    case 'com.clock.views.TC4ClockView':
      Component = TC4ClockView;
      break;
    case 'com.clock.views.TC3ClockView':
      Component = TC3ClockView;
      break;
    case 'com.clock.views.AdvancedSettingsView':
      Component = AdvancedSettingsView;
      break;
    default:
      return <div>Unknown View: {componentId}</div>;
  }

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense fallback={<FallbackView />}>
        <Component config={config} />
      </Suspense>
    </ErrorBoundary>
  );
};