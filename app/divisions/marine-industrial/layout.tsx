import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marine & Industrial Spare Parts | Delta Impex",
  description:
    "Browse our inventory of marine propulsion engines, diesel generator sets, crankshafts, liners, pistons, turbochargers, and ship machinery spare parts from Bhavnagar & Alang, India.",
  keywords: [
    "marine engine parts",
    "ship spares Alang",
    "industrial generator sets",
    "engine overhaul components",
    "marine engineering supplies",
  ],
  alternates: {
    canonical: `${SITE_INFO.domain}/divisions/marine-industrial`,
  },
  openGraph: {
    title: "Marine & Industrial Spare Parts | Delta Impex",
    description:
      "High-quality marine engine spare parts, generator sets, and industrial machinery. Technical sourcing for global fleets.",
    url: `${SITE_INFO.domain}/divisions/marine-industrial`,
  },
};

export default function MarinePartsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
