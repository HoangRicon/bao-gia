'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastData {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

interface ToastOptions {
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

interface ToastApi {
  toast: (options: ToastOptions) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
}

const defaultApi: ToastApi = {
  toast: () => {},
  success: () => {},
  error: () => {},
  warning: () => {},
  info: () => {},
};

const ToastContext = React.createContext<ToastApi>(defaultApi);

export function useToast(): ToastApi {
  return React.useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastData[]>([]);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = React.useCallback((options: ToastOptions) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const item: ToastData = { id, ...options, duration: options.duration ?? 4000 };
    setToasts((prev) => [...prev, item]);
    setTimeout(() => removeToast(id), item.duration);
  }, [removeToast]);

  const api: ToastApi = React.useMemo(() => ({
    toast: addToast,
    success: (title, description) => addToast({ type: 'success', title, description }),
    error: (title, description) => addToast({ type: 'error', title, description }),
    warning: (title, description) => addToast({ type: 'warning', title, description }),
    info: (title, description) => addToast({ type: 'info', title, description }),
  }), [addToast]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      {typeof document !== 'undefined' && createPortal(
        <ToastContainer toasts={toasts} onDismiss={removeToast} />,
        document.body
      )}
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, onDismiss }: { toasts: ToastData[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((item) => (
        <ToastItem key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function ToastItem({ item, onDismiss }: { item: ToastData; onDismiss: (id: string) => void }) {
  const config: Record<ToastType, { icon: React.ReactNode; bg: string; titleColor: string }> = {
    success: { icon: <CheckCircle className="h-5 w-5 text-success" />, bg: 'bg-surface border-success/20', titleColor: 'text-success' },
    error: { icon: <XCircle className="h-5 w-5 text-danger" />, bg: 'bg-surface border-danger/20', titleColor: 'text-danger' },
    warning: { icon: <AlertTriangle className="h-5 w-5 text-warning" />, bg: 'bg-surface border-warning/20', titleColor: 'text-warning' },
    info: { icon: <Info className="h-5 w-5 text-primary" />, bg: 'bg-surface border-primary/20', titleColor: 'text-primary' },
  };
  const c = config[item.type];
  return (
    <div className={cn('pointer-events-auto flex items-start gap-3 p-4 rounded-[var(--radius-lg)] border shadow-lg min-w-[320px] max-w-[400px] animate-scale-in', c.bg)}>
      {c.icon}
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold', c.titleColor)}>{item.title}</p>
        {item.description && <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>}
      </div>
      <button onClick={() => onDismiss(item.id)} className="h-6 w-6 flex items-center justify-center rounded hover:bg-black/5 transition-colors shrink-0">
        <X className="h-3.5 w-3.5 text-muted-foreground" />
      </button>
    </div>
  );
}
