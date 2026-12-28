"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { SITE_INFO } from "@/lib/site";

function BrandItem({ imageUrl, name }: { imageUrl: string; name: string }) {
  return (
    <div className="brand-marquee-item flex-shrink-0 flex items-center justify-center mx-6 md:mx-10">
      <div className="relative h-10 w-24 md:h-14 md:w-32 lg:h-16 lg:w-36">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 96px, (max-width: 1024px) 128px, 144px"
        />
      </div>
    </div>
  );
}

export function BrandsMarquee({
  brands: initialBrands,
}: {
  brands?: { imageUrl: string; name: string }[];
}) {
  const defaultBrands = [
    { imageUrl: "/brands/Screenshot 2026-02-08 115904.png", name: "DEUTZ" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115911.png", name: "MTU" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115918.png", name: "MAN B&W" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115925.png", name: "HANSHIN DIESEL" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115930.png", name: "VOLVO PENTA" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115936.png", name: "CUMMINS MARINE" },
    { imageUrl: "/brands/Screenshot 2026-02-08 115948.png", name: "PERKINS" },
    { imageUrl: "/brands/Screenshot 2026-02-08 120007.png", name: "CAT" },
  ];

  const brands = initialBrands && initialBrands.length > 0 ? initialBrands : defaultBrands;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const duplicatedBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <section
      ref={sectionRef}
      id="brands"
      className="relative bg-background overflow-hidden py-10 md:py-14 border-t border-border/60"
    >
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      {/* Section Label */}
      <div
        className="text-center mb-6 md:mb-8 px-6"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <p className="label-tech !text-muted-foreground mb-2">
          OEM Marine &amp; Industrial Manufacturers Supported
        </p>
        <div className="mx-auto h-px w-12 bg-gradient-to-r from-transparent via-muted-foreground/40 to-transparent" />
      </div>

      {/* Marquee Row 1 */}
      <div
        className="relative mb-4"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
        }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-10 md:w-28 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 md:w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="marquee-track-left flex w-max">
          {duplicatedBrands.map((brand, i) => (
            <BrandItem key={`row1-${i}`} imageUrl={brand.imageUrl} name={brand.name} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 */}
      <div
        className="relative mb-8"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s",
        }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-10 md:w-28 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 md:w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="marquee-track-right flex w-max">
          {duplicatedBrands.map((brand, i) => (
            <BrandItem key={`row2-${i}`} imageUrl={brand.imageUrl} name={brand.name} />
          ))}
        </div>
      </div>

      {/* SEO Supported OEM Brands Tags */}
      <div className="section-container">
        <div className="flex flex-wrap justify-center gap-2">
          {SITE_INFO.supportedBrands.map((brand) => (
            <span
              key={brand}
              className="px-3 py-1 bg-slate-50 border border-slate-200/80 text-[10px] font-tech font-bold uppercase tracking-wider text-primary/70"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
