import { Metadata } from "next";
import HomeContent from "./home-content";
import { SITE_INFO } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import Division from "@/lib/models/Division";
import { STATIC_CATEGORIES } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Delta Impex | Marine Engine Spares, Generator Sets & Ship Machinery",
  description:
    "Delta Impex is a leading stockist and exporter of new, reconditioned, and used marine propulsion engines, diesel generator sets, crankshafts, turbochargers, and ship spare parts from Bhavnagar & Alang, India.",
  alternates: {
    canonical: SITE_INFO.domain,
  },
  openGraph: {
    title: "Delta Impex | Marine Engines, Generator Sets & Ship Spare Parts",
    description:
      "Global supplier of tested marine engine spare parts, diesel generator sets, and industrial machinery from Bhavnagar & Alang, Gujarat, India.",
    url: SITE_INFO.domain,
  },
};

export const revalidate = 3600;

async function getHomePageData() {
  const query = `{
    "home": *[_type == "homePage"][0] {
      ...,
      "heroImageUrl": heroImage.asset->url,
      "aboutImageUrl": aboutImage.asset->url,
      "brands": brands[] {
        name,
        "logoUrl": logo.asset->url
      }
    },
    "footer": *[_type == "footer"][0]
  }`;
  return await client.fetch(query);
}

export default async function Home() {
  await connectToDatabase();
  const data = await getHomePageData();

  const division = await Division.findOne({ slug: "marine-industrial" });
  let marineProducts: any[] = [];

  if (division) {
    let productsRaw = await Product.find({
      division: division._id,
      isFeatured: true,
    })
      .limit(12)
      .lean();

    if (!productsRaw.length) {
      productsRaw = await Product.find({ division: division._id })
        .sort({ createdAt: -1 })
        .limit(12)
        .lean();
    }

    marineProducts = productsRaw.map((p: any) => {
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
  }

  return (
    <HomeContent
      initialData={data?.home}
      footerData={data?.footer}
      marineProducts={marineProducts}
    />
  );
}
