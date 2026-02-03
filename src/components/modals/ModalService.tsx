import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: 'confirm' | 'alert' | 'prompt';
  defaultValue?: string;
  onConfirm?: (value?: string) => void;
  onCancel?: () => void;
}

interface ModalService {
  confirm: (title: string, message: string) => Promise<boolean>;
  alert: (title: string, message: string) => Promise<void>;
  prompt: (title: string, message: string, defaultValue?: string) => Promise<string | null>;
}

const ModalContext = createContext<ModalService | null>(null);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modalState, setModalState] = useState<ModalState | null>(null);

  const confirm = useCallback((title: string, message: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setModalState({
        isOpen: true,
        title,
        message,
        type: 'confirm',
        onConfirm: () => {
          setModalState(null);
          resolve(true);
        },
        onCancel: () => {
          setModalState(null);
          resolve(false);
        },
      });
    });
  }, []);

  const alert = useCallback((title: string, message: string): Promise<void> => {
    return new Promise((resolve) => {
      setModalState({
        isOpen: true,
        title,
        message,
        type: 'alert',
        onConfirm: () => {
          setModalState(null);
          resolve();
        },
      });
    });
  }, []);

  const prompt = useCallback((title: string, message: string, defaultValue = ''): Promise<string | null> => {
    return new Promise((resolve) => {
      setModalState({
        isOpen: true,
        title,
        message,
        type: 'prompt',
        defaultValue,
        onConfirm: (value?: string) => {
          setModalState(null);
          resolve(value || null);
        },
        onCancel: () => {
          setModalState(null);
          resolve(null);
        },
      });
    });
  }, []);

  const service = useMemo(() => ({ confirm, alert, prompt }), [confirm, alert, prompt]);

  return (
    <ModalContext.Provider value={service}>
      {children}
      {modalState && <ModalDialog state={modalState} />}
    </ModalContext.Provider>
  );
};

interface ModalDialogProps {
  state: ModalState;
}

const ModalDialog: React.FC<ModalDialogProps> = ({ state }) => {
  const [inputValue, setInputValue] = useState(state.defaultValue || '');

  const handleConfirm = () => {
    if (state.type === 'prompt') {
      state.onConfirm?.(inputValue);
    } else {
      state.onConfirm?.();
    }
  };

  const handleCancel = () => {
    state.onCancel?.();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && state.type !== 'prompt') {
      handleConfirm();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="modal-title">{state.title}</h3>
        </div>
        <div className="modal-body">
          <p>{state.message}</p>
          {state.type === 'prompt' && (
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="modal-input"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleConfirm();
                }
              }}
            />
          )}
        </div>
        <div className="modal-footer">
          {state.type === 'confirm' || state.type === 'prompt' ? (
            <>
              <button onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleConfirm} className="btn-primary" autoFocus={state.type !== 'prompt'}>
                OK
              </button>
            </>
          ) : (
            <button onClick={handleConfirm} className="btn-primary" autoFocus>
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const useModal = (): ModalService => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
};

// Export types for use in other files
export type { ModalService, ModalState };