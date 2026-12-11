"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Calendar, MapPin, ChevronDown, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MandalaCorner } from "@/app/icpc_landing/src/components/decorative/MandalaCorner";
import { OrnamentalDivider } from "@/app/icpc_landing/src/components/decorative/OrnamentalDivider";
import { CAMPUS_OPTIONS, CampusId, SITE_META } from "@/app/icpc_landing/src/data/eventData";
import { useCampus } from "@/app/icpc_landing/src/context/CampusContext";

const HERO_EASE = [0.19, 1, 0.22, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const {
    selectedCampus,
    campusConfig,
    isScrollLocked,
    isDropdownOpen: isOpen,
    setIsDropdownOpen: setIsOpen,
    focusNonce,
    selectCampus,
  } = useCampus();

  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (focusNonce > 0) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [focusNonce]);

  useEffect(() => {
    if (!isOpen) return;

    // Dismiss on click (not pointerdown) so touch-scrolling on mobile keeps the menu open.
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  const handleSelectCampus = (campusId: CampusId) => {
    setIsOpen(false);
    selectCampus(campusId);
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        const currentIdx = CAMPUS_OPTIONS.findIndex(
          (c) => c.id === selectedCampus
        );
        setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % CAMPUS_OPTIONS.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        const currentIdx = CAMPUS_OPTIONS.findIndex(
          (c) => c.id === selectedCampus
        );
        setHighlightedIndex(
          currentIdx >= 0 ? currentIdx : CAMPUS_OPTIONS.length - 1
        );
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + CAMPUS_OPTIONS.length) % CAMPUS_OPTIONS.length
        );
      }
    } else if (event.key === "Enter" && isOpen) {
      event.preventDefault();
      const option = CAMPUS_OPTIONS[highlightedIndex];
      if (option) {
        handleSelectCampus(option.id);
      }
    }
  };

  const heroVenue = campusConfig
    ? campusConfig.heroVenue
    : "Amrita Vishwa Vidyapeetham · Select Campus";

  const heroDate = campusConfig
    ? campusConfig.dateRange
    : SITE_META.datePlaceholder;

  const fadeIn = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.75, delay, ease: HERO_EASE },
      };

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-cream paper-grain min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] flex flex-col justify-between pt-7 sm:pt-14 md:pt-20 pb-0"
    >
      {/* Top-Right Sepia Lotus Mandala (matching reference card) */}
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="absolute top-0 right-0 w-24 h-24 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-55 sm:opacity-80"
      />

      {/* Main Hero Content */}
      <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Institutional & ICPC Foundation Lockup */}
        <motion.div
          {...fadeIn(0)}
          className="inline-flex flex-col items-center mb-4 sm:mb-6 md:mb-8 max-w-full"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-7 px-3 py-1 max-w-full">
            <div className="relative h-10 w-32 sm:h-12 sm:w-44 md:h-14 md:w-48 shrink-0">
              <Image
                src="/images/logos/amrita.png"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 128px, 192px"
                className="object-contain"
                priority
              />
            </div>
            <span className="h-8 sm:h-10 w-px bg-brown/40 shrink-0" aria-hidden="true" />
            <div className="relative h-10 w-16 sm:h-12 sm:w-20 md:h-14 md:w-24 shrink-0">
              <Image
                src="/images/logos/icpc-foundation.png"
                alt="ICPC Foundation"
                fill
                sizes="(max-width: 640px) 64px, 96px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-brown-muted px-2">
            {SITE_META.campuses}
          </p>
        </motion.div>

        {/* Primary Title: Classic Serif "ICPC" + Bold Sans Subtitle */}
        <motion.h1
          {...fadeIn(0.08)}
          className="text-maroon tracking-tight leading-none"
        >
          <span className="block font-editorial font-bold text-5xl sm:text-8xl md:text-9xl tracking-wide">
            {SITE_META.eventTitle}
          </span>
          <span className="block font-heading mt-2 sm:mt-3 text-base sm:text-2xl md:text-3xl font-extrabold tracking-widest leading-snug text-maroon">
            {SITE_META.eventSubtitle}
          </span>
        </motion.h1>

        {/* Gold 4-Point Star Divider + Tagline */}
        <motion.div {...fadeIn(0.14)}>
          <OrnamentalDivider className="my-3.5 sm:my-5" />
          <p className="max-w-xl mx-auto font-sans text-sm sm:text-lg md:text-xl text-brown-muted leading-relaxed px-2">
            {SITE_META.tagline}
          </p>
        </motion.div>

        {/* Clean Hairline Event Metadata */}
        <motion.div
          {...fadeIn(0.18)}
          className="mt-5 sm:mt-7 inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-7 border-y border-gold/60 py-2.5 sm:py-3 px-5 sm:px-8 text-xs sm:text-sm md:text-base text-brown bg-cream/70"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-maroon shrink-0" aria-hidden="true" />
            <span className="font-medium">{heroDate}</span>
          </div>
          <span className="hidden sm:inline-block h-3.5 w-px bg-gold/70" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-maroon shrink-0" aria-hidden="true" />
            <span className="font-medium">{heroVenue}</span>
          </div>
        </motion.div>

        {/* Campus Selector Dropdown CTA */}
        <motion.div
          {...fadeIn(0.24)}
          className="mt-5 sm:mt-8 flex flex-col items-center justify-center max-w-sm sm:max-w-none mx-auto"
        >
          <div ref={dropdownRef} className="relative w-full sm:w-auto">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => {
                setIsOpen((prev) => !prev);
                const currentIdx = CAMPUS_OPTIONS.findIndex(
                  (c) => c.id === selectedCampus
                );
                setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
              }}
              onKeyDown={handleTriggerKeyDown}
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              aria-controls="hero-campus-listbox"
              className="inline-flex items-center justify-between sm:justify-center gap-3 bg-maroon hover:bg-maroon-dark text-white font-heading font-semibold text-sm tracking-wide px-7 py-3.5 border border-gold/70 transition-colors duration-200 w-full sm:min-w-[260px] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>
                  {campusConfig
                    ? `Campus: ${campusConfig.name}`
                    : "Select Campus"}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gold transition-transform duration-200 shrink-0 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.ul
                  id="hero-campus-listbox"
                  role="listbox"
                  aria-label="Host Campus"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: HERO_EASE }}
                  className="absolute left-0 right-0 sm:left-1/2 sm:-translate-x-1/2 mt-2 sm:w-72 max-h-[min(22rem,55dvh)] overflow-y-auto overscroll-contain bg-white border border-gold/80 shadow-xl divide-y divide-gold/30 z-50 text-left"
                >
                  {CAMPUS_OPTIONS.map((campus, index) => {
                    const isSelected = selectedCampus === campus.id;
                    const isHighlighted = highlightedIndex === index;

                    return (
                      <li key={campus.id} role="presentation">
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlightedIndex(index)}
                          onClick={() => handleSelectCampus(campus.id)}
                          className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? "bg-maroon text-white"
                              : isHighlighted
                                ? "bg-cream text-maroon"
                                : "bg-white text-maroon hover:bg-cream"
                          }`}
                        >
                          <div>
                            <p className="font-heading font-semibold text-sm tracking-wide">
                              {campus.name}
                            </p>
                            <p
                              className={`text-xs mt-0.5 ${
                                isSelected ? "text-cream/85" : "text-brown-muted"
                              }`}
                            >
                              {campus.region}
                            </p>
                          </div>
                          {isSelected && (
                            <Check
                              className="w-4 h-4 text-gold shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-3 text-xs font-medium tracking-wide text-brown-muted">
            {isScrollLocked
              ? "Select a campus above to unlock and explore the event details."
              : "Switch campus anytime to update regional venue details."}
          </p>
        </motion.div>
      </div>

      {/* Bottom Stage: Monument Aligned Right + Sweeping Gold-Rimmed Maroon Wave */}
      <div className="relative z-10 mt-6 sm:mt-10 w-full">
        {/* Monument Image Flush Right */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.28, ease: HERO_EASE }}
          className="relative z-10 w-full flex justify-end"
        >
          <Image
            src="/images/hero-monument.png"
            alt="Sepia architectural illustration of a stepped Indian heritage monument with trees and sun"
            width={1600}
            height={820}
            priority
            sizes="(max-width: 1280px) 100vw, 1024px"
            className="w-full max-w-5xl h-auto max-h-[340px] sm:max-h-[420px] md:max-h-[460px] object-contain object-right-bottom ml-auto select-none pointer-events-none"
          />
        </motion.div>

        {/* Sweeping Maroon Wave Overlay along the bottom-left -> bottom-right */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-24 sm:h-36 md:h-44 z-20"
        >
          {/* Subtle sepia shadow ribbon behind the curve */}
          <path
            d="M0 10 C320 115, 760 175, 1440 198 L1440 220 L0 220 Z"
            fill="#8C6E58"
            fillOpacity="0.28"
          />
          {/* Deep Maroon Curved Wave */}
          <path
            d="M0 28 C340 130, 820 185, 1440 206 L1440 220 L0 220 Z"
            fill="#6E1423"
          />
          {/* Antique Gold Rim */}
          <path
            d="M0 28 C340 130, 820 185, 1440 206"
            stroke="#D6A75C"
            strokeWidth="4"
            fill="none"
          />
        </svg>

        {/* Subtle Bottom-Left Lotus Mandala inside the Maroon Wave */}
        <MandalaCorner
          variant="outline"
          position="bottom-left"
          className="hidden sm:block absolute bottom-0 left-0 w-32 h-32 md:w-44 md:h-44 z-30 opacity-45"
        />
      </div>
    </section>
  );
}