"use client";

import { motion } from "framer-motion";

export function NewArrivalsHero() {
  return (
    <section className="bg-primary pt-28 pb-14 md:pt-32 md:pb-16 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <p className="label-tech text-accent-blue mb-3 uppercase tracking-[0.35em]">
            Inventory Update
          </p>
          <h1 className="heading-section md:text-4xl text-white uppercase tracking-tight">
            New{" "}
            <span className="text-accent-blue italic font-medium">
              Arrivals
            </span>{" "}
            &amp; Technical Stock.
          </h1>
          <p className="text-sm md:text-base text-white/75 max-w-2xl mt-4 border-l-2 border-accent pl-4">
            Explore our latest additions in marine propulsion engines, diesel
            generator sets, and verified machinery spares ready for global
            dispatch from Bhavnagar &amp; Alang, India.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
