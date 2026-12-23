import { createContext, useContext, useState, useEffect } from 'react';
import { initialNotifications } from '../data/mockData';
import {
  DEMO_STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  removeFromStorage,
} from '../utils/storage';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() => {
    const saved = loadFromStorage(DEMO_STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
    return Array.isArray(saved) ? saved : initialNotifications;
  });

  useEffect(() => {
    saveToStorage(DEMO_STORAGE_KEYS.NOTIFICATIONS, notifications);
  }, [notifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const addNotification = (notification) => {
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        read: false,
        ...notification,
      },
      ...prev,
    ]);
  };

  const resetNotifications = () => {
    removeFromStorage(DEMO_STORAGE_KEYS.NOTIFICATIONS);
    setNotifications(initialNotifications);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification,
        resetNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return ctx;
}
