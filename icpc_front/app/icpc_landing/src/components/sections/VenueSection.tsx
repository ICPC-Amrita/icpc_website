"use client";

import React from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { VENUE_CONTENT } from "@/app/icpc_landing/src/data/eventData";
import { Reveal, SectionHeading } from "@/app/icpc_landing/src/components/ui/MotionPrimitives";
import { MandalaCorner } from "@/app/icpc_landing/src/components/decorative/MandalaCorner";
import { useCampus } from "@/app/icpc_landing/src/context/CampusContext";

export function VenueSection() {
  const { campusConfig } = useCampus();

  const activeVenue = campusConfig
    ? campusConfig.venue
    : {
        ...VENUE_CONTENT,
        mapSummary: "Amrita Vishwa Vidyapeetham, Amritapuri, Kollam, Kerala.",
        mapUrl: "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Amritapuri",
      };

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative overflow-hidden py-20 md:py-28 bg-maroon text-cream border-y-2 border-gold/60"
    >
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="hidden md:block absolute top-0 right-0 w-44 h-44 opacity-20"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Venue & Travel Details */}
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={VENUE_CONTENT.eyebrow}
              title={VENUE_CONTENT.heading}
              align="left"
              tone="dark"
              headingId="venue-heading"
            />

            <h3 className="font-heading font-bold text-lg sm:text-xl text-white mb-3">
              {activeVenue.venueName}
            </h3>

            <p className="text-cream/85 text-sm md:text-base leading-relaxed mb-6">
              {activeVenue.institutionDetails}
            </p>

            <address className="not-italic border-l-2 border-gold pl-4 py-1 text-sm text-cream/90 space-y-0.5 mb-8">
              {activeVenue.addressLines.map((line, i) => (
                <p key={i} className={i === 0 ? "font-semibold text-white" : ""}>
                  {line}
                </p>
              ))}
            </address>

            <div className="border-t border-gold/40 pt-5">
              <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold mb-4">
                Travel &amp; Accommodation
              </h4>
              <dl className="divide-y divide-gold/25">
                {activeVenue.travelNotes.map((note) => (
                  <div
                    key={note.mode}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                  >
                    <dt className="text-xs font-heading font-semibold tracking-wide text-gold-muted w-24 shrink-0">
                      {note.mode}
                    </dt>
                    <dd className="text-sm text-cream/80 leading-relaxed">
                      {note.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Clean Architectural Map Frame */}
          <Reveal className="lg:col-span-6 lg:pt-4" delay={0.08}>
            <div className="bg-cream border border-gold/70 p-3 text-brown">
              <div className="min-h-[340px] bg-white border border-gold/40 flex flex-col items-center justify-center p-8 text-center">
                <MapPin
                  className="w-6 h-6 text-maroon mb-3"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <p className="font-heading font-bold text-sm text-maroon tracking-wide mb-2">
                  Campus Location Map
                </p>
                <p className="text-sm text-brown-muted max-w-xs mb-6 leading-relaxed">
                  {activeVenue.mapSummary}
                </p>
                <a
                  href={activeVenue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-white font-heading font-semibold text-xs tracking-wide px-6 py-3 border border-gold/50 transition-colors duration-200"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
