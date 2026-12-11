"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useReducedMotion } from "framer-motion";
import { CampusConfig, CampusId, getCampusConfig } from "@/app/icpc_landing/src/data/eventData";

interface CampusContextValue {
  selectedCampus: CampusId | null;
  campusConfig: CampusConfig | null;
  isScrollLocked: boolean;
  isDropdownOpen: boolean;
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  focusNonce: number;
  selectCampus: (campusId: CampusId) => void;
  requestCampusSelection: () => void;
}

const CampusContext = createContext<CampusContextValue | undefined>(undefined);

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [selectedCampus, setSelectedCampus] = useState<CampusId | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [focusNonce, setFocusNonce] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const isScrollLocked = selectedCampus === null;

  const selectCampus = useCallback(
    (campusId: CampusId) => {
      setSelectedCampus(campusId);
      setIsDropdownOpen(false);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const target = document.getElementById("about");
          if (target) {
            target.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          } else {
            window.scrollBy({
              top: window.innerHeight * 0.85,
              behavior: prefersReducedMotion ? "auto" : "smooth",
            });
          }
        });
      });
    },
    [prefersReducedMotion]
  );

  const requestCampusSelection = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setIsDropdownOpen(true);
    setFocusNonce((prev) => prev + 1);
  }, [prefersReducedMotion]);

  const campusConfig = useMemo(
    () => getCampusConfig(selectedCampus),
    [selectedCampus]
  );

  const value = useMemo<CampusContextValue>(
    () => ({
      selectedCampus,
      campusConfig,
      isScrollLocked,
      isDropdownOpen,
      setIsDropdownOpen,
      focusNonce,
      selectCampus,
      requestCampusSelection,
    }),
    [
      selectedCampus,
      campusConfig,
      isScrollLocked,
      isDropdownOpen,
      focusNonce,
      selectCampus,
      requestCampusSelection,
    ]
  );

  return (
    <CampusContext.Provider value={value}>{children}</CampusContext.Provider>
  );
}

export function useCampus(): CampusContextValue {
  const ctx = useContext(CampusContext);
  if (!ctx) {
    throw new Error("useCampus must be used within a CampusProvider");
  }
  return ctx;
}
