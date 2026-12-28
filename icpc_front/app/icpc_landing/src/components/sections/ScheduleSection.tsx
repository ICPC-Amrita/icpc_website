"use client";

import React, { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getScheduleLocation, SCHEDULE_EVENTS } from "@/app/icpc_landing/src/data/eventData";
import { Reveal, SectionHeading } from "@/app/icpc_landing/src/components/ui/MotionPrimitives";
import { useCampus } from "@/app/icpc_landing/src/context/CampusContext";

interface DayTab {
  id: "Dec 31" | "Day 0" | "Day 1" | "Day 2" | "All";
  label: string;
  sublabel: string;
}

const DAY_TABS: DayTab[] = [
  { id: "Dec 31", label: "Dec 31", sublabel: "31-12-2026 · Eve Program" },
  { id: "Day 0", label: "Day 0", sublabel: "31-12-2026 · DJ Party & Banquet dinner" },
  { id: "Day 1", label: "Day 1", sublabel: "01-01-2027 · Arrival & Opening" },
  { id: "Day 2", label: "Day 2", sublabel: "02-01-2027 · Main Contest" },
  { id: "All", label: "All Days", sublabel: "Full Itinerary" },
];

export function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<DayTab["id"]>("Dec 31");
  const prefersReducedMotion = useReducedMotion();
  const { selectedCampus, campusConfig } = useCampus();

  const hasDec31Events = !selectedCampus || selectedCampus === "amritapuri";
  const hasDay0Events = selectedCampus === "coimbatore";
  const visibleTabs = DAY_TABS.filter((tab) => {
    if (tab.id === "Dec 31") return hasDec31Events;
    if (tab.id === "Day 0") return hasDay0Events;
    return true;
  });
  const activeDay: DayTab["id"] =
    !hasDec31Events && selectedDay === "Dec 31"
      ? hasDay0Events
        ? "Day 0"
        : "Day 1"
      : !hasDay0Events && selectedDay === "Day 0"
        ? "Day 1"
        : selectedDay;

  const campusEvents = SCHEDULE_EVENTS.filter((event) => {
    if (event.amritapuriOnly && !hasDec31Events) return false;
    if (event.campuses && (!selectedCampus || !event.campuses.includes(selectedCampus))) {
      return false;
    }
    return true;
  });

  const hasCampusLocations = campusEvents.some((event) =>
    Boolean(getScheduleLocation(event, selectedCampus))
  );

  const filteredEvents =
    activeDay === "All"
      ? campusEvents
      : campusEvents.filter((event) => event.dayLabel === activeDay);

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="py-20 md:py-28 bg-white border-b border-gold/35"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Event Itinerary"
            title="Event Schedule"
            subtitle={
              campusConfig && !hasDec31Events
                ? hasCampusLocations
                  ? `Select a day below to view timings and sessions for ${campusConfig.name} Campus (${hasDay0Events ? "Dec 31 – Jan 2" : "Jan 1 – Jan 2"}).`
                  : `Select a day below to view timings and sessions for ${campusConfig.name} Campus (${hasDay0Events ? "Dec 31 – Jan 2" : "Jan 1 – Jan 2"}). Campus-specific hall locations will be announced soon.`
                : "Select a day below to view timings, sessions, and campus venues."
            }
            align="left"
            headingId="schedule-heading"
          />
        </Reveal>

        {/* User-friendly Day Selector Bar */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Schedule days"
            className={`grid border border-gold/60 divide-y sm:divide-y-0 sm:divide-x divide-gold/45 mb-8 bg-cream/40 ${
              visibleTabs.length === 4
                ? "grid-cols-2 lg:grid-cols-4"
                : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {visibleTabs.map((tab) => {
              const isActive = activeDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDay(tab.id)}
                  className={`text-left px-4 py-3.5 transition-colors duration-200 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? "bg-maroon text-white"
                      : "bg-transparent text-maroon hover:bg-cream"
                  }`}
                >
                  <span className="font-heading font-bold text-sm tracking-wide">
                    {tab.label}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      isActive ? "text-cream/90" : "text-brown-muted"
                    }`}
                  >
                    {tab.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Clean Scannable Agenda List */}
        <div className="border-t-2 border-maroon">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCampus ?? "default"}-${activeDay}`}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
              className="divide-y divide-gold/40 border-b border-gold/55"
            >
              {filteredEvents.map((event) => {
                const location = getScheduleLocation(event, selectedCampus);
                const isFeatured =
                  selectedCampus && event.featuredOverrides?.[selectedCampus] !== undefined
                    ? event.featuredOverrides[selectedCampus]
                    : event.isFeatured;

                return (
                <article
                  key={event.id}
                  className={`py-4 sm:py-5 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-start transition-colors duration-150 ${
                    isFeatured
                      ? "bg-cream/65 border-l-4 border-l-brick"
                      : "bg-white hover:bg-cream/30"
                  }`}
                >
                  {/* Column 1: Time & Date */}
                  <div className="md:col-span-3 flex flex-wrap md:flex-col items-center md:items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-maroon tabular-nums">
                      <Clock
                        className="w-3.5 h-3.5 text-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span>{event.timePlaceholder}</span>
                    </span>

                    {activeDay === "All" && (
                      <span className="text-xs font-medium text-brown-muted">
                        {event.dayLabel} · {event.datePlaceholder}
                      </span>
                    )}
                  </div>

                  {/* Column 2: Title & Description */}
                  <div className="md:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading font-bold text-base text-maroon">
                        {(selectedCampus && event.titleOverrides?.[selectedCampus]) || event.title}
                      </h3>
                      {isFeatured && (
                        <span className="text-xs font-editorial italic text-brick font-semibold">
                          Key Event
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-brown-muted leading-relaxed">
                      {(selectedCampus && event.descriptionOverrides?.[selectedCampus]) || event.description}
                    </p>
                  </div>

                  {/* Column 3: Highlighted Location */}
                  <div className="md:col-span-3 flex md:justify-end items-start pt-0.5">
                    {location === "—" ? (
                      <span className="text-xs text-brown-muted">—</span>
                    ) : location ? (
                      <span className="inline-flex items-center gap-1.5 bg-cream border border-gold/75 px-3 py-1 text-xs font-heading font-semibold text-maroon">
                        <MapPin
                          className="w-3.5 h-3.5 text-brick shrink-0"
                          aria-hidden="true"
                        />
                        <span>{location}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 bg-cream/60 border border-gold/45 px-3 py-1 text-xs font-heading font-medium text-brown-muted">
                        <MapPin
                          className="w-3.5 h-3.5 text-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>Location TBA</span>
                      </span>
                    )}
                  </div>
                </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
