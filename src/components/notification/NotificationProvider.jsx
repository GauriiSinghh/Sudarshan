// components/Notification/NotificationProvider.jsx
import React, { createContext, useContext, useState } from "react";
import Notification from "./Notification";

// eslint-disable-next-line react-refresh/only-export-components
export const NotificationContext = createContext();

let idCounter = 0;

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = idCounter++;
    const newNotification = {
      id,
      position: "top-right",
      duration: 5000,
      showIcon: true,
      ...notification,
      isVisible: true,
    };

    setNotifications((prev) => [...prev, newNotification]);
    return id;
  };

  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Toast methods with shadcn-like API
  const toast = {
    // Basic methods
    success: (message, options = {}) =>
      addNotification({ type: "success", message, ...options }),

    error: (message, options = {}) =>
      addNotification({ type: "error", message, ...options }),

    warning: (message, options = {}) =>
      addNotification({ type: "warning", message, ...options }),

    info: (message, options = {}) =>
      addNotification({ type: "info", message, ...options }),

    // Custom
    custom: (options) => addNotification(options),

    // Remove toasts
    dismiss: (id) => removeNotification(id),
    clear: clearAll,
  };

  const value = {
    toast,
    notifications,
    clearAll,
    addNotification,
    removeNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}

      {/* Render all notifications */}
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          {...notification}
          onClose={removeNotification}
        />
      ))}
    </NotificationContext.Provider>
  );
};
