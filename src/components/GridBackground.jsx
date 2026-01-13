import React from "react";
import "../styles/GridWrapper.css";

const GridBackground = ({
  children,
  variant = "default", // 'default', 'animated', 'minimal'
  gridSize = 100,
  gridColor = "rgba(255, 255, 255, 0.07)",
  backgroundColor = "#000000",
  className = "",
}) => {
  const baseStyle = {
    minHeight: "100vh",
    backgroundColor,
    backgroundImage: `
      linear-gradient(to right, ${gridColor} 1px, transparent 1px),
      linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
    `,
    backgroundSize: `${gridSize}px ${gridSize}px`,
  };

  return (
    <div
      className={`cyber-grid-wrapper cyber-grid-${variant} ${className}`}
      style={baseStyle}
    >
      <div className="cyber-grid-content">{children}</div>
    </div>
  );
};

export default GridBackground;
