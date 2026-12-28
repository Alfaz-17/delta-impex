"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Globe, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import { SITE_INFO } from "@/lib/site";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { AnimatePresence, motion } from "framer-motion";

export default function ContactContent({
  initialData,
  footerData,
}: {
  initialData?: any;
  footerData?: any;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    company?: string;
    message?: string;
  }>({});

  const contactMethods = initialData?.contactMethods || [
    {
      title: "Global Headquarters",
      primary: SITE_INFO.addressLine1,
      secondary: SITE_INFO.addressLine2,
      type: "address",
    },
    {
      title: "Direct Support",
      primary: `${SITE_INFO.phoneIndia} (IN)`,
      secondary: `${SITE_INFO.phoneIndia2} (IN)`,
      type: "phone",
    },
    {
      title: "Direct Correspondence",
      primary: SITE_INFO.email,
      secondary: "Sales & Technical Desk",
      type: "email",
    },
    {
      title: "Service Reach",
      primary: SITE_INFO.portsServed,
      secondary: "Bhavnagar & Alang Sourcing Hub",
      type: "globe",
    },
  ];

  const supportFeatures = initialData?.supportFeatures || [
    {
      title: "NDT & Quality Check",
      desc: "Every engine and spare part is inspected before worldwide dispatch.",
    },
    {
      title: "Worldwide Delivery",
      desc: "Container and air-freight delivery to 150+ major maritime ports.",
    },
    {
      title: "Fast Response",
      desc: "Formal quotations and part availability within 24 working hours.",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "address":
        return MapPin;
      case "phone":
        return Phone;
      case "email":
        return Mail;
      default:
        return Globe;
    }
  };

  const getFeatureIcon = (title: string) => {
    if (title.includes("Quality")) return ShieldCheck;
    if (title.includes("Delivery")) return Globe;
    return Clock;
  };

  const getAccent = (type: string) => {
    switch (type) {
      case "phone":
        return "text-green-600";
      case "globe":
        return "text-orange-500";
      default:
        return "text-accent";
    }
  };

  function validateForm() {
    const nextErrors: {
      name?: string;
      email?: string;
      company?: string;
      message?: string;
    } = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
      nextErrors.email = "Valid email required.";
    if (!formData.message.trim()) nextErrors.message = "Message is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus("loading");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send inquiry");

      setSubmitStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* 01. CONTACT HERO */}
      <section className="bg-primary pt-28 pb-16 md:pt-32 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 translate-x-1/2 pointer-events-none" />

        <div className="section-container relative z-10 text-center">
          <FadeInOnScroll>
            <p className="label-tech text-accent-blue mb-3 uppercase tracking-[0.35em]">
              Global Connectivity
            </p>
            <h1 className="heading-section md:text-4xl lg:text-5xl text-white uppercase tracking-tight max-w-3xl mx-auto">
              {initialData?.title || (
                <>
                  Consult Our{" "}
                  <span className="text-accent-blue italic font-medium">
                    Engineering
                  </span>{" "}
                  Experts.
                </>
              )}
            </h1>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 02. CONTACT METHODS */}
      <section className="relative z-20 -mt-8 mb-14">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 shadow-xl border border-border">
            {contactMethods.map((method: any, index: number) => {
              const Icon = getIcon(method.type);
              const accent = getAccent(method.type);
              return (
                <div
                  key={index}
                  className="bg-white p-6 md:p-7 group hover:bg-slate-50 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-primary/5 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon size={18} />
                  </div>
                  <h3
                    className={`font-tech text-[10px] font-bold uppercase tracking-[0.25em] ${accent} mb-2.5`}
                  >
                    {method.title}
                  </h3>
                  <p className="font-display text-base font-bold text-primary mb-1 leading-snug group-hover:text-accent transition-colors break-words">
                    {method.primary}
                  </p>
                  <p className="text-xs text-slate-500 font-sans">
                    {method.secondary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. CONTACT FORM & INFO */}
      <section className="pb-16">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left Side */}
            <div className="space-y-8">
              <FadeInOnScroll>
                <div>
                  <h2 className="heading-section text-primary mb-4 uppercase tracking-tight">
                    How We Can Help.
                  </h2>
                  <p className="text-sm md:text-base text-slate-600 border-l-4 border-accent pl-5 py-1 leading-relaxed">
                    {initialData?.description ||
                      "Request availability, condition reports, and quotations for marine propulsion engines, diesel generator sets, crankshafts, turbochargers, and ship spare parts."}
                  </p>
                </div>

                <div className="space-y-5 pt-6">
                  {supportFeatures.map((item: any, i: number) => {
                    const Icon = getFeatureIcon(item.title);
                    return (
                      <div key={i} className="flex gap-4 group">
                        <div className="w-10 h-10 shrink-0 bg-slate-50 border border-slate-200 flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all">
                          <Icon size={17} />
                        </div>
                        <div>
                          <h4 className="font-tech text-[10px] font-bold uppercase tracking-widest text-primary mb-1">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-8 border-t border-slate-200/80">
                  <div className="relative overflow-hidden p-6 md:p-7 bg-primary text-white shadow-xl group">
                    <div
                      className="absolute inset-0 opacity-[0.05]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                        backgroundSize: "2rem 2rem",
                      }}
                    />
                    <div className="relative z-10">
                      <p className="font-tech text-[10px] font-bold uppercase tracking-[0.35em] text-accent-blue mb-2">
                        {initialData?.ownerCardLabel || "Direct Contact"}
                      </p>
                      <h3 className="font-display text-xl font-bold mb-1">
                        {initialData?.ownerCardTitle || SITE_INFO.ownerName}
                      </h3>
                      <p className="text-[10px] font-tech font-bold uppercase tracking-widest text-white/65 mb-4">
                        {initialData?.ownerCardRole ||
                          "Managing Director & Owner"}
                      </p>

                      <Link
                        href={SITE_INFO.whatsappHref}
                        target="_blank"
                        className="inline-flex items-center gap-2.5 text-[10px] font-tech font-bold uppercase tracking-[0.25em] text-accent-blue hover:text-white transition-colors"
                      >
                        Contact Owner via WhatsApp <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeInOnScroll>
            </div>

            {/* Right Side: Form */}
            <FadeInOnScroll delay={0.15}>
              <div className="bg-slate-50 border border-slate-200 p-7 md:p-10 shadow-xl relative">
                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent transition-all font-sans"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Professional Email *
                      </label>
                      <input
                        type="email"
                        className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent transition-all font-sans"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Company / Vessel Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent transition-all font-sans"
                      placeholder="Shipping Co. / MV Vessel"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Your Technical Requirement *
                    </label>
                    <textarea
                      rows={4}
                      className="w-full bg-white border border-slate-200 px-4 py-3 text-sm text-primary focus:outline-none focus:border-accent transition-all font-sans resize-none"
                      placeholder="List engine make/model, part numbers, or specifications..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className="w-full bg-primary text-white py-4 font-display font-bold uppercase text-xs tracking-[0.25em] hover:bg-accent transition-all shadow-lg flex items-center justify-center gap-3 group"
                  >
                    {submitStatus === "loading"
                      ? "Processing..."
                      : "Send Technical Inquiry"}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </form>

                <AnimatePresence>
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-primary text-white font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-center border-l-4 border-accent shadow-lg"
                    >
                      Inquiry Transmitted Successfully. Our team will respond via{" "}
                      {SITE_INFO.email}
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-red-50 text-red-700 text-xs font-medium text-center border border-red-200"
                    >
                      Failed to send inquiry. Please email {SITE_INFO.email} or
                      message us on WhatsApp.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* 04. LOCATION SECTION */}
      <section className="pb-16">
        <div className="section-container">
          <div className="relative overflow-hidden bg-white border border-slate-200 shadow-lg p-8 md:p-10 text-center max-w-4xl mx-auto">
            <div className="relative z-10 flex flex-col items-center space-y-4">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 flex items-center justify-center text-accent">
                <MapPin size={22} />
              </div>

              <div>
                <p className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
                  {initialData?.officeLabel || "Head Office"}
                </p>
                <h3 className="font-display text-2xl font-bold text-primary mb-2">
                  {initialData?.officeTitle || "Bhavnagar Operations"}
                </h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-lg mx-auto">
                  {initialData?.address || SITE_INFO.fullAddress}
                </p>
              </div>

              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-white font-display font-bold uppercase text-[10px] tracking-[0.25em] hover:bg-accent transition-all shadow-md group"
              >
                Open in Google Maps
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterSection data={footerData} />
    </main>
  );
}
