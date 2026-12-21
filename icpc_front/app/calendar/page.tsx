'use client'

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar";
import SiteFooter from "@/components/landing_page/SiteFooter";
import { ArrowLeft, ArrowRight, ChevronDown, Download, X } from "lucide-react";
import { monthsData, icpcSteps } from "./calendarData";
import { ChevronBand, ScrollReveal } from "./ArchivalOrnaments";

const quarterFilters = [
  { id: "ALL", label: "All XII", range: [0, 11] },
  { id: "Q1", label: "I–III · Patterns & Healing", range: [0, 2] },
  { id: "Q2", label: "IV–VI · Land, Water & Matter", range: [3, 5] },
  { id: "Q3", label: "VII–IX · Form, Art & Oceans", range: [6, 8] },
  { id: "Q4", label: "X–XII · Strategy, Mind & Wisdom", range: [9, 11] },
] as const;

export default function CalendarPage() {
  const [open, setOpen] = useState(true);
  const [drawerIndex, setDrawerIndex] = useState<number | null>(null);
  const [quarter, setQuarter] = useState<(typeof quarterFilters)[number]["id"]>("ALL");
  const [openPrologue, setOpenPrologue] = useState({ i: false, ii: false });
  const scrollDir = useRef("scrolling down");
  const heroRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (drawerIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerIndex(null);
      } else if (e.key === "ArrowLeft") {
        setDrawerIndex((prev) =>
          prev === null ? null : prev === 0 ? monthsData.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight") {
        setDrawerIndex((prev) =>
          prev === null ? null : prev === monthsData.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerIndex]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollDir = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Update CSS custom properties for 60fps hero parallax + page progress bar
      if (heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight || windowHeight;
        const progress = Math.min(Math.max(scrollY / (heroHeight * 0.85), 0), 1);
        heroRef.current.style.setProperty("--hero-p", progress.toFixed(4));
      }
      if (progressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const total = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        progressRef.current.style.setProperty("--scroll-progress", total.toFixed(4));
      }

      if (scrollY < lastScrollY) {
        setOpen(true);
      } else if (scrollY > lastScrollY && scrollY > windowHeight) {
        setOpen(false);
      }

      scrollDir.current = scrollY > lastScrollY ? "scrolling down" : "scrolling up";
      lastScrollY = scrollY > 0 ? scrollY : 0;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDir);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentQuarter =
    quarterFilters.find((q) => q.id === quarter) ?? quarterFilters[0];
  const visiblePlates = monthsData
    .map((plate, index) => ({ plate, index }))
    .slice(currentQuarter.range[0], currentQuarter.range[1] + 1);

  const activePlate = drawerIndex !== null ? monthsData[drawerIndex] : null;
  const ActiveIcon = activePlate ? activePlate.icon : null;

  const handlePrevPlate = () => {
    setDrawerIndex((prev) =>
      prev === null ? 0 : prev === 0 ? monthsData.length - 1 : prev - 1
    );
  };

  const handleNextPlate = () => {
    setDrawerIndex((prev) =>
      prev === null ? 0 : prev === monthsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Subtle archival reading-progress bar */}
      <div className="reading-progress-track" aria-hidden="true">
        <div ref={progressRef} className="reading-progress-fill" />
      </div>

      <Navbar open={open} hero={false} darkSection={false} />
      <div className="archival-page flex-1 flex flex-col">

      {/* 1. HERO — COMPACT FULL-FIT COVER EXPERIENCE WITH SCROLL TRANSITION */}
      <header
        ref={heroRef}
        className="parchment-surface relative w-full flex flex-col justify-between border-b border-[#C6BFB3] overflow-hidden"
      >
        <div className="hero-scroll-content mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14 pt-9 sm:pt-11 lg:pt-12">
          {/* Top Corner Logos Row (balanced optical alignment) */}
          <div className="flex items-center justify-between gap-4 mb-7 sm:mb-10 lg:mb-12">
            <Image
              src="/images/logos/icpc-foundation.png"
              alt="ICPC Foundation"
              width={200}
              height={80}
              priority
              className="h-14 sm:h-16 lg:h-[4.5rem] w-auto object-contain"
            />
            <Image
              src="/images/logos/amrita.png"
              alt="Amrita Vishwa Vidyapeetham"
              width={170}
              height={54}
              priority
              className="h-9 sm:h-10 lg:h-11 w-auto object-contain"
            />
          </div>

          {/* Primary Cover Title Lockup */}
          <div className="space-y-2 sm:space-y-3">
            <h1 className="archival-display text-[clamp(2.5rem,7.1vw,6.25rem)] font-bold uppercase tracking-[0.02em] text-[#B02916] leading-[0.96]">
              Ancient Indian Wisdom
            </h1>
            <p className="archival-display text-2xl sm:text-4xl lg:text-[3.15rem] font-semibold text-[#4A4945] leading-tight">
              Quest for Excellence
            </p>
          </div>

          {/* Clean Double Hairline Divider */}
          <ChevronBand className="my-6 sm:my-8" />

          {/* Tagline Row + Direct Actions */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10">
            <div className="space-y-1.5">
              <p className="archival-display text-xl sm:text-2xl lg:text-[2rem] font-bold text-[#3E3D3A] leading-snug">
                A Legacy of Questions. A Future of Discovery.
              </p>
              <p className="text-sm sm:text-base lg:text-lg font-medium text-[#52504B]">
                Twelve traditions of inquiry. One enduring spirit of discovery.
              </p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#363532] pt-0.5">
                Question boldly &bull; Build wisely &bull; Seek deeply.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/data/ICPC_Amritapuri_Calendar_2027.pdf"
                download="ICPC Amritapuri Calendar 2027.pdf"
                className="inline-flex items-center gap-2 bg-[#B02916] hover:bg-[#8E2011] text-[#F6F4F0] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] transition-colors border border-[#B02916]"
              >
                <Download className="w-4 h-4" />
                Download Calendar
              </a>
              <a
                href="#twelve-traditions"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-[#E4DFD6] text-[#363532] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] transition-colors border border-[#5B5955]"
              >
                Explore 12 Plates
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Panoramic Skyline (transparent RGBA, full-bleed width) + Scroll Cue */}
        <div className="w-full pb-6 sm:pb-8">
          <div className="hero-scroll-skyline w-full px-2 sm:px-6 lg:px-10">
            <Image
              src="/calendar-2027/skyline.png"
              alt="Monochrome line-art illustration of ancient Indian temples, Jantar Mantar observatories, armillary sphere, lotus, and manuscript scroll"
              width={2000}
              height={398}
              priority
              className="w-full h-auto max-h-[240px] sm:max-h-[280px] lg:max-h-[320px] object-contain block select-none pointer-events-none"
            />
          </div>

          <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14 mt-3 flex items-center justify-between gap-4">
            <a
              href="#prologue"
              className="hero-scroll-cue group relative inline-flex items-center gap-2 rounded-full bg-[#B02916] hover:bg-[#8E2011] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F8F6F2] shadow-md hover:shadow-lg transition-all"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F8F6F2] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F8F6F2]" />
              </span>
              Scroll Down
              <ChevronDown className="w-3.5 h-3.5 cue-bob" />
            </a>
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#5B5955]">
              Amritapuri Regionals &middot; 2027
            </p>
          </div>
        </div>
      </header>

      {/* 2. PROLOGUE — COLLAPSIBLE ARCHIVAL DROPDOWNS */}
      <section id="prologue" className="paper-surface w-full border-b border-[#C6BFB3] scroll-mt-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16 py-10 sm:py-14 space-y-4">
          {/* Chapter I Dropdown */}
          <div className="border border-[#C6BFB3] bg-[#F6F4F0]/90">
            <button
              type="button"
              onClick={() => setOpenPrologue((prev) => ({ ...prev, i: !prev.i }))}
              aria-expanded={openPrologue.i}
              className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left transition-colors hover:bg-[#EEEAE3]/70"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B02916]">
                  Prologue · I
                </p>
                <h2 className="archival-display text-2xl sm:text-3xl font-bold text-[#363532] leading-tight">
                  Why an ICPC Calendar?
                </h2>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B79A64]/60 text-[#363532]">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openPrologue.i ? "rotate-180 text-[#B02916]" : ""
                  }`}
                />
              </span>
            </button>

            {openPrologue.i && (
              <div className="folio-turn border-t border-[#C6BFB3]/70 px-6 sm:px-8 py-7 space-y-4 text-base text-[#363532]/90 leading-[1.85] max-w-[70ch]">
                <p className="archival-dropcap">
                  In 2025, we decided to introduce something different at ICPC Amritapuri: an annual calendar that would celebrate the spirit of problem-solving.
                </p>
                <p>
                  ICPC is one of the world&apos;s most prestigious programming competitions. At its heart lies a simple but powerful idea: given a problem, can you understand it, think independently, identify a pattern, develop an approach and arrive at a solution?
                </p>
                <p>
                  But problem-solving is not limited to computers, mathematics or programming. It is present wherever human beings encounter a challenge and attempt to understand or overcome it.
                </p>
                <p>
                  A farmer solving the problem of water scarcity, an astronomer studying the movement of celestial bodies, a physician trying to understand disease, an architect designing a structure that will endure for centuries, a musician exploring patterns of rhythm, and a philosopher questioning the nature of reality — all are problem-solvers.
                </p>
                <p className="italic text-[#6F6C65]">
                  The tools may be different. The questions may be different. But the underlying spirit is remarkably similar.
                </p>
                <p className="pt-4 border-t border-[#C6BFB3] font-medium text-[#363532]">
                  That became the inspiration for the ICPC calendar: to celebrate problem-solvers from different periods, disciplines and walks of life, and to remind our students that the ability to question, reason, create and solve is one of humanity&apos;s greatest strengths.
                </p>
              </div>
            )}
          </div>

          {/* Chapter II Dropdown */}
          <div className="border border-[#C6BFB3] bg-[#F6F4F0]/90">
            <button
              type="button"
              onClick={() => setOpenPrologue((prev) => ({ ...prev, ii: !prev.ii }))}
              aria-expanded={openPrologue.ii}
              className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left transition-colors hover:bg-[#EEEAE3]/70"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B02916]">
                  Prologue · II
                </p>
                <h2 className="archival-display text-2xl sm:text-3xl font-bold text-[#363532] leading-tight">
                  The 2027 Theme: Ancient Indian Wisdom – Quest for Excellence
                </h2>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B79A64]/60 text-[#363532]">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openPrologue.ii ? "rotate-180 text-[#B02916]" : ""
                  }`}
                />
              </span>
            </button>

            {openPrologue.ii && (
              <div className="folio-turn border-t border-[#C6BFB3]/70 px-6 sm:px-8 py-7 space-y-4 text-base text-[#363532]/90 leading-[1.85] max-w-[70ch]">
                <p className="archival-dropcap">
                  For 2027, we turn our attention to the intellectual heritage of ancient India.
                </p>
                <p>
                  The Indian subcontinent has a remarkable history of inquiry and experimentation. Across generations, scholars, physicians, mathematicians, astronomers, farmers, architects, artisans, musicians and philosophers explored questions about the natural world, human society and the nature of existence.
                </p>
                <p>
                  They studied numbers and patterns, observed the heavens, developed systems of medicine, experimented with materials, designed sophisticated structures, understood water systems, cultivated crops, explored artistic expression and debated fundamental philosophical questions.
                </p>
                <p>
                  Their achievements emerged across different periods, regions, communities and intellectual traditions. Some were recorded in manuscripts and texts; others were developed through practice, observation and generations of accumulated knowledge.
                </p>
                <p>
                  This calendar is an invitation to explore that heritage — not merely as a collection of historical achievements, but as evidence of a civilisation that continually asked questions and searched for answers.
                </p>
                <p>
                  It is not about claiming that the past had all the answers. It is about recognising the curiosity, ingenuity, discipline and intellectual courage that made those discoveries possible.
                </p>
                <p className="pt-4 border-t border-[#C6BFB3] archival-display text-2xl italic font-semibold text-[#B02916] leading-snug">
                  And perhaps, more importantly, it is about asking what we can learn from that spirit today.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. ILLUSTRATED ARCHIVE — EXHIBITION POSTER GRID + SLIDE-OVER FOLIO DRAWER */}
      <section
        id="twelve-traditions"
        className="parchment-surface w-full border-b border-[#C6BFB3] py-16 sm:py-24 scroll-mt-12"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10 space-y-12">
          {/* Header */}
          <ScrollReveal className="mx-auto max-w-3xl text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B02916]">
              Illustrated Archive &middot; Plates I – XII
            </p>
            <h2 className="archival-display text-4xl sm:text-5xl font-bold text-[#363532] leading-tight">
              Twelve Traditions. One Enduring Quest.
            </h2>
            <ChevronBand className="max-w-md mx-auto" />
            <p className="text-sm sm:text-base text-[#6F6C65] leading-relaxed">
              Each month of the calendar explores a different area of knowledge and human endeavour. Together, they take us on a journey from patterns and numbers to the natural world, from practical engineering to artistic expression, from the organisation of society to the deepest questions about human existence.
            </p>
          </ScrollReveal>

          {/* Quarter Filter Tabs */}
          <ScrollReveal delay={80}>
            <div
              role="tablist"
              aria-label="Filter calendar plates by quarter"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {quarterFilters.map((q) => {
                const isActive = quarter === q.id;
                return (
                  <button
                    key={q.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setQuarter(q.id)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                      isActive
                        ? "bg-[#363532] border-[#363532] text-[#F6F4F0]"
                        : "bg-[#F6F4F0]/80 border-[#C6BFB3] text-[#5B5955] hover:border-[#B02916] hover:text-[#B02916]"
                    }`}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Exhibition Poster Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visiblePlates.map(({ plate, index }, i) => {
              const Icon = plate.icon;
              return (
                <ScrollReveal key={`${quarter}-${plate.month}`} delay={(i % 3) * 65} className="h-full">
                  <button
                    type="button"
                    onClick={() => setDrawerIndex(index)}
                    className="group relative h-full w-full paper-surface border border-[#C6BFB3] hover:border-[#B02916] p-7 text-left flex flex-col justify-between min-h-[270px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(47,46,43,0.12)]"
                  >
                  {/* Top Row: Highlighted Month Badge + Numeral & Icon */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C6BFB3]/70">
                    <div className="space-y-2">
                      <span className="inline-block bg-[#B02916] text-[#F6F4F0] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] group-hover:bg-[#8E2011] transition-colors">
                        {plate.month}
                      </span>
                      <p className="archival-display text-3xl font-semibold leading-none text-[#5B5955]">
                        {plate.number} <span className="text-lg italic text-[#B02916]/80">&middot; {plate.roman}</span>
                      </p>
                    </div>
                    <Icon
                      className="h-7 w-7 text-[#363532] group-hover:text-[#B02916] transition-colors shrink-0 mt-1"
                      strokeWidth={1.35}
                    />
                  </div>

                  {/* Body: Title + Subtitle */}
                  <div className="py-5 space-y-2 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#78634A]">
                      {plate.discipline}
                    </p>
                    <h3 className="archival-display text-2xl font-bold text-[#363532] leading-snug group-hover:text-[#B02916] transition-colors">
                      {plate.title}
                    </h3>
                    <p className="text-sm italic text-[#6F6C65] leading-snug">
                      {plate.subtitle}
                    </p>
                  </div>

                  {/* Footer CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#C6BFB3]/60 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#363532] group-hover:text-[#B02916] transition-colors">
                    <span>Open Plate</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Slide-Over Archival Monograph Drawer */}
        {activePlate && ActiveIcon && drawerIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="plate-drawer-title"
            className="fixed inset-0 z-[100] flex justify-end"
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-[#2F2E2B]/55 backdrop-blur-[2px]"
              onClick={() => setDrawerIndex(null)}
            />

            {/* Reading Sheet */}
            <aside className="drawer-in relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#F6F4F0] text-[#363532] shadow-2xl border-l border-[#C6BFB3]">
              {/* Sticky Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-[#C6BFB3] bg-[#EEEAE3] px-6 sm:px-8 py-4 shrink-0">
                <div className="flex items-center gap-3">
                  <span className="archival-display text-2xl font-bold text-[#B02916] leading-none">
                    {activePlate.roman}
                  </span>
                  <span className="h-4 w-px bg-[#C6BFB3]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B5955]">
                    {activePlate.month} &middot; {activePlate.discipline}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerIndex(null)}
                  aria-label="Close plate"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#C6BFB3] bg-[#F6F4F0] text-[#363532] hover:border-[#B02916] hover:text-[#B02916] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Verbatim Content */}
              <div
                key={activePlate.month}
                className="folio-turn flex-1 overflow-y-auto px-6 sm:px-10 py-8 sm:py-10 space-y-8"
              >
                <div className="space-y-3 pb-6 border-b border-[#C6BFB3]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#5B5955]/45 bg-[#EEEAE3] text-[#B02916]">
                    <ActiveIcon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3
                    id="plate-drawer-title"
                    className="archival-display text-3xl sm:text-4xl font-bold text-[#363532] leading-tight"
                  >
                    {activePlate.month} &ndash; {activePlate.title}
                  </h3>
                  <p className="archival-display text-xl italic text-[#B02916]">
                    {activePlate.subtitle}
                  </p>
                </div>

                {/* Narrative */}
                <div className="space-y-4 text-base text-[#363532]/90 leading-[1.85]">
                  {activePlate.paragraphs.map((paragraph, i) => (
                    <p key={i} className={i === 0 ? "archival-dropcap" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Why It Matters Today */}
                <div className="border border-[#C6BFB3] bg-[#EEEAE3]/70 p-6 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B02916]">
                    Why it matters today
                  </p>
                  <p className="text-sm sm:text-base text-[#363532] leading-relaxed">
                    {activePlate.whyItMatters}
                  </p>
                </div>

                {/* Challenge for Today's Problem-Solver */}
                <div className="border border-[#B02916]/35 bg-[#FBF9F5] p-6 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5B5955]">
                    Challenge for today&apos;s problem-solver
                  </p>
                  <p className="archival-display text-xl italic font-semibold text-[#363532] leading-snug">
                    {activePlate.challenge}
                  </p>
                </div>
              </div>

              {/* Sticky Bottom Navigation */}
              <div className="flex items-center justify-between gap-4 border-t border-[#C6BFB3] bg-[#EEEAE3] px-6 sm:px-8 py-4 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevPlate}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#363532] hover:text-[#B02916] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {monthsData[drawerIndex === 0 ? monthsData.length - 1 : drawerIndex - 1].month}
                </button>
                <span className="archival-display text-sm italic text-[#6F6C65]">
                  {activePlate.number} / 12
                </span>
                <button
                  type="button"
                  onClick={handleNextPlate}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B02916] hover:text-[#8E2011] transition-colors"
                >
                  {monthsData[drawerIndex === monthsData.length - 1 ? 0 : drawerIndex + 1].month}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* 4. THE PROBLEM-SOLVER CONNECTION (Deep Charcoal Ink Band) */}
      <section id="connection" className="ink-surface w-full text-[#F6F4F0] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 space-y-12">
          <ScrollReveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E5DFD5]/75">
              Synthesis · Heritage &amp; Computing
            </p>
            <h2 className="archival-display text-4xl sm:text-5xl font-bold text-[#F6F4F0] leading-tight">
              What Does This Have to Do with ICPC?
            </h2>
            <ChevronBand dark className="max-w-xs" />
            <div className="space-y-3 text-base text-[#E5DFD5]/90 leading-relaxed">
              <p>
                At first glance, ancient Indian astronomy, metallurgy, medicine, architecture, music and philosophy may seem far removed from competitive programming.
              </p>
              <p className="archival-display text-2xl italic text-[#F6F4F0]">
                But look more closely.
              </p>
              <p>
                A mathematician identifying a pattern, an astronomer building a model, an engineer designing a water system, a physician reasoning through a diagnosis, and a programmer developing an efficient algorithm are all engaging in a similar process:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {icpcSteps.map((step, idx) => (
              <ScrollReveal
                key={step.roman}
                delay={idx * 70}
                className="border-t border-[#E5DFD5]/35 pt-5 space-y-2"
              >
                <span className="archival-display text-xl italic font-semibold text-[#D95B4A]">
                  {step.roman}.
                </span>
                <p className="text-base font-medium text-[#F6F4F0] leading-snug">
                  {step.text}
                </p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={120} className="border border-[#E5DFD5]/25 bg-[#F6F4F0]/[0.04] p-6 sm:p-10 space-y-4 max-w-4xl">
            <p className="archival-display text-2xl italic font-semibold text-[#D95B4A]">
              This is the spirit of ICPC.
            </p>
            <p className="text-base text-[#E5DFD5]/90 leading-relaxed">
              We want our students to see themselves not merely as programmers, but as problem-solvers who can apply their skills to challenges across disciplines.
            </p>
            <p className="text-base text-[#E5DFD5]/90 leading-relaxed">
              The problems of tomorrow will not respect the boundaries between subjects. Artificial intelligence, cybersecurity, energy, climate change, healthcare, agriculture and space exploration will require people who can think independently, collaborate across disciplines and persevere through difficult questions.
            </p>
            <p className="text-base font-semibold text-[#F6F4F0] pt-2">
              Our heritage reminds us that curiosity and the pursuit of knowledge have a long history. Our responsibility is to carry that spirit forward.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. EPILOGUE — COLOPHON */}
      <section className="parchment-surface w-full py-20 sm:py-28">
        <ScrollReveal className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="engraved-frame-parchment bg-[#EEEAE3]/85 px-8 py-12 sm:px-14 sm:py-16 text-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B02916]">
              Epilogue · Colophon
            </p>

            <h2 className="archival-display text-3xl sm:text-5xl font-bold text-[#363532] leading-tight">
              Your Turn to Continue the Journey
            </h2>

            <p className="archival-display text-xl sm:text-2xl italic text-[#6F6C65]">
              A legacy is not something we only inherit. It is something we extend.
            </p>

            <ChevronBand className="max-w-xs mx-auto" />

            <div className="mx-auto max-w-[60ch] space-y-3 text-sm sm:text-base text-[#363532]/90 leading-[1.85]">
              <p>
                The intellectual traditions of India remind us that knowledge has many dimensions. We learn to understand language, discover patterns in mathematics, observe the heavens, investigate the body, study materials, create art and examine the nature of reality.
              </p>
              <p>
                The past offers more than stories to admire. It offers examples of people who questioned, measured, experimented, debated, built, taught and explored.
              </p>
              <p>
                Today&apos;s challenges are different, but the need for curious minds remains.
              </p>
              <p>
                Artificial intelligence, cybersecurity, clean energy, climate change, healthcare, agriculture and space exploration all need people who can think clearly, work together and persevere.
              </p>
            </div>

            <p className="archival-display text-2xl sm:text-3xl font-bold text-[#B02916] pt-2 leading-snug">
              Our past asked bold questions. Your future must build bold answers.
            </p>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#363532]">
              Question boldly. Build wisely. Seek deeply.
            </p>

            <div className="pt-6 border-t border-[#C6BFB3] space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#6F6C65]">
                Presented by ICPC Amritapuri Site.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B02916] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      </div>
      <SiteFooter />
    </div>
  );
}
