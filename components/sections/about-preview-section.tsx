"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { SITE_INFO } from "@/lib/site";

interface AboutPreviewSectionProps {
  isDark?: boolean;
  label?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  secondaryText?: string;
  experience?: string;
  experienceLabel?: string;
  image?: string;
}

export function AboutPreviewSection({
  isDark = true,
  label,
  title,
  subtitle,
  description,
  secondaryText,
  experience,
  experienceLabel,
  image,
}: AboutPreviewSectionProps) {
  return (
    <section
      className={`py-14 md:py-20 relative overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-primary" : "bg-background"
      }`}
    >
      {/* Background patterns */}
      <div
        className={`absolute inset-0 ${isDark ? "opacity-5" : "opacity-[0.03]"}`}
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${
            isDark ? "white" : "#1B3A5C"
          } 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className={`absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 translate-x-1/2 pointer-events-none ${
          isDark ? "opacity-100" : "opacity-20"
        }`}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image Side */}
          <FadeInOnScroll direction="right">
            <div className="relative group">
              <div
                className={`relative aspect-[4/3] rounded-none overflow-hidden border shadow-2xl transition-all duration-700 ${
                  isDark ? "border-white/10" : "border-primary/10"
                }`}
              >
                <Image
                  src={image || "/warehouse.png"}
                  alt="Delta Impex Marine Engine & Spare Parts Warehouse in Bhavnagar"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Experience Badge */}
              <div
                className={`absolute -bottom-5 right-4 md:-bottom-6 md:-right-6 p-5 md:p-6 hidden sm:block border shadow-2xl transition-all duration-500 ${
                  isDark
                    ? "bg-background border-border"
                    : "bg-primary border-white/10"
                }`}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
                <span
                  className={`font-display font-bold text-3xl md:text-4xl block leading-none ${
                    isDark ? "text-primary" : "text-white"
                  }`}
                >
                  {experience || "20"}
                  <span className="text-accent">+</span>
                </span>
                <span
                  className={`font-tech text-[9px] uppercase font-bold tracking-[0.25em] block mt-2 ${
                    isDark ? "text-accent" : "text-white/70"
                  }`}
                >
                  {experienceLabel || "Years Industry Expertise"}
                </span>
              </div>
            </div>
          </FadeInOnScroll>

          {/* Content Side */}
          <div className="flex flex-col justify-center space-y-6">
            <FadeInOnScroll>
              <p className="label-tech text-accent-blue mb-3">
                {label || "The Delta Impex Legacy"}
              </p>
              <h2
                className={`heading-section mb-4 uppercase tracking-tight ${
                  isDark ? "text-white" : "text-primary"
                }`}
              >
                {title || "Marine Expertise."}{" "}
                <br />
                <span className="text-accent-blue italic font-medium">
                  {subtitle || "Industrial Reliability."}
                </span>
              </h2>
              <div className="space-y-4">
                <p
                  className={`text-base md:text-lg leading-relaxed ${
                    isDark ? "text-white/85" : "text-slate-600"
                  }`}
                >
                  {description ||
                    "Internationally recognized stockist and exporter from India for New, Reconditioned, and Second-hand Marine Propulsion Engines, Generator Sets, and Ship Spare Parts."}
                </p>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? "text-white/65" : "text-slate-500"
                  }`}
                >
                  {secondaryText ||
                    `Established in ${SITE_INFO.establishedYear} in ${SITE_INFO.sourcingHub}, our experienced team handles dismantling, inspection, N.D. testing, and global export to ${SITE_INFO.portsServed}.`}
                </p>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.15}>
              <div className="flex flex-wrap gap-2.5">
                {["New OEM Surplus", "Reconditioned", "Used / Reusable", "NDT Inspected"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className={`btn-text px-3.5 py-1.5 transition-colors ${
                        isDark
                          ? "bg-white/10 text-white border border-white/15"
                          : "bg-primary/5 text-primary border border-primary/15"
                      }`}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/about"
                  className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-none font-display font-bold uppercase text-xs tracking-widest transition-all shadow-lg group ${
                    isDark
                      ? "bg-white text-primary hover:bg-accent-blue hover:text-white"
                      : "bg-primary text-white hover:bg-accent"
                  }`}
                >
                  About Delta Impex
                  <ChevronRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/services"
                  className={`text-xs font-tech font-bold uppercase tracking-widest transition-colors ${
                    isDark
                      ? "text-accent-blue hover:text-white"
                      : "text-accent hover:text-primary"
                  }`}
                >
                  Explore Capabilities →
                </Link>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
