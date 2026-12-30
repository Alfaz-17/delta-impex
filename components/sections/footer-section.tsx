"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/lib/site";

const footerLinks = {
  inventory: [
    { label: "All Products", href: "/products" },
    { label: "Marine & Industrial", href: "/divisions/marine-industrial" },
    { label: "Main Engine Spares", href: "/products?category=main-engine" },
    { label: "Diesel Generators", href: "/products?category=generators" },
    { label: "New Arrivals", href: "/new-arrivals" },
  ],
  company: [
    { label: "About Delta Impex", href: "/about" },
    { label: "Engineering Services", href: "/services" },
    { label: "Overhaul & NDT", href: "/services/ship-engine-overhaul-parts" },
    { label: "Turbochargers & Purifiers", href: "/services/industrial-machinery-spares" },
    { label: "Request a Quote", href: "/contact" },
  ],
  contact: [
    { label: `${SITE_INFO.phoneIndia} (IN)`, href: SITE_INFO.phoneIndiaHref },
    { label: `${SITE_INFO.phoneIndia2} (IN)`, href: SITE_INFO.phoneIndia2Href },
    { label: SITE_INFO.email, href: `mailto:${SITE_INFO.email}` },
    { label: "WhatsApp Sales Desk", href: SITE_INFO.whatsappHref },
  ],
  quick: [
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export function FooterSection({ data }: { data?: any }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-primary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(91,155,213,0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(91,155,213,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "3rem 3rem",
        }}
      />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-blue/10 blur-[100px]" />

      <div className="relative z-10 border-t border-white/[0.06] section-container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="relative block h-20 w-48">
              <Image
                src="/logo.webp"
                alt="Delta Impex Logo"
                fill
                className="object-contain object-left brightness-0 invert"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/80">
              {data?.description ||
                "Global stockist and exporter of tested new, reconditioned, and used marine engines, diesel generator sets, and ship spare parts from Bhavnagar & Alang, India."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-slate-300/80">
              <div>
                <p className="font-semibold text-white">Head Office</p>
                <p className="mt-1 leading-relaxed">
                  {data?.addressLine1 || SITE_INFO.addressLine1},
                  <br />
                  {data?.addressLine2 || SITE_INFO.addressLine2}
                </p>
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-block text-[11px] text-accent-blue hover:underline"
                >
                  View on Google Maps
                </a>
              </div>
              <div>
                <p className="font-semibold text-white">Managing Director</p>
                <p className="mt-1">{data?.ownerName || SITE_INFO.ownerName}</p>
                <p className="mt-2 font-semibold text-white">Coverage</p>
                <p className="mt-1">{SITE_INFO.portsServed}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent-blue mb-4">
              Inventory
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.inventory.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent-blue mb-4">
              Services &amp; Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-tech text-[10px] font-bold uppercase tracking-widest text-accent-blue mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.contact.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="text-sm text-slate-300/80 transition-colors hover:text-white break-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/[0.06] section-container py-5">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-400">
            © {currentYear} {data?.copyrightText || "Delta Impex. All rights reserved."}
          </p>

          <div className="flex items-center gap-6">
            {footerLinks.quick.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-tech text-[10px] font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
