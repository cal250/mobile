import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import ConfirmDialog from '@/components/feedback/ConfirmDialog';

export type ConfirmRequest = {
  cancelLabel?: string;
  confirmLabel?: string;
  destructive?: boolean;
  message: string;
  onConfirm: () => void | Promise<void>;
  title: string;
};

interface ConfirmContextValue {
  confirm: (request: ConfirmRequest) => void;
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

export function ConfirmProvider({ children }: React.PropsWithChildren) {
  const [request, setRequest] = useState<ConfirmRequest | null>(null);

  const confirm = useCallback((next: ConfirmRequest) => {
    setRequest(next);
  }, []);

  const close = useCallback(() => setRequest(null), []);

  const value = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmDialog onClose={close} request={request} />
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): ConfirmContextValue {
  const context = useContext(ConfirmContext);
  if (!context) throw new Error('useConfirm must be used inside ConfirmProvider');
  return context;
}
