import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SeoContentSection({
  title1,
  content1,
}: {
  title1?: string;
  content1?: string;
}) {
  return (
    <section className="py-12 md:py-16 border-t border-border bg-slate-50/40">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <article className="group relative overflow-hidden rounded-none border border-slate-200/80 bg-white p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-lg">
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #1B3A5C 1px, transparent 0)",
                backgroundSize: "1.75rem 1.75rem",
              }}
            />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-accent/40" />
                <p className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent">
                  Global Marine Supply
                </p>
              </div>
              <h2 className="heading-sub text-xl md:text-2xl text-primary group-hover:text-accent transition-colors uppercase tracking-tight">
                {title1 || "Marine Engines, Generator Sets & Ship Spares."}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {content1 ||
                  "Delta Impex is a leading supplier and exporter of new, reconditioned, and used marine propulsion engines, auxiliary diesel generator sets, crankshafts, turbochargers, purifiers, and ship machinery spare parts for Caterpillar, MAN B&W, Wärtsilä, Mitsubishi, Yanmar, MaK, and Daihatsu."}
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-tech font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
              >
                Explore Services <ArrowRight size={13} />
              </Link>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-none border border-slate-200/80 bg-white p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-lg">
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #1B3A5C 1px, transparent 0)",
                backgroundSize: "1.75rem 1.75rem",
              }}
            />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-accent/40" />
                <p className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent">
                  Head Office &amp; Sourcing Hub
                </p>
              </div>
              <h2 className="heading-sub text-xl md:text-2xl text-primary group-hover:text-accent transition-colors uppercase tracking-tight">
                Strategically Located in{" "}
                <span className="text-accent italic font-medium">
                  Bhavnagar &amp; Alang, Gujarat.
                </span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Operating from Bhavnagar near Asia&apos;s largest ship recycling hub in Alang, Gujarat, India, Delta Impex delivers verified machinery and urgent spares to 150+ major ports worldwide. Visit our{" "}
                <Link
                  href="/contact"
                  className="text-accent font-semibold hover:underline"
                >
                  contact page
                </Link>{" "}
                or browse our{" "}
                <Link
                  href="/products"
                  className="text-accent font-semibold hover:underline"
                >
                  marine inventory catalog
                </Link>
                .
              </p>
              <Link
                href="/divisions/marine-industrial"
                className="inline-flex items-center gap-2 text-xs font-tech font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
              >
                Marine &amp; Industrial Division <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
