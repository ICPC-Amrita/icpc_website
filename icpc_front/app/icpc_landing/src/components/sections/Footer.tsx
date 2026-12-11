import React from "react";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/app/icpc_landing/src/data/eventData";
import { MandalaCorner } from "@/app/icpc_landing/src/components/decorative/MandalaCorner";

export function Footer() {

  return (
    <footer
      id="contact"
      className="relative bg-maroon text-cream overflow-hidden pt-16 md:pt-20 border-t-4 border-gold"
    >
      {/* Subtle Bottom-Left & Top-Right Lotus Mandalas on Maroon */}
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="hidden md:block absolute top-0 right-0 w-44 h-44 opacity-25"
      />
      <MandalaCorner
        variant="outline"
        position="bottom-left"
        className="hidden sm:block absolute bottom-0 left-0 w-40 h-40 opacity-25"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          {/* Logos & Identity */}
          <div className="md:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-4 bg-cream px-4 py-2.5 border border-gold/60">
              <div className="relative h-9 w-32">
                <Image
                  src="/images/logos/amrita.png"
                  alt="Amrita Vishwa Vidyapeetham"
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
              <span className="h-6 w-px bg-brown/30" aria-hidden="true" />
              <div className="relative h-9 w-16">
                <Image
                  src="/images/logos/icpc-foundation.png"
                  alt="ICPC Foundation"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
            </div>

            <div>
              <h2 className="font-heading font-bold text-lg text-white tracking-wide">
                ICPC Asia West Amritapuri Regionals 2026
              </h2>
              <p className="mt-2 text-sm text-cream/80 leading-relaxed max-w-md">
                Hosted by {SITE_META.hostInstitution}, in association with the ICPC Foundation.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-gold mb-4 pb-2 border-b border-gold/30">
              Navigation
            </h3>
            <nav aria-label="Footer">
              <ul className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm font-medium text-cream/85 hover:text-gold transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="text-sm font-medium text-cream/85 hover:text-gold transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact & Official Links */}
          <div className="md:col-span-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-gold mb-4 pb-2 border-b border-gold/30">
              Regional Desk &amp; Links
            </h3>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_META.contactEmailPlaceholder}`}
                  className="text-cream hover:text-gold underline underline-offset-4 transition-colors"
                >
                  {SITE_META.contactEmailPlaceholder}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href="https://icpc.global/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream hover:text-gold underline underline-offset-4"
                  >
                    ICPC Global
                  </a>
                  <a
                    href="https://www.amrita.edu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream hover:text-gold underline underline-offset-4"
                  >
                    Amrita University
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="relative z-10 bg-maroon-dark text-cream/85 py-4 px-4 border-t border-gold/30">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-center sm:text-left">
          <p>
            © 2026 ICPC Asia West Amritapuri Regionals · Hosted by Amrita Vishwa Vidyapeetham.
          </p>
          <p className="text-gold-muted">
            ICPC &amp; ICPC Foundation marks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
