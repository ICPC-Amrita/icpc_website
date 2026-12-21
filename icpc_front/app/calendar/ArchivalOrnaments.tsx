"use client";

import React, { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-item ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function ArchivalRule({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const line = dark ? "bg-[#E5DFD5]/30" : "bg-[#5B5955]/30";
  const accent = dark ? "text-[#E5DFD5]" : "text-[#B02916]";
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${line}`} />
      <svg
        width="18"
        height="10"
        viewBox="0 0 18 10"
        fill="none"
        className={`shrink-0 ${accent}`}
      >
        <path
          d="M9 1L13.5 5L9 9L4.5 5L9 1Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="9" cy="5" r="1.4" fill="currentColor" />
      </svg>
      <span className={`h-px flex-1 ${line}`} />
    </div>
  );
}

export function ChevronBand({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`${dark ? "chevron-band-light" : "chevron-band"} ${className}`}
    />
  );
}

export function EngravingPlateFrame({
  label,
  title,
  subtitle,
  icon: Icon,
  assetPath,
  className = "",
}: {
  label: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  assetPath: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden engraved-frame bg-[#ECE8E0] aspect-[4/3] p-5 sm:p-6 ${className}`}
    >
      {/* Fine corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#B02916]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#B02916]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#B02916]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#B02916]/60"
      />

      {/* Top archival plate caption */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6F6C65]">
        <span>{label}</span>
        <span>MMXXVII</span>
      </div>

      {/* Central monochrome line-art medallion */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto py-3">
        <div
          className="flex items-center justify-center rounded-full border border-[#5B5955]/50 bg-[#F6F4F0]/80 h-16 w-16 sm:h-20 sm:w-20 mb-3"
          style={{
            boxShadow: "inset 0 0 0 4px rgba(176, 41, 22, 0.08)",
          }}
        >
          <Icon className="h-7 w-7 sm:h-9 sm:w-9 text-[#363532]" strokeWidth={1.35} />
        </div>

        <p className="archival-display font-bold text-[#363532] leading-tight text-lg sm:text-xl max-w-[20ch]">
          {title}
        </p>

        {subtitle && (
          <p className="mt-1 text-xs italic text-[#6F6C65] max-w-[26ch] leading-snug">
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom artwork slot notice */}
      <div className="relative z-10 pt-2 border-t border-[#C6BFB3]/70 text-center">
        <p className="text-[10px] tracking-[0.06em] text-[#6F6C65]">
          Illustration slot: <span className="font-mono text-[#363532]/85">{assetPath}</span>
        </p>
      </div>
    </div>
  );
}
