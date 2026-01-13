// components/Notification/Notification.jsx
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

const Notification = ({
  id,
  message,
  type = "info",
  duration = 5000,
  onClose,
  position = "top-right",
  title,
  action,
  showIcon = true,
  isVisible: externalVisible = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (externalVisible) {
      setTimeout(() => setIsVisible(true), 100);
    }
  }, [externalVisible]);

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(handleClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration]);

  const handleClose = () => {
    if (isLeaving) return;

    setIsLeaving(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.(id);
    }, 300);
  };

  const handleAction = () => {
    action?.onClick();
    handleClose();
  };

  const getIcon = () => {
    const iconClass = "h-4 w-4";

    switch (type) {
      case "success":
        return <CheckCircle2 className={`${iconClass} text-green-500`} />;
      case "error":
        return <XCircle className={`${iconClass} text-red-500`} />;
      case "warning":
        return <AlertTriangle className={`${iconClass} text-yellow-500`} />;
      case "info":
        return <Info className={`${iconClass} text-blue-500`} />;
      default:
        return <Info className={`${iconClass} text-gray-500`} />;
    }
  };

  const getContainerClasses = () => {
    const baseClasses = `fixed z-50 max-w-sm w-full bg-background border rounded-lg shadow-lg transform transition-all duration-300 ease-in-out backdrop-blur-sm ${
      isLeaving ? "opacity-0 scale-95 translate-y-0" : "opacity-100 scale-100"
    } ${!isVisible && "hidden"}`;

    const positionClasses = {
      "top-right": "top-4 right-4",
      "top-left": "top-4 left-4",
      "bottom-right": "bottom-4 right-4",
      "bottom-left": "bottom-4 left-4",
      "top-center": "top-4 left-1/2 -translate-x-1/2",
      "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
    };

    const typeClasses = {
      success: "border-green-500/30 bg-green-500/5",
      error: "border-red-500/30 bg-red-500/5",
      warning: "border-yellow-500/30 bg-yellow-500/5",
      info: "border-blue-500/30 bg-blue-500/5",
      default: "border-border bg-background",
    };

    return `${baseClasses} ${positionClasses[position]} ${typeClasses[type]}`;
  };

  const getProgressBarColor = () => {
    switch (type) {
      case "success":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      case "warning":
        return "bg-yellow-500";
      case "info":
        return "bg-blue-500";
      default:
        return "bg-primary";
    }
  };

  if (!isVisible) return null;

  return createPortal(
    <div className={getContainerClasses()}>
      {/* Progress Bar */}
      {duration > 0 && (
        <div
          className={`h-0.5 w-full ${getProgressBarColor()} origin-left animate-progress`}
          style={{
            animationDuration: `${duration}ms`,
            animationPlayState: isLeaving ? "paused" : "running",
          }}
        />
      )}

      {/* Content */}
      <div className="flex items-center justify-center p-4">
        {showIcon && (
          <div className="flex-shrink-0 mt-0.5 mr-3">{getIcon()}</div>
        )}

        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="text-sm font-semibold text-foreground mb-1">
              {title}
            </h3>
          )}
          <p
            className={`text-sm text-muted-foreground ${title ? "" : "mt-0.5"}`}
          >
            {message}
          </p>

          {action && (
            <div className="mt-3">
              <button
                type="button"
                onClick={handleAction}
                className="text-xs font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background rounded"
              >
                {action.label}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="flex-shrink-0 ml-4 inline-flex text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background rounded-sm p-1"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>,
    document.body
  );
};

export default Notification;
