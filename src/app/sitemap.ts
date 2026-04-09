import type { MetadataRoute } from "next";
import { conditions } from "@/lib/conditions";

const BASE_URL = "https://www.ghiameye.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, changeFrequency: "monthly" as const, priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/for-physicians`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/new-patients`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  const conditionPages = conditions.map((c) => ({
    url: `${BASE_URL}/conditions/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...conditionPages];
}
