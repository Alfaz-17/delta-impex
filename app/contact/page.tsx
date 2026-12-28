import { Metadata } from "next";
import ContactContent from "./contact-content";
import { SITE_INFO } from "@/lib/site";
import { client } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "Contact Us | Delta Impex - Marine Engines & Spares Inquiries",
  description:
    "Contact Delta Impex in Bhavnagar, Gujarat, India for quotes on marine propulsion engines, diesel generator sets, crankshafts, turbochargers, and ship machinery spare parts.",
  keywords: [
    "contact Delta Impex",
    "marine spares quote Bhavnagar",
    "Alang marine engine inquiry",
    "ship machinery exporter India",
  ],
  alternates: {
    canonical: `${SITE_INFO.domain}/contact`,
  },
  openGraph: {
    title: "Contact Delta Impex | Marine & Industrial Technical Support",
    description:
      "Get technical quotations for marine engines, diesel generator sets, and ship spare parts within 24 hours from our Bhavnagar office.",
    url: `${SITE_INFO.domain}/contact`,
  },
};

export const revalidate = 3600;

async function getContactPageData() {
  const query = `{
    "contact": *[_type == "contactPage"][0],
    "footer": *[_type == "footer"][0]
  }`;
  return await client.fetch(query);
}

export default async function ContactPage() {
  const data = await getContactPageData();
  return <ContactContent initialData={data?.contact} footerData={data?.footer} />;
}
