"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe } from "lucide-react";
import { STATIC_CATEGORIES } from "@/lib/categories";

export function CategoryScrollerSection({
  categoryLabel,
}: {
  categoryLabel?: string;
}) {
  const categories = STATIC_CATEGORIES;
  const marqueeItems = [
    ...categories,
    ...categories,
    ...categories,
    ...categories,
  ];

  return (
    <section
      id="product-categories"
      className="relative w-full bg-background border-b border-border/60 py-8 md:py-10 overflow-hidden"
    >
      {/* Header */}
      <div className="section-container mb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <span className="h-px w-8 bg-accent shrink-0" />
            <p className="font-tech text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
              {categoryLabel || "Our Product Categories"}
            </p>
            <span className="h-px flex-1 bg-border/80 hidden sm:block" />
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 font-tech text-[9px] font-bold uppercase tracking-[0.2em] text-primary hover:text-accent transition-colors shrink-0"
          >
            All Categories <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Infinite Smooth Scroller (No Card Backgrounds) */}
      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 md:w-28 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 md:w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="marquee-track-right flex w-max">
          {marqueeItems.map((category, i) => (
            <Link
              key={`${category.slug}-${i}`}
              href={`/products?category=${category.slug}`}
              className="group flex flex-col items-center gap-2.5 text-center transition-all duration-300 flex-shrink-0 pr-8 sm:pr-12 md:pr-14"
            >
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
                {category.imageUrl ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={category.imageUrl}
                      alt={category.name}
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-110"
                      sizes="(max-width: 640px) 96px, 112px"
                      priority={i < 6}
                    />
                  </div>
                ) : (
                  <Globe className="w-8 h-8 text-primary/50 group-hover:text-accent transition-colors" />
                )}
              </div>
              <span className="font-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-primary group-hover:text-accent transition-colors whitespace-nowrap">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
