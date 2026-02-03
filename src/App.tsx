import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigurationProvider, useConfiguration } from './contexts/ConfigurationContext';
import { SelectionProvider } from './contexts/SelectionContext';
import { ModalProvider, useModal } from './contexts/ModalContext';
import { Workbench } from './components/workbench/Workbench';
import { ClockConfigService } from './services/ClockConfigService';
import { ValidationService } from './services/ValidationService';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const AppToolbar: React.FC = () => {
  const { state, loadConfiguration, resetDirty } = useConfiguration();
  const modal = useModal();

  const handleSave = async () => {
    const errors = ValidationService.validate(state.config);
    const hasErrors = errors.some(e => e.severity === 'error');
    
    if (hasErrors) {
      await modal.alert('Validation Error', 'Please fix all errors before saving.');
      return;
    }

    try {
      ClockConfigService.saveConfiguration(state.config);
      resetDirty();
      await modal.alert('Success', 'Configuration saved successfully.');
    } catch (error) {
      await modal.alert('Error', 'Failed to save configuration.');
    }
  };

  const handleExport = () => {
    ClockConfigService.exportConfiguration(state.config);
  };

  const handleExportHeader = async () => {
    const deviceFamily = await modal.prompt(
      'Export C Header',
      'Select device family (tc4 or tc3):',
      'tc4'
    );
    
    if (deviceFamily === 'tc4' || deviceFamily === 'tc3') {
      ClockConfigService.exportCHeader(state.config, deviceFamily);
    } else if (deviceFamily) {
      await modal.alert('Error', 'Invalid device family. Please enter "tc4" or "tc3".');
    }
  };

  const handleImport = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      try {
        const config = await ClockConfigService.importConfiguration(file);
        loadConfiguration(config);
        await modal.alert('Success', 'Configuration imported successfully.');
      } catch (error) {
        await modal.alert('Error', 'Failed to import configuration.');
      }
    };
    
    input.click();
  };

  const handleNew = async () => {
    if (state.isDirty) {
      const confirmed = await modal.confirm(
        'New Configuration',
        'Are you sure? Unsaved changes will be lost.'
      );
      
      if (!confirmed) return;
    }
    
    window.location.reload();
  };

  return (
    <div className="app-toolbar">
      <button onClick={handleNew} className="toolbar-btn">
        New
      </button>
      <button onClick={handleSave} className="toolbar-btn" disabled={!state.isDirty}>
        Save
      </button>
      <button onClick={handleImport} className="toolbar-btn">
        Import
      </button>
      <button onClick={handleExport} className="toolbar-btn">
        Export JSON
      </button>
      <button onClick={handleExportHeader} className="toolbar-btn">
        Export C Header
      </button>
      {state.isDirty && <span className="dirty-indicator">●</span>}
      {state.validationErrors.length > 0 && (
        <span className="error-indicator">
          {state.validationErrors.filter(e => e.severity === 'error').length} errors
        </span>
      )}
    </div>
  );
};

const AppContent: React.FC = () => {
  const { loadConfiguration } = useConfiguration();

  useEffect(() => {
    // Load saved configuration on startup
    const saved = ClockConfigService.loadConfiguration();
    if (saved) {
      loadConfiguration(saved);
    }
  }, [loadConfiguration]);

  return (
    <div className="app-container">
      <AppToolbar />
      <div className="app-workbench">
        <Workbench />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigurationProvider>
        <SelectionProvider>
          <ModalProvider>
            <AppContent />
          </ModalProvider>
        </SelectionProvider>
      </ConfigurationProvider>
    </QueryClientProvider>
  );
};

export default App;