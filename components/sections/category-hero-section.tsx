"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { m } from "framer-motion";

export function CategoryHeroSection({
  heading,
  subheading,
  bgImage,
}: {
  heading?: string;
  subheading?: string;
  bgImage?: string;
  categoryLabel?: string;
}) {
  return (
    <section className="relative w-full h-[100dvh] min-h-[520px] overflow-hidden flex flex-col justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage || "/images/hero-warehouse.png"}
          alt="Marine engine spare parts, crankshafts, and industrial machinery warehouse"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Slight uniform overlay across the entire hero section */}
        <div className="absolute inset-0 bg-[#081020]/35" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full section-container pt-20 pb-12">
        <m.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
            <span className="font-tech text-[9px] font-bold uppercase tracking-[0.22em] text-white/90">
              Bhavnagar &amp; Alang • Global Export
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] uppercase leading-[1.06] tracking-tight drop-shadow-md">
              {heading ? (
                heading.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))
              ) : (
                <>
                  Marine &amp; <br />
                  <span className="text-accent-blue italic">Industrial</span>{" "}
                  <br />
                  Suppliers
                </>
              )}
            </h1>
            <p className="text-slate-100/90 text-sm sm:text-[15px] max-w-md leading-relaxed font-normal drop-shadow-sm">
              {subheading ||
                "Tested new, reconditioned, and reusable marine propulsion engines, diesel generator sets, crankshafts, and ship spare parts."}
            </p>
          </div>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/products"
              className="px-6 py-3 bg-accent text-white font-display font-bold uppercase text-[11px] tracking-widest transition-all hover:bg-accent-blue shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 group"
            >
              Explore Inventory
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-white/35 bg-white/10 text-white backdrop-blur-sm font-display font-bold uppercase text-[11px] tracking-widest hover:bg-white hover:text-primary transition-all"
            >
              Request Quote
            </Link>
          </m.div>
        </m.div>
      </div>

      {/* Bottom Scroll Cue */}
      <a
        href="#product-categories"
        aria-label="Scroll to product categories"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors"
      >
        <span className="font-tech text-[8px] font-bold uppercase tracking-[0.3em]">
          Explore Categories
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
