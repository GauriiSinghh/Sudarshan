// components/Arrows/SimpleCurvyArrow.jsx
import React from "react";

export const CurvyArrowRight = ({ className = "" }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <svg
      width="60"
      height="20"
      viewBox="0 0 60 20"
      fill="none"
      className="text-white"
    >
      <path
        d="M0 10 C20 5, 25 15, 45 10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M50 10 L55 7 L60 10 L55 13 Z" fill="currentColor" />
    </svg>
  </div>
);

export const CurvyArrowDown = ({ className = "" }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <svg
      width="20"
      height="60"
      viewBox="0 0 20 60"
      fill="none"
      className="text-white"
    >
      <path
        d="M10 0 C5 20, 15 25, 10 45"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M10 50 L7 55 L10 60 L13 55 Z" fill="currentColor" />
    </svg>
  </div>
);

export const CurvyArrowLeft = ({ className = "" }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <svg
      width="60"
      height="20"
      viewBox="0 0 60 20"
      fill="none"
      className="text-white"
    >
      <path
        d="M60 10 C40 5, 35 15, 15 10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M10 10 L5 7 L0 10 L5 13 Z" fill="currentColor" />
    </svg>
  </div>
);

export const CurvyArrowUp = ({ className = "" }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <svg
      width="20"
      height="60"
      viewBox="0 0 20 60"
      fill="none"
      className="text-white"
    >
      <path
        d="M10 60 C5 40, 15 35, 10 15"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M10 10 L7 5 L10 0 L13 5 Z" fill="currentColor" />
    </svg>
  </div>
);
