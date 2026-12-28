import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import BreadcrumbSchema from "@/components/seo/breadcrumb-schema";
import { getServiceKeywordPage, SERVICE_KEYWORD_PAGES } from "@/lib/service-keywords";
import { SITE_INFO } from "@/lib/site";

export function generateStaticParams() {
  return SERVICE_KEYWORD_PAGES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServiceKeywordPage(slug);
  if (!page) {
    return {};
  }

  const url = `${SITE_INFO.domain}/services/${page.slug}`;
  const title = `${page.title} | Delta Impex`;

  return {
    title,
    description: page.intro,
    keywords: [
      "Delta Impex",
      "Delta Impex Bhavnagar",
      "Alang marine spares",
      page.keyword,
      ...page.brands,
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description: page.intro,
      url,
      type: "article",
      siteName: SITE_INFO.name,
    },
  };
}

export default async function ServiceKeywordPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getServiceKeywordPage(slug);
  if (!page) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.intro,
    provider: {
      "@type": "Organization",
      name: SITE_INFO.name,
      url: SITE_INFO.domain,
    },
    areaServed: "Worldwide",
    serviceType: page.keyword,
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <BreadcrumbSchema
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: page.title, item: `/services/${page.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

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
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[10px] font-tech font-bold uppercase tracking-widest text-white/60 hover:text-accent-blue mb-5 transition-colors"
          >
            <ArrowLeft size={14} /> All Services
          </Link>
          <p className="label-tech text-accent-blue mb-3">{page.keyword}</p>
          <h1 className="heading-section md:text-4xl text-white uppercase tracking-tight mb-4 max-w-3xl">
            {page.title}
          </h1>
          <p className="text-sm md:text-base text-white/80 max-w-3xl border-l-2 border-accent pl-4">
            {page.intro}
          </p>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="border border-border bg-white p-7 md:p-10 lg:col-span-8 shadow-sm space-y-6">
            <div>
              <p className="label-tech text-accent mb-2">Technical Capabilities</p>
              <h2 className="heading-sub text-2xl text-primary uppercase tracking-tight mb-3">
                Why Choose Delta Impex
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-slate-600">
                {page.summary}
              </p>
            </div>

            <ul className="space-y-3 border-t border-slate-100 pt-5">
              {page.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="text-accent shrink-0 mt-0.5"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-100 pt-5">
              <p className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                Supported Makes &amp; Manufacturers
              </p>
              <div className="flex flex-wrap gap-2">
                {page.brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-[10px] font-tech font-bold uppercase tracking-wider text-primary"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <div className="bg-primary text-white p-7 shadow-lg space-y-5">
              <p className="label-tech text-accent-blue">Direct Dispatch</p>
              <h3 className="heading-sub text-xl uppercase tracking-tight">
                Request a Quote
              </h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Send your vessel specification, engine serial, or part numbers for immediate availability and pricing from Bhavnagar, India.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-white font-display font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-primary transition-all"
                >
                  Contact Engineering <ArrowRight size={14} />
                </Link>
                <Link
                  href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(`Hello Delta Impex, I need a quote regarding ${page.title}`)}`}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/20 text-white font-display font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all"
                >
                  WhatsApp Sales
                </Link>
              </div>
            </div>

            <div className="border border-border bg-white p-6 shadow-sm">
              <h3 className="font-tech text-[10px] font-bold uppercase tracking-widest text-primary mb-4">
                Other Services
              </h3>
              <div className="space-y-2.5">
                {SERVICE_KEYWORD_PAGES.filter((item) => item.slug !== page.slug).map(
                  (item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className="flex items-center justify-between py-2 border-b border-slate-100 last:border-none text-xs font-medium text-slate-700 hover:text-accent transition-colors"
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={13} />
                    </Link>
                  )
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
