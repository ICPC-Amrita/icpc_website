import React from "react";

interface MandalaCornerProps {
  className?: string;
  variant?: "outline" | "medallion";
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export function MandalaCorner({
  className = "",
  variant = "outline",
  position = "top-left",
}: MandalaCornerProps) {
  const rotationMap: Record<NonNullable<MandalaCornerProps["position"]>, string> = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  };

  if (variant === "medallion") {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${rotationMap[position]} ${className}`}
      >
        <path d="M0 0 H210 A210 210 0 0 1 0 210 Z" fill="#762333" />
        <path
          d="M0 0 H196 A196 196 0 0 1 0 196"
          stroke="#D6A75C"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M0 0 H186 A186 186 0 0 1 0 186"
          stroke="#D6A75C"
          strokeWidth="1"
          strokeDasharray="4 4"
          fill="none"
        />
        {[0, 18, 36, 54, 72, 90].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 0 0)`}>
            <path
              d="M0 0 C40 -8, 105 -12, 165 0 C105 12, 40 8, 0 0 Z"
              stroke="#D6A75C"
              strokeWidth="1.6"
              fill="rgba(214, 167, 92, 0.12)"
            />
            <path
              d="M0 0 C35 -4, 85 -6, 132 0 C85 6, 35 4, 0 0 Z"
              stroke="#D6A75C"
              strokeWidth="1.1"
              fill="none"
            />
          </g>
        ))}
        {[9, 27, 45, 63, 81].map((angle) => (
          <g key={`inner-${angle}`} transform={`rotate(${angle} 0 0)`}>
            <path
              d="M28 0 C58 -10, 95 -10, 125 0 C95 10, 58 10, 28 0 Z"
              stroke="#D6A75C"
              strokeWidth="1.3"
              fill="rgba(214, 167, 92, 0.08)"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="42" stroke="#D6A75C" strokeWidth="2" fill="#762333" />
        <circle cx="0" cy="0" r="24" stroke="#D6A75C" strokeWidth="1.4" fill="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotationMap[position]} ${className}`}
    >
      <circle
        cx="0"
        cy="0"
        r="210"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <circle
        cx="0"
        cy="0"
        r="182"
        stroke="#D6A75C"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeDasharray="3 5"
      />
      {[0, 15, 30, 45, 60, 75, 90].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 0 0)`}>
          <path
            d="M20 0 C70 -16, 145 -18, 202 0 C145 18, 70 16, 20 0 Z"
            stroke="#D6A75C"
            strokeWidth="1.4"
            strokeOpacity="0.55"
            fill="rgba(214, 167, 92, 0.05)"
          />
          <path
            d="M35 0 C75 -8, 125 -9, 170 0 C125 9, 75 8, 35 0 Z"
            stroke="#D6A75C"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <circle cx="150" cy="0" r="2.2" fill="#D6A75C" fillOpacity="0.55" />
        </g>
      ))}
      {[7.5, 22.5, 37.5, 52.5, 67.5, 82.5].map((angle) => (
        <g key={`sub-${angle}`} transform={`rotate(${angle} 0 0)`}>
          <path
            d="M42 0 C78 -10, 118 -10, 150 0 C118 10, 78 10, 42 0 Z"
            stroke="#D6A75C"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </g>
      ))}
      <circle
        cx="0"
        cy="0"
        r="52"
        stroke="#D6A75C"
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <circle
        cx="0"
        cy="0"
        r="28"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
    </svg>
  );
}
