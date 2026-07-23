import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, MessageSquare, X } from 'lucide-react';

export type ToastType = 'success' | 'info' | 'warning' | 'error' | 'whatsapp';

export interface ToastItem {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastContextProps {
  showToast: (message: string, type?: ToastType, title?: string, duration?: number) => void;
  toast: {
    success: (message: string, title?: string, duration?: number) => void;
    info: (message: string, title?: string, duration?: number) => void;
    warning: (message: string, title?: string, duration?: number) => void;
    error: (message: string, title?: string, duration?: number) => void;
    whatsapp: (message: string, title?: string, duration?: number) => void;
  };
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', title?: string, duration: number = 4000) => {
      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      const newToast: ToastItem = { id, type, title, message, duration };

      setToasts((prev) => [...prev.slice(-4), newToast]); // Keep max 5 active toasts

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const toastHelpers = {
    success: (message: string, title?: string, duration?: number) =>
      showToast(message, 'success', title, duration),
    info: (message: string, title?: string, duration?: number) =>
      showToast(message, 'info', title, duration),
    warning: (message: string, title?: string, duration?: number) =>
      showToast(message, 'warning', title, duration),
    error: (message: string, title?: string, duration?: number) =>
      showToast(message, 'error', title, duration),
    whatsapp: (message: string, title?: string, duration?: number) =>
      showToast(message, 'whatsapp', title, duration),
  };

  return (
    <ToastContext.Provider value={{ showToast, toast: toastHelpers, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextProps => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

/* Toast Container Component */
const ToastContainer: React.FC<{ toasts: ToastItem[]; onRemove: (id: string) => void }> = ({
  toasts,
  onRemove,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[100] flex flex-col gap-3 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((toastItem) => (
        <ToastCard key={toastItem.id} toastItem={toastItem} onRemove={onRemove} />
      ))}
    </div>
  );
};

/* Single Toast Card */
const ToastCard: React.FC<{ toastItem: ToastItem; onRemove: (id: string) => void }> = ({
  toastItem,
  onRemove,
}) => {
  const { id, type, title, message, duration = 4000 } = toastItem;

  const renderIcon = () => {
    switch (type) {
      case 'success':
        return (
          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        );
      case 'whatsapp':
        return (
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <MessageSquare className="w-4 h-4 fill-white" />
          </div>
        );
      case 'warning':
        return (
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
        );
      case 'error':
        return (
          <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" />
          </div>
        );
      case 'info':
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-[#0B2E59]/10 text-[#0B2E59] flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" />
          </div>
        );
    }
  };

  const getDefaultTitle = () => {
    if (title) return title;
    switch (type) {
      case 'success':
        return 'Berhasil';
      case 'whatsapp':
        return 'Konsultasi WhatsApp';
      case 'warning':
        return 'Peringatan';
      case 'error':
        return 'Terjadi Kesalahan';
      case 'info':
      default:
        return 'Informasi';
    }
  };

  const getBorderClass = () => {
    switch (type) {
      case 'whatsapp':
      case 'success':
        return 'border-emerald-200/80 shadow-emerald-900/5';
      case 'warning':
        return 'border-amber-200/80 shadow-amber-900/5';
      case 'error':
        return 'border-rose-200/80 shadow-rose-900/5';
      case 'info':
      default:
        return 'border-slate-200/90 shadow-slate-900/5';
    }
  };

  const getProgressBg = () => {
    switch (type) {
      case 'whatsapp':
      case 'success':
        return 'bg-emerald-500';
      case 'warning':
        return 'bg-amber-500';
      case 'error':
        return 'bg-rose-500';
      case 'info':
      default:
        return 'bg-[#0B2E59]';
    }
  };

  return (
    <div
      className={`pointer-events-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border ${getBorderClass()} text-slate-800 flex items-start gap-3 relative overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-top-4`}
    >
      {renderIcon()}

      <div className="flex-1 pr-4">
        <h4 className="font-serif font-bold text-xs text-[#0B2E59] leading-tight mb-0.5">
          {getDefaultTitle()}
        </h4>
        <p className="text-xs text-slate-600 leading-snug">{message}</p>
      </div>

      <button
        onClick={() => onRemove(id)}
        className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors"
        aria-label="Tutup notifikasi"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress Bar Animation */}
      {duration > 0 && (
        <div
          className={`absolute bottom-0 left-0 h-0.5 ${getProgressBg()}`}
          style={{
            animation: `toastProgress ${duration}ms linear forwards`,
          }}
        />
      )}

      <style>{`
        @keyframes toastProgress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};
