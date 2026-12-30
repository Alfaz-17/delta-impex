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
    <section className="relative w-full h-[100dvh] min-h-[540px] overflow-hidden flex flex-col justify-center">
      {/* Background Images (Responsive Mobile & Desktop) */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage || "/images/hero-mobile.jpeg"}
          alt="Marine propulsion engines, diesel generator sets, crankshafts, and ship spare parts yard"
          fill
          sizes="100vw"
          className="object-cover object-bottom md:hidden"
          priority
        />
        <Image
          src={bgImage || "/images/hero.jpeg"}
          alt="Marine propulsion engines, diesel generator sets, crankshafts, and ship spare parts yard"
          fill
          sizes="100vw"
          className="hidden md:block object-cover object-bottom"
          priority
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full section-container pt-24 pb-16 md:pt-20 md:pb-12">
        <m.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl space-y-5"
        >
          <div className="space-y-3">
            <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] uppercase leading-[1.06] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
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
            <p className="text-white text-sm sm:text-[15px] max-w-md leading-relaxed font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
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
              className="px-6 py-3 border border-white/50 bg-black/35 text-white backdrop-blur-sm font-display font-bold uppercase text-[11px] tracking-widest hover:bg-white hover:text-primary transition-all shadow-lg"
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
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/90 hover:text-white transition-colors drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
      >
        <span className="font-tech text-[8px] font-bold uppercase tracking-[0.3em]">
          Explore Categories
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
