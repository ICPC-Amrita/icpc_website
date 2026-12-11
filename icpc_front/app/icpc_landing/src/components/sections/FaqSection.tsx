import React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/app/icpc_landing/src/data/eventData";
import { Reveal, SectionHeading } from "@/app/icpc_landing/src/components/ui/MotionPrimitives";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Guidelines"
              title="Frequently Asked Questions"
              subtitle="Key details for participating teams and coaches."
              align="left"
              headingId="faq-heading"
            />
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="heritage-accordion divide-y divide-gold/45 border-y border-gold/55">
              {FAQ_ITEMS.map((item) => (
                <details key={item.id} className="group py-1">
                  <summary className="list-none cursor-pointer flex items-center justify-between gap-4 py-4.5 text-left font-heading font-semibold text-base sm:text-lg text-maroon hover:text-brick transition-colors">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="accordion-chevron w-4 h-4 text-maroon shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-5 pt-0.5 pr-6 text-sm sm:text-base text-brown-muted leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
