import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: 'confirm' | 'alert' | 'prompt';
  onConfirm?: () => void;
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
      let inputValue = defaultValue;
      setModalState({
        isOpen: true,
        title,
        message,
        type: 'prompt',
        onConfirm: () => {
          setModalState(null);
          resolve(inputValue);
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

const ModalDialog: React.FC<{ state: ModalState }> = ({ state }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="modal-overlay" onClick={state.onCancel}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{state.title}</h3>
        </div>
        <div className="modal-body">
          <p>{state.message}</p>
          {state.type === 'prompt' && (
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="modal-input"
            />
          )}
        </div>
        <div className="modal-footer">
          {state.type === 'confirm' || state.type === 'prompt' ? (
            <>
              <button onClick={state.onCancel} className="btn-secondary">
                Cancel
              </button>
              <button onClick={state.onConfirm} className="btn-primary">
                OK
              </button>
            </>
          ) : (
            <button onClick={state.onConfirm} className="btn-primary">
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