import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addNotification = useCallback(({ message, type = 'info', duration = 4000, title }) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
    const newNotice = { id, message, type, title };

    setNotifications((prev) => [...prev, newNotice]);

    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  }, [removeNotification]);

  const notifySuccess = useCallback((message, title = 'Success') => {
    addNotification({ message, type: 'success', title });
  }, [addNotification]);

  const notifyError = useCallback((message, title = 'Error') => {
    addNotification({ message, type: 'error', title, duration: 6000 });
  }, [addNotification]);

  const notifyWarning = useCallback((message, title = 'Attention') => {
    addNotification({ message, type: 'warning', title });
  }, [addNotification]);

  const notifyInfo = useCallback((message, title = 'Information') => {
    addNotification({ message, type: 'info', title });
  }, [addNotification]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        notifySuccess,
        notifyError,
        notifyWarning,
        notifyInfo,
      }}
    >
      {children}
      {/* Toast Render Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-3 max-w-md w-full pointer-events-none px-4 sm:px-0">
        {notifications.map((item) => {
          let bgClass = 'bg-slate-900 text-white border-slate-700';
          let icon = <Info className="w-5 h-5 text-teal-400 shrink-0" />;

          if (item.type === 'success') {
            bgClass = 'bg-emerald-950 text-white border-emerald-700 shadow-emerald-900/30';
            icon = <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
          } else if (item.type === 'error') {
            bgClass = 'bg-rose-950 text-white border-rose-700 shadow-rose-900/30';
            icon = <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
          } else if (item.type === 'warning') {
            bgClass = 'bg-amber-950 text-white border-amber-700 shadow-amber-900/30';
            icon = <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
          }

          return (
            <div
              key={item.id}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all duration-300 animate-in slide-in-from-bottom-5 ${bgClass}`}
            >
              <div className="mt-0.5">{icon}</div>
              <div className="flex-1 pr-2">
                {item.title && <div className="font-semibold text-sm leading-tight mb-1">{item.title}</div>}
                <div className="text-sm opacity-90 leading-snug">{item.message}</div>
              </div>
              <button
                onClick={() => removeNotification(item.id)}
                className="opacity-70 hover:opacity-100 transition-opacity p-1 rounded-md"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
