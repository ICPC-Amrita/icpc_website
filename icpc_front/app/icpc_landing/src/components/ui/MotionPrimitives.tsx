"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OrnamentalDivider } from "@/app/icpc_landing/src/components/decorative/OrnamentalDivider";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  headingId?: string;
  withDivider?: boolean;
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  headingId,
  withDivider = false,
  tone = "light",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`mb-10 ${
        isCentered ? "text-center max-w-xl mx-auto" : "text-left max-w-xl"
      }`}
    >
      <p
        className={`font-editorial italic text-base md:text-lg mb-1.5 ${
          isDark ? "text-gold-muted" : "text-burnt-orange"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className={`font-editorial font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight ${
          isDark ? "text-white" : "text-maroon"
        }`}
      >
        {title}
      </h2>
      {withDivider && isCentered && <OrnamentalDivider className="mt-4 mb-4" />}
      {!withDivider && !isCentered && (
        <div className="mt-4 mb-4 flex items-center gap-2" aria-hidden="true">
          <span className="h-[1.5px] w-12 bg-gold" />
          <svg viewBox="0 0 16 16" className="w-3 h-3 shrink-0" fill="none">
            <path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z" fill="#D6A75C" />
          </svg>
        </div>
      )}
      {subtitle && (
        <p
          className={`mt-3 text-sm md:text-base leading-relaxed ${
            isDark ? "text-cream/85" : "text-brown-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
