import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import Toast, { ToastState } from '@/components/feedback/Toast';

interface ToastContextValue {
  showToast: (toast: Omit<ToastState, 'visible'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: React.PropsWithChildren) {
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'info', visible: false });

  const showToast = useCallback((nextToast: Omit<ToastState, 'visible'>) => {
    setToast({ duration: 3000, ...nextToast, visible: true });
  }, []);

  const hideToast = useCallback(() => {
    setToast((current) => ({ ...current, visible: false }));
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast toast={toast} onHide={hideToast} />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
