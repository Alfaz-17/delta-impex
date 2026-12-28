"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, Globe, Clock, CheckCircle2, Waves, Factory, Zap, Wrench } from "lucide-react";
import Image from "next/image";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { SITE_INFO } from "@/lib/site";

export default function AboutContent({
  initialData,
  footerData,
}: {
  initialData?: any;
  footerData?: any;
}) {
  const values = initialData?.values || [
    {
      title: "Tested & Verified",
      description:
        "Every spare part undergoes systematic cleaning, N.D. testing, and dimensional inspection before dispatch.",
    },
    {
      title: "Worldwide Shipping",
      description:
        "Fast container and air-freight delivery to 150+ major maritime ports and industrial plants globally.",
    },
    {
      title: "Expert Knowledge",
      description:
        "Backed by 20+ years of domain expertise in marine propulsion engines, diesel generator sets, and heavy machinery.",
    },
    {
      title: "Ready Stock Advantage",
      description:
        "Strategic proximity to Alang Ship Recycling Yard ensures genuine OEM spares and urgent breakdown support.",
    },
  ];

  const getIcon = (title: string) => {
    if (title.includes("Tested")) return CheckCircle2;
    if (title.includes("Shipping")) return Globe;
    if (title.includes("Knowledge")) return Users;
    return Clock;
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />

      <div className="font-sans">
        {/* Hero Section */}
        <section className="relative min-h-[380px] md:min-h-[440px] pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#020617]">
          <div className="absolute inset-0 z-0">
            <Image
              src={initialData?.heroImageUrl || "/about-hero.png"}
              alt="About Delta Impex Marine & Industrial Supply"
              fill
              priority
              className="object-cover opacity-45 contrast-115"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/85 via-[#020617]/75 to-[#020617]" />
          </div>

          <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="label-tech mb-3 block text-accent-blue">
                {initialData?.heroLabel || "Proven Maritime Excellence"}
              </span>
              <h1 className="heading-section md:text-4xl lg:text-5xl text-white mb-4 uppercase tracking-tight">
                {initialData?.title || "About DELTA Impex"}
              </h1>
              <p className="text-sm md:text-base text-white/85 max-w-2xl mx-auto">
                {initialData?.heroSubtitle ||
                  "Stockist & Exporter of Marine Engines, Diesel Generator Sets & Genuine Ship Machinery Spares"}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Profile & Legacy */}
        <section className="py-12 md:py-16 bg-background">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h2 className="label-tech text-accent">
                  {initialData?.legacyLabel || "Our Legacy"}
                </h2>
                <h3 className="heading-section uppercase tracking-tight text-primary">
                  {initialData?.legacyTitle || (
                    <>
                      Carrying the{" "}
                      <span className="text-accent italic font-medium">
                        Legacy
                      </span>{" "}
                      Forward
                    </>
                  )}
                </h3>
                <div className="text-sm md:text-base text-slate-600 space-y-4 leading-relaxed">
                  <p>
                    {initialData?.missionStatement ||
                      "Delta Impex is a Bhavnagar-based marine and industrial equipment supplier operating close to the Alang Ship Recycling Yard in Gujarat, India."}
                  </p>
                  <p>
                    {initialData?.legacyDescription2 ||
                      `Established in ${SITE_INFO.establishedYear} and driven by ${SITE_INFO.experienceYears} years of hands-on marine engineering experience, we source, inspect, recondition, and export propulsion engines, auxiliary generators, and critical ship spare parts worldwide.`}
                  </p>
                  <p>
                    {initialData?.legacyDescription3 ||
                      "Our commitment is built on transparent technical condition reports, fair pricing, and rapid global logistics so shipowners and industrial plants minimize costly downtime."}
                  </p>
                </div>
              </motion.div>

              {/* Right Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative group"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xl border border-border">
                  <Image
                    src="/warehouse.png"
                    alt="Delta Impex Marine Engine & Spare Parts Stock in Bhavnagar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                <div className="absolute -bottom-5 right-4 md:-bottom-6 md:-right-6 bg-primary p-5 md:p-6 hidden sm:block border border-white/10 shadow-2xl">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
                  <span className="font-display font-bold text-3xl md:text-4xl text-white block leading-none">
                    {initialData?.experienceYears || "20"}
                    <span className="text-accent-blue">+</span>
                  </span>
                  <span className="font-tech text-white/80 text-[9px] uppercase font-bold tracking-[0.25em] block mt-2">
                    {initialData?.experienceLabel || "Years Industry Expertise"}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-12 md:py-16 bg-slate-50/50 border-y border-border/60">
          <div className="section-container">
            <motion.div
              className="text-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="label-tech mb-3 text-accent">
                {initialData?.valuesLabel || "Core Capabilities"}
              </h2>
              <h3 className="heading-section uppercase tracking-tight text-primary">
                {initialData?.valuesTitle || (
                  <>
                    Why Choose{" "}
                    <span className="text-accent italic font-medium">
                      Delta Impex
                    </span>
                  </>
                )}
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value: any, index: number) => {
                const Icon = getIcon(value.title);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="p-6 bg-white border border-border hover:border-accent/30 transition-all duration-300 shadow-sm"
                  >
                    <div className="w-10 h-10 bg-primary flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="font-display font-bold text-base mb-2 uppercase tracking-tight text-primary">
                      {value.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Products & Services Section */}
        <section className="py-14 md:py-20 bg-primary text-white overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="section-container relative z-10">
            <motion.div
              className="text-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-tech text-[10px] tracking-[0.35em] uppercase text-accent-blue font-bold mb-3">
                {initialData?.portfolioLabel || "Our Portfolio"}
              </h2>
              <h3 className="heading-section text-white uppercase">
                {initialData?.portfolioTitle || (
                  <>
                    Our Products{" "}
                    <span className="text-accent-blue italic font-medium">
                      &amp; Services
                    </span>
                  </>
                )}
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Marine & Ship Spare Parts */}
              <motion.div
                className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-none relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-11 h-11 bg-white flex items-center justify-center shrink-0">
                    <Waves className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="heading-sub text-lg uppercase tracking-tight">
                    {initialData?.portfolioMarineTitle ||
                      "Marine & Ship Spare Parts"}
                  </h4>
                </div>
                <p className="text-sm text-white/80 mb-5 leading-relaxed">
                  {initialData?.portfolioMarineDesc ||
                    "We supply comprehensive ship spare parts for main propulsion and auxiliary machinery, including:"}
                </p>
                <ul className="grid grid-cols-1 gap-2.5 mb-6">
                  {(
                    initialData?.portfolioMarineItems || [
                      "Main propulsion & auxiliary diesel engine spares",
                      "Turbochargers, rotors, pumps & 30-bar compressors",
                      "HFO, diesel & lube oil purifiers and separators",
                      "Cylinder liners, cylinder heads, pistons & crankshafts",
                      "Plate & tube heat exchangers and coolers",
                      "Deck, engine-room & navigation machinery",
                    ]
                  ).map((item: string, i: number) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm text-white/90"
                    >
                      <span className="w-1.5 h-1.5 bg-accent-blue rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2.5">
                  {["New OEM Surplus", "Reconditioned", "Used / Reusable"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="btn-text px-3 py-1 bg-white/10 text-white border border-white/15"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </motion.div>

              {/* Industrial, Power Plant & Workshop Rebuilding */}
              <div className="space-y-6">
                <motion.div
                  className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-none"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-white flex items-center justify-center shrink-0">
                      <Factory className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="heading-sub text-lg uppercase tracking-tight">
                      {initialData?.portfolioIndustrialTitle ||
                        "Industrial & Power Solutions"}
                    </h4>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/85">
                    {(
                      initialData?.portfolioIndustrialItems || [
                        "Marine & Industrial Engines",
                        "Diesel & Emergency Gensets",
                        "Alternators & Control Spares",
                        "Heavy Plant Machinery",
                      ]
                    ).map((item: string, i: number) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-accent-blue rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Power Plant */}
                  <motion.div
                    className="bg-white/5 border border-white/10 p-6 rounded-none"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <Zap className="w-5 h-5 text-accent-blue" />
                      <h4 className="font-tech text-xs uppercase tracking-wider">
                        {initialData?.portfolioPowerTitle ||
                          "Power Plant Supply"}
                      </h4>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {initialData?.portfolioPowerDesc ||
                        "Complete generator sets, industrial diesel engines, alternators, and ongoing spare parts support."}
                    </p>
                  </motion.div>

                  {/* Workshop Overhauling & NDT */}
                  <motion.div
                    className="bg-white/5 border border-white/10 p-6 rounded-none"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 }}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <Wrench className="w-5 h-5 text-accent-blue" />
                      <h4 className="font-tech text-xs uppercase tracking-wider">
                        Overhaul &amp; NDT Testing
                      </h4>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      Workshop dismantling, ultrasonic/magnetic N.D. testing,
                      valve grinding, and fuel-pump bench checks.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Expertise */}
        <section className="py-12 md:py-16 bg-background">
          <div className="section-container">
            <motion.div
              className="text-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="label-tech mb-3 text-accent">
                {initialData?.expertiseLabel || "Technical Expertise"}
              </h2>
              <h3 className="heading-section mb-4 uppercase tracking-tight text-primary">
                {initialData?.expertiseTitle || (
                  <>
                    Engine &amp; Machinery{" "}
                    <span className="text-accent italic font-medium">
                      Experience
                    </span>
                  </>
                )}
              </h3>
              <p className="text-sm md:text-base max-w-2xl mx-auto text-slate-500">
                {initialData?.expertiseDescription ||
                  "Specialized sourcing in two-stroke & four-stroke marine propulsion and auxiliary engines for routine maintenance and urgent vessel breakdowns."}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(
                initialData?.expertise || [
                  {
                    title: "MAN B&W / Sulzer / Wärtsilä",
                    items: [
                      "S50MC, S60MC, S70MC & RTA Series Spares",
                      "Cylinder Liners, Pistons, Heads & Crankshafts",
                      "Fuel Injection Pumps & Camshaft Components",
                    ],
                    footerText:
                      "Supplying dimensionally verified OEM components for global ship managers and marine repair contractors.",
                  },
                  {
                    title: "CAT / Daihatsu / Yanmar / Auxiliary",
                    items: [
                      "Diesel Generator Sets & Auxiliary Engines",
                      "30-Bar Air Compressors & Starting Systems",
                      "Centrifugal Oil Purifiers & Plate Heat Exchangers",
                    ],
                    footerText:
                      "Ensuring accurate part compatibility, clean inspection records, and rapid global dispatch.",
                  },
                ]
              ).map((exp: any, index: number) => (
                <div
                  key={index}
                  className="p-7 sm:p-8 border border-slate-200 group hover:border-accent transition-all duration-300 bg-white shadow-sm hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-primary flex items-center justify-center mb-5 group-hover:bg-accent transition-colors">
                    {index === 0 ? (
                      <Shield className="w-6 h-6 text-white" />
                    ) : (
                      <Award className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <h4 className="heading-sub text-lg mb-4 uppercase tracking-tight text-primary">
                    {exp.title}
                  </h4>
                  <ul className="text-sm space-y-2.5 mb-5 text-slate-600">
                    {exp.items.map((item: string, i: number) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs italic border-t border-slate-100 pt-4 text-slate-500">
                    {exp.footerText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members Section (if populated in CMS) */}
        {initialData?.teamMembers && initialData.teamMembers.length > 0 && (
          <section className="py-12 md:py-16 bg-slate-50 border-t border-border">
            <div className="section-container">
              <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="label-tech mb-3 text-accent">
                  {initialData?.teamLabel || "Our Leadership"}
                </h2>
                <h3 className="heading-section uppercase tracking-tight text-primary">
                  {initialData?.teamTitle || (
                    <>
                      The Minds Behind{" "}
                      <span className="text-accent italic font-medium">
                        Delta Impex
                      </span>
                    </>
                  )}
                </h3>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {initialData.teamMembers.map((member: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="group"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-border">
                      {member.imageUrl ? (
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                          <Users className="w-12 h-12 text-slate-400" />
                        </div>
                      )}
                    </div>
                    <div className="mt-4 text-center">
                      <h4 className="font-display font-bold text-base uppercase tracking-tight text-primary">
                        {member.name}
                      </h4>
                      <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-accent font-bold">
                        {member.role}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quality Promise */}
        <section className="py-12 md:py-16 bg-primary text-white relative overflow-hidden">
          <div className="section-container relative z-10">
            <div className="max-w-4xl">
              <h2 className="label-tech mb-3 text-accent-blue">
                {initialData?.promiseLabel || "Our Promise"}
              </h2>
              <h3 className="heading-section text-white mb-4 uppercase">
                {initialData?.promiseTitle ? (
                  initialData.promiseTitle.split("\n").map((line: string, i: number) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))
                ) : (
                  <>
                    Quality Without{" "}
                    <span className="text-accent-blue italic">Compromise</span>
                  </>
                )}
              </h3>
              <p className="text-base text-white/85 mb-4 leading-relaxed">
                {initialData?.promiseDesc ||
                  "Across all marine engines, generator sets, and spare part categories, one principle remains constant: strict technical accuracy."}
              </p>
              <p className="text-sm text-white/70 italic border-l-2 border-accent pl-4 max-w-2xl">
                {initialData?.promiseNote ||
                  "Every component is stocked after thorough visual, dimensional, and N.D. inspection. We promise honest condition grading, transparent pricing, and dependable export logistics."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 border-t border-white/10 pt-8">
                {(
                  initialData?.promiseDetails || [
                    {
                      label: "New OEM Surplus",
                      desc: "Unused genuine spares sourced from vessel stores.",
                    },
                    {
                      label: "Reconditioned",
                      desc: "Overhauled and verified with technical inspection reports.",
                    },
                    {
                      label: "Ready Stock",
                      desc: "Fast dispatch from Bhavnagar & Alang to 150+ ports.",
                    },
                  ]
                ).map((detail: any, i: number) => (
                  <div key={i}>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-widest mb-1.5">
                      {detail.label}
                    </h4>
                    <p className="text-xs text-white/65">{detail.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <FooterSection data={footerData} />
    </main>
  );
}
