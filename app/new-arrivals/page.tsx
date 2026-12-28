import type { Metadata } from "next";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { FadeInOnScroll } from "@/components/fade-in-on-scroll";
import Link from "next/link";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import Division from "@/lib/models/Division";
import { STATIC_CATEGORIES } from "@/lib/categories";
import { SITE_INFO } from "@/lib/site";
import { NewArrivalsHero } from "./new-arrivals-hero";

export const metadata: Metadata = {
  title: "New Arrivals | Latest Marine Engines & Spares | Delta Impex",
  description:
    "Browse newly stocked marine propulsion engines, diesel generator sets, crankshafts, and ship machinery spare parts available for immediate dispatch from Bhavnagar, India.",
  alternates: {
    canonical: `${SITE_INFO.domain}/new-arrivals`,
  },
};

export const revalidate = 3600;

async function getNewArrivalsData() {
  await connectToDatabase();

  const division = await Division.findOne({ slug: "marine-industrial" });
  if (!division) return { marineProducts: [] };

  let productsRaw = await Product.find({
    division: division._id,
    isFeatured: true,
  })
    .sort({ createdAt: -1 })
    .limit(12)
    .lean();

  if (!productsRaw.length) {
    productsRaw = await Product.find({ division: division._id })
      .sort({ createdAt: -1 })
      .limit(12)
      .lean();
  }

  const marineProducts = productsRaw.map((p: any) => {
    const cat = STATIC_CATEGORIES.find((c) => c.slug === p.category);
    return {
      ...p,
      _id: p._id.toString(),
      division: {
        _id: p.division.toString(),
        name: division.name,
        slug: division.slug,
      },
      category: cat
        ? { name: cat.name, slug: cat.slug }
        : { name: p.category, slug: p.category },
    };
  });

  return { marineProducts };
}

export default async function NewArrivalsPage() {
  const { marineProducts } = await getNewArrivalsData();

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <NewArrivalsHero />

      {/* New Arrivals Grid */}
      <FeaturedProductsSection
        divisionSlug="marine-industrial"
        hideTabs={true}
        featuredOnly={true}
        title="Marine Components."
        subtitle="Latest Stock Additions"
        isDark={false}
        initialProducts={marineProducts}
      />

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-50/60 border-t border-border text-center">
        <div className="section-container">
          <FadeInOnScroll>
            <h2 className="heading-section text-primary uppercase tracking-tight mb-6">
              Looking for a{" "}
              <span className="text-accent italic font-medium">Specific</span>{" "}
              Part?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/products"
                className="px-8 py-3.5 bg-primary text-white font-display font-bold uppercase text-xs tracking-widest hover:bg-accent transition-all shadow-lg"
              >
                Browse Full Catalog
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 border border-primary text-primary font-display font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all"
              >
                Inquire Now
              </Link>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
