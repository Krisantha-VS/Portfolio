import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work/order-limits`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/explore`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
