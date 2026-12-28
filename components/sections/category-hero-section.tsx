"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe } from "lucide-react";
import { m } from "framer-motion";
import { STATIC_CATEGORIES } from "@/lib/categories";

export function CategoryHeroSection({
  heading,
  subheading,
  bgImage,
  categoryLabel,
}: {
  heading?: string;
  subheading?: string;
  bgImage?: string;
  categoryLabel?: string;
}) {
  const categories = STATIC_CATEGORIES;

  return (
    <section className="relative w-full min-h-[640px] h-[95dvh] max-h-[920px] overflow-hidden flex flex-col justify-between">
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
        {/* Overlay for navigation and text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-start justify-center text-left px-6 md:px-12 lg:px-24 pt-24 pb-6">
        <m.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl space-y-4"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
            <span className="font-tech text-[9px] font-bold uppercase tracking-[0.25em] text-slate-200">
              Bhavnagar &amp; Alang • Global Export
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-bold text-slate-100 text-3xl sm:text-4xl md:text-5xl uppercase leading-[0.98] tracking-tight drop-shadow-lg">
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
            <p className="text-slate-200/90 text-xs sm:text-sm md:text-base max-w-lg pt-1 leading-relaxed drop-shadow">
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
              className="px-6 py-3 bg-accent text-white font-display font-bold uppercase text-[10px] tracking-widest transition-all hover:bg-accent-blue shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 group"
            >
              Explore Inventory
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-white/25 bg-black/25 text-slate-100 backdrop-blur-md font-display font-bold uppercase text-[10px] tracking-widest hover:bg-white hover:text-primary transition-all"
            >
              Request Quote
            </Link>
          </m.div>
        </m.div>
      </div>

      {/* Bottom Category Display */}
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.8 }}
        className="relative z-10 w-full bg-gradient-to-t from-black/95 via-black/70 to-transparent pb-5 pt-6 overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-6 mb-4">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-accent/40" />
            <p className="font-tech text-[9px] font-bold uppercase tracking-[0.3em] text-accent-blue">
              {categoryLabel || "Our Product Categories"}
            </p>
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>

        {/* Marquee Container */}
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />

          <div className="marquee-track-right flex w-max">
            {[...categories, ...categories, ...categories, ...categories].map(
              (category, i) => (
                <Link
                  key={`${category.slug}-${i}`}
                  href={`/products?category=${category.slug}`}
                  className="group flex flex-col items-center gap-2 text-center transition-all duration-300 flex-shrink-0 pr-8 md:pr-12"
                >
                  <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center transition-all duration-300 bg-white shadow-lg rounded-2xl border border-white group-hover:border-accent-blue group-hover:scale-105">
                    {category.imageUrl ? (
                      <div className="relative w-full h-full p-2.5">
                        <Image
                          src={category.imageUrl}
                          alt={category.name}
                          fill
                          className="object-contain transition-all duration-300 group-hover:scale-110"
                          sizes="(max-width: 768px) 80px, 96px"
                          priority={i < 6}
                        />
                      </div>
                    ) : (
                      <Globe className="w-8 h-8 text-accent/60 group-hover:text-accent transition-colors" />
                    )}
                  </div>
                  <span className="font-tech text-[9px] font-bold uppercase tracking-[0.18em] text-slate-200 group-hover:text-accent-blue transition-colors drop-shadow-sm px-1 whitespace-nowrap">
                    {category.name}
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </m.div>
    </section>
  );
}
