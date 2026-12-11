"use client";

import React from "react";
import { useCampus } from "@/app/icpc_landing/src/context/CampusContext";

/**
 * Hides post-hero event sections until the user selects a campus,
 * allowing natural scrolling within the hero without locking document overflow.
 */
export function CampusGate({ children }: { children: React.ReactNode }) {
  const { isScrollLocked } = useCampus();

  if (isScrollLocked) {
    return null;
  }

  return <>{children}</>;
}
