import React from "react";

interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = "" }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-sm mx-auto ${className}`}
      aria-hidden="true"
    >
      <div className="h-[1.5px] flex-1 bg-gold" />
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none">
        <path
          d="M14 1 L17 11 L27 14 L17 17 L14 27 L11 17 L1 14 L11 11 Z"
          fill="#D6A75C"
        />
      </svg>
      <div className="h-[1.5px] flex-1 bg-gold" />
    </div>
  );
}
