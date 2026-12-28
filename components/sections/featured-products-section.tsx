"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { m } from "framer-motion";

interface FeaturedProductsSectionProps {
  divisionSlug?: string;
  hideTabs?: boolean;
  featuredOnly?: boolean;
  title?: string;
  subtitle?: string;
  isDark?: boolean;
  viewAllText?: string;
  technicalDetailsText?: string;
  emptyText?: string;
  initialProducts?: any[];
}

export function FeaturedProductsSection({
  divisionSlug = "marine-industrial",
  featuredOnly = false,
  title = "Marine Engineering.",
  subtitle = "Featured Inventory.",
  isDark = true,
  viewAllText,
  technicalDetailsText,
  emptyText,
  initialProducts = [],
}: FeaturedProductsSectionProps) {
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(initialProducts.length === 0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchProducts() {
      if (initialProducts.length > 0 && products === initialProducts) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const targetSlug = divisionSlug || "marine-industrial";
        let url = `/api/products?divisionSlug=${targetSlug}&limit=12`;
        if (featuredOnly) {
          url += "&isFeatured=true";
        }

        const res = await fetch(url);
        const data = await res.json();
        let loadedProducts = Array.isArray(data)
          ? data
          : Array.isArray(data?.products)
            ? data.products
            : [];

        // UX fallback: if no featured products are marked yet, show latest items.
        if (!loadedProducts.length && featuredOnly) {
          const fallbackRes = await fetch(`/api/products?divisionSlug=${targetSlug}&limit=12`);
          const fallbackData = await fallbackRes.json();
          loadedProducts = Array.isArray(fallbackData)
            ? fallbackData
            : Array.isArray(fallbackData?.products)
              ? fallbackData.products
              : [];
        }

        setProducts(loadedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, [divisionSlug, featuredOnly]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth * 0.8
          : scrollLeft + clientWidth * 0.8;

      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  const titleWords = title.trim().split(" ");
  const titleLead = titleWords.slice(0, -1).join(" ");
  const titleTail = titleWords.slice(-1)[0] || "";

  return (
    <section
      className={`py-14 md:py-20 overflow-hidden relative ${
        isDark ? "bg-primary text-white" : "bg-background text-foreground"
      }`}
    >
      {isDark && (
        <>
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 translate-x-1/2 pointer-events-none" />
        </>
      )}

      {/* Header */}
      <div className="section-container mb-8 md:mb-10 relative z-10">
        <FadeInOnScroll>
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8 ${
              isDark ? "border-white/10" : "border-border/60"
            }`}
          >
            <div className="max-w-xl">
              <p
                className={`label-tech uppercase tracking-[0.3em] mb-3 ${
                  isDark ? "text-accent-blue" : "text-accent"
                }`}
              >
                {subtitle}
              </p>
              <h2 className="heading-section uppercase tracking-tight">
                {titleLead}{" "}
                <span
                  className={`${
                    isDark ? "text-accent-blue" : "text-accent"
                  } italic font-medium`}
                >
                  {titleTail}
                </span>
              </h2>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6">
              <Link
                href={`/products?divisionSlug=${divisionSlug || "marine-industrial"}`}
                className={`group flex items-center gap-2 text-[10px] font-tech font-bold uppercase tracking-widest transition-colors ${
                  isDark
                    ? "text-white/70 hover:text-accent-blue"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {viewAllText || "View Full Directory"}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => scroll("left")}
                  className={`w-10 h-10 rounded-none border flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? "border-white/15 text-white hover:bg-white hover:text-primary"
                      : "border-border text-foreground hover:bg-primary hover:text-white"
                  }`}
                  aria-label="Scroll Left"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() => scroll("right")}
                  className={`w-10 h-10 rounded-none border flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? "border-white/15 text-white hover:bg-white hover:text-primary"
                      : "border-border text-foreground hover:bg-primary hover:text-white"
                  }`}
                  aria-label="Scroll Right"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>

      {/* Horizontal Scroller */}
      <div className="relative z-10">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 md:gap-8 px-[5%] md:px-[6%] pb-4 snap-x snap-mandatory no-scrollbar"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {isLoading ? (
            <div className="flex gap-6 md:gap-8 w-full">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="flex-none w-[250px] md:w-[285px] space-y-4"
                >
                  <div
                    className={`aspect-square w-full ${
                      isDark ? "bg-white/5" : "bg-slate-100"
                    } animate-pulse rounded-none`}
                  />
                  <div className="space-y-3 px-1">
                    <div
                      className={`h-3 w-24 ${
                        isDark ? "bg-white/10" : "bg-slate-100"
                      } animate-pulse`}
                    />
                    <div
                      className={`h-5 w-full ${
                        isDark ? "bg-white/10" : "bg-slate-100"
                      } animate-pulse`}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : !Array.isArray(products) || products.length === 0 ? (
            <div
              className={`w-full text-center py-16 border border-dashed rounded-none opacity-60 ${
                isDark ? "border-white/20" : "border-border"
              }`}
            >
              <p className="font-tech text-[10px] uppercase tracking-[0.3em]">
                {emptyText || "Establishing Catalog Sync..."}
              </p>
            </div>
          ) : (
            products.map((product, index) => (
              <m.div
                key={product._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                className="flex-none w-[250px] md:w-[285px] snap-start transform-gpu"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group relative block"
                >
                  <div
                    className={`relative aspect-square overflow-hidden rounded-none border p-6 flex items-center justify-center transition-all duration-300 ${
                      isDark
                        ? "bg-white/5 border-white/10 group-hover:border-accent-blue/50"
                        : "bg-white border-slate-200/80 group-hover:border-accent/50 shadow-sm hover:shadow-lg"
                    }`}
                  >
                    <div
                      className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 2px 2px, rgba(27,58,92,0.4) 1px, transparent 0)",
                        backgroundSize: "1.25rem 1.25rem",
                      }}
                    />

                    <div className="relative w-full h-full transform transition-all duration-500 group-hover:scale-105 will-change-transform">
                      <Image
                        src={product.imageUrl || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 250px, 285px"
                      />
                    </div>
                  </div>

                  <div className="mt-4 px-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`h-px w-4 ${
                          isDark ? "bg-accent-blue/50" : "bg-accent/40"
                        }`}
                      />
                      <p
                        className={`font-tech text-[9px] font-bold uppercase tracking-[0.2em] transition-colors ${
                          isDark
                            ? "text-accent-blue group-hover:text-white"
                            : "text-accent group-hover:text-primary"
                        }`}
                      >
                        {product.category?.name || "Marine Equipment"}
                      </p>
                    </div>

                    <h3
                      className={`font-display font-bold text-base md:text-lg leading-snug transition-colors duration-300 line-clamp-2 min-h-[2.75rem] ${
                        isDark
                          ? "text-white group-hover:text-accent-blue"
                          : "text-primary group-hover:text-accent"
                      }`}
                    >
                      {product.name}
                    </h3>

                    <div
                      className={`mt-3 flex items-center justify-between text-[10px] font-tech font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                        isDark
                          ? "text-white/60 group-hover:text-accent-blue"
                          : "text-primary/60 group-hover:text-accent"
                      }`}
                    >
                      <span>{technicalDetailsText || "Technical Details"}</span>
                      <ArrowRight
                        size={13}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </Link>
              </m.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
