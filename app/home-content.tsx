"use client";
import { Header } from "@/components/header";
import { CategoryHeroSection } from "@/components/sections/category-hero-section";
import { CategoryScrollerSection } from "@/components/sections/category-scroller-section";
import dynamic from "next/dynamic";

const AboutPreviewSection = dynamic(() =>
  import("@/components/sections/about-preview-section").then(
    (mod) => mod.AboutPreviewSection
  )
);
const BrandsMarquee = dynamic(() =>
  import("@/components/sections/brands-marquee").then((mod) => mod.BrandsMarquee)
);
const TechnologySection = dynamic(() =>
  import("@/components/sections/technology-section").then(
    (mod) => mod.TechnologySection
  )
);
const FooterSection = dynamic(() =>
  import("@/components/sections/footer-section").then((mod) => mod.FooterSection)
);
const SeoContentSection = dynamic(() =>
  import("@/components/sections/seo-content-section").then(
    (mod) => mod.SeoContentSection
  )
);
const FeaturedProductsSection = dynamic(() =>
  import("@/components/sections/featured-products-section").then(
    (mod) => mod.FeaturedProductsSection
  )
);

export default function HomeContent({
  initialData,
  footerData,
  marineProducts = [],
}: {
  initialData?: any;
  footerData?: any;
  marineProducts?: any[];
}) {
  return (
    <main className="min-h-screen bg-background overflow-x-clip">
      <Header />

      {/* 01. HERO SECTION */}
      <CategoryHeroSection
        heading={initialData?.heroHeading}
        subheading={initialData?.heroSubheading}
        bgImage={initialData?.heroImageUrl}
      />

      {/* 02. PRODUCT CATEGORIES SCROLLER (Right below Hero) */}
      <CategoryScrollerSection
        categoryLabel={initialData?.heroCategoryLabel}
      />

      {/* 03. MARINE & INDUSTRIAL FEATURED INVENTORY */}
      <FeaturedProductsSection
        divisionSlug="marine-industrial"
        hideTabs={true}
        featuredOnly={true}
        title={initialData?.marineTitle || "Marine Engineering."}
        subtitle={initialData?.marineSubtitle || "Featured Inventory."}
        isDark={false}
        viewAllText={initialData?.viewAllText}
        technicalDetailsText={initialData?.technicalDetailsText}
        emptyText={initialData?.emptyText}
        initialProducts={marineProducts}
      />

      {/* 04. ABOUT PREVIEW */}
      <AboutPreviewSection
        isDark={true}
        label={initialData?.aboutLabel}
        title={initialData?.aboutTitle}
        subtitle={initialData?.aboutSubtitle}
        description={initialData?.aboutDescription}
        secondaryText={initialData?.aboutSecondaryText}
        experience={initialData?.aboutExperience}
        experienceLabel={initialData?.aboutExperienceLabel}
        image={initialData?.aboutImageUrl}
      />

      {/* 05. WORKSHOP, OVERHAULING & QUALITY ASSURANCE */}
      <TechnologySection
        heading={initialData?.techHeading}
        description={initialData?.techDescription}
        secondaryDescription={initialData?.techSecondaryDescription}
        label={initialData?.techLabel}
        badgeLabel={initialData?.techBadgeLabel}
        badgeTitle={initialData?.techBadgeTitle}
        items={initialData?.techItems}
      />

      {/* 06. BRANDS & SEO OVERVIEW */}
      <BrandsMarquee brands={initialData?.brands} />
      <SeoContentSection
        title1={initialData?.seoTitle1}
        content1={initialData?.seoContent1}
      />

      {/* 07. FOOTER */}
      <FooterSection data={footerData} />
    </main>
  );
}
