import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { ProductCatalog } from "@/components/product-catalog";
import Image from "next/image";
import { Ship, Anchor, Gauge, Cog, Filter, Compass, ChevronRight, Loader2 } from "lucide-react";
import React, { Suspense } from "react";
import Link from "next/link";
import { MarineDivisionHero } from "./marine-hero";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import Division from "@/lib/models/Division";
import { STATIC_CATEGORIES } from "@/lib/categories";
import { client } from "@/sanity/lib/client";

export const revalidate = 3600;

const categories = [
  { icon: Ship, name: "Main & Auxiliary Engine Spares" },
  { icon: Cog, name: "Turbochargers, Pumps & Compressors" },
  { icon: Filter, name: "Purifiers & Centrifugal Separators" },
  { icon: Gauge, name: "Heat Exchangers & Plate Coolers" },
  { icon: Compass, name: "Navigation & Electrical Systems" },
  { icon: Anchor, name: "Deck Machinery & Engine Room Spares" },
];

async function getDivisionData() {
  await connectToDatabase();
  const [division, productsRaw, divisionsRaw, sanityData] = await Promise.all([
    Division.findOne({ slug: "marine-industrial" }).lean(),
    Product.find({}).populate("division", "name slug").lean(),
    Division.find({ slug: { $nin: ["ro-solutions", "ro-water-treatment"] } }).lean(),
    client.fetch(`{ "footer": *[_type == "footer"][0] }`),
  ]);

  const products = productsRaw.map((p: any) => {
    const cat = STATIC_CATEGORIES.find((c) => c.slug === p.category);
    return {
      ...p,
      _id: p._id.toString(),
      division: p.division
        ? {
            _id: p.division._id.toString(),
            name: p.division.name,
            slug: p.division.slug,
          }
        : null,
      category: cat
        ? { name: cat.name, slug: cat.slug }
        : { name: p.category, slug: p.category },
    };
  });

  const divisions = divisionsRaw.map((d: any) => ({
    ...d,
    _id: d._id.toString(),
  }));

  return { division, products, divisions, footer: sanityData?.footer };
}

export default async function MarinePartsPage() {
  const { products, divisions, footer } = await getDivisionData();

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <MarineDivisionHero />

      {/* Product Catalog */}
      <Suspense
        fallback={
          <div className="h-64 flex items-center justify-center bg-background text-primary/30">
            <Loader2 className="animate-spin" />
          </div>
        }
      >
        <ProductCatalog
          divisionSlug="marine-industrial"
          divisionName="Marine & Industrial"
          initialProducts={products}
          initialDivisions={divisions}
          hideHeader={true}
        />
      </Suspense>

      {/* Capabilities */}
      <section className="section-container py-12 md:py-16 border-t border-border/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <FadeInOnScroll>
              <div>
                <p className="label-tech text-accent mb-3">
                  Precision Components
                </p>
                <h2 className="heading-section text-foreground mb-4 uppercase tracking-tight">
                  Ship Spare Parts &amp; Machinery.
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-muted-foreground mb-6">
                  We supply a comprehensive range of inspected marine engine
                  spares, auxiliary diesel machinery, and generator components
                  supporting global shipowners and fleet managers.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center gap-3.5 group">
                      <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-accent-blue/10 text-accent group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <cat.icon size={17} />
                      </div>
                      <span className="font-tech text-[10px] uppercase tracking-wider text-slate-600 font-bold group-hover:text-primary transition-colors">
                        {cat.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>
          </div>

          <div className="lg:col-span-5 relative overflow-hidden bg-primary p-7 md:p-8 border border-white/10 shadow-lg text-white">
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(91,155,213,0.5) 1px, transparent 0)",
                backgroundSize: "2rem 2rem",
              }}
            />
            <FadeInOnScroll delay={0.1}>
              <div className="relative z-10 space-y-4">
                <p className="font-tech text-[10px] uppercase tracking-widest text-accent-blue font-bold">
                  Industrial &amp; Power
                </p>
                <h3 className="heading-sub text-white uppercase tracking-tight">
                  Heavy Machinery Solutions.
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Beyond marine vessels, we support land-based power plants and
                  industrial facilities with Caterpillar, Cummins, Perkins, and
                  Daihatsu diesel engines and generator sets.
                </p>
                <ul className="space-y-2.5 pt-2">
                  {[
                    "Marine & Industrial Generator Sets",
                    "Overhauling & NDT Condition Checks",
                    "Rapid Dispatch to 150+ Ports",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-xs font-medium text-slate-200"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-accent-blue shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* Secondary Image/Content Block */}
      <section className="section-container py-12 md:py-16 border-t border-border/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <FadeInOnScroll direction="right">
            <div className="relative aspect-[4/3] overflow-hidden border border-border">
              <Image
                src="/images/mood/hero-marine-detail.png"
                alt="Marine vessel propulsion and underwater inspection"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </FadeInOnScroll>

          <FadeInOnScroll>
            <div className="space-y-5">
              <p className="label-tech text-accent">Availability Standards</p>
              <h2 className="heading-section uppercase tracking-tight text-primary">
                New, Used, or Reconditioned.
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Our sourcing near the Alang Ship Recycling Yard allows us to
                deliver cost-effective OEM surplus, workshop-reconditioned, and
                verified reusable machinery without compromising safety or
                technical performance.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                {["NEW OEM SURPLUS", "RECONDITIONED", "NDT VERIFIED"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 border border-accent-blue/25 bg-accent-blue/10 text-[10px] font-tech font-bold uppercase tracking-widest text-primary"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary text-white py-12 md:py-16 overflow-hidden relative">
        <div className="section-container relative z-10 flex flex-col items-center text-center">
          <FadeInOnScroll>
            <h2 className="heading-section text-white mb-4 uppercase tracking-tight">
              Need a specific part?{" "}
              <span className="text-accent-blue italic font-medium">
                Our team is ready.
              </span>
            </h2>
            <p className="text-sm md:text-base text-white/75 max-w-xl mx-auto mb-7">
              Share your engine serial number or part specification for urgent
              sourcing and worldwide dispatch.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary font-tech text-xs uppercase tracking-[0.25em] font-bold hover:bg-accent-blue hover:text-white transition-all duration-300 shadow-xl"
            >
              Request a Technical Quote <ChevronRight size={16} />
            </Link>
          </FadeInOnScroll>
        </div>
      </section>

      <FooterSection data={footer} />
    </main>
  );
}
