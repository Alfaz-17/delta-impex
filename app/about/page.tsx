import { Metadata } from "next";
import AboutContent from "./about-content";
import { SITE_INFO } from "@/lib/site";
import { client } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "About Us | Delta Impex - Marine Engine & Spare Parts Supplier",
  description:
    "Learn about Delta Impex, a Bhavnagar & Alang, India-based stockist and exporter of new, reconditioned, and used marine propulsion engines, diesel generator sets, and genuine ship spare parts.",
  keywords: [
    "Delta Impex Bhavnagar",
    "Alang marine machinery supplier",
    "marine engine spare parts India",
    "used marine generator sets exporter",
    "about Delta Impex",
  ],
  alternates: {
    canonical: `${SITE_INFO.domain}/about`,
  },
  openGraph: {
    title: "About Delta Impex | Marine Engines & Ship Spare Parts",
    description:
      "Trusted supplier of tested marine engines, generator sets, crankshafts, and ship machinery spare parts from Bhavnagar & Alang, India.",
    url: `${SITE_INFO.domain}/about`,
  },
};

export const revalidate = 3600;

async function getAboutPageData() {
  const query = `{
    "about": *[_type == "aboutPage"][0] {
      ...,
      "heroImageUrl": heroImage.asset->url,
      "teamMembers": teamMembers[] {
        ...,
        "imageUrl": image.asset->url
      }
    },
    "footer": *[_type == "footer"][0]
  }`;
  return await client.fetch(query);
}

export default async function AboutPage() {
  const data = await getAboutPageData();
  return <AboutContent initialData={data?.about} footerData={data?.footer} />;
}
