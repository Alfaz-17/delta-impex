"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";

export function TechnologySection({
  heading,
  description,
  secondaryDescription,
  label,
  badgeLabel,
  badgeTitle,
  items,
  image,
}: {
  heading?: string;
  description?: string;
  secondaryDescription?: string;
  label?: string;
  badgeLabel?: string;
  badgeTitle?: string;
  items?: string[];
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-20 border-t border-border">
      {/* Background grid dots */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #1B3A5C 1px, transparent 0)",
          backgroundSize: "2rem 2rem",
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1">
            <FadeInOnScroll>
              <p className="label-tech text-accent mb-3">
                {label || "Workshop & Quality Assurance"}
              </p>
              <h2 className="heading-section text-primary mb-5 uppercase tracking-tight">
                {heading ? (
                  heading.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))
                ) : (
                  <>
                    Overhauling &amp;{" "}
                    <span className="text-accent italic font-medium">
                      NDT Testing.
                    </span>
                  </>
                )}
              </h2>
              <div className="space-y-4 max-w-xl">
                <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                  {description ||
                    "Every engine assembly and spare part sourced near the Alang Ship Recycling Yard undergoes systematic dismantling, thorough cleaning, dimensional metrology, and Non-Destructive Testing (NDT)."}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {secondaryDescription ||
                    "Our workshop capabilities cover cylinder head reconditioning, valve seat grinding, crankshaft crack detection, fuel pump & governor bench verification, and seaworthy export packing for vessels and power plants worldwide."}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-slate-200/80">
                  {(
                    items || [
                      "Main & Auxiliary Engines",
                      "N.D. Testing & Calibration",
                      "Crankshafts & Cylinder Heads",
                      "Turbochargers & Purifiers",
                      "Diesel Generator Sets",
                      "150+ Ports Global Dispatch",
                    ]
                  ).map((item, i) => (
                    <li
                      key={i}
                      className="font-tech text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="/services/ship-engine-overhaul-parts"
                    className="inline-flex items-center gap-2 text-xs font-tech font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
                  >
                    Read Quality Standards <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </FadeInOnScroll>
          </div>

          {/* Image Side */}
          <div className="order-1 lg:order-2">
            <FadeInOnScroll direction="right">
              <div className="relative group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-primary/10 shadow-xl">
                  <Image
                    src={image || "/images/mood/hero-industrial-detail.png"}
                    alt="Precision dimensional inspection and workshop testing of marine engine components"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                </div>

                {/* Technical Badge Overlay */}
                <div className="absolute -bottom-5 left-4 md:-bottom-5 md:-left-5 bg-primary p-4 md:p-5 border border-white/15 shadow-xl hidden sm:block">
                  <p className="font-tech text-[8px] uppercase tracking-[0.25em] text-white/70 mb-1">
                    {badgeLabel || "Inspection Protocol"}
                  </p>
                  <p className="font-display font-bold text-base md:text-lg text-white">
                    {badgeTitle || "NDT & BENCH VERIFIED"}
                  </p>
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
