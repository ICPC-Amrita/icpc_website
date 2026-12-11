import React from "react";

interface GoldSparkleProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function GoldSparkle({
  className = "",
  size = "md",
}: GoldSparkleProps) {
  const sizeClass =
    size === "sm" ? "w-5 h-5" : size === "lg" ? "w-10 h-10" : "w-7 h-7";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${sizeClass} ${className}`}
    >
      <line
        x1="32"
        y1="4"
        x2="32"
        y2="60"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <line
        x1="4"
        y1="32"
        x2="60"
        y2="32"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M32 12 L35 29 L52 32 L35 35 L32 52 L29 35 L12 32 L29 29 Z"
        fill="#D6A75C"
        fillOpacity="0.22"
        stroke="#D6A75C"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="32" r="2.4" fill="#D6A75C" />
    </svg>
  );
}
