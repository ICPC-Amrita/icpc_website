import React from "react";
import { Code2, Users, Compass, Globe, Award } from "lucide-react";
import { HIGHLIGHTS, HighlightItem } from "@/app/icpc_landing/src/data/eventData";
import { Reveal, SectionHeading } from "@/app/icpc_landing/src/components/ui/MotionPrimitives";
import { MandalaCorner } from "@/app/icpc_landing/src/components/decorative/MandalaCorner";

const ICON_MAP: Record<HighlightItem["iconName"], React.ElementType> = {
  code: Code2,
  users: Users,
  compass: Compass,
  globe: Globe,
  award: Award,
};

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="relative overflow-hidden py-20 md:py-28 bg-maroon text-cream border-b-2 border-gold/60"
    >
      <MandalaCorner
        variant="outline"
        position="bottom-left"
        className="hidden md:block absolute bottom-0 left-0 w-44 h-44 opacity-20"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Editorial Intro */}
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Pillars of the Contest"
              title="Competition Highlights"
              subtitle="International academic standards, algorithmic depth, and collegiate teamwork."
              align="left"
              tone="dark"
              headingId="highlights-heading"
            />
          </Reveal>

          {/* Right 2-Column Editorial Index on Deep Maroon */}
          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-gold/45">
              {HIGHLIGHTS.map((item) => {
                const Icon = ICON_MAP[item.iconName];
                return (
                  <div
                    key={item.id}
                    className="border-b border-gold/35 sm:odd:border-r sm:odd:border-gold/30 py-6 sm:px-6 first:sm:pl-0 sm:odd:pl-0 sm:even:pr-0"
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <Icon
                        className="w-4 h-4 text-gold shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-editorial italic text-base text-gold-muted">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-base text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-cream/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
