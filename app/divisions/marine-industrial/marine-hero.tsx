"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";

export function MarineDivisionHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      ref={heroRef}
      className="relative h-[46vh] min-h-[340px] max-h-[460px] pt-16 flex items-center justify-center overflow-hidden bg-foreground"
    >
      <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
        <Image
          src="/images/marine-parts-clean.png"
          alt="Marine engine spare parts and propulsion machinery"
          fill
          className="object-cover opacity-55 contrast-125 saturate-[0.85]"
          priority
        />
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />
      </motion.div>

      <div
        className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        style={{
          textShadow:
            "0 2px 30px rgba(0,0,0,0.8), 0 1px 4px rgba(0,0,0,0.5)",
        }}
      >
        <FadeInOnScroll>
          <p className="label-tech text-accent-blue mb-3 drop-shadow uppercase tracking-[0.35em]">
            Core Division
          </p>
          <h1 className="heading-section md:text-4xl lg:text-5xl text-white uppercase drop-shadow-xl">
            Marine &amp; Industrial{" "}
            <span className="text-accent-blue italic font-medium">
              Global Sourcing.
            </span>
          </h1>
          <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto mt-3">
            New, reconditioned, and reusable marine propulsion engines, diesel
            generator sets, crankshafts, and ship machinery spare parts.
          </p>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
