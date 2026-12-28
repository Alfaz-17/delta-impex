import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { SERVICE_KEYWORD_PAGES } from "@/lib/service-keywords";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marine Engineering Services & Equipment Supply | Delta Impex",
  description:
    "Explore Delta Impex capabilities in marine engine spare parts, diesel generator sets, ship engine overhaul & NDT inspection, turbochargers, purifiers, and industrial machinery sourcing.",
  keywords: [
    "marine engine spare parts supplier",
    "marine diesel generator sets",
    "ship engine overhaul parts",
    "Alang marine machinery spares",
    "Delta Impex Bhavnagar services",
  ],
  alternates: {
    canonical: `${SITE_INFO.domain}/services`,
  },
  openGraph: {
    title: "Marine Engineering Services & Equipment Supply | Delta Impex",
    description:
      "Complete marine propulsion spares, generator sets, turbochargers, purifiers, and NDT-verified overhaul components from Bhavnagar & Alang, India.",
    url: `${SITE_INFO.domain}/services`,
  },
};

export default function ServicesIndexPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-primary pt-28 pb-14 md:pt-32 md:pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="section-container relative z-10">
          <p className="label-tech text-accent-blue mb-3">
            Capabilities & Supply Scope
          </p>
          <h1 className="heading-section md:text-4xl text-white uppercase tracking-tight mb-4 max-w-3xl">
            Marine Machinery &{" "}
            <span className="text-accent-blue italic font-medium">
              Engineering Services.
            </span>
          </h1>
          <p className="text-sm md:text-base text-white/75 max-w-2xl border-l-2 border-accent pl-4">
            Sourced directly from Bhavnagar &amp; near the Alang Ship Recycling
            Yard, every marine engine, generator set, and spare part undergoes
            rigorous cleaning, NDT testing, and quality verification before global
            dispatch.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICE_KEYWORD_PAGES.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group relative flex flex-col justify-between border border-border bg-white p-7 md:p-8 shadow-sm transition-all duration-300 hover:border-accent hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-tech text-[9px] font-bold uppercase tracking-[0.25em] text-accent">
                    0{idx + 1} • {item.keyword}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-primary/40 group-hover:text-accent group-hover:translate-x-1 transition-all"
                  />
                </div>

                <h2 className="font-display text-xl md:text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors uppercase tracking-tight">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {item.summary}
                </p>

                <ul className="space-y-2 border-t border-slate-100 pt-4 mb-5">
                  {item.points.slice(0, 3).map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs text-slate-600"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-accent shrink-0 mt-0.5"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                {item.brands.slice(0, 5).map((brand) => (
                  <span
                    key={brand}
                    className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-[9px] font-tech font-bold uppercase tracking-wider text-primary/70"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border bg-slate-50/70 py-12 md:py-16">
        <div className="section-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="label-tech text-accent mb-2">Urgent Vessel Spares</p>
            <h2 className="heading-sub text-2xl text-primary uppercase tracking-tight">
              Need an OEM Part Number or Generator Quote?
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Share your engine make, model, or part code and receive a quotation
              within 24 hours from our Bhavnagar engineering team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-primary text-white font-display font-bold uppercase text-xs tracking-widest hover:bg-accent transition-all shadow-md"
            >
              Request Quote
            </Link>
            <Link
              href="/products"
              className="px-7 py-3.5 border border-primary/20 bg-white text-primary font-display font-bold uppercase text-xs tracking-widest hover:border-primary transition-all"
            >
              Browse Inventory
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
