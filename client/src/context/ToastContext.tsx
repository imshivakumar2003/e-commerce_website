import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CheckCircle2 } from 'lucide-react';

type ToastContextValue = {
  message: string;
  showToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');

  function showToast(nextMessage: string) {
    setMessage(nextMessage);
    window.setTimeout(() => setMessage(''), 2200);
  }

  const value = useMemo(() => ({ message, showToast }), [message]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={`fixed right-4 top-24 z-[60] flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-900 shadow-soft transition duration-300 ${
          message ? 'translate-y-0 opacity-100' : '-translate-y-3 pointer-events-none opacity-0'
        }`}
      >
        <CheckCircle2 className="text-blue-600" size={20} />
        {message}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
