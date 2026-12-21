import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import "./calendar.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-archival-display",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-archival-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The ICPC Amritapuri Calendar 2027 — Ancient Indian Wisdom",
  description:
    "An illustrated historical journey through twelve traditions of inquiry: Ancient Indian Wisdom – Quest for Excellence.",
};

export default function CalendarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${cormorant.variable} ${lora.variable}`}>
      {children}
    </div>
  );
}
