import { MetadataRoute } from "next";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { SERVICE_KEYWORD_PAGES } from "@/lib/service-keywords";
import { SITE_INFO } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_INFO.domain;

  let productEntries: MetadataRoute.Sitemap = [];
  try {
    await connectToDatabase();
    const products = await Product.find({}, "slug updatedAt").lean();
    productEntries = products.map((product: any) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: product.updatedAt || new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    }));
  } catch (error) {
    console.error("Failed to fetch products for sitemap:", error);
  }

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/divisions/marine-industrial`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/new-arrivals`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_KEYWORD_PAGES.map(
    (item) => ({
      url: `${baseUrl}/services/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [...staticPages, ...servicePages, ...productEntries];
}
