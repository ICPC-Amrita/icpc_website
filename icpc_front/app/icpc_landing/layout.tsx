import type { Metadata } from "next";
// @ts-ignore: CSS side-effect import
import "./icpc_landing.css";

export const metadata: Metadata = {
  title: "ICPC Asia West Amritapuri Regionals 2026 | Amrita Vishwa Vidyapeetham",
  description:
    "Official regional website for the ICPC Asia West Amritapuri Regionals 2026, hosted by Amrita Vishwa Vidyapeetham in collaboration with the ICPC Foundation.",
  keywords: [
    "ICPC",
    "ICPC Asia West",
    "Amritapuri Regionals 2026",
    "Amrita Vishwa Vidyapeetham",
    "Competitive Programming",
    "ICPC Foundation",
  ],
};

export default function IcpcLandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-dvh flex flex-col bg-cream text-brown antialiased selection:bg-maroon selection:text-white"
      style={{ fontFamily: "var(--font-body), ui-sans-serif, system-ui, sans-serif" }}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {children}
    </div>
  );
}
