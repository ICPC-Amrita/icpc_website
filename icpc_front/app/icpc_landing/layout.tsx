import type { Metadata } from "next";
import { Montserrat, Inter, Cormorant_Garamond } from "next/font/google";
// @ts-ignore: CSS side-effect import
import "./icpc_landing.css";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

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
      className={`${montserrat.variable} ${inter.variable} ${cormorant.variable} ${inter.className} min-h-dvh flex flex-col bg-cream text-brown antialiased selection:bg-maroon selection:text-white`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {children}
    </div>
  );
}
