import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-dvh flex flex-col items-center justify-center bg-cream paper-grain px-6 text-center"
    >
      <div className="w-12 h-12 rounded-full border-2 border-gold/40 border-t-maroon animate-spin mb-4" />
      <p className="font-heading font-bold text-lg tracking-[0.18em] text-maroon uppercase">
        ICPC Amritapuri 2026
      </p>
      <p className="mt-1 font-editorial italic text-base text-brown-muted">
        Preparing regional portal…
      </p>
    </div>
  );
}
