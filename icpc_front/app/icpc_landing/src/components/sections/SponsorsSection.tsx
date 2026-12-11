import React from "react";
import Image from "next/image";
import { SPONSORS } from "@/app/icpc_landing/src/data/eventData";
import { Reveal, SectionHeading } from "@/app/icpc_landing/src/components/ui/MotionPrimitives";

export function SponsorsSection() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="py-20 md:py-24 bg-cream paper-grain border-b border-gold/40"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Supported By"
            title="Official Sponsors"
            subtitle="Supporting collegiate algorithmic excellence across the ICPC Asia West Amritapuri Regionals 2026."
            align="center"
            withDivider
            headingId="sponsors-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative border border-gold/70 bg-white">
            <div className="bg-maroon text-gold font-heading font-bold text-xs uppercase tracking-widest text-center py-2 border-b border-gold/60">
              Sponsors
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gold/45">
              {SPONSORS.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sponsor.name} — ${sponsor.tier}`}
                  className={`group flex flex-col items-center justify-center p-8 sm:p-10 transition-colors duration-300 ${
                    sponsor.darkSurface
                      ? "bg-maroon-dark hover:bg-maroon"
                      : "bg-white hover:bg-cream/50"
                  }`}
                >
                  <div className="flex items-center justify-center w-full h-28 sm:h-32">
                    <div
                      className={`relative ${
                        sponsor.logoSize === "large"
                          ? "w-56 h-28 sm:w-64 sm:h-32"
                          : "w-44 h-16 sm:w-48 sm:h-18"
                      }`}
                    >
                      <Image
                        src={sponsor.logoSrc}
                        alt={sponsor.name}
                        fill
                        sizes={sponsor.logoSize === "large" ? "256px" : "192px"}
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span
                    className={`mt-6 inline-flex items-center justify-center px-4 py-1.5 border text-xs font-heading font-bold tracking-widest uppercase text-center transition-colors duration-200 ${
                      sponsor.darkSurface
                        ? "bg-gold text-maroon-dark border-gold-muted group-hover:bg-gold-muted"
                        : "bg-maroon text-gold border-gold group-hover:bg-maroon-dark"
                    }`}
                  >
                    {sponsor.tier}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-brown-muted">
            Additional regional and institutional partners will be listed as confirmed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
