// hooks/useToast.js
import { useContext } from "react";
import { NotificationContext } from "../components/notification/NotificationProvider";

// Fallback functions for when context is not available
const fallbackToast = {
  success: (message, options) => console.log("✅", message, options),
  error: (message, options) => console.log("❌", message, options),
  warning: (message, options) => console.log("⚠️", message, options),
  info: (message, options) => console.log("ℹ️", message, options),
  custom: (options) => console.log("💬", options),
  dismiss: (id) => console.log("Dismiss:", id),
  clear: () => console.log("Clear all toasts"),
};

export const useToast = () => {
  try {
    const context = useContext(NotificationContext);

    if (!context) {
      console.warn(
        "NotificationContext not found. Using fallback toast functions."
      );
      return fallbackToast;
    }

    return context.toast;
  } catch (error) {
    console.warn("Error accessing NotificationContext:", error);
    return fallbackToast;
  }
};
